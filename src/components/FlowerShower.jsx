import { Sparkles } from 'lucide-react';

// Pure CSS GPU-composited flower & rose petal shower for the revealed invitation.
// Uses static module-level configs, self-contained fills (Safari-safe across SVG instances),
// and 2D transform/opacity-only keyframes so mobile & iOS Safari stay smooth at 60fps.

const PETAL_THEMES = [
  { fill: '#B63A59', highlight: '#DF6D87', stroke: 'rgba(245, 230, 163, 0.35)' }, // Rose
  { fill: '#C89B2B', highlight: '#F5E6A3', stroke: 'rgba(255, 248, 220, 0.42)' }, // Gold leaf
  { fill: '#EFE2C6', highlight: '#FFFDF7', stroke: 'rgba(212, 175, 55, 0.35)' },  // Ivory jasmine
  { fill: '#8F213B', highlight: '#C94B6A', stroke: 'rgba(245, 230, 163, 0.3)' },  // Deep crimson
];

// Foreground petals drift lightly around outer edges & across the page (z-[25]),
// while backdrop petals float softly in open gaps (z-[5]).
const PETALS = [
  { left: 3, size: 15, duration: 11.2, delay: -2.0, sway: 22, rotMid: 140, rotEnd: 310, opacity: 0.58, theme: 0, variant: 0, foreground: true, desktopOnly: false },
  { left: 9, size: 12, duration: 13.6, delay: -7.5, sway: -18, rotMid: -160, rotEnd: -340, opacity: 0.62, theme: 1, variant: 1, foreground: false, desktopOnly: false },
  { left: 16, size: 16, duration: 12.0, delay: -4.2, sway: 26, rotMid: 185, rotEnd: 370, opacity: 0.48, theme: 3, variant: 0, foreground: true, desktopOnly: false },
  { left: 25, size: 13, duration: 14.4, delay: -9.8, sway: -20, rotMid: -130, rotEnd: -290, opacity: 0.56, theme: 2, variant: 1, foreground: false, desktopOnly: false },
  { left: 34, size: 14, duration: 10.9, delay: -1.3, sway: 20, rotMid: 155, rotEnd: 330, opacity: 0.42, theme: 0, variant: 1, foreground: true, desktopOnly: false },
  { left: 45, size: 12, duration: 13.0, delay: -5.7, sway: -22, rotMid: -175, rotEnd: -355, opacity: 0.58, theme: 1, variant: 0, foreground: false, desktopOnly: false },
  { left: 56, size: 15, duration: 12.5, delay: -10.4, sway: 24, rotMid: 145, rotEnd: 320, opacity: 0.42, theme: 3, variant: 0, foreground: true, desktopOnly: false },
  { left: 66, size: 13, duration: 14.0, delay: -3.1, sway: -24, rotMid: -150, rotEnd: -315, opacity: 0.58, theme: 2, variant: 1, foreground: false, desktopOnly: false },
  { left: 76, size: 15, duration: 11.4, delay: -6.4, sway: 22, rotMid: 170, rotEnd: 345, opacity: 0.48, theme: 0, variant: 0, foreground: true, desktopOnly: false },
  { left: 84, size: 12, duration: 13.4, delay: -8.9, sway: -18, rotMid: -140, rotEnd: -300, opacity: 0.62, theme: 1, variant: 1, foreground: false, desktopOnly: false },
  { left: 91, size: 16, duration: 11.8, delay: -0.6, sway: 20, rotMid: 165, rotEnd: 335, opacity: 0.55, theme: 3, variant: 1, foreground: true, desktopOnly: false },
  { left: 96, size: 13, duration: 14.6, delay: -11.2, sway: -22, rotMid: -165, rotEnd: -345, opacity: 0.54, theme: 2, variant: 0, foreground: true, desktopOnly: false },
  // Extra petals on wider tablet/desktop screens
  { left: 6, size: 14, duration: 13.2, delay: -5.0, sway: 20, rotMid: 150, rotEnd: 325, opacity: 0.58, theme: 2, variant: 0, foreground: true, desktopOnly: true },
  { left: 21, size: 15, duration: 11.9, delay: -8.1, sway: -26, rotMid: -155, rotEnd: -330, opacity: 0.52, theme: 0, variant: 1, foreground: true, desktopOnly: true },
  { left: 39, size: 13, duration: 14.2, delay: -2.8, sway: 24, rotMid: 175, rotEnd: 360, opacity: 0.50, theme: 1, variant: 0, foreground: false, desktopOnly: true },
  { left: 61, size: 15, duration: 11.6, delay: -6.9, sway: -22, rotMid: -145, rotEnd: -310, opacity: 0.52, theme: 3, variant: 1, foreground: false, desktopOnly: true },
  { left: 79, size: 14, duration: 13.6, delay: -3.9, sway: 24, rotMid: 160, rotEnd: 340, opacity: 0.56, theme: 0, variant: 0, foreground: true, desktopOnly: true },
  { left: 93, size: 13, duration: 12.4, delay: -9.3, sway: -18, rotMid: -170, rotEnd: -350, opacity: 0.58, theme: 1, variant: 1, foreground: true, desktopOnly: true },
];

