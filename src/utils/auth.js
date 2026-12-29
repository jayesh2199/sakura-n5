// Local Device Profile & Authentication System (Web Crypto API · PBKDF2-SHA256)
// NOTE: Accounts are stored privately in THIS browser — NOT on a remote cloud server.
// Passwords are NEVER stored in plaintext (100,000-iteration salted PBKDF2-SHA256).

const ACCOUNTS_KEY = 'sakura_n5_accounts_v1';
const SESSION_KEY = 'sakura_n5_session_v1';
const LOCKOUT_KEY = 'sakura_n5_auth_guard_v1';

const PBKDF2_ITERATIONS = 100000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30 * 1000;

export function isWebCryptoAvailable() {
  return (
    typeof globalThis !== 'undefined' &&
    Boolean(globalThis.crypto?.subtle) &&
    typeof globalThis.crypto?.getRandomValues === 'function'
  );
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPassword(password, saltHex, iterations = PBKDF2_ITERATIONS) {
  const enc = new TextEncoder();
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

function generateSaltHex(len = 16) {
  const buf = new Uint8Array(len);
  globalThis.crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

function sanitizeText(str, maxLen = 60) {
  const s = String(str || '');
  let out = '';
  for (let i = 0; i < s.length; i += 1) {
    const code = s.charCodeAt(i);
    if (code >= 32 && code !== 127) out += s[i];
  }
  return out.trim().slice(0, maxLen);
}

export function normalizeUsername(input) {
  return sanitizeText(input, 64).toLowerCase();
}

function loadAccountsRaw() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (a) =>
        a && typeof a === 'object' && !Array.isArray(a) &&
        typeof a.id === 'string' && /^acc_[a-f0-9]+$/.test(a.id) &&
        typeof a.username === 'string' && a.username.length >= 3 &&
        typeof a.displayName === 'string' &&
        typeof a.passwordHash === 'string' && /^[a-f0-9]{64}$/.test(a.passwordHash) &&
        typeof a.salt === 'string' && /^[a-f0-9]{16,64}$/.test(a.salt)
    );
  } catch {
    return [];
  }
}

function saveAccountsRaw(list) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not save account to browser storage.' };
  }
}

function getLockState() {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { fails: 0, until: 0 };
    const p = JSON.parse(raw);
    return { fails: Number(p.fails) || 0, until: Number(p.until) || 0 };
  } catch {
    return { fails: 0, until: 0 };
  }
}

function setLockState(state) {
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    // Best effort
  }
}

export function getCurrentSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.accountId) return null;
    const accounts = loadAccountsRaw();
    const acc = accounts.find((a) => a.id === session.accountId);
    if (!acc) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return {
      accountId: acc.id,
      username: acc.username,
      displayName: acc.displayName,
      createdAt: acc.createdAt,
      lastLoginAt: acc.lastLoginAt,
    };
  } catch {
    return null;
  }
}

export function listAccountsSummary() {
  return loadAccountsRaw().map((a) => ({
    id: a.id,
    username: a.username,
    displayName: a.displayName,
    lastLoginAt: a.lastLoginAt,
  }));
}

export function logoutAccount() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

export function validateCredentials({ displayName, username, password, requireName = false }) {
  const cleanUser = normalizeUsername(username);
  if (cleanUser.length < 3) return 'Username or email must be at least 3 characters.';
  if (!/^[a-z0-9._@+-]+$/.test(cleanUser)) {
    return 'Username may only contain letters, numbers, and . _ @ + -';
  }
  if (requireName) {
    const cleanName = sanitizeText(displayName, 32);
    if (cleanName.length < 2) return 'Display name must be at least 2 characters.';
  }
  if (typeof password !== 'string' || password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (password.length > 256) {
    return 'Password must be 256 characters or fewer.';
  }
  return null;
}

export async function createAccount({ displayName, username, password }) {
  if (!isWebCryptoAvailable()) {
    return { ok: false, error: 'Secure browser crypto (HTTPS / Web Crypto API) is unavailable on this browser.' };
  }
  const err = validateCredentials({ displayName, username, password, requireName: true });
  if (err) return { ok: false, error: err };

  const cleanUser = normalizeUsername(username);
  const cleanName = sanitizeText(displayName, 32);
  const accounts = loadAccountsRaw();
  if (accounts.some((a) => a.username === cleanUser)) {
    return { ok: false, error: 'An account with this username/email already exists on this device.' };
  }

  const salt = generateSaltHex(16);
  const passwordHash = await hashPassword(password, salt, PBKDF2_ITERATIONS);
  const now = new Date().toISOString();
  const id = `acc_${generateSaltHex(8)}`;
  const newAcc = {
    id,
    username: cleanUser,
    displayName: cleanName,
    passwordHash,
    salt,
    iterations: PBKDF2_ITERATIONS,
    createdAt: now,
    lastLoginAt: now,
  };

  const saved = saveAccountsRaw([...accounts, newAcc]);
  if (!saved.ok) return saved;

  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ accountId: id, loggedInAt: now }));
  } catch {
    return { ok: false, error: 'Account created, but session could not be stored.' };
  }

  return {
    ok: true,
    session: { accountId: id, username: cleanUser, displayName: cleanName, createdAt: now, lastLoginAt: now },
  };
}

