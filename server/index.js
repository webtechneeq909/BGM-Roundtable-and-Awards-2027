import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import helmet from 'helmet';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'node:path';
import {
  clearSessionCookie,
  requireAuth,
  requireRole,
  setSessionCookie,
  signSessionToken,
} from './auth.js';
import { connectDB } from './db.js';
import { Nomination } from './models/Nomination.js';
import { ResetToken } from './models/ResetToken.js';
import { User } from './models/User.js';
import {
  ALLOWED_CATEGORIES,
  ALLOWED_TRACKS,
  apiLimiter,
  authLimiter,
  emailCheckLimiter,
  getFileExtension,
  isValidEmail,
  isValidMobile,
  isValidPasswordStrength,
  normalizeEmail,
  sanitizeFileName,
  sanitizeNominationFormData,
  sanitizeText,
  uploadLimiter,
} from './security.js';
import {
  getUploadDir,
  isValidStoredName,
  safeDeleteUploadedFile,
  uploadMiddleware,
  verifyFileSignature,
} from './uploads.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        connectSrc: ["'self'", 'https://api.emailjs.com'],
        objectSrc: ["'none'"],
        frameAncestors: ["'self'"],
      },
    },
  })
);

const allowedOrigins = (
  process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin not allowed.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));

// Support MilesWeb subfolder hosting whether proxy strips or preserves /nominations
app.use((req, _res, next) => {
  if (req.url === '/nominations/api' || req.url.startsWith('/nominations/api/')) {
    req.url = req.url.slice('/nominations'.length);
  }
  next();
});

app.use('/api', apiLimiter);

function sanitizeUser(user) {
  return {
    id: user._id,
    acc_full_name: user.acc_full_name,
    acc_email: user.acc_email,
    acc_mobile: user.acc_mobile,
    acc_organisation: user.acc_organisation,
    verified: user.verified,
    role: user.role,
    createdAt: user.createdAt,
  };
}

// Health check
app.get('/api/health', (_req, res) => {
  const readyState = mongoose.connection.readyState;
  res.json({
    ok: readyState === 1,
    database: readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Check if email exists (for registration check & forgot password)
app.get('/api/auth/exists', emailCheckLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.query.email);
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    const user = await User.findOne({ acc_email: email }).select(
      'acc_full_name acc_email verified'
    );
    if (!user) {
      return res.json({ exists: false });
    }
    return res.json({
      exists: true,
      account: {
        acc_full_name: user.acc_full_name,
        acc_email: user.acc_email,
        verified: user.verified,
      },
    });
  } catch (err) {
    return next(err);
  }
});

// Register account (Step 1)
app.post('/api/auth/register', authLimiter, async (req, res, next) => {
  try {
    const fullName = sanitizeText(req.body?.acc_full_name, 120);
    const email = normalizeEmail(req.body?.acc_email);
    const mobile = sanitizeText(req.body?.acc_mobile, 20);
    const organisation = sanitizeText(req.body?.acc_organisation || '', 160);
    const password = req.body?.acc_password;

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ error: 'Please enter a valid full name.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!isValidMobile(mobile)) {
      return res.status(400).json({
        error: 'Please enter a valid mobile number (10 to 15 digits).',
      });
    }
    if (!isValidPasswordStrength(password)) {
      return res.status(400).json({
        error:
          'Password must be 8 to 128 characters and include at least one letter and one number.',
      });
    }

    const existing = await User.findOne({ acc_email: email });
    if (existing) {
      return res.status(409).json({ error: 'This email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      acc_full_name: fullName,
      acc_email: email,
      acc_mobile: mobile,
      acc_organisation: organisation,
      passwordHash,
      verified: Boolean(req.body?.verified),
    });

    return res.status(201).json({ user: sanitizeUser(user) });
  } catch (err) {
    return next(err);
  }
});

// Login (Step 1) — sets HttpOnly signed JWT session cookie
app.post('/api/auth/login', authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body?.acc_email);
    const password = req.body?.acc_password;

    if (!isValidEmail(email) || typeof password !== 'string' || !password) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const user = await User.findOne({ acc_email: email });
    if (!user) {
      await bcrypt.compare(password, '$2b$12$invalidhashplaceholderinvalidhashpl');
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signSessionToken(user);
    setSessionCookie(res, token);

    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    return next(err);
  }
});

