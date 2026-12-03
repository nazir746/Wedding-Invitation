const TOKEN_MAGIC = 0xa0;

const toBase64Url = (bytes) => {
  const binary = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (str) => {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const binary = atob(normalized + '='.repeat(padLen));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
};

/**
 * Normalize a guest display string: strip ASCII control characters (turning
 * newlines/tabs into spaces) and trim while preserving Unicode & emojis.
 */
export const sanitizeGuestName = (guestName) => {
  if (typeof guestName !== 'string') return '';
  let cleaned = '';
  for (const ch of guestName) {
    const code = ch.codePointAt(0);
    cleaned += code < 0x20 || code === 0x7f ? ' ' : ch;
  }
  return cleaned.replace(/ {2,}/g, ' ').trim();
};

/**
 * Map arbitrary requested event IDs to canonical order, falling back to allEventIds.
 */
export const normalizeSelectedEventIds = (selectedEventIds, allEventIds) => {
  if (!Array.isArray(selectedEventIds) || selectedEventIds.length === 0) return allEventIds;
  const selectedSet = new Set(selectedEventIds);
  const ordered = allEventIds.filter((id) => selectedSet.has(id));
  return ordered.length > 0 ? ordered : allEventIds;
};

/**
 * Parse a comma-separated event list query param into canonical event IDs.
 */
export const parseEventsCsv = (raw, allEventIds) => {
  if (!raw || typeof raw !== 'string') return allEventIds;
  const requested = raw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return normalizeSelectedEventIds(requested, allEventIds);
};

/**
 * Strip the private host builder path suffix (including static .html variants).
 */
export const stripHostPath = (pathname) => {
  if (typeof pathname !== 'string') return '/';
  return (
    pathname.replace(/\/(?:nazirhost(?:\.html|\/index\.html)?|index\.html)\/?$/i, '') || '/'
  );
};

/**
 * Encode guest name and selected event bitmask into a compact base64url `?i=` token.
 */
export const encodeInviteToken = (guestName, selectedEventIds, allEventIds) => {
  const validIds = normalizeSelectedEventIds(selectedEventIds, allEventIds);

  let mask = 0;
  allEventIds.forEach((id, idx) => {
    if (validIds.includes(id)) mask |= 1 << idx;
  });
  if (mask === 0) mask = (1 << allEventIds.length) - 1;

  const trimmedGuest = sanitizeGuestName(guestName);
  const nameBytes = trimmedGuest ? new TextEncoder().encode(trimmedGuest) : new Uint8Array(0);
  const payload = new Uint8Array(1 + nameBytes.length);
  payload[0] = TOKEN_MAGIC | mask;
  payload.set(nameBytes, 1);

  return toBase64Url(payload);
};

/**
 * Decode a `?i=` token into `{ guest, eventIds }`, returning null if invalid.
 */
export const decodeInviteToken = (token, allEventIds) => {
  if (!token || typeof token !== 'string') return null;

  try {
    const bytes = fromBase64Url(token.trim());
    if (bytes.length < 1 || (bytes[0] & 0xf0) !== TOKEN_MAGIC) return null;

    const mask = bytes[0] & 0x0f;
    const eventIds = allEventIds.filter((_, idx) => (mask & (1 << idx)) !== 0);
    if (eventIds.length === 0) return null;

    const decoded =
      bytes.length > 1
        ? new TextDecoder('utf-8', { fatal: true }).decode(bytes.slice(1))
        : '';
    const guest = sanitizeGuestName(decoded) || null;

    return { guest, eventIds };
  } catch {
    return null;
  }
};

/**
 * Build a clean public invitation URL carrying optional guest name and event subset.
 */
export const buildInviteUrl = ({ origin, pathname, guestName, selectedEventIds, allEventIds }) => {
  const cleanPath = stripHostPath(pathname);
  const url = new URL(cleanPath, origin);
  const trimmedGuest = sanitizeGuestName(guestName);
  const normalizedIds = normalizeSelectedEventIds(selectedEventIds, allEventIds);
  const isAllSelected = normalizedIds.length >= allEventIds.length;

  if (trimmedGuest || !isAllSelected) {
    url.searchParams.set('i', encodeInviteToken(trimmedGuest, normalizedIds, allEventIds));
  }

  return url.toString();
};
