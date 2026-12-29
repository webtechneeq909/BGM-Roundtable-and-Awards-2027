import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import {
  ALLOWED_UPLOAD_EXTENSIONS,
  ALLOWED_UPLOAD_MIME_TYPES,
  MAX_UPLOAD_FILES,
  MAX_UPLOAD_SIZE_BYTES,
  getFileExtension,
  sanitizeFileName,
} from './security.js';

export function getUploadDir() {
  const configured = process.env.UPLOAD_DIR || 'uploads';
  const resolved = path.resolve(process.cwd(), configured);
  if (!fs.existsSync(resolved)) {
    fs.mkdirSync(resolved, { recursive: true });
  }
  return resolved;
}

const STORED_NAME_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|jpg|jpeg|png|xlsx|docx)$/i;

export function isValidStoredName(name) {
  return typeof name === 'string' && STORED_NAME_PATTERN.test(name);
}

/**
 * Verifies file magic bytes match its declared extension so renamed executables
 * or scripts cannot bypass extension/MIME checks.
 */
export function verifyFileSignature(filePath, ext) {
  let fd;
  try {
    fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(8);
    const bytesRead = fs.readSync(fd, buf, 0, 8, 0);
    if (bytesRead < 4) return false;

    const hex = buf.subarray(0, bytesRead).toString('hex').toLowerCase();

    if (ext === '.pdf') return hex.startsWith('25504446'); // %PDF
    if (ext === '.jpg' || ext === '.jpeg') return hex.startsWith('ffd8ff'); // JPEG
    if (ext === '.png') return hex.startsWith('89504e470d0a1a0a'); // PNG
    if (ext === '.xlsx' || ext === '.docx') return hex.startsWith('504b0304'); // ZIP (OOXML)
    return false;
  } catch {
    return false;
  } finally {
    if (fd !== undefined) {
      fs.closeSync(fd);
    }
  }
}

export function safeDeleteUploadedFile(storedName) {
  if (!isValidStoredName(storedName)) return false;
  const uploadDir = getUploadDir();
  const targetPath = path.resolve(uploadDir, storedName);
  if (!targetPath.startsWith(uploadDir + path.sep)) return false;
  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
    return true;
  }
  return false;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, getUploadDir());
  },
  filename: (_req, file, cb) => {
    const cleanOriginal = sanitizeFileName(file.originalname);
    const ext = getFileExtension(cleanOriginal);
    const safeName = `${crypto.randomUUID()}${ext}`;
    cb(null, safeName);
  },
});

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: MAX_UPLOAD_SIZE_BYTES,
    files: MAX_UPLOAD_FILES,
  },
  fileFilter: (_req, file, cb) => {
    const cleanOriginal = sanitizeFileName(file.originalname);
    const ext = getFileExtension(cleanOriginal);
    const mimeType = (file.mimetype || '').trim().toLowerCase();

    if (!cleanOriginal || !ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
      return cb(
        new Error(
          `Unsupported file type (${cleanOriginal || 'unknown'}). Allowed: PDF, JPG, PNG, XLSX, DOCX.`
        )
      );
    }
    if (!ALLOWED_UPLOAD_MIME_TYPES.has(mimeType)) {
      return cb(
        new Error(
          `Unsupported MIME type for ${cleanOriginal}. Allowed: PDF, JPG, PNG, XLSX, DOCX.`
        )
      );
    }
    return cb(null, true);
  },
});
