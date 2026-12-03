import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ExternalLink, Copy, Check, Phone } from 'lucide-react';
import { wedding } from '../weddingConfig';

const cardAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const BentoCard = ({ children, className = '', delay = 0, noPadding = false }) => (
  <motion.div
    variants={cardAnim}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-40px' }}
    transition={{ delay }}
    className={`rounded-2xl sm:rounded-3xl overflow-hidden ${noPadding ? '' : 'p-4 sm:p-6'} ${className}`}
    style={{
      background: 'linear-gradient(145deg, rgba(22,17,6,0.92) 0%, rgba(12,9,3,0.97) 100%)',
      border: '1px solid rgba(212,175,55,0.13)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.035)',
    }}
  >
    {children}
  </motion.div>
);

const SectionLabel = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-2.5 mb-5">
    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.22)' }}>
      <Icon size={13} style={{ color: '#D4AF37' }} />
    </div>
    <h3 style={{ color: 'rgba(212,175,55,0.72)', letterSpacing: '0.22em', fontSize: '10px' }}
      className="font-sans uppercase font-medium">{text}</h3>
  </div>
);

const BentoGrid = ({ selectedEvents }) => {
  const [addressCopied, setAddressCopied] = useState(false);
  const events = selectedEvents?.length ? selectedEvents : wedding.events;

  const handleCopyAddress = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(`${wedding.venue}, ${wedding.address}`);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full mb-10">

      {/* Three-Day Schedule */}
      <BentoCard>
        <SectionLabel icon={Calendar} text="Celebration Events" />
        <div className="space-y-0">
          {events.map((item, i) => (
            <div key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 py-3 sm:py-4"
              style={{
                borderBottom: i < events.length - 1 ? '1px solid rgba(212,175,55,0.07)' : 'none',
              }}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Date pill */}
                <div className="flex-shrink-0 text-center px-2.5 py-1.5 rounded-xl"
                  style={{
                    background: 'rgba(212,175,55,0.07)',
                    border: '1px solid rgba(212,175,55,0.14)',
                    minWidth: '48px'
                  }}>
                  <p className="text-[8px] uppercase tracking-widest font-sans" style={{ color: 'rgba(212,175,55,0.6)' }}>
                    {item.monthShort}
                  </p>
                  <p className="font-serif text-lg leading-none mt-0.5 gold-gradient-text">
                    {item.dayNum}
                  </p>
                </div>

                {/* Vertical divider */}
                <div className="w-px self-stretch" style={{ background: 'rgba(212,175,55,0.12)' }} />

                {/* Event info */}
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg sm:text-xl leading-tight" style={{ color: '#FAF6EE' }}>{item.title}</p>
                  <p className="text-[11px] font-sans mt-0.5" style={{ color: 'rgba(250,246,238,0.52)' }}>{item.desc}</p>
                </div>
              </div>

              {/* Time */}
              <div className="flex-shrink-0 flex items-center gap-1.5 self-end sm:self-center pl-12 sm:pl-0">
                <Clock size={10} style={{ color: 'rgba(212,175,55,0.5)' }} />
                <span className="text-xs font-sans tabular-nums" style={{ color: 'rgba(212,175,55,0.72)' }}>
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* Location */}
      <BentoCard noPadding delay={0.05}>
        <div className="p-4 sm:p-6 pb-4">
          <SectionLabel icon={MapPin} text="Venue" />
          <p className="font-serif text-2xl mb-1" style={{ color: '#FAF6EE' }}>{wedding.venue}</p>
          <p className="text-sm font-sans mb-3 leading-relaxed" style={{ color: 'rgba(250,246,238,0.55)' }}>
            {wedding.address}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 sm:px-4 py-2 rounded-xl text-[8.5px] sm:text-[10px] uppercase tracking-[0.04em] sm:tracking-[0.14em] font-sans transition-colors border whitespace-nowrap"
              style={{
                background: addressCopied ? 'rgba(16,185,129,0.12)' : 'rgba(212,175,55,0.06)',
                borderColor: addressCopied ? 'rgba(110,231,183,0.4)' : 'rgba(212,175,55,0.2)',
                color: addressCopied ? '#6EE7B7' : 'rgba(212,175,55,0.85)',
              }}
            >
              {addressCopied ? <Check size={11} className="flex-shrink-0" /> : <Copy size={11} className="flex-shrink-0" />}
              <span>{addressCopied ? 'Copied!' : 'Copy Address'}</span>
            </button>

            <a
              href={wedding.contactPhoneHref}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 sm:px-4 py-2 rounded-xl text-[8.5px] sm:text-[10px] uppercase tracking-[0.04em] sm:tracking-[0.14em] font-sans transition-colors border whitespace-nowrap"
              style={{
                background: 'rgba(212,175,55,0.06)',
                borderColor: 'rgba(212,175,55,0.2)',
                color: 'rgba(212,175,55,0.88)',
              }}
            >
              <Phone size={11} className="flex-shrink-0" />
              <span>Call {wedding.contactPhone}</span>
            </a>
          </div>
        </div>

        <div className="px-4 sm:px-6">
          <div
            className="w-full h-44 relative overflow-hidden rounded-2xl bg-[#161106]"
            style={{ border: '1px solid rgba(212,175,55,0.28)' }}
          >
            <iframe
              title="Venue location map"
              src={wedding.mapsEmbedUrl}
              className="w-full h-full border-0 transition-all duration-700"
              style={{ filter: 'brightness(0.95) contrast(1.04)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="px-4 sm:px-6 pt-3 pb-4">
          <motion.a
            href={wedding.mapsDirectionsUrl}
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-[10px] uppercase tracking-[0.18em] font-sans transition-colors whitespace-nowrap"
            style={{
              color: 'rgba(212,175,55,0.9)',
              background: 'rgba(212,175,55,0.08)',
              borderColor: 'rgba(212,175,55,0.25)',
            }}
          >
            <ExternalLink size={12} className="flex-shrink-0" />
            <span>Get Directions</span>
          </motion.a>
        </div>
      </BentoCard>
    </div>
  );
};

export default BentoGrid;
