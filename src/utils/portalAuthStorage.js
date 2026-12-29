import { formatEmail } from '../data/nominationWizardData';

export const PORTAL_STORAGE_KEY = 'bgm_awards_2027_portal_v1';
const RESET_TOKENS_STORAGE_KEY = 'bgm_awards_2027_reset_tokens_v1';
export const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;

export function isValidPasswordStrength(password) {
  return (
    typeof password === 'string' &&
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /[0-9]/.test(password)
  );
}

export function loadPortalStorageState() {
  try {
    const raw = window.localStorage.getItem(PORTAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function loadResetTokens() {
  try {
    const raw = window.localStorage.getItem(RESET_TOKENS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveResetTokens(tokens) {
  try {
    window.localStorage.setItem(RESET_TOKENS_STORAGE_KEY, JSON.stringify(tokens));
  } catch {
    // Ignore storage quota errors
  }
}

export function savePasswordResetToken({ email, token }) {
  const normalizedEmail = formatEmail(email);
  const now = Date.now();
  const activeTokens = loadResetTokens().filter(
    (entry) =>
      entry &&
      entry.expiresAt > now &&
      formatEmail(entry.email) !== normalizedEmail
  );

  activeTokens.push({
    email: normalizedEmail,
    token,
    expiresAt: now + RESET_TOKEN_TTL_MS,
  });
  saveResetTokens(activeTokens);
}

export function validatePasswordResetToken({ email, token }) {
  const normalizedEmail = formatEmail(email);
  if (!normalizedEmail || !token) {
    return { valid: false, reason: 'invalid' };
  }

  const tokens = loadResetTokens();
  const matchedToken = tokens.find(
    (entry) =>
      entry &&
      formatEmail(entry.email) === normalizedEmail &&
      entry.token === token
  );

  if (!matchedToken) {
    return { valid: false, reason: 'invalid' };
  }

  if (Date.now() > matchedToken.expiresAt) {
    saveResetTokens(
      tokens.filter(
        (entry) =>
          !(
            formatEmail(entry.email) === normalizedEmail &&
            entry.token === token
          )
      )
    );
    return { valid: false, reason: 'expired' };
  }

  const portalState = loadPortalStorageState();
  const accounts = portalState?.registeredAccounts || [];
  const account = accounts.find(
    (acc) => formatEmail(acc.acc_email) === normalizedEmail
  );

  if (!account) {
    return { valid: false, reason: 'invalid' };
  }

  return { valid: true, account };
}

export function resetAccountPassword({ email, token, newPassword }) {
  const check = validatePasswordResetToken({ email, token });
  if (!check.valid) {
    return { ok: false, reason: check.reason };
  }

  const normalizedEmail = formatEmail(email);
  const portalState = loadPortalStorageState() || {};
  const accounts = Array.isArray(portalState.registeredAccounts)
    ? portalState.registeredAccounts
    : [];

  const updatedAccounts = accounts.map((acc) =>
    formatEmail(acc.acc_email) === normalizedEmail
      ? { ...acc, acc_password: newPassword }
      : acc
  );

  const updatedUser =
    portalState.user && formatEmail(portalState.user.acc_email) === normalizedEmail
      ? { ...portalState.user, acc_password: newPassword }
      : portalState.user || null;

  try {
    window.localStorage.setItem(
      PORTAL_STORAGE_KEY,
      JSON.stringify({
        ...portalState,
        registeredAccounts: updatedAccounts,
        user: updatedUser,
      })
    );
  } catch {
    return { ok: false, reason: 'storage_error' };
  }

  const remainingTokens = loadResetTokens().filter(
    (entry) =>
      !(formatEmail(entry.email) === normalizedEmail && entry.token === token)
  );
  saveResetTokens(remainingTokens);

  return { ok: true, email: check.account.acc_email };
}