export async function loginAccount({ username, password }) {
  if (!isWebCryptoAvailable()) {
    return { ok: false, error: 'Secure browser crypto is unavailable on this browser.' };
  }
  const lock = getLockState();
  const nowMs = Date.now();
  if (lock.until > nowMs) {
    const secs = Math.ceil((lock.until - nowMs) / 1000);
    return { ok: false, error: `Too many failed attempts. Please wait ${secs} seconds.` };
  }

  const cleanUser = normalizeUsername(username);
  if (!cleanUser || typeof password !== 'string' || !password) {
    return { ok: false, error: 'Please enter both username/email and password.' };
  }

  const accounts = loadAccountsRaw();
  const idx = accounts.findIndex((a) => a.username === cleanUser);
  if (idx < 0) {
    const nextFails = lock.fails + 1;
    setLockState({ fails: nextFails, until: nextFails >= MAX_FAILED_ATTEMPTS ? nowMs + LOCKOUT_MS : 0 });
    return { ok: false, error: 'Invalid username/email or password.' };
  }

  const acc = accounts[idx];
  const candidate = await hashPassword(password, acc.salt, acc.iterations || PBKDF2_ITERATIONS);
  if (!constantTimeEqual(candidate, acc.passwordHash)) {
    const nextFails = lock.fails + 1;
    setLockState({ fails: nextFails, until: nextFails >= MAX_FAILED_ATTEMPTS ? nowMs + LOCKOUT_MS : 0 });
    const left = Math.max(0, MAX_FAILED_ATTEMPTS - nextFails);
    return {
      ok: false,
      error: left > 0
        ? `Invalid username/email or password. (${left} attempt${left === 1 ? '' : 's'} left before cooldown)`
        : 'Too many failed attempts. Locked for 30 seconds.',
    };
  }

  // Success — reset lockout counter
  setLockState({ fails: 0, until: 0 });
  const now = new Date().toISOString();
  accounts[idx] = { ...acc, lastLoginAt: now };
  saveAccountsRaw(accounts);

  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ accountId: acc.id, loggedInAt: now }));
  } catch {
    return { ok: false, error: 'Could not start session in browser storage.' };
  }

  return {
    ok: true,
    session: { accountId: acc.id, username: acc.username, displayName: acc.displayName, createdAt: acc.createdAt, lastLoginAt: now },
  };
}

export function updateAccountDisplayName(accountId, displayName) {
  const cleanName = sanitizeText(displayName, 32);
  if (cleanName.length < 2) return { ok: false, error: 'Display name must be at least 2 characters.' };
  const accounts = loadAccountsRaw();
  const idx = accounts.findIndex((a) => a.id === accountId);
  if (idx < 0) return { ok: false, error: 'Account not found.' };
  accounts[idx] = { ...accounts[idx], displayName: cleanName };
  const res = saveAccountsRaw(accounts);
  return res.ok ? { ok: true, displayName: cleanName } : res;
}

export async function changeAccountPassword(accountId, currentPassword, newPassword) {
  if (!isWebCryptoAvailable()) {
    return { ok: false, error: 'Secure browser crypto is unavailable.' };
  }
  if (typeof newPassword !== 'string' || newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters.' };
  }
  const accounts = loadAccountsRaw();
  const idx = accounts.findIndex((a) => a.id === accountId);
  if (idx < 0) return { ok: false, error: 'Account not found.' };
  const acc = accounts[idx];
  const verify = await hashPassword(currentPassword || '', acc.salt, acc.iterations || PBKDF2_ITERATIONS);
  if (!constantTimeEqual(verify, acc.passwordHash)) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  const salt = generateSaltHex(16);
  const passwordHash = await hashPassword(newPassword, salt, PBKDF2_ITERATIONS);
  accounts[idx] = { ...acc, salt, passwordHash, iterations: PBKDF2_ITERATIONS };
  return saveAccountsRaw(accounts);
}

export async function deleteAccount(accountId, password) {
  if (!isWebCryptoAvailable()) return { ok: false, error: 'Secure browser crypto is unavailable.' };
  const accounts = loadAccountsRaw();
  const acc = accounts.find((a) => a.id === accountId);
  if (!acc) return { ok: false, error: 'Account not found.' };
  const verify = await hashPassword(password || '', acc.salt, acc.iterations || PBKDF2_ITERATIONS);
  if (!constantTimeEqual(verify, acc.passwordHash)) {
    return { ok: false, error: 'Password is incorrect. Account was NOT deleted.' };
  }
  const next = accounts.filter((a) => a.id !== accountId);
  saveAccountsRaw(next);
  logoutAccount();
  return { ok: true };
}
