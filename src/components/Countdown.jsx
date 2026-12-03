import { useState, useEffect } from 'react';
import { wedding } from '../weddingConfig';
import { getCelebrationPhase } from '../lib/countdown';

const pad = (n) => String(n).padStart(2, '0');

const CountdownBox = ({ value, label }) => (
  <div className="countdown-box flex flex-col items-center min-w-[46px] sm:min-w-[54px]">
    <div className="w-10 sm:w-12 h-9 sm:h-10 flex items-center justify-center">
      <span
        className="text-2xl sm:text-3xl md:text-4xl tabular-nums gold-gradient-text block text-center"
        style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, lineHeight: 1 }}
      >
        {pad(value)}
      </span>
    </div>
    <span
      className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.3em] mt-1.5 font-sans"
      style={{ color: 'rgba(212,175,55,0.45)' }}
    >
      {label}
    </span>
  </div>
);

const Countdown = ({ selectedEvents }) => {
  const [state, setState] = useState(() =>
    getCelebrationPhase(Date.now(), selectedEvents, wedding.events)
  );

  useEffect(() => {
    const t = setInterval(() => {
      setState(getCelebrationPhase(Date.now(), selectedEvents, wedding.events));
    }, 1000);
    return () => clearInterval(t);
  }, [selectedEvents]);

  if (state.phase !== 'countdown') {
    return (
      <div
        className="w-full max-w-sm mx-auto px-5 py-4 rounded-2xl text-center"
        style={{
          background: 'linear-gradient(145deg, rgba(24,18,6,0.92) 0%, rgba(14,10,3,0.96) 100%)',
          border: '1px solid rgba(212,175,55,0.28)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
        }}
      >
        <p
          className="text-[9px] uppercase tracking-[0.35em] font-sans mb-1.5"
          style={{ color: 'rgba(212,175,55,0.65)' }}
        >
          {state.badge}
        </p>
        <p
          className="font-serif italic text-lg sm:text-xl leading-snug"
          style={{ color: '#F5E6A3' }}
        >
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-full">
      {state.preBadge && (
        <p
          className="text-[10px] uppercase tracking-[0.25em] font-sans mb-4 px-3.5 py-1 rounded-full"
          style={{
            color: '#F5E6A3',
            background: 'rgba(212,175,55,0.08)',
            border: '1px solid rgba(212,175,55,0.25)',
          }}
        >
          {state.preBadge}
        </p>
      )}
      <div className="flex justify-center items-center gap-1.5 sm:gap-3 md:gap-5 w-full max-w-full">
        <CountdownBox value={state.timeLeft?.days ?? 0} label="Days" />
        <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
          :
        </div>
        <CountdownBox value={state.timeLeft?.hours ?? 0} label="Hours" />
        <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
          :
        </div>
        <CountdownBox value={state.timeLeft?.minutes ?? 0} label="Mins" />
        <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
          :
        </div>
        <CountdownBox value={state.timeLeft?.seconds ?? 0} label="Secs" />
      </div>
    </div>
  );
};

export default Countdown;
