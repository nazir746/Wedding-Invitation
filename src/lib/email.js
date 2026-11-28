// EmailJS — sends the RSVP email straight from the browser. No backend, no
// storage. Your Gmail credentials live on EmailJS's servers (connected in
// their dashboard); the browser only holds a public key, so nothing secret
// ships in the bundle.
//
// Env vars come from .env.local (see .env.example):
//   VITE_EMAILJS_SERVICE_ID   -> EmailJS Dashboard -> Email Services
//   VITE_EMAILJS_TEMPLATE_ID  -> EmailJS Dashboard -> Email Templates
//   VITE_EMAILJS_PUBLIC_KEY   -> EmailJS Dashboard -> Account -> API Keys
//
// The EmailJS template should use these variables:
//   {{from_name}}  {{attendance}}  {{wishes}}  {{created_at}}  {{to_name}}
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_khgode4';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ytbtgkh';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Pmu2M5oKU8bLLFS1l';

let initialized = false;

// Send the RSVP details to your inbox via EmailJS (no backend, no storage).
// Returns { data, error } — error carries a .status/.text when the API rejects.
export const submitRsvp = async (payload) => {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    return { data: null, error: new Error('EmailJS not configured') };
  }

  try {
    const { default: emailjs } = await import('@emailjs/browser');

    // Browser-side rate limiting (EmailJS built-in): at most one send per 5s per
    // browser. Lazy-loaded so @emailjs/browser stays off the critical initial bundle.
    if (!initialized) {
      emailjs.init({
        publicKey: PUBLIC_KEY,
        limitRate: { id: 'wedding-rsvp', throttle: 5000 },
      });
      initialized = true;
    }

    const guestCount = Number(payload.guests) > 1 ? `${payload.guests} Guests` : '1 Guest';
    const eventText = payload.events ? ` — ${payload.events}` : '';
    const attendanceLabel =
      payload.attendance === 'attending'
        ? `InshaAllah attending${eventText} (${guestCount})`
        : 'Regretfully declining';

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: 'naziraman7@gmail.com',
        to_name: 'Nazir & Aliya',
        from_name: payload.name,
        name: payload.name,
        attendance: attendanceLabel,
        wishes: payload.wishes ?? '',
        created_at: new Date().toLocaleString('en-GB', {
          day: 'numeric',
          month: 'long',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      PUBLIC_KEY,
    );

    return { data: response, error: null };
  } catch (err) {
    return { data: null, error: err };
  }
};