// Logout — clears HttpOnly session cookie
app.post('/api/auth/logout', (_req, res) => {
  clearSessionCookie(res);
  return res.json({ ok: true });
});

// Get currently authenticated user from session cookie
app.get('/api/auth/me', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findOne({ acc_email: req.auth.email });
    if (!user) {
      clearSessionCookie(res);
      return res.status(401).json({ error: 'Account not found.' });
    }
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    return next(err);
  }
});

// Store password reset token
app.post('/api/auth/reset-token', authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const token = sanitizeText(req.body?.token, 128);
    const rawTtl = Number(req.body?.ttlMs);
    const ttlMs =
      Number.isFinite(rawTtl) && rawTtl > 0
        ? Math.min(rawTtl, 60 * 60 * 1000)
        : 60 * 60 * 1000;

    if (!isValidEmail(email) || token.length < 16) {
      return res.status(400).json({ error: 'Valid email and token are required.' });
    }

    const user = await User.findOne({ acc_email: email }).select('_id');
    if (!user) {
      return res.status(404).json({ error: 'No account found for that email.' });
    }

    await ResetToken.deleteMany({ email });
    await ResetToken.create({
      email,
      token,
      expiresAt: new Date(Date.now() + ttlMs),
    });

    return res.status(201).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

// Validate password reset token
app.get('/api/auth/reset-token/validate', authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.query.email);
    const token = sanitizeText(req.query.token, 128);
    if (!isValidEmail(email) || token.length < 16) {
      return res.json({ valid: false, reason: 'invalid' });
    }

    const tokenDoc = await ResetToken.findOne({ email, token });
    if (!tokenDoc) {
      return res.json({ valid: false, reason: 'invalid' });
    }
    if (tokenDoc.expiresAt.getTime() < Date.now()) {
      await ResetToken.deleteOne({ _id: tokenDoc._id });
      return res.json({ valid: false, reason: 'expired' });
    }

    const user = await User.findOne({ acc_email: email }).select(
      'acc_full_name acc_email'
    );
    if (!user) {
      return res.json({ valid: false, reason: 'invalid' });
    }

    return res.json({
      valid: true,
      account: {
        acc_full_name: user.acc_full_name,
        acc_email: user.acc_email,
      },
    });
  } catch (err) {
    return next(err);
  }
});

// Reset password with token
app.post('/api/auth/reset-password', authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const token = sanitizeText(req.body?.token, 128);
    const newPassword = req.body?.newPassword;

    if (!isValidEmail(email) || token.length < 16) {
      return res.status(400).json({ error: 'Valid email and reset token are required.' });
    }
    if (!isValidPasswordStrength(newPassword)) {
      return res.status(400).json({
        error:
          'Password must be 8 to 128 characters and include at least one letter and one number.',
      });
    }

    const tokenDoc = await ResetToken.findOne({ email, token });
    if (!tokenDoc || tokenDoc.expiresAt.getTime() < Date.now()) {
      return res.status(400).json({ error: 'Reset token is invalid or expired.' });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await User.updateOne({ acc_email: email }, { $set: { passwordHash } });
    await ResetToken.deleteMany({ email });

    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

// Upload nomination documents to local disk (protected by JWT session)
app.post(
  '/api/uploads',
  requireAuth,
  uploadLimiter,
  (req, res, next) => {
    uploadMiddleware.array('files', 10)(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res
              .status(400)
              .json({ error: 'One or more files exceed the 10 MB limit.' });
          }
          if (err.code === 'LIMIT_FILE_COUNT') {
            return res
              .status(400)
              .json({ error: 'Maximum 10 files can be uploaded at once.' });
          }
          return res.status(400).json({ error: err.message });
        }
        return res.status(400).json({ error: err.message || 'Upload failed.' });
      }
      return next();
    });
  },
  (req, res) => {
    const incoming = Array.isArray(req.files) ? req.files : [];
    if (incoming.length === 0) {
      return res.status(400).json({ error: 'No valid files received.' });
    }

    const accepted = [];
    const rejected = [];

    for (const file of incoming) {
      const cleanName = sanitizeFileName(file.originalname);
      const ext = getFileExtension(file.filename);
      const isSignatureValid = verifyFileSignature(file.path, ext);

      if (!isSignatureValid) {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        rejected.push(
          `${cleanName}: file content does not match its extension.`
        );
        continue;
      }

      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: cleanName,
        storedName: file.filename,
        url: `/api/uploads/${file.filename}`,
        size: file.size,
        type: (file.mimetype || '').trim().toLowerCase(),
        status: 'Uploaded',
        label: '',
      });
    }

    if (accepted.length === 0) {
      return res.status(400).json({
        error: rejected.join(' ') || 'All uploaded files were rejected.',
      });
    }

    return res.status(201).json({ files: accepted, rejected });
  }
);

