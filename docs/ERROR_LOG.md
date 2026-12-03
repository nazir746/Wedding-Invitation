# Error & Performance Log

## 2026-11-28 — Initial Load Delay, Open Delay & Transition Black Screen

### Symptoms
1. Noticeable delay on initial page load and ~2.3s delay after tapping the envelope to reveal the invitation.
2. When initially testing `React.lazy` splitting + crossfade `opacity: 0` transition, opening the envelope briefly showed a solid black screen while the lazy chunk resolved and layers crossfaded.

### Root Causes Identified
1. **Render-blocking Google Fonts CSS `@import`** (`src/index.css:1`):
   - `@import url('https://fonts.googleapis.com/...')` created a sequential waterfall (`HTML -> JS -> CSS -> Google Fonts CSS -> woff2`) and blocked CSSOM/rendering, while requesting unused `Cinzel` and unused font weights.
2. **Oversized & Competing Assets**:
   - `public/assets/bismillah.png` was `985,246 B` (`916x851` PNG for a `260px` container) and preloaded with `fetchpriority="high"` in `index.html`, competing with JS/CSS before the envelope mounted.
   - `public/assets/seal.png` was `692,292 B` (`1024x1024` JPEG saved as `.png`) loaded as the favicon.
   - `src/components/AudioToggle.jsx` used `preload="auto"` on `/shukran_allah_remix.mp3` (`358,608 B`) and initialized `isPlaying` to `true`, stealing initial load bandwidth and flashing state on autoplay block.
3. **Artificial Animation & Timer Delays**:
   - `src/components/EnvelopeOverlay.jsx`: `1.2s` container intro, `0.5s` delay + `0.8s` seal animation (`1.3s`), `1.0s` delay + `1.0s` `"Tap to Open"` fade (`2.0s`), and `setTimeout(onReveal, 900)` on tap.
   - `src/App.jsx` & hero content: `1.0s` overlay exit + `1.0s` content fade-in + `0.4s` delayed `1.0s` hero fade-in (`~2.3s+` total delay).
   - `src/components/BismillahCalligraphy.jsx`: Always initialized `loaded = false` with a spinner and `duration-700` fade even when cached.
   - `src/components/Countdown.jsx`: Initialized state to `null` (`00:00:00:00` flash before `useEffect`).
4. **Transition Black Screen Cause**:
   - Wrapping post-reveal UI in `React.lazy` + `<Suspense fallback={<div className="min-h-dvh bg-midnight" />}>` alongside `initial={{ opacity: 0 }}` on the revealed wrapper and fading out `EnvelopeOverlay` caused a solid black fallback/dip during reveal.

### Root-Cause Fix Applied
- Moved Google Fonts to `index.html` using non-blocking `<link rel="preload" as="style" ... onload="...">` + `<noscript>` fallback, trimmed to used weights of `Cormorant Garamond` and `Inter`.
- Added `scripts/optimize-assets.mjs` (`sharp`) and compressed `public/assets/bismillah.png` (`985,246 B -> 109,068 B`, `520x483` PNG) and `public/assets/seal.png` (`692,292 B JPEG -> 24,652 B` true `180x180` PNG).
- Moved `@emailjs/browser` to lazy `import('@emailjs/browser')` inside `submitRsvp()` (`src/lib/email.js`) so it stays off the initial bundle without causing any UI suspension.
- Kept `src/components/InvitationContent.jsx` statically imported and rendered synchronously at `opacity: 1` underneath the exiting `EnvelopeOverlay` (`src/App.jsx`), eliminating any `Suspense` black fallback or crossfade dip.
- Added `src/lib/preload.js` (`preloadBismillah` / `isBismillahReady`) to pre-fetch and off-thread decode `/assets/bismillah.png` in idle time right after the envelope mounts.
- Removed intro delays (`0.5s` seal, `1.0s` hint text), shortened open timer (`900ms -> 140ms`) and exit fade (`1.0s -> 0.22s`), initialized `Countdown` synchronously, mounted `ScrollProgress` only after reveal, and changed `<audio>` to `preload="none"` with `isPlaying` initialized to `false`.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`dist/assets/index-De0yZBSe.js` `379.05 kB`, `dist/assets/es-DaAWlbeh.js` `3.49 kB` EmailJS chunk, `dist/assets/index-CcJ4WfaN.css` `20.11 kB`).
- Headless Chrome CDP verification (`http://localhost:5173/`): `0` runtime/console errors, instant envelope render with zero delay on seal/hint, immediate synchronous hero mount (`h1Opacity: "1"`) with zero black screen gap during reveal.


---

## 2026-11-28 — Full Audit Fixes, Flower Shower Enhancement, Map & Audio/Typography Polish

