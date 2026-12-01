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
 * Copy plain text to the clipboard with a legacy execCommand fallback
 * for environments where navigator.clipboard is unavailable or restricted.
 */
export const copyTextToClipboard = async (text) => {
  if (typeof text !== 'string') return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to legacy textarea fallback */
    }
  }

  if (typeof document === 'undefined' || !document.body) return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
};

/**
 * Build the WhatsApp/clipboard share message with the invite URL on line 1
 * so WhatsApp renders the Open Graph preview card for both Copy and Send.
 */
export const buildHostSharePayload = ({ inviteUrl, guestName, wedding }) => {
  const trimmed = sanitizeGuestName(guestName);
  const greetingLine = trimmed ? `Assalamu Alaikum ${trimmed},\n\n` : '';
  const message = `${greetingLine}*Wedding Invitation: ${wedding.names}*\n*Date:* ${wedding.displayDate}\n*Location:* ${wedding.locationShort}`;
  return `${inviteUrl}\n\n${message}`;
};

export const buildActionShareMessage = ({ wedding }) =>
  `*Wedding Invitation: ${wedding.names}*\n*Date:* ${wedding.displayDate}\n*Location:* ${wedding.locationShort}`;

export const buildActionSharePayload = ({ shareUrl, shareText }) =>
  `${shareUrl}\n\n${shareText}`;