// Helper: ensure another user cannot download/delete someone else's attached file
async function checkFileOwnership(storedName, auth) {
  if (auth.role === 'super_admin' || auth.role === 'reviewer' || auth.role === 'jury') {
    return true;
  }
  const ownerDoc = await Nomination.findOne({
    'formData.doc_files.storedName': storedName,
  }).select('userEmail');
  if (!ownerDoc) return true; // Newly uploaded, not yet attached to a saved draft
  return ownerDoc.userEmail === auth.email;
}

// Serve uploaded document safely as download attachment (protected)
app.get('/api/uploads/:storedName', requireAuth, async (req, res, next) => {
  try {
    const { storedName } = req.params;
    if (!isValidStoredName(storedName)) {
      return res.status(400).json({ error: 'Invalid file identifier.' });
    }

    const allowed = await checkFileOwnership(storedName, req.auth);
    if (!allowed) {
      return res.status(403).json({ error: 'You do not have access to this file.' });
    }

    const uploadDir = getUploadDir();
    const targetPath = path.resolve(uploadDir, storedName);
    if (!targetPath.startsWith(uploadDir + path.sep) || !fs.existsSync(targetPath)) {
      return res.status(404).json({ error: 'File not found.' });
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    const ownerDoc = await Nomination.findOne({
      'formData.doc_files.storedName': storedName,
    })
      .select('formData.doc_files')
      .lean();
    const matchedMeta = ownerDoc?.formData?.doc_files?.find(
      (f) => f.storedName === storedName
    );
    const downloadName = sanitizeFileName(matchedMeta?.name) || storedName;
    return res.download(targetPath, downloadName);
  } catch (err) {
    return next(err);
  }
});

// Delete an uploaded document from server disk (protected)
app.delete('/api/uploads/:storedName', requireAuth, async (req, res, next) => {
  try {
    const { storedName } = req.params;
    if (!isValidStoredName(storedName)) {
      return res.status(400).json({ error: 'Invalid file identifier.' });
    }

    const allowed = await checkFileOwnership(storedName, req.auth);
    if (!allowed) {
      return res.status(403).json({ error: 'You do not have permission to delete this file.' });
    }

    const deleted = safeDeleteUploadedFile(storedName);
    return res.json({ ok: true, deleted });
  } catch (err) {
    return next(err);
  }
});

// List nominations for the authenticated user (never allows reading another user's entries)
app.get('/api/nominations', requireAuth, async (req, res, next) => {
  try {
    const ownerEmail = req.auth.email;
    const nominations = await Nomination.find({ userEmail: ownerEmail }).sort({
      updatedAt: -1,
    });
    return res.json({ nominations });
  } catch (err) {
    return next(err);
  }
});

// Save or update draft (Steps 2-5, protected)
app.post('/api/nominations/draft', requireAuth, async (req, res, next) => {
  try {
    const draftEntryId = sanitizeText(req.body?.draftEntryId, 64);
    const userEmail = req.auth.email;
    const entry_track = ALLOWED_TRACKS.has(req.body?.entry_track)
      ? req.body.entry_track
      : 'main';
    const rawCategory = sanitizeText(req.body?.category || '', 10).toUpperCase();
    const category =
      !rawCategory || ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : '';
    const lastEditedStep = Math.min(
      Math.max(Number(req.body?.lastEditedStep) || 2, 1),
      6
    );

    if (!draftEntryId) {
      return res.status(400).json({ error: 'Valid draftEntryId is required.' });
    }
    if (rawCategory && !ALLOWED_CATEGORIES.has(rawCategory)) {
      return res.status(400).json({ error: 'Invalid award category.' });
    }

    const existing = await Nomination.findOne({ draftEntryId }).select('userEmail status');
    if (existing && existing.userEmail !== userEmail) {
      return res.status(403).json({ error: 'You cannot modify another user’s entry.' });
    }
    if (existing && existing.status === 'Submitted') {
      return res.status(409).json({ error: 'Submitted entries are locked and cannot be edited.' });
    }

    const formCheck = sanitizeNominationFormData(req.body?.formData || {});
    if (!formCheck.valid) {
      return res.status(400).json({ error: formCheck.error });
    }

    const updated = await Nomination.findOneAndUpdate(
      { draftEntryId },
      {
        $set: {
          userEmail,
          entry_track,
          category,
          lastEditedStep,
          formData: formCheck.formData,
        },
        $setOnInsert: {
          status: 'Draft saved',
        },
      },
      { returnDocument: 'after', upsert: true }
    );

    return res.json({ nomination: updated });
  } catch (err) {
    return next(err);
  }
});

// Submit nomination (Step 6, protected)
app.post('/api/nominations/submit', requireAuth, async (req, res, next) => {
  try {
    const draftEntryId = sanitizeText(req.body?.draftEntryId, 64);
    const userEmail = req.auth.email;
    const entry_track = ALLOWED_TRACKS.has(req.body?.entry_track)
      ? req.body.entry_track
      : 'main';
    const rawCategory = sanitizeText(req.body?.category || '', 10).toUpperCase();
    const category =
      !rawCategory || ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : '';
    const submittedAtIst = sanitizeText(req.body?.submittedAtIst || '', 64);

    if (!draftEntryId) {
      return res.status(400).json({ error: 'Valid draftEntryId is required.' });
    }
    if (rawCategory && !ALLOWED_CATEGORIES.has(rawCategory)) {
      return res.status(400).json({ error: 'Invalid award category.' });
    }

    const categoryCode =
      entry_track === 'grassroots' ? 'GWC' : category || 'SCF';

    const [existingDoc, existingCount] = await Promise.all([
      Nomination.findOne({ draftEntryId }).select('userEmail entryId').lean(),
      Nomination.countDocuments({
        status: { $ne: 'Draft saved' },
        entryId: new RegExp(`^BGM27-${categoryCode}-`),
      }),
    ]);

    if (existingDoc && existingDoc.userEmail !== userEmail) {
      return res.status(403).json({ error: 'You cannot submit another user’s entry.' });
    }

    const formCheck = sanitizeNominationFormData(req.body?.formData || {});
    if (!formCheck.valid) {
      return res.status(400).json({ error: formCheck.error });
    }

    let finalEntryId = existingDoc?.entryId || '';
    if (!finalEntryId) {
      const baseSerial = categoryCode === 'GWC' ? 1 : 42;
      const serial = String(baseSerial + existingCount).padStart(4, '0');
      finalEntryId = `BGM27-${categoryCode}-${serial}`;
    }

    const updatedFormData = {
      ...formCheck.formData,
      entryId: finalEntryId,
      submittedAtIst,
      status: 'Submitted',
      lastEditedStep: 6,
    };

    const submitted = await Nomination.findOneAndUpdate(
      { draftEntryId },
      {
        $set: {
          entryId: finalEntryId,
          userEmail,
          entry_track,
          category,
          status: 'Submitted',
          lastEditedStep: 6,
          submittedAtIst,
          formData: updatedFormData,
        },
      },
      { returnDocument: 'after', upsert: true }
    );

    return res.json({ nomination: submitted });
  } catch (err) {
    return next(err);
  }
});

// --- Admin Dashboard API ---
const ALLOWED_ADMIN_STATUSES = new Set([
  'Draft saved',
  'Submitted',
  'Under Screening',
  'Shortlisted',
  'Jury Review',
  'Winner',
  'Rejected',
]);

function normalizeAdminStatusInput(raw) {
  if (raw === 'Draft') return 'Draft saved';
  if (raw === 'Under Review') return 'Under Screening';
  return raw;
}

app.get(
  '/api/admin/nominations',
  requireRole('super_admin', 'jury'),
  async (req, res, next) => {
    try {
      const filter =
        req.auth.role === 'jury' ? { status: { $ne: 'Draft saved' } } : {};
      const nominations = await Nomination.find(filter)
        .sort({ updatedAt: -1 })
        .lean();
      const emails = [
        ...new Set(nominations.map((n) => n.userEmail).filter(Boolean)),
      ];
      const users = await User.find({ acc_email: { $in: emails } })
        .select('acc_full_name acc_email acc_mobile acc_organisation verified role')
        .lean();
      const userMap = new Map(users.map((u) => [u.acc_email, u]));

      const enriched = nominations.map((nom) => ({
        ...nom,
        accountUser: userMap.get(nom.userEmail) || null,
      }));

      return res.json({ nominations: enriched });
    } catch (err) {
      return next(err);
    }
  }
);

app.patch(
  '/api/admin/nominations/:draftEntryId/status',
  requireRole('super_admin', 'jury'),
  async (req, res, next) => {
    try {
      const draftEntryId = sanitizeText(req.params.draftEntryId, 64);
      const mappedStatus = normalizeAdminStatusInput(
        sanitizeText(req.body?.status, 32)
      );
      if (!draftEntryId || !ALLOWED_ADMIN_STATUSES.has(mappedStatus)) {
        return res.status(400).json({ error: 'Invalid entry ID or status.' });
      }

      const updated = await Nomination.findOneAndUpdate(
        { draftEntryId },
        { $set: { status: mappedStatus } },
        { returnDocument: 'after' }
      );
      if (!updated) {
        return res.status(404).json({ error: 'Nomination not found.' });
      }

      return res.json({ nomination: updated });
    } catch (err) {
      return next(err);
    }
  }
);

app.patch(
  '/api/admin/nominations/:draftEntryId/scores',
  requireRole('jury'),
  async (req, res, next) => {
    try {
      const draftEntryId = sanitizeText(req.params.draftEntryId, 64);
      if (!draftEntryId) {
        return res.status(400).json({ error: 'Invalid entry ID.' });
      }

      const clamp = (val, max) => {
        const n = Number(val);
        return Number.isFinite(n) ? Math.max(0, Math.min(max, Math.round(n))) : 0;
      };

      const scores = {
        impact: clamp(req.body?.impact, 40),
        originality: clamp(req.body?.originality, 25),
        scale: clamp(req.body?.scale, 20),
        evidence: clamp(req.body?.evidence, 15),
      };

      const updated = await Nomination.findOneAndUpdate(
        { draftEntryId },
        { $set: { scores } },
        { returnDocument: 'after' }
      );
      if (!updated) {
        return res.status(404).json({ error: 'Nomination not found.' });
      }

      return res.json({ nomination: updated });
    } catch (err) {
      return next(err);
    }
  }
);

// 404 handler for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Serve built React frontend (dist/) for single-server MilesWeb hosting
// Works at BOTH /nominations/ and / regardless of reverse-proxy prefix stripping
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use('/nominations', express.static(distDir));
  app.use(express.static(distDir));
  app.get(/^(?!\/(?:nominations\/)?api(?:\/|$)).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// Centralized error handler (never leaks stack traces or DB internals)
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON request body.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload is too large.' });
  }
  if (err?.message === 'CORS origin not allowed.') {
    return res.status(403).json({ error: 'Origin not allowed by CORS policy.' });
  }
  if (err?.code === 11000) {
    return res.status(409).json({ error: 'Duplicate record already exists.' });
  }
  if (err?.name === 'ValidationError' || err?.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid input data.' });
  }

  console.error('Unhandled server error:', err?.message || err);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`BGM API server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