### Issues & Gaps Resolved
1. **Serif Font Fallback (`Times New Roman`)** (`tailwind.config.js`):
   - `fontFamily.serif` referenced unloaded `Playfair Display`; updated to `['"Cormorant Garamond"', 'Georgia', 'serif']` and removed dead `/assets/pattern.png` & `/assets/archway.png` entries.
2. **Missing IST Timezone & Single-Event Calendar + StrictMode Blob Revocation** (`src/weddingConfig.js`, `src/components/ActionsBar.jsx`):
   - Added explicit `+05:30` IST offsets to `nikkahDateISO`, `walimahDateISO`, and `dateISO`.
   - Converted Google Calendar & `.ics` timestamps to exact UTC (`20261205T110000Z`, `20261206T043000Z`), included both Nikkah & Walima `VEVENT`s in `.ics` with `UID`/`DTSTAMP`, created/revoked the `.ics` `Blob` URL safely on click (avoiding React 19 `StrictMode` premature `URL.revokeObjectURL` failure), and stripped `?guest=` from shared URLs.
3. **RSVP Silent Failure & Unused Anti-Bot Timer** (`src/components/RSVPForm.jsx`, `src/lib/email.js`):
   - Wired real error handling (`setError(...)` including 429 rate-limit notice) instead of showing success when EmailJS fails, added `startedAtRef` min-time check alongside honeypot, and added Events Attending (`Both Events`, `Nikkah Only`, `Walima Only`) and Guest Count (`1–6+`) selectors formatted into the existing `attendance` EmailJS field.
4. **Flower Shower Layering, Safari SVG Safety & Interactive Bloom** (`src/components/FlowerShower.jsx`, `src/App.jsx`, `src/index.css`):
   - Replaced cross-SVG `url(#id)` references and 3D `rotateX` keyframes with self-contained SVG fills and 2D GPU-composited `translate3d/rotate/scaleX` keyframes; split into backdrop (`z-[5]`) + soft foreground (`z-[25]`) petals, added a floating toggle pill above `AudioToggle`, and added tap-to-bloom 7-petal bursts on non-control areas of the invitation.
5. **Map, Venue & Audio Contrast Polish** (`src/components/BentoGrid.jsx`, `src/components/AudioToggle.jsx`, `src/components/EnvelopeOverlay.jsx`):
   - Added `Copy Address` button, uniform `p-4 sm:p-6` padding, dark-gold framed map container, and `wedding.locationShort` config lookup in `BentoGrid`.
   - Switched `AudioToggle` to `bg-[#120E06]/95` (removing `backdrop-blur-md` for iOS Safari stability and high contrast over the light map) and added `visibilitychange` auto-pause/resume.
   - Added personalized `For {wedding.guest}` greeting on the sealed envelope letter in `EnvelopeOverlay`.
6. **Dead CSS Cleanup** (`src/index.css`):
   - Removed unused `.islamic-overlay`, `.aurora-blob`, `.gold-divider`, and `@keyframes spin-gold`.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`dist/assets/index-kpcarY4u.js` `390.24 kB`, `dist/assets/es-DaAWlbeh.js` `3.49 kB`, `dist/assets/index-DLhxTu9W.css` `21.48 kB`).
- Headless Chrome audit (`http://localhost:5173/?guest=Test%20Guest`): `0` console/runtime errors, `horizOverflow: false`, `bentoFontFamily: "\"Cormorant Garamond\", Georgia, serif"`, `audioBackdropFilter: "none"`, `petalCount: 18`, `BURST PETALS ON TAP: 7`, `icsEventCount: 2` (`790` bytes, both UTC `DTSTART`s verified), `gcalHasUTC: true`, `waLeaksGuestParam: false`, `hasCopyAddress: true`, `rsvpEventBtns: 3`, `rsvpGuestBtns: 6`.


---

## 2026-11-28 — Second-Pass Audit Fixes (360px Mobile, SVG IDs, Tap Targets, Desktop Gutters & Legacy RSVP)

### Issues Resolved
1. **Floating Buttons Overlapping Hero Time on `360px` Mobile** (`src/components/FlowerShower.jsx`, `src/components/AudioToggle.jsx`):
   - Replaced vertical stacking (`bottom-[4.75rem] right-5`) with a compact side-by-side bottom-right dock (`right-[3.5rem]` and `right-3` at `bottom-[calc(0.75rem+env(safe-area-inset-bottom))]`), keeping Hero Date Card times unobstructed.
2. **Envelope Inner Date Peeking Around Seal (`360px`)** (`src/components/EnvelopeOverlay.jsx`):
   - Concealed `.envelope-letter` inner typography (`opacity-0` + `aria-hidden`) until `isRevealing` triggers, eliminating glyph specks peeking around the `96px` wax seal on narrow screens.
