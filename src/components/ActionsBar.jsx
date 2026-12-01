import { useState } from 'react';
import { CalendarPlus, MapPin, Share2, MessageCircle, Check, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { wedding } from '../weddingConfig';
import { buildActionSharePayload, copyTextToClipboard } from '../lib/share';

const toCalendarUTC = (iso, offsetHours = 0) => {
  const d = new Date(new Date(iso).getTime() + offsetHours * 3600 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}00Z`;
};

const getCleanShareUrl = () => {
  if (typeof window === 'undefined') return '';
  return new URL('/', window.location.origin).toString();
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

const ActionsBar = () => {
  const [copied, setCopied] = useState(false);

  const meetupStart = toCalendarUTC(wedding.meetupDateISO);
  const meetupEnd = toCalendarUTC(wedding.meetupDateISO, wedding.meetupDurationHours);
  const nikkahStart = toCalendarUTC(wedding.nikkahDateISO);
  const nikkahEnd = toCalendarUTC(wedding.nikkahDateISO, wedding.durationHours);
  const walimahStart = toCalendarUTC(wedding.walimahDateISO);
  const walimahEnd = toCalendarUTC(wedding.walimahDateISO, wedding.walimahDurationHours);

  const title = encodeURIComponent(`${wedding.names} — Wedding Celebration`);
  const details = encodeURIComponent(
    `Join us to celebrate the wedding of ${wedding.names}.\nTea Party & Friends Meetup: Fri 4 Dec (After Isha · 8:30 PM, At Home)\nNikkah: Sat 5 Dec (After Dhur · 1:30 PM)\nWalima: Sun 6 Dec (10:00 AM)\n${wedding.hashtag}`
  );
  const location = encodeURIComponent(`${wedding.venue}, ${wedding.address}`);
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${nikkahStart}/${nikkahEnd}&details=${details}&location=${location}`;

  const handleDownloadIcs = () => {
    const dtStamp = toCalendarUTC(wedding.nikkahDateISO);
    const content = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nazir & Aliya//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      'UID:meetup-20261204@nazir-and-aliya',
      `DTSTAMP:${dtStamp}`,
      `SUMMARY:${wedding.names} — Tea Party & Friends Meetup`,
      `DTSTART:${meetupStart}`,
      `DTEND:${meetupEnd}`,
      `LOCATION:${wedding.venue}, ${wedding.address}`,
      `DESCRIPTION:Tea Party & Friends Meetup (After Isha · 8:30 PM) · ${wedding.hashtag}`,
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:nikkah-20261205@nazir-and-aliya',
      `DTSTAMP:${dtStamp}`,
      `SUMMARY:${wedding.names} — Nikkah Ceremony`,
      `DTSTART:${nikkahStart}`,
      `DTEND:${nikkahEnd}`,
      `LOCATION:${wedding.venue}, ${wedding.address}`,
      `DESCRIPTION:Nikkah Ceremony (After Dhur · 1:30 PM) · ${wedding.hashtag}`,
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:walima-20261206@nazir-and-aliya',
      `DTSTAMP:${dtStamp}`,
      `SUMMARY:${wedding.names} — Walima Reception`,
      `DTSTART:${walimahStart}`,
      `DTEND:${walimahEnd}`,
      `LOCATION:${wedding.venue}, ${wedding.address}`,
      `DESCRIPTION:Walima Reception (10:00 AM) · ${wedding.hashtag}`,
      'END:VEVENT',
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

  const shareText = `*Wedding Invitation: ${wedding.names}*\n*Date:* ${wedding.displayDate}\n*Location:* ${wedding.locationShort}`;
  const getActionPayload = (url) => buildActionSharePayload({ shareUrl: url, shareText });

  const handleShare = async () => {
    const shareUrl = getCleanShareUrl();
    if (navigator.share) {
      try { await navigator.share({ title: wedding.names, text: shareText, url: shareUrl }); }
      catch { /* user cancelled */ }
    } else if (await copyTextToClipboard(getActionPayload(shareUrl))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const waUrl = `https://wa.me/?text=${encodeURIComponent(getActionPayload(getCleanShareUrl()))}`;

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
