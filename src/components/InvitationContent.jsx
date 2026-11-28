import { motion } from 'framer-motion';
import Countdown from './Countdown';
import BentoGrid from './BentoGrid';
import RSVPForm from './RSVPForm';
import OrnamentDivider from './OrnamentDivider';
import ActionsBar from './ActionsBar';
import GiftSection from './GiftSection';
import BismillahCalligraphy from './BismillahCalligraphy';
import ParentsSection from './ParentsSection';
import RoyalHeroFrame from './RoyalHeroFrame';
import { wedding } from '../weddingConfig';

const HERO_EVENTS = [
  {
    label: 'Tea Party · Friends Meetup',
    date: 'Friday, 4 December',
    timeTop: 'After Isha',
    timeSub: '8:30 PM · Home',
  },
  {
    label: 'Nikkah Ceremony',
    date: 'Saturday, 5 December',
    timeTop: 'After Dhur',
    timeSub: '1:30 PM · 2026',
  },
  {
    label: 'Walima Reception',
    date: 'Sunday, 6 December',
    timeTop: '10:00 AM',
    timeSub: '2026',
  },
];

const InvitationContent = ({ guestOverride }) => {
  const displayGuest = (guestOverride ?? wedding.guest)?.trim() || null;

  return (
  <>
    {/* ── HERO ── */}
    <section className="relative pt-14 pb-16 px-3 sm:px-6 flex flex-col items-center text-center overflow-hidden">

      {/* Top radial glow — no grey overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[420px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 55% at 50% 5%, rgba(212,175,55,0.13) 0%, transparent 75%)',
          zIndex: 0,
        }} />

      {/* Islamic Mihrab Arch & Hanging Gold Lanterns */}
      <RoyalHeroFrame />

      {/* Bismillah Calligraphy */}
      <BismillahCalligraphy />

      {/* Gold ornament divider line */}
      <motion.div
        initial={false}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="w-48 h-px mb-6 mt-1 z-20"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)' }}
      />

      <motion.div
        initial={{ y: 8, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="relative z-20 flex flex-col items-center w-full"
      >
        {/* Tag line */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-5">
          <div className="h-px w-5 sm:w-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6))' }} />
          <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.22em] sm:tracking-[0.38em] font-sans whitespace-nowrap" style={{ color: 'rgba(212,175,55,0.65)' }}>
            Together with their families
          </span>
          <div className="h-px w-5 sm:w-8" style={{ background: 'linear-gradient(-90deg, transparent, rgba(212,175,55,0.6))' }} />
        </div>

        {/* Guest greeting */}
        {displayGuest && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="font-serif italic mb-3"
            style={{ color: 'rgba(212,175,55,0.8)', fontSize: '1.1rem' }}
          >
            Dear {displayGuest},
          </motion.p>
        )}

        {/* Names — hero headline */}
        <h1
          className="gold-gradient-text leading-tight tracking-tight my-2"
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(3rem, 12vw, 4.5rem)',
            fontWeight: 300,
            textShadow: '0 0 60px rgba(212,175,55,0.25)',
          }}
        >
          {wedding.names}
        </h1>

        <p className="font-serif italic my-4"
          style={{ color: 'rgba(212,175,55,0.6)', fontSize: '1.05rem', letterSpacing: '0.04em' }}>
          Request the honor of your presence
        </p>

        {/* Premium Date card */}
        <motion.div
          whileHover={{ scale: 1.015, y: -2 }}
          className="my-6 relative overflow-hidden w-full max-w-md"
          style={{
            background: 'linear-gradient(160deg, rgba(24,18,6,0.95) 0%, rgba(14,10,3,0.98) 100%)',
            border: '1px solid rgba(212,175,55,0.22)',
            borderRadius: '20px',
            boxShadow: '0 12px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Top shimmer bar */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)',
          }} />

          {HERO_EVENTS.map((item, idx) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5"
              style={{
                borderBottom: idx < HERO_EVENTS.length - 1 ? '1px solid rgba(212,175,55,0.08)' : 'none',
              }}
            >
              <div className="text-left min-w-0 flex-1">
                <span
                  className="text-[8px] uppercase tracking-[0.15em] sm:tracking-[0.32em] font-sans block mb-1 whitespace-nowrap"
                  style={{ color: 'rgba(212,175,55,0.48)' }}
                >
                  {item.label}
                </span>
                <span
                  className="font-serif block whitespace-nowrap"
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: 'clamp(1.06rem, 4.7vw, 1.65rem)',
                    fontWeight: 300,
                    lineHeight: 1.2,
                    background: 'linear-gradient(135deg, #F5E6A3, #D4AF37, #F0D060)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {item.date}
                </span>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-[10px] sm:text-[11px] font-sans block font-medium whitespace-nowrap" style={{ color: 'rgba(212,175,55,0.78)' }}>
                  {item.timeTop}
                </span>
                <span className="text-[9px] font-sans block mt-0.5 uppercase tracking-wider whitespace-nowrap" style={{ color: 'rgba(212,175,55,0.46)' }}>
                  {item.timeSub}
                </span>
              </div>
            </div>
          ))}

          {/* Bottom shimmer bar */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.25), transparent)',
          }} />
        </motion.div>

        <div className="w-32 h-px mx-auto mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)' }} />

        <Countdown
          targetDate={wedding.dateISO}
          walimahDate={wedding.walimahDateISO}
          meetupDate={wedding.meetupDateISO}
        />
      </motion.div>
    </section>

    {/* Parents */}
    <ParentsSection />

    {/* Quranic Quote & Sunnah Marriage Dua */}
    <section className="px-6 py-12 relative z-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="max-w-sm mx-auto"
        style={{
          background: 'linear-gradient(145deg, rgba(22,17,6,0.85) 0%, rgba(12,9,3,0.95) 100%)',
          border: '1px solid rgba(212,175,55,0.18)',
          borderRadius: '24px',
          padding: '30px 24px',
          boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* Prophetic Marriage Dua */}
        <div className="mb-6 pb-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
          <p className="font-sans mb-2 text-base leading-relaxed tracking-wider font-semibold"
            style={{ color: '#F5E6A3', direction: 'rtl' }}>
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="font-serif italic text-xs leading-relaxed" style={{ color: 'rgba(212,175,55,0.8)' }}>
            &ldquo;May Allah bless you, shower His blessings upon you, and unite you in goodness.&rdquo;
          </p>
          <span className="text-[8px] uppercase tracking-[0.25em] font-sans mt-1.5 block" style={{ color: 'rgba(212,175,55,0.4)' }}>
            Sunan Abu Dawud
          </span>
        </div>

        {/* Quranic Verse */}
        <div>
          <div className="text-3xl font-serif mb-2" style={{ color: 'rgba(212,175,55,0.3)', lineHeight: 1 }}>&ldquo;</div>
          <p className="font-serif italic leading-relaxed mb-4 text-sm"
            style={{ color: 'rgba(250,246,238,0.75)' }}>{wedding.quote}</p>
          <div className="w-12 h-px mx-auto mb-2.5"
            style={{ background: 'rgba(212,175,55,0.25)' }} />
          <div className="text-[9px] uppercase tracking-widest font-sans"
            style={{ color: 'rgba(212,175,55,0.45)' }}>{wedding.quoteRef}</div>
        </div>
      </motion.div>
    </section>

    <OrnamentDivider />

    {/* Events & Details */}
    <section className="relative z-20">
      <div className="px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10 text-center"
        >
          <h2 className="text-2xl font-serif italic mb-2"
            style={{ color: '#D4AF37', fontFamily: '"Cormorant Garamond", serif', textShadow: '0 0 30px rgba(212,175,55,0.2)' }}>
            The Celebration
          </h2>
          <p className="text-sm leading-relaxed max-w-xs mx-auto font-sans"
            style={{ color: 'rgba(250,246,238,0.58)', letterSpacing: '0.03em' }}>
            We joyfully invite you to witness this blessed union
          </p>
        </motion.div>

        <BentoGrid />
        <ActionsBar />
        <GiftSection />
      </div>

      <OrnamentDivider />
      <RSVPForm />
    </section>

    {/* Footer */}
    <footer className="relative z-20 pt-12 pb-20 text-center" style={{ borderTop: '1px solid rgba(212,175,55,0.07)', margin: '0 24px' }}>
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3))' }} />
        <svg width="6" height="6" viewBox="0 0 6 6"><polygon points="3,0 6,3 3,6 0,3" fill="rgba(212,175,55,0.35)"/></svg>
        <div className="h-px w-10" style={{ background: 'linear-gradient(-90deg, transparent, rgba(212,175,55,0.3))' }} />
      </div>
      <p className="text-[9px] uppercase tracking-[0.45em] font-sans" style={{ color: 'rgba(212,175,55,0.35)' }}>
        Made with Love · 2026
      </p>
      <a
        href={wedding.contactPhoneHref}
        className="inline-flex items-center justify-center min-h-[44px] px-4 text-[10px] uppercase tracking-[0.3em] font-sans mt-1 transition-colors"
        style={{ color: 'rgba(212,175,55,0.55)' }}
      >
        Contact: {wedding.contactPhone}
      </a>
      <p className="text-[9px] uppercase tracking-[0.35em] font-sans mt-0.5" style={{ color: 'rgba(212,175,55,0.22)' }}>
        {wedding.hashtag}
      </p>
    </footer>
  </>
  );
};

export default InvitationContent;
