import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { wedding } from '../weddingConfig';
import { formatSelectedDatesLine, getSelectedEvents } from '../lib/events';

const EnvelopeOverlay = ({ onReveal, onPrepare, onStartReveal, guestOverride, eventIds }) => {
  const [isRevealing, setIsRevealing] = useState(false);
  const timerRef = useRef(null);
  const displayGuest = (guestOverride ?? wedding.guest)?.trim() || null;
  const selectedEvents = getSelectedEvents(eventIds ?? wedding.selectedEventIds);
  const displayDateLine = formatSelectedDatesLine(selectedEvents);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleReveal = () => {
    if (isRevealing) return;
    setIsRevealing(true);
    onStartReveal?.();
    timerRef.current = setTimeout(onReveal, 140);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #100D06 0%, #070707 60%, #040404 100%)' }}
    >
      {/* Ambient gold vignette background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(212,175,55,0.08) 0%, transparent 70%)'
        }}
      />

      <motion.div
        initial={{ scale: 0.98, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={`relative z-10 flex flex-col items-center ${wedding.isHostMode ? 'pt-44 sm:pt-36' : ''}`}
      >

        {displayGuest && (
          <div className="mb-6 text-center px-4 max-w-[92vw] sm:max-w-md">
            <p className="text-[9px] uppercase tracking-[0.38em] font-sans mb-1.5" style={{ color: 'rgba(212,175,55,0.62)' }}>
              Specially For
            </p>
            <p
              className="font-serif italic text-2xl sm:text-3xl leading-tight break-words"
              style={{
                color: '#F5E6A3',
                textShadow: '0 0 24px rgba(212,175,55,0.28)',
              }}
            >
              {displayGuest}
            </p>
            <div className="w-20 h-px mx-auto mt-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.45), transparent)' }} />
          </div>
        )}

        {/* The Envelope */}
        <motion.button
          onClick={handleReveal}
          onPointerEnter={onPrepare}
          onTouchStart={onPrepare}
          disabled={isRevealing}
          whileHover={!isRevealing ? { scale: 1.02, y: -4 } : {}}
          whileTap={!isRevealing ? { scale: 0.98 } : {}}
          aria-label="Open the wedding invitation"
          className="envelope group focus:outline-none"
          style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.7)) drop-shadow(0 0 30px rgba(212,175,55,0.15))' }}
        >
          <div className="envelope-back" />

          {/* Letter slides up; inner text stays concealed behind the seal until opening */}
          <motion.div
            className="envelope-letter"
            initial={false}
            animate={
              isRevealing
                ? { y: '-65%', rotateX: -12, opacity: 1 }
                : { y: 0, rotateX: 0, opacity: 1 }
            }
            transition={{ duration: 0.24, delay: isRevealing ? 0.03 : 0, ease: 'easeOut' }}
          >
            <div
              aria-hidden={!isRevealing}
              className={`text-center px-3 py-1.5 w-full flex flex-col items-center justify-center transition-opacity duration-150 ${
                isRevealing ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Bismillah */}
              <p className="font-sans mb-1" style={{
                fontSize: '10px',
                color: 'rgba(80,55,10,0.55)',
                letterSpacing: '0.04em',
                direction: 'rtl',
                display: 'block',
              }}>
                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>

              {/* Top ornament */}
              <div className="flex items-center justify-center gap-2 mb-1.5 w-full">
                <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(100,70,10,0.35))' }} />
                <svg width="6" height="6" viewBox="0 0 8 8"><polygon points="4,0 8,4 4,8 0,4" fill="rgba(139,105,20,0.4)"/></svg>
                <div className="h-px flex-1" style={{ background: 'linear-gradient(-90deg, transparent, rgba(100,70,10,0.35))' }} />
              </div>

              <p className="truncate max-w-full px-1" style={{ color: 'rgba(50,35,5,0.55)', fontSize: '7px', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', marginBottom: '3px' }}>
                {displayGuest ? `For ${displayGuest}` : 'Wedding Invitation'}
              </p>

              {/* Couple names on letter */}
              <p style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontStyle: 'italic',
                fontSize: '1.4rem',
                fontWeight: 400,
                color: 'transparent',
                backgroundImage: 'linear-gradient(135deg, #6B4F0A 0%, #B8860B 40%, #8B6914 70%, #6B4F0A 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                lineHeight: 1.1,
                marginBottom: '3px',
              }}>
                {wedding.names}
              </p>

              {/* Bottom ornament */}
              <div className="flex items-center justify-center gap-2 mt-1 w-full">
                <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(100,70,10,0.3))' }} />
                <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(139,105,20,0.35)' }} />
                <div className="h-px flex-1" style={{ background: 'linear-gradient(-90deg, transparent, rgba(100,70,10,0.3))' }} />
              </div>

              <p style={{ color: 'rgba(50,35,5,0.45)', fontSize: '6px', letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', marginTop: '3px' }}>
                {displayDateLine}
              </p>
            </div>
          </motion.div>

          <div className="envelope-front" />
          <div className="envelope-shadow" />

          {/* Envelope flap with gold edge */}
          <motion.div
            className="envelope-flap"
            initial={false}
            animate={isRevealing ? { rotateX: -178 } : { rotateX: 0 }}
            transition={{ duration: 0.24, ease: [0.65, 0, 0.35, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          />

          {/* Gold Envelope edge accent */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none z-[7]"
            style={{
              background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 40%, transparent 60%, rgba(212,175,55,0.05) 100%)',
              borderRadius: '16px'
            }}
          />

          {/* Seal wrapper — plain div handles centering, motion.div handles animation only */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '60%',
              transform: 'translate(-50%, -50%)',
              zIndex: 6,
              pointerEvents: 'none',
            }}
          >
            <motion.div
              initial={{ opacity: 1, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
            <motion.div
              animate={isRevealing
                ? { scale: 1.08, opacity: 1 }
                : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{
                filter: 'drop-shadow(0 0 20px rgba(212,175,55,0.7)) drop-shadow(0 0 40px rgba(212,175,55,0.3))'
              }}
            >
              {/* Pure SVG Seal — no image dependency */}
              <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                {/* Outer ring */}
                <circle cx="48" cy="48" r="46" stroke="url(#sealGold1)" strokeWidth="2" fill="url(#sealBg)" />
                {/* Inner decorative ring */}
                <circle cx="48" cy="48" r="40" stroke="url(#sealGold2)" strokeWidth="0.8" strokeDasharray="3 2" fill="none" />
                {/* Inner circle */}
                <circle cx="48" cy="48" r="33" stroke="url(#sealGold1)" strokeWidth="1" fill="url(#sealInner)" />
                {/* Monogram N&A */}
                <text x="48" y="50" textAnchor="middle" dominantBaseline="middle"
                  fontFamily="Cormorant Garamond, serif" fontStyle="italic"
                  fontSize="17" fill="url(#sealText)" letterSpacing="2">N &amp; A</text>
                {/* 8 small diamonds around ring */}
                {[0,45,90,135,180,225,270,315].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const cx2 = 48 + 42 * Math.cos(rad);
                  const cy2 = 48 + 42 * Math.sin(rad);
                  return <circle key={i} cx={cx2} cy={cy2} r="1.5" fill="url(#sealGold1)" />;
                })}
                <defs>
                  <radialGradient id="sealBg" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#2A1E08" />
                    <stop offset="100%" stopColor="#0D0A04" />
                  </radialGradient>
                  <radialGradient id="sealInner" cx="40%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#1E1508" />
                    <stop offset="100%" stopColor="#0A0702" />
                  </radialGradient>
                  <linearGradient id="sealGold1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5E6A3" />
                    <stop offset="30%" stopColor="#D4AF37" />
                    <stop offset="60%" stopColor="#F0D060" />
                    <stop offset="100%" stopColor="#8B6914" />
                  </linearGradient>
                  <linearGradient id="sealGold2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#8B6914" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="sealText" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F5E6A3" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#A07820" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            </motion.div>
          </div>
        </motion.button>

        {/* Hint Text */}
        <motion.div
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="mt-10 text-center"
        >
          <motion.div
            animate={!isRevealing ? { y: [0, 6, 0] } : {}}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-[11px] uppercase tracking-[0.5em] font-sans"
              style={{ color: 'rgba(212,175,55,0.78)' }}>
              {isRevealing ? 'Opening…' : 'Tap to Open'}
            </p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <div className="h-px w-4" style={{ background: 'rgba(212,175,55,0.25)' }} />
              <svg width="8" height="8" viewBox="0 0 8 8"><polygon points="4,7 0,1 8,1" fill="rgba(212,175,55,0.4)" /></svg>
              <div className="h-px w-4" style={{ background: 'rgba(212,175,55,0.25)' }} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default EnvelopeOverlay;
