// ═══════════════════════════════════════════════════════════════
//  WEDDING CONFIG
// ═══════════════════════════════════════════════════════════════

import { decodeInviteToken, parseEventsCsv, sanitizeGuestName } from './lib/inviteToken.js';

const searchParams =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const pathname =
  typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '').toLowerCase() : '';

const inviteParamRaw = searchParams?.get('i')?.trim() || null;
const guestParamFallback = sanitizeGuestName(searchParams?.get('guest') || '') || null;
const eventsParamRaw = searchParams?.get('events')?.trim() || null;
const isHostMode =
  /^\/nazirhost(?:\.html|\/index\.html)?$/i.test(pathname) || (searchParams?.has('host') ?? false);

const EVENTS = [
  {
    id: 'meetup',
    shortLabel: 'Tea Party',
    title: 'Tea Party & Friends Meetup',
    dayLabel: 'Friday, 4 December',
    shortDate: '4 Dec',
    dayNum: '4',
    monthShort: 'Dec',
    time: 'After Isha · 8:30 PM',
    year: '2026',
    dateISO: '2026-12-04T20:30:00+05:30',
    durationHours: 3,
    venueShort: 'At Home',
    desc: 'Warm evening gathering at home',
  },
  {
    id: 'nikkah',
    shortLabel: 'Nikkah',
    title: 'Nikkah Ceremony',
    dayLabel: 'Saturday, 5 December',
    shortDate: '5 Dec',
    dayNum: '5',
    monthShort: 'Dec',
    time: 'After Dhur · 1:30 PM',
    year: '2026',
    dateISO: '2026-12-05T13:30:00+05:30',
    durationHours: 4,
    venueShort: 'At Home',
    desc: 'The sacred union',
  },
  {
    id: 'walima',
    shortLabel: 'Walima',
    title: 'Walima Reception',
    dayLabel: 'Sunday, 6 December',
    shortDate: '6 Dec',
    dayNum: '6',
    monthShort: 'Dec',
    time: '10:00 AM',
    year: '2026',
    dateISO: '2026-12-06T10:00:00+05:30',
    durationHours: 4,
    venueShort: 'At Home',
    desc: 'Festive feast & celebrations',
  },
];

const ALL_EVENT_IDS = EVENTS.map((e) => e.id);

const decodedInvite = decodeInviteToken(inviteParamRaw, ALL_EVENT_IDS);
const guestParam = decodedInvite ? decodedInvite.guest : guestParamFallback;
const initialEventIds = decodedInvite
  ? decodedInvite.eventIds
  : parseEventsCsv(eventsParamRaw, ALL_EVENT_IDS);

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

  // ── Schedule & Canonical Events ──
  events: EVENTS,
  schedule: EVENTS.map((ev) => ({
    id: ev.id,
    date: ev.shortDate,
    time: ev.time,
    event: ev.title,
    desc: ev.desc,
  })),
  selectedEventIds: initialEventIds,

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
