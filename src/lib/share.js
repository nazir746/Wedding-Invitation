import { sanitizeGuestName } from './inviteToken.js';

export { sanitizeGuestName };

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

const formatContactPhone = (phone) => {
  const clean = String(phone || '').trim();
  if (!clean) return '';
  return clean.startsWith('+') ? clean : `+91 ${clean}`;
};

const formatEventLines = (selectedEvents, wedding) => {
  const events = selectedEvents?.length ? selectedEvents : wedding?.events || [];
  return events
    .map((ev) => `• *${ev.title}:* ${ev.dayLabel} ${ev.year} · ${ev.time}`)
    .join('\n');
};

const formatInvitationMessageBody = ({ greetingLine, selectedEvents, wedding }) => {
  const events = selectedEvents?.length ? selectedEvents : wedding?.events || [];
  const scheduleHeading = events.length === 1 ? '*Event Details:*' : '*Celebration Schedule:*';
  const eventLines = formatEventLines(events, wedding);
  const contact = formatContactPhone(wedding.contactPhone);

  return [
    `${greetingLine}With the blessings of Allah, we warmly invite you to celebrate the wedding of *${wedding.names}*.`,
    `${scheduleHeading}\n${eventLines}`,
    `*Venue:* ${wedding.address}\n*Contact:* ${contact}`,
    'Kindly tap the link above to view your personal invitation & venue directions.',
  ].join('\n\n');
};

/**
 * Build the WhatsApp/clipboard share message with the invite URL + trailing space on line 1
 * so WhatsApp tokenizes the URL boundary cleanly for both Copy and Send.
 */
export const buildHostSharePayload = ({ inviteUrl, guestName, selectedEvents, wedding }) => {
  const trimmed = sanitizeGuestName(guestName);
  const greetingLine = trimmed ? `Assalamu Alaikum *${trimmed}*,\n\n` : 'Assalamu Alaikum,\n\n';
  const message = formatInvitationMessageBody({ greetingLine, selectedEvents, wedding });
  return `${inviteUrl} \n\n${message}`;
};

/**
 * Build the public guest share text and combined URL-first payload for ActionsBar.
 */
export const buildActionShareMessage = ({ selectedEvents, wedding }) =>
  formatInvitationMessageBody({
    greetingLine: 'Assalamu Alaikum,\n\n',
    selectedEvents,
    wedding,
  });

export const buildActionSharePayload = ({ shareUrl, shareText }) =>
  `${shareUrl} \n\n${shareText}`;
