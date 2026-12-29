// Shared Security & Child-Safe Validation Helpers
// Protects against malformed imports, prototype pollution, unsafe URLs, and disguised file uploads.

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function sanitizePlainText(input, maxLen = 120) {
  const s = String(input ?? '');
  let out = '';
  for (let i = 0; i < s.length; i += 1) {
    const code = s.charCodeAt(i);
    if (code >= 32 && code !== 127) out += s[i];
  }
  return out.trim().slice(0, maxLen);
}

export function sanitizeFilename(name, fallback = 'study-file') {
  const clean = sanitizePlainText(name, 140);
  const base = clean.split(/[\\/]+/).pop() || '';
  const safe = base
    .replace(/[:*?"<>|]+/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^[._\s]+/, '')
    .slice(0, 100);
  return safe || fallback;
}

export function stripDangerousKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const clean = {};
  for (const key of Object.keys(obj)) {
    if (!DANGEROUS_KEYS.has(key)) {
      clean[key] = obj[key];
    }
  }
  return clean;
}

export function isSafeHttpOrRelativeUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('./') || trimmed.startsWith('/') || trimmed.startsWith('#')) return true;
  try {
    const parsed = new URL(trimmed, window.location.origin);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'blob:';
  } catch {
    return false;
  }
}

export async function validateUploadMagicBytes(file, ext) {
  try {
    const headBuf = new Uint8Array(await file.slice(0, 8).arrayBuffer());
    if (ext === 'pdf') {
      // "%PDF-" = 0x25 0x50 0x44 0x46 0x2D
      const isPdf = headBuf[0] === 0x25 && headBuf[1] === 0x50 && headBuf[2] === 0x44 && headBuf[3] === 0x46;
      return isPdf ? { ok: true } : { ok: false, error: 'This file does not appear to be a real PDF document.' };
    }
    if (ext === 'pptx') {
      // ZIP header "PK" = 0x50 0x4B
      const isZip = headBuf[0] === 0x50 && headBuf[1] === 0x4B;
      return isZip ? { ok: true } : { ok: false, error: 'This file does not appear to be a valid PPTX deck.' };
    }
    if (ext === 'ppt') {
      // Legacy OLE compound file header: D0 CF 11 E0
      const isOle = headBuf[0] === 0xD0 && headBuf[1] === 0xCF && headBuf[2] === 0x11 && headBuf[3] === 0xE0;
      const isZip = headBuf[0] === 0x50 && headBuf[1] === 0x4B;
      return (isOle || isZip) ? { ok: true } : { ok: false, error: 'This file does not appear to be a valid PPT presentation.' };
    }
    if (ext === 'txt' || ext === 'md') {
      // Ensure text file contains no NUL bytes (blocks disguised binaries)
      const sample = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
      if (sample.includes(0)) {
        return { ok: false, error: 'Binary content detected inside a text/markdown file.' };
      }
      return { ok: true };
    }
    return { ok: false, error: 'Unsupported file type.' };
  } catch {
    return { ok: false, error: 'Could not verify the selected file safely.' };
  }
}
