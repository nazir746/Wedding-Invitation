import { useState } from 'react';
import { CalendarPlus, MapPin, Share2, MessageCircle, Check, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { wedding } from '../weddingConfig';
import { ALL_EVENT_IDS, buildInviteUrl } from '../lib/events';
import {
  buildActionShareMessage,
  buildActionSharePayload,
  copyTextToClipboard,
} from '../lib/share';

const toCalendarUTC = (iso, offsetHours = 0) => {
  const d = new Date(new Date(iso).getTime() + offsetHours * 3600 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}00Z`;
};

const getCleanShareUrl = (selectedEvents) => {
  if (typeof window === 'undefined') return '';
  return buildInviteUrl({
    origin: window.location.origin,
    pathname: window.location.pathname,
    guestName: '',
    selectedEventIds: selectedEvents.map((e) => e.id),
    allEventIds: ALL_EVENT_IDS,
  });
};

const ActionBtn = ({ href, onClick, icon: Icon, label, isState }) => {
  const base = (
    <div className="action-btn rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
      style={{ borderRadius: '16px' }}>
      <div className="w-9 h-9 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.18)' }}>
        <Icon size={16} style={{ color: isState ? '#6EE7B7' : '#D4AF37' }} />
      </div>
      <span className="text-[9px] uppercase tracking-widest font-sans" style={{ color: 'rgba(250,246,238,0.68)', letterSpacing: '0.15em' }}>
        {label}
      </span>
    </div>
  );

  if (href) return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer"
      whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
      {base}
    </motion.a>
  );

  return (
    <motion.button type="button" onClick={onClick}
      whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
      {base}
    </motion.button>
  );
};

const ActionsBar = ({ selectedEvents }) => {
  const [copied, setCopied] = useState(false);
  const events = selectedEvents?.length ? selectedEvents : wedding.events;
  const primaryEvent = events.find((e) => e.id === 'nikkah') || events[0];

  const gcalStart = toCalendarUTC(primaryEvent.dateISO);
  const gcalEnd = toCalendarUTC(primaryEvent.dateISO, primaryEvent.durationHours);
  const title = encodeURIComponent(
    events.length === 1
      ? `${wedding.names} — ${primaryEvent.title}`
      : `${wedding.names} — Wedding Celebration`
  );
  const detailsLines = events.map(
    (ev) => `${ev.title}: ${ev.dayLabel} (${ev.time} · ${ev.venueShort})`
  );
  const details = encodeURIComponent(
    `Join us to celebrate the wedding of ${wedding.names}.\n${detailsLines.join('\n')}\n${wedding.hashtag}`
  );
  const location = encodeURIComponent(`${wedding.venue}, ${wedding.address}`);
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${gcalStart}/${gcalEnd}&details=${details}&location=${location}`;

  const handleDownloadIcs = () => {
    const dtStamp = toCalendarUTC(primaryEvent.dateISO);
    const content = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      `PRODID:-//${wedding.names}//Wedding Invitation//EN`,
      ...events.flatMap((ev) => {
        const compactDate = ev.dateISO.slice(0, 10).replace(/-/g, '');
        return [
          'BEGIN:VEVENT',
          `UID:${ev.id}-${compactDate}@nazir-and-aliya`,
          `DTSTAMP:${dtStamp}`,
          `SUMMARY:${wedding.names} — ${ev.title}`,
          `DTSTART:${toCalendarUTC(ev.dateISO)}`,
          `DTEND:${toCalendarUTC(ev.dateISO, ev.durationHours)}`,
          `LOCATION:${wedding.venue}, ${wedding.address}`,
          `DESCRIPTION:${ev.title} (${ev.time}) · ${wedding.hashtag}`,
          'END:VEVENT',
        ];
      }),
      'END:VCALENDAR',
    ].join('\r\n');

    const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${wedding.names}-wedding.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const shareText = buildActionShareMessage({ selectedEvents: events, wedding });
  const getActionPayload = (url) => buildActionSharePayload({ shareUrl: url, shareText });

  const handleShare = async () => {
    const shareUrl = getCleanShareUrl(events);
    if (navigator.share) {
      try { await navigator.share({ title: wedding.names, text: shareText, url: shareUrl }); }
      catch { /* user cancelled */ }
    } else if (await copyTextToClipboard(getActionPayload(shareUrl))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const waUrl = `https://wa.me/?text=${encodeURIComponent(getActionPayload(getCleanShareUrl(events)))}`;

  return (
    <div className="mb-10">
      <div className="grid grid-cols-2 gap-3">
        <ActionBtn href={gcalUrl} icon={CalendarPlus} label="Google Calendar" />
        <ActionBtn href={wedding.mapsDirectionsUrl} icon={MapPin} label="Get Directions" />
        <ActionBtn onClick={handleShare} icon={copied ? Check : Share2} label={copied ? 'Link Copied!' : 'Share Invite'} isState={copied} />
        <ActionBtn onClick={handleDownloadIcs} icon={Download} label="Apple / Outlook Cal" />
      </div>

      <motion.a
        href={waUrl} target="_blank" rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        className="mt-3 flex items-center justify-center gap-2 py-3 rounded-2xl text-[10px] uppercase tracking-widest font-sans transition-all"
        style={{
          background: 'rgba(37,211,102,0.06)',
          border: '1px solid rgba(37,211,102,0.18)',
          color: 'rgba(37,211,102,0.82)',
        }}
      >
        <MessageCircle size={13} />
        Share on WhatsApp
      </motion.a>
    </div>
  );
};

export default ActionsBar;
