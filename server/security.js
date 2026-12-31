import { rateLimit } from 'express-rate-limit';

export const ALLOWED_TRACKS = new Set(['main', 'grassroots']);
export const ALLOWED_CATEGORIES = new Set(['SCF', 'NUT', 'IBC', 'CHW', 'SFO', 'GWC']);

export const MAX_UPLOAD_FILES = 10;
export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.xlsx',
  '.docx',
]);

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again after 15 minutes.' },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many failed authentication attempts. Please try again after 15 minutes.',
  },
});

export const emailCheckLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many email checks. Please try again after 15 minutes.',
  },
});

export const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many file uploads. Please wait 15 minutes and try again.',
  },
});

export function validateEnv() {
  const uri = process.env.MONGODB_URI;
  if (!uri || typeof uri !== 'string') {
    throw new Error('Missing required environment variable: MONGODB_URI');
  }
  if (uri.includes('<db_password>') || uri.includes('<username>')) {
    throw new Error(
      'MONGODB_URI contains placeholder credentials. Update .env with real values.'
    );
  }
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret || typeof jwtSecret !== 'string' || jwtSecret.length < 32) {
    throw new Error(
      'Missing or weak JWT_SECRET. Set a random string of at least 32 characters in .env.'
    );
  }
}

export function sanitizeText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if ((code >= 0 && code <= 8) || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127) {
      continue;
    }
    out += value[i];
  }
  return out.trim().slice(0, maxLength);
}

export function normalizeEmail(value) {
  if (typeof value !== 'string') return '';
  return value.trim().toLowerCase().slice(0, 254);
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidMobile(value) {
  if (typeof value !== 'string') return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidPasswordStrength(value) {
  return (
    typeof value === 'string' &&
    value.length >= 8 &&
    value.length <= 128 &&
    /[A-Za-z]/.test(value) &&
    /[0-9]/.test(value)
  );
}

export function isValidHttpUrl(value) {
  if (!value || typeof value !== 'string') return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function sanitizeFileName(name) {
  if (typeof name !== 'string') return '';
  // Strip any directory traversal / path separators and control chars
  const base = name.split(/[/\\]/).pop() || '';
  return sanitizeText(base, 180).replace(/[^A-Za-z0-9._\-() ]/g, '_');
}

export function getFileExtension(name) {
  const idx = name.lastIndexOf('.');
  if (idx === -1) return '';
  return name.slice(idx).toLowerCase();
}

export function validateDocFiles(docFiles) {
  if (docFiles === undefined || docFiles === null) {
    return { valid: true, files: [] };
  }
  if (!Array.isArray(docFiles)) {
    return { valid: false, error: 'doc_files must be an array.' };
  }
  if (docFiles.length > MAX_UPLOAD_FILES) {
    return {
      valid: false,
      error: `Maximum ${MAX_UPLOAD_FILES} files are allowed.`,
    };
  }

  const sanitized = [];
  for (const item of docFiles) {
    if (!item || typeof item !== 'object') {
      return { valid: false, error: 'Invalid file entry provided.' };
    }
    const cleanName = sanitizeFileName(item.name);
    const ext = getFileExtension(cleanName);
    const mimeType = typeof item.type === 'string' ? item.type.trim().toLowerCase() : '';
    const size = Number(item.size);

    if (!cleanName || !ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
      return {
        valid: false,
        error: `Unsupported file type (${cleanName || 'unknown'}). Allowed: PDF, JPG, PNG, XLSX, DOCX.`,
      };
    }
    if (!ALLOWED_UPLOAD_MIME_TYPES.has(mimeType)) {
      return {
        valid: false,
        error: `Unsupported MIME type for ${cleanName}. Allowed: PDF, JPG, PNG, XLSX, DOCX.`,
      };
    }
    if (!Number.isFinite(size) || size <= 0 || size > MAX_UPLOAD_SIZE_BYTES) {
      return {
        valid: false,
        error: `File ${cleanName} exceeds the 10 MB size limit or has invalid size.`,
      };
    }

    const safeStored =
      typeof item.storedName === 'string' &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|jpg|jpeg|png|xlsx|docx)$/i.test(
        item.storedName
      )
        ? item.storedName
        : '';

    sanitized.push({
      id: sanitizeText(String(item.id || `${Date.now()}`), 64),
      name: cleanName,
      storedName: safeStored,
      url: safeStored ? `/api/uploads/${safeStored}` : '',
      size: Math.floor(size),
      type: mimeType,
      status: safeStored ? 'Uploaded' : 'Pending upload',
      label: sanitizeText(item.label || '', 80),
    });
  }

  return { valid: true, files: sanitized };
}

export function sanitizeNominationFormData(rawFormData) {
  if (!rawFormData || typeof rawFormData !== 'object' || Array.isArray(rawFormData)) {
    return { valid: false, error: 'formData must be a valid object.' };
  }

  // Validate external URLs if present (prevent javascript: / data: links)
  for (const urlField of ['nominee_website', 'doc_folder_link', 'doc_video_link']) {
    if (rawFormData[urlField] && !isValidHttpUrl(rawFormData[urlField])) {
      return {
        valid: false,
        error: `${urlField} must be a valid http:// or https:// URL.`,
      };
    }
  }

  // Strictly validate file upload metadata
  const fileCheck = validateDocFiles(rawFormData.doc_files);
  if (!fileCheck.valid) {
    return { valid: false, error: fileCheck.error };
  }

  // Strip control characters and cap oversized free-text strings
  const cleaned = {};
  for (const [key, val] of Object.entries(rawFormData)) {
    if (key === 'doc_files') continue;
    if (typeof val === 'string') {
      cleaned[key] = sanitizeText(val, 4000);
    } else if (Array.isArray(val)) {
      cleaned[key] = val
        .slice(0, 50)
        .map((item) => (typeof item === 'string' ? sanitizeText(item, 200) : item));
    } else {
      cleaned[key] = val;
    }
  }

  return {
    valid: true,
    formData: {
      ...cleaned,
      doc_files: fileCheck.files,
    },
  };
}