3. **Duplicate SVG Gradient IDs (`dg1`, `dg2`)** (`src/components/OrnamentDivider.jsx`):
   - Switched to React `useId()` so multiple `OrnamentDivider` instances never collide on gradient IDs.
4. **Small Mobile Touch Targets on Venue Card** (`src/components/BentoGrid.jsx`):
   - Enlarged `Copy Address` and `Get Directions` buttons to `min-h-[44px]` comfortable tap targets.
5. **Legacy `localStorage` RSVP Draft Migration** (`src/components/RSVPForm.jsx`):
   - Normalized legacy `'Both Events'` drafts to `'Nikkah & Walima'` and validated guest count and attendance values on mount.
6. **Desktop Framing & Multi-Phase Countdown** (`src/App.jsx`, `src/components/Countdown.jsx`, `src/components/InvitationContent.jsx`):
   - Added subtle radial ambient backdrop and archival hairline framing (`md:border-x md:border-gold/10`) on desktop side gutters.
   - Extended `Countdown` with distinct phases for Nikkah celebrations underway, Walima Reception today, and post-Walima thank-you.
7. **Duplicate Root Audio Removed** (`shukran_allah_remix.mp3`):
   - Verified identical SHA-256 hash (`16C4AE1F1929069D3565DC9FB3AF359F8B8BB0E45A1261513EF35803085478D1`) with `public/shukran_allah_remix.mp3` and removed the redundant root copy via `git rm`.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`dist/assets/index-Bt-Iac3D.js` `397.12 kB`, `dist/assets/es-DaAWlbeh.js` `3.49 kB`, `dist/assets/index-qEXTpjEx.css` `21.55 kB`).
- Headless Chrome (`1262x704` desktop + `360x740` mobile): `0` console/network errors, `duplicateIds: []`, `smallTargets: []`, `legacyNormalized: "true"`, `horizOverflow: false`.


---

## 2026-12-01 — WhatsApp Envelope Preview, Copy/Send Share Parity & Route Hardening

### Root Causes Identified
1. **Preview Thumbnail & Metadata Alignment (`index.html`, `public/wa-preview.jpg`)**:
   - `public/wa-preview.jpg` held the `600x315` progressive (`isProgressive: true`) seal image instead of the baseline (`progressive: false`) `600x600` black damask envelope & wax-seal artwork.
   - `index.html` declared `og:image:height="315"`, lacked `<link rel="canonical">` and `<link rel="image_src">`, and used `property="twitter:..."` instead of `name="twitter:..."`.
2. **Copy vs Direct Send Mismatch (`src/components/HostShareBar.jsx`, `src/components/ActionsBar.jsx`)**:
   - `HostShareBar` `Copy` copied only `inviteUrl` while `Send` sent `${inviteUrl}\n\n${message}`.
   - `ActionsBar` clipboard fallback placed the URL at the bottom (`${shareText}\n${shareUrl}`) instead of line 1 (`${shareUrl}\n\n${shareText}`).
3. **Host Route `.html` & Guest Name Edge Cases (`src/weddingConfig.js`, `src/components/EnvelopeOverlay.jsx`, `src/components/InvitationContent.jsx`)**:
   - `isHostMode` did not match static fallback paths `/nazirhost.html` or `/nazirhost/index.html`, and control chars / long guest names lacked sanitization & wrapping guards.

### Fixes Applied
- Updated `scripts/optimize-assets.mjs` (`buildWaPreviewJpg`) to generate `public/wa-preview.jpg` (`51,407 B`, `600x600`, `progressive=false`) from `3d9aec8:public/assets/seal.png` and aligned `index.html` OG, `canonical`, `image_src`, and Twitter tags.
- Added `src/lib/share.js` (`sanitizeGuestName`, `copyTextToClipboard`, `buildHostSharePayload`, `buildActionSharePayload`) and wired `HostShareBar.jsx` & `ActionsBar.jsx` so both Copy and WhatsApp Send emit identical URL-first payloads.
- Updated `weddingConfig.js` (`/nazirhost.html` / `/nazirhost/index.html` + `sanitizeGuestName`) and added `break-words` / `truncate` wrapping guards on `EnvelopeOverlay.jsx` & `InvitationContent.jsx`.


---

## 2026-12-03 — Date / Function Selector & Structured WhatsApp Invitation Message

### Root Causes / Gaps Identified
1. **No Date / Event Filtering in Host Link Builder (`src/components/HostShareBar.jsx`, `src/weddingConfig.js`)**:
   - `/nazirhost` only allowed setting `?guest=...` and always displayed/shared all three events (`4 Dec`, `5 Dec`, `6 Dec`).
   - `InvitationContent.jsx`, `EnvelopeOverlay.jsx`, `Countdown.jsx`, `BentoGrid.jsx`, and `ActionsBar.jsx` read hardcoded event arrays or static date strings instead of filtering by selected events.
