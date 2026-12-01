// ═══════════════════════════════════════════════════════════════
//  WEDDING CONFIG
// ═══════════════════════════════════════════════════════════════

import { sanitizeGuestName } from './lib/share.js';

const searchParams =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const pathname =
  typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '').toLowerCase() : '';

const guestParam = sanitizeGuestName(searchParams?.get('guest') || '') || null;
const isHostMode =
  /^\/nazirhost(?:\.html|\/index\.html)?$/i.test(pathname) || (searchParams?.has('host') ?? false);

export const wedding = {
  // ── Couple ──
  groom: 'Nazir',
  bride: 'Aliya',
  names: 'Nazir & Aliya',
  monogram: 'N&A',

  // ── Parents ──
  groomFather: 'Imran Shafi Khanushiya',
  groomMother: 'Mumtaz Imran Khanushiya',
  brideFather: 'Abdul Salam Ibrahim Dhapa',
  brideMother: 'Nasim Abdul Salam Dhapa',

  // ── Events (IST +05:30 so countdown & calendar are accurate worldwide) ──
  meetupDateISO: '2026-12-04T20:30:00+05:30',
  nikkahDateISO: '2026-12-05T13:30:00+05:30',
  walimahDateISO: '2026-12-06T10:00:00+05:30',

  // Countdown targets the Nikkah ceremony
  dateISO: '2026-12-05T13:30:00+05:30',
  displayDate: '4th, 5th & 6th December 2026',
  displayTime: 'After Dhur · 1:30 PM',
  meetupDurationHours: 3,
  durationHours: 4,
  walimahDurationHours: 4,

  // ── Venue & Contact ──
  venue: 'At Home',
  locationShort: 'Himmatnagar, Gujarat',
  address: 'Aman House, Opposite Ammar Bin Yasin Masjid, Ilol Talav, Himmatnagar, Sabarkantha, Gujarat',
  contactPhone: '9979039558',
  contactPhoneHref: 'tel:+919979039558',
  // Embed URL — exact coordinates: 23.6498716, 72.893228
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=23.6498716,72.893228&t=&z=17&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=23.6498716,72.893228',

  // ── Music ──
  musicUrl: '/shukran_allah_remix.mp3',

  // ── Social ──
  hashtag: '#NazirAndAliya',

  // ── Schedule ──
  schedule: [
    { date: '4 Dec', time: 'After Isha · 8:30 PM', event: 'Tea Party & Friends Meetup', desc: 'Warm evening gathering at home' },
    { date: '5 Dec', time: 'After Dhur · 1:30 PM', event: 'Nikkah Ceremony', desc: 'The sacred union' },
    { date: '6 Dec', time: '10:00 AM', event: 'Walima Reception', desc: 'Festive feast & celebrations' },
  ],

  // ── Gallery ──
  gallery: [],

  // ── Guest ──
  guest: guestParam,
  isHostMode,

  // ── Quranic Quote ──
  quote:
    'And among His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
  quoteRef: '— Surah Ar-Rum [30:21]',
};
