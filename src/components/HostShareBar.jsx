import { useState } from 'react';
import { Copy, Check, MessageCircle, UserPlus, ChevronUp, ChevronDown, Calendar, X } from 'lucide-react';
import { wedding } from '../weddingConfig';
import { ALL_EVENT_IDS, getSelectedEvents, buildInviteUrl, sanitizeGuestName } from '../lib/events';
import { buildHostSharePayload, copyTextToClipboard } from '../lib/share';

const buildGuestInviteUrl = (guestName, selectedEventIds) => {
  if (typeof window === 'undefined') return '';
  return buildInviteUrl({
    origin: window.location.origin,
    pathname: window.location.pathname,
    guestName,
    selectedEventIds,
    allEventIds: ALL_EVENT_IDS,
  });
};

const isMobileShareCapable = () => {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false;
  if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return true;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
};

const HostShareBar = ({
  guestName,
  onChangeGuest,
  selectedEventIds = ALL_EVENT_IDS,
  onChangeEventIds,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const canShareCard = isMobileShareCapable();

  const selectedEvents = getSelectedEvents(selectedEventIds);
  const isAllSelected = selectedEvents.length === ALL_EVENT_IDS.length;
  const trimmed = sanitizeGuestName(guestName);
  const inviteUrl = buildGuestInviteUrl(trimmed, selectedEventIds);

  const sharePayload = buildHostSharePayload({
    inviteUrl,
    guestName: trimmed,
    selectedEvents,
    wedding,
  });
  const waUrl = `https://wa.me/?text=${encodeURIComponent(sharePayload)}`;

  const toggleEvent = (id) => {
    if (!onChangeEventIds) return;
    const exists = selectedEventIds.includes(id);
    if (exists) {
      // Keep at least one date/function selected so the invitation is never empty
      if (selectedEventIds.length === 1) return;
      onChangeEventIds(ALL_EVENT_IDS.filter((item) => item !== id && selectedEventIds.includes(item)));
    } else {
      onChangeEventIds(ALL_EVENT_IDS.filter((item) => item === id || selectedEventIds.includes(item)));
    }
  };

  const selectAll = () => {
    onChangeEventIds?.(ALL_EVENT_IDS);
  };

  const handleCopy = async () => {
    if (await copyTextToClipboard(sharePayload)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyLinkOnly = async () => {
    if (await copyTextToClipboard(inviteUrl)) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleShareCard = async () => {
    try {
      await navigator.share({ title: `${wedding.names} — Wedding Invitation`, url: inviteUrl });
    } catch (err) {
      if (err?.name !== 'AbortError') {
        await handleCopyLinkOnly();
      }
    }
  };

  if (collapsed) {
    return (
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[85]">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-sans uppercase tracking-[0.18em] text-gold shadow-xl"
          style={{
            background: 'rgba(18, 14, 6, 0.96)',
            border: '1px solid rgba(212, 175, 55, 0.42)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
          }}
        >
          <UserPlus size={13} />
          <span>Host Share ({selectedEvents.length}/{ALL_EVENT_IDS.length})</span>
          <ChevronDown size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[85] w-[calc(100%-1.5rem)] max-w-md">
      <div
        className="rounded-2xl p-3.5 shadow-2xl"
        style={{
          background: 'rgba(18, 14, 6, 0.97)',
          border: '1px solid rgba(212, 175, 55, 0.38)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.8)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-sans text-gold/85">
            <UserPlus size={12} />
            <span>Private Host Link Builder</span>
          </div>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Minimize host share builder"
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-sans text-gold/60 hover:text-gold px-1.5 py-0.5 rounded"
          >
            <span>Preview</span>
            <ChevronUp size={14} />
          </button>
        </div>

        {/* Guest Name + Copy + Send */}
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

        {/* Date / Function Selector */}
        <div className="mt-2.5 pt-2.5" style={{ borderTop: '1px solid rgba(212, 175, 55, 0.14)' }}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1 text-[9px] uppercase tracking-[0.2em] font-sans text-gold/70">
              <Calendar size={10} />
              <span>Select Dates / Functions</span>
            </span>
            {!isAllSelected && (
              <button
                type="button"
                onClick={selectAll}
                className="text-[9px] uppercase tracking-widest font-sans text-gold/80 hover:text-gold underline"
              >
                Select All
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {wedding.events.map((ev) => {
              const active = selectedEventIds.includes(ev.id);
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => toggleEvent(ev.id)}
                  aria-pressed={active}
                  className="px-2.5 py-1.5 rounded-lg text-left transition-all"
                  style={{
                    background: active ? 'rgba(212, 175, 55, 0.16)' : 'rgba(255, 255, 255, 0.02)',
                    border: active
                      ? '1px solid rgba(212, 175, 55, 0.5)'
                      : '1px solid rgba(212, 175, 55, 0.14)',
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-[10px] font-sans font-medium"
                      style={{ color: active ? '#F5E6A3' : 'rgba(250, 246, 238, 0.45)' }}
                    >
                      {ev.shortDate}
                    </span>
                    {active && <Check size={10} className="text-gold flex-shrink-0" />}
                  </div>
                  <p
                    className="text-[10px] font-sans truncate"
                    style={{ color: active ? 'rgba(250, 246, 238, 0.88)' : 'rgba(250, 246, 238, 0.38)' }}
                  >
                    {ev.shortLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="min-w-0 flex-1 text-[10px] font-sans truncate text-cream/45" title={inviteUrl}>
            {inviteUrl}
          </p>
          {canShareCard && (
            <button
              type="button"
              onClick={handleShareCard}
              className="text-[9px] uppercase tracking-wider font-sans text-gold/85 hover:text-gold flex-shrink-0 underline whitespace-nowrap"
            >
              Share Card
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyLinkOnly}
            className="text-[9px] uppercase tracking-wider font-sans text-gold/75 hover:text-gold flex-shrink-0 whitespace-nowrap"
          >
            {copiedLink ? 'Link Copied' : 'Copy Link'}
          </button>
        </div>
        <p className="mt-0.5 text-[9px] font-sans text-gold/55 leading-tight">
          Phone preview: Tap Copy &amp; wait 2–3s in WhatsApp before Send (or tap link end + Space in Send). On Jio data, switch network/Wi-Fi if workers.dev preview stalls.
        </p>
      </div>
    </div>
  );
};

export default HostShareBar;
