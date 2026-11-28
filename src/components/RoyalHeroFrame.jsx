import { useId } from 'react';

// Pure inline SVG Islamic Mihrab arch & hanging gold Fanoos lanterns.
// Zero network image requests, no blur filters, and unique useId() gradients
// so mobile & iOS Safari render smoothly at 60fps.
const FanoosLantern = ({ uid, suffix, chainHeight = 42, scale = 1, delay = '0s' }) => {
  const glassGrad = `${uid}-glass-${suffix}`;
  const metalGrad = `${uid}-metal-${suffix}`;
  const glowGrad = `${uid}-glow-${suffix}`;

  return (
    <svg
      width={Math.round(34 * scale)}
      height={Math.round((chainHeight + 66) * scale)}
      viewBox={`0 0 34 ${chainHeight + 66}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lantern-sway origin-top"
      style={{ animationDelay: delay }}
    >
      <defs>
        <linearGradient id={metalGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8B6914" />
        </linearGradient>
        <radialGradient id={glassGrad} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B2B0A" stopOpacity="0.2" />
        </radialGradient>
        <radialGradient id={glowGrad} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5E6A3" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm inner aura */}
      <circle cx="17" cy={chainHeight + 34} r="16" fill={`url(#${glowGrad})`} />

      {/* Hanging chain */}
      <line
        x1="17"
        y1="0"
        x2="17"
        y2={chainHeight}
        stroke={`url(#${metalGrad})`}
        strokeWidth="0.9"
        strokeDasharray="2 1.8"
      />
      <circle cx="17" cy={chainHeight + 2} r="2.2" stroke={`url(#${metalGrad})`} strokeWidth="0.9" />

      {/* Lantern dome */}
      <path
        d={`M17 ${chainHeight + 4} C12 ${chainHeight + 8}, 9 ${chainHeight + 13}, 8 ${chainHeight + 17} H26 C25 ${chainHeight + 13}, 22 ${chainHeight + 8}, 17 ${chainHeight + 4} Z`}
        fill={`url(#${metalGrad})`}
        fillOpacity="0.85"
      />

      {/* Lantern body */}
      <path
        d={`M9 ${chainHeight + 17} L6 ${chainHeight + 25} L8 ${chainHeight + 46} L17 ${chainHeight + 53} L26 ${chainHeight + 46} L28 ${chainHeight + 25} L25 ${chainHeight + 17} Z`}
        fill={`url(#${glassGrad})`}
        stroke={`url(#${metalGrad})`}
        strokeWidth="1"
      />

      {/* Center vertical lattice ribs */}
      <line x1="17" y1={chainHeight + 17} x2="17" y2={chainHeight + 53} stroke={`url(#${metalGrad})`} strokeWidth="0.7" strokeOpacity="0.65" />
      <line x1="8" y1={chainHeight + 26} x2="26" y2={chainHeight + 26} stroke={`url(#${metalGrad})`} strokeWidth="0.6" strokeOpacity="0.5" />
      <line x1="8" y1={chainHeight + 44} x2="26" y2={chainHeight + 44} stroke={`url(#${metalGrad})`} strokeWidth="0.6" strokeOpacity="0.5" />

      {/* Warm flame */}
      <path
        d={`M17 ${chainHeight + 29} C19 ${chainHeight + 33}, 19.5 ${chainHeight + 37}, 17 ${chainHeight + 39} C14.5 ${chainHeight + 37}, 15 ${chainHeight + 33}, 17 ${chainHeight + 29} Z`}
        fill="#FFF7D6"
      />

      {/* Bottom finial */}
      <path
        d={`M14 ${chainHeight + 53} L17 ${chainHeight + 62} L20 ${chainHeight + 53} Z`}
        fill={`url(#${metalGrad})`}
        fillOpacity="0.85"
      />
      <circle cx="17" cy={chainHeight + 64} r="1.4" fill="#F5E6A3" />
    </svg>
  );
};

const RoyalHeroFrame = () => {
  const uid = useId();
  const archGrad = `${uid}-arch`;
  const archSoft = `${uid}-arch-soft`;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
      {/* Islamic Mihrab Pointed Arch Frame */}
      <svg
        viewBox="0 0 640 540"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-1 w-full h-[540px] opacity-80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={archGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5E6A3" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={archSoft} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#8B6914" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer pointed Mihrab arch */}
        <path
          d="M28 530 V225 C28 118, 150 62, 320 22 C490 62, 612 118, 612 225 V530"
          stroke={`url(#${archGrad})`}
          strokeWidth="1.2"
        />

        {/* Inner scalloped Mihrab accent */}
        <path
          d="M44 530 V232 C44 132, 160 78, 320 40 C480 78, 596 132, 596 232 V530"
          stroke={`url(#${archGrad})`}
          strokeWidth="0.7"
          strokeDasharray="4 4"
        />

        {/* Top apex star & diamond crown */}
        <polygon points="320,10 326,22 320,34 314,22" fill="rgba(245,230,163,0.4)" />
        <circle cx="320" cy="22" r="2.2" fill="#F5E6A3" fillOpacity="0.65" />

        {/* Subtle geometric corner spandrels */}
        <path d="M28 84 L96 16 H28 Z" stroke={`url(#${archSoft})`} strokeWidth="0.7" />
        <path d="M612 84 L544 16 H612 Z" stroke={`url(#${archSoft})`} strokeWidth="0.7" />
      </svg>

      {/* Left Hanging Fanoos Lanterns */}
      <div className="absolute top-0 left-2 sm:left-6 flex items-start gap-2.5">
        <FanoosLantern uid={uid} suffix="l1" chainHeight={38} scale={0.9} />
        <div className="hidden sm:block">
          <FanoosLantern uid={uid} suffix="l2" chainHeight={68} scale={0.78} delay="-2.2s" />
        </div>
      </div>

      {/* Right Hanging Fanoos Lanterns */}
      <div className="absolute top-0 right-2 sm:right-6 flex items-start gap-2.5">
        <div className="hidden sm:block">
          <FanoosLantern uid={uid} suffix="r2" chainHeight={68} scale={0.78} delay="-1.1s" />
        </div>
        <FanoosLantern uid={uid} suffix="r1" chainHeight={38} scale={0.9} delay="-3.4s" />
      </div>
    </div>
  );
};

export default RoyalHeroFrame;
