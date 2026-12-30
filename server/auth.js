import jwt from 'jsonwebtoken';

export const SESSION_COOKIE_NAME = 'bgm_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET must be set and at least 32 characters long.');
  }
  return secret;
}

export function signSessionToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.acc_email,
      role: user.role || 'applicant',
    },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export function setSessionCookie(res, token) {
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_MAX_AGE_MS,
    path: '/',
  });
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
}

function extractToken(req) {
  const cookieToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (cookieToken && typeof cookieToken === 'string') {
    return cookieToken;
  }
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

export function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({
      error: 'Authentication required. Please log in to continue.',
    });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.auth = {
      id: payload.sub,
      email: String(payload.email || '').toLowerCase(),
      role: payload.role || 'applicant',
    };
    return next();
  } catch {
    return res.status(401).json({
      error: 'Your session has expired or is invalid. Please log in again.',
    });
  }
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    requireAuth(req, res, () => {
      if (!allowedRoles.includes(req.auth.role)) {
        return res.status(403).json({
          error: 'Access denied. You do not have permission for this action.',
        });
      }
      return next();
    });
  };
}