const BURST_ANGLES = [
  { dx: -44, dy: -28, rot: -110, theme: 0, variant: 0, size: 14 },
  { dx: -20, dy: -46, rot: -45, theme: 1, variant: 1, size: 12 },
  { dx: 18, dy: -48, rot: 55, theme: 2, variant: 0, size: 13 },
  { dx: 46, dy: -24, rot: 125, theme: 3, variant: 1, size: 15 },
  { dx: -30, dy: 14, rot: -165, theme: 2, variant: 1, size: 11 },
  { dx: 0, dy: 24, rot: 15, theme: 0, variant: 0, size: 13 },
  { dx: 34, dy: 18, rot: 175, theme: 1, variant: 0, size: 12 },
];

const PetalSvg = ({ theme, variant }) => (
  <svg viewBox="0 0 24 30" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
    {variant === 0 ? (
      <>
        <path
          d="M12 1C18.5 5 22.5 12 21.5 19.5C20.7 25 16.5 29 12 29C7.5 29 3.3 25 2.5 19.5C1.5 12 5.5 5 12 1Z"
          fill={theme.fill}
          stroke={theme.stroke}
          strokeWidth="0.7"
        />
        <path
          d="M12 4C15.5 7 17.5 12 16.5 18C15.5 13 13.5 9 12 4Z"
          fill={theme.highlight}
          fillOpacity="0.32"
        />
      </>
    ) : (
      <>
        <path
          d="M12 5C14.5 1.5 20.5 2.5 22 9C23.5 15.5 18 26.5 12 28.5C6 26.5 0.5 15.5 2 9C3.5 2.5 9.5 1.5 12 5Z"
          fill={theme.fill}
          stroke={theme.stroke}
          strokeWidth="0.7"
        />
        <path
          d="M12 7C14 5.5 17 6.5 17.5 11C15.5 10 13.5 9 12 7Z"
          fill={theme.highlight}
          fillOpacity="0.3"
        />
      </>
    )}
  </svg>
);

const PetalLayer = ({ items, zClass }) => (
  <div
    className={`flower-shower fixed inset-0 ${zClass} pointer-events-none overflow-hidden`}
    aria-hidden="true"
  >
    {items.map((p, i) => {
      const theme = PETAL_THEMES[p.theme];
      return (
        <span
          key={i}
          className={`flower-petal ${p.desktopOnly ? 'hidden md:block' : 'block'}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.25)}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--sway-x': `${p.sway}px`,
            '--rot-mid': `${p.rotMid}deg`,
            '--rot-end': `${p.rotEnd}deg`,
            '--petal-opacity': p.opacity,
          }}
        >
          <PetalSvg theme={theme} variant={p.variant} />
        </span>
      );
    })}
  </div>
);

const FlowerShower = ({ enabled = true, bursts = [], onToggle }) => {
  const backdropPetals = PETALS.filter((p) => !p.foreground);
  const foregroundPetals = PETALS.filter((p) => p.foreground);

  return (
    <>
      {enabled && (
        <>
          <PetalLayer items={backdropPetals} zClass="z-[5]" />
          <PetalLayer items={foregroundPetals} zClass="z-[25]" />
        </>
      )}

      {/* Interactive tap-to-bloom bursts */}
      {bursts.length > 0 && (
        <div
          className="flower-shower fixed inset-0 z-[65] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {bursts.map((burst) =>
            BURST_ANGLES.map((b, idx) => (
              <span
                key={`${burst.id}-${idx}`}
                className="flower-burst-petal"
                style={{
                  left: `${burst.x}px`,
                  top: `${burst.y}px`,
                  width: `${b.size}px`,
                  height: `${Math.round(b.size * 1.25)}px`,
                  '--burst-x': `${b.dx}px`,
                  '--burst-y': `${b.dy}px`,
                  '--burst-rot': `${b.rot}deg`,
                }}
              >
                <PetalSvg theme={PETAL_THEMES[b.theme]} variant={b.variant} />
              </span>
            ))
          )}
        </div>
      )}

      {/* Compact toggle docked beside AudioToggle so Hero text stays unobstructed */}
      {onToggle && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-label={enabled ? 'Pause flower petals' : 'Show flower petals'}
          aria-pressed={enabled}
          title={enabled ? 'Petals On' : 'Petals Off'}
          className="fixed right-[3.5rem] z-[70] w-10 h-10 rounded-full bg-[#120E06]/95 border border-gold/35 flex items-center justify-center text-gold shadow-lg shadow-black/60 transition-transform active:scale-95 hover:border-gold/60 bottom-[calc(0.75rem+env(safe-area-inset-bottom))]"
        >
          <Sparkles size={15} className={enabled ? 'opacity-100' : 'opacity-40'} />
        </button>
      )}
    </>
  );
};

export default FlowerShower;