2. **Minimal WhatsApp Share Message (`src/lib/share.js`, `src/components/ActionsBar.jsx`)**:
   - `buildHostSharePayload` and `buildActionShareMessage` emitted only `Nazir & Aliya`, `displayDate`, and `locationShort`, omitting per-event dates/times, warm invitation phrasing, venue address, contact number, and a link-open prompt.

### Fixes Applied
- Added `src/lib/inviteToken.js` and `src/lib/events.js` to encode/decode compact `?i=` invite tokens (guest name + selected events bitmask) and strip `/nazirhost` paths, with fallback support for legacy `?guest=` and `?events=` parameters.
- Centralized canonical `EVENTS` (`meetup`, `nikkah`, `walima`) in `src/weddingConfig.js` and wired `hostEventIds` state in `src/App.jsx`.
- Added the **Select Dates / Functions** selector (`4 Dec · Tea Party`, `5 Dec · Nikkah`, `6 Dec · Walima`), `Select All` button, and `Preview` collapse pill in `src/components/HostShareBar.jsx`.
- Updated `src/components/EnvelopeOverlay.jsx`, `src/components/InvitationContent.jsx`, `src/lib/countdown.js`, `src/components/Countdown.jsx`, `src/components/BentoGrid.jsx`, and `src/components/ActionsBar.jsx` to render, count down to, export (`.ics` / Google Calendar), and share only the selected dates.
- Upgraded `src/lib/share.js` (`buildHostSharePayload`, `buildActionShareMessage`) so both `Copy` and WhatsApp `Send` share an identical URL-first, warm, formatted invitation listing the selected event dates/times, full venue address, contact (`+91 9979039558`), and tap-link call to action.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`vite build`, `dist/assets/index-CXegD8WF.js` `395.54 kB`, `dist/assets/index-DA9Bbn7P.css` `22.37 kB`).
- Unit tests (`test_wedding_unit.mjs`): passed (`ALL UNIT TESTS PASSED`).
- Headless Chrome E2E (`test_wedding_e2e.py`): passed across `/nazirhost` (`360x740` mobile), `?i=` guest view (`1280x800` desktop), and root `/` (`360x740` mobile) with `0` console/page errors and `0` horizontal overflow.


---

## 2026-12-03 — Phone WhatsApp Preview Failure & Lag Investigation + Sharing UX Fixes

### Root Causes Identified
1. **Carrier Routing Drop on `172.67.175.121` (Jio Cellular India)**:
   - Because WhatsApp link previews are fetched directly by the sender's phone over cellular data, DNS resolving `wedding-invitation.nazir-and-aliya.workers.dev` to `172.67.175.121` (timed out at `21.03s`, `TcpTestSucceeded: False` on Jio) caused mobile preview fetches to time out or stall even when `104.21.17.107` returned `200 OK`.
2. **`wa.me/?text=` Deep-Link Prefill Does Not Trigger Auto-Preview**:
   - Clicking `Send` (`https://wa.me/?text=...`) populates the WhatsApp composer without triggering input/paste URL-preview detection until the user edits the URL and waits.
3. **Secondary OG & Payload Boundary Friction (`index.html`, `src/lib/share.js`, `src/components/HostShareBar.jsx`)**:
   - Hardcoded root `<meta property="og:url">` and `<meta name="twitter:url">` in `index.html` differed from shared `?i=` URLs.
   - `${inviteUrl}\n\n${message}` placed `\n\n` immediately after `?i=` with no trailing space, and `HostShareBar` lacked a quick URL-only `Copy Link` / mobile `Share Card` (`navigator.share({ title, url })`) control.

### Fixes Applied
- Reordered `og:title`, `og:description`, and `og:image` first in `index.html` and removed static root-only `og:url` and `twitter:url` tags.
- Updated `buildHostSharePayload` and `buildActionSharePayload` in `src/lib/share.js` to append a trailing space after the URL on line 1 (`${inviteUrl} \n\n...`).
- Added `Copy Link` and touch-mobile `Share Card` (`navigator.share` URL-only share) plus clear Jio/wait-time guidance in `src/components/HostShareBar.jsx`.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`vite build`, `dist/index.html` `4.28 kB`, `dist/assets/index-DU1NnxVm.js` `396.52 kB`, `dist/assets/index-DYzQxGXY.css` `22.40 kB`).
- Unit tests (`test_wedding_unit.mjs`): passed (`ALL UNIT TESTS PASSED`).
- Headless Chrome E2E (`test_wedding_e2e.py`): passed across `360x740` mobile (including touch `Share Card`), `1280x800` desktop, and root `/` (`0` errors, `0` horizontal overflow).
