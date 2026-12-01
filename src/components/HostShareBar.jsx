import { useState } from 'react';
import { Copy, Check, MessageCircle, UserPlus, X } from 'lucide-react';
import { wedding } from '../weddingConfig';
import {
  buildHostSharePayload,
  copyTextToClipboard,
  sanitizeGuestName,
} from '../lib/share';

const buildGuestInviteUrl = (guestName) => {
  if (typeof window === 'undefined') return '';
  const url = new URL('/', window.location.origin);
  const trimmed = sanitizeGuestName(guestName);
  if (trimmed) url.searchParams.set('guest', trimmed);
  return url.toString();
};

const HostShareBar = ({ guestName, onChangeGuest }) => {
  const [copied, setCopied] = useState(false);
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  const trimmed = sanitizeGuestName(guestName);
  const inviteUrl = buildGuestInviteUrl(trimmed);
  const sharePayload = buildHostSharePayload({
    inviteUrl,
    guestName: trimmed,
    wedding,
  });
  const waUrl = `https://wa.me/?text=${encodeURIComponent(sharePayload)}`;

  const handleCopy = async () => {
    if (await copyTextToClipboard(sharePayload)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[85] w-[calc(100%-1.5rem)] max-w-md">
      <div
        className="rounded-2xl p-3.5 shadow-2xl"
        style={{
          background: 'rgba(18, 14, 6, 0.96)',
          border: '1px solid rgba(212, 175, 55, 0.38)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.75)',
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-sans text-gold/80">
            <UserPlus size={12} />
            <span>Private Host Link Builder</span>
          </div>
          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="Hide host share builder"
            className="text-gold/50 hover:text-gold p-0.5"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              value={guestName}
              onChange={(e) => onChangeGuest(e.target.value)}
              placeholder="Guest name (e.g. Imran Uncle & Family)"
              aria-label="Guest name for personalized invite"
              className="w-full rounded-xl pl-3 pr-7 py-2 text-sm font-sans text-cream placeholder:text-cream/35 focus:outline-none"
              style={{
                background: 'rgba(212, 175, 55, 0.06)',
                border: '1px solid rgba(212, 175, 55, 0.25)',
              }}
            />
            {guestName && (
              <button
                type="button"
                onClick={() => onChangeGuest('')}
                aria-label="Clear guest name"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gold/50 hover:text-gold p-0.5"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-2 rounded-xl text-[11px] font-sans font-medium flex items-center gap-1.5 flex-shrink-0 transition-colors"
            style={{
              background: copied ? 'rgba(16,185,129,0.16)' : 'rgba(212,175,55,0.14)',
              border: copied ? '1px solid rgba(110,231,183,0.45)' : '1px solid rgba(212,175,55,0.35)',
              color: copied ? '#6EE7B7' : '#F5E6A3',
            }}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl text-[11px] font-sans font-medium flex items-center gap-1.5 flex-shrink-0"
            style={{
              background: 'rgba(37,211,102,0.14)',
              border: '1px solid rgba(37,211,102,0.35)',
              color: '#6EE7B7',
            }}
          >
            <MessageCircle size={13} />
            <span>Send</span>
          </a>
        </div>

        <p className="mt-2 text-[10px] font-sans truncate text-cream/45" title={inviteUrl}>
          {inviteUrl}
        </p>
        <p className="mt-0.5 text-[9px] font-sans text-gold/55 leading-tight">
          Phone tip: Use Copy &amp; paste (or add a space after link in WhatsApp) and wait 1–2s for the preview card to load.
        </p>
      </div>
    </div>
  );
};

export default HostShareBar;
