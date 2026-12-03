import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import EnvelopeOverlay from './components/EnvelopeOverlay';
import InvitationContent from './components/InvitationContent';
import AudioToggle from './components/AudioToggle';
import Particles from './components/Particles';
import ScrollProgress from './components/ScrollProgress';
import Confetti from './components/Confetti';
import FlowerShower from './components/FlowerShower';
import HostShareBar from './components/HostShareBar';
import { preloadBismillah } from './lib/preload';
import { wedding } from './weddingConfig';

function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [bursts, setBursts] = useState([]);
  const [hostGuest, setHostGuest] = useState(wedding.guest || '');
  const [hostEventIds, setHostEventIds] = useState(wedding.selectedEventIds);
  const burstIdRef = useRef(0);
  const burstTimersRef = useRef([]);

  // Prefetch & decode hero calligraphy right after the envelope mounts
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => preloadBismillah(), { timeout: 250 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preloadBismillah, 60);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showConfetti) return undefined;
    const timer = window.setTimeout(() => setShowConfetti(false), 1600);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  useEffect(() => {
    const timers = burstTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleStartReveal = () => {
    preloadBismillah();
    setShowConfetti(true);
  };

  // Interactive petal bloom when tapping non-control areas of the invitation
  const handleInvitationTap = (e) => {
    if (!petalsEnabled) return;
    if (!e.clientX && !e.clientY) return;
    if (e.target.closest('a, button, input, textarea, select, label, iframe')) return;

    const id = ++burstIdRef.current;
    const x = e.clientX;
    const y = e.clientY;
    setBursts((prev) => [...prev.slice(-2), { id, x, y }]);

    const timer = window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 1400);
    burstTimersRef.current.push(timer);
  };

  const activeEventIds = wedding.isHostMode ? hostEventIds : wedding.selectedEventIds;

  return (
    <div className="min-h-dvh bg-midnight text-cream overflow-x-hidden selection:bg-gold/30">

      {isRevealed && <ScrollProgress />}
      {wedding.isHostMode && (
        <HostShareBar
          guestName={hostGuest}
          onChangeGuest={setHostGuest}
          selectedEventIds={hostEventIds}
          onChangeEventIds={setHostEventIds}
        />
      )}
      <Particles />
      <AudioToggle />
      {showConfetti && <Confetti />}
      {isRevealed && (
        <FlowerShower
          enabled={petalsEnabled}
          bursts={bursts}
          onToggle={() => setPetalsEnabled((v) => !v)}
        />
      )}

      {/* Mobile ambient glow - using radial-gradients instead of filter:blur for iOS performance */}
      <div className="fixed inset-0 md:hidden z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute w-[400px] h-[400px] -top-32 -left-32 opacity-60" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)' }} />
        <div className="absolute w-[400px] h-[400px] -bottom-32 -right-32 opacity-50" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 60%)' }} />
      </div>

      {/* Desktop Ambient Background with subtle archival framing */}
      <div className="fixed inset-0 hidden md:block z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 45% 60% at 10% 20%, rgba(212,175,55,0.07) 0%, transparent 70%), radial-gradient(ellipse 45% 60% at 90% 80%, rgba(16,185,129,0.07) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-3xl"
          style={{
            borderLeft: '1px solid rgba(212,175,55,0.08)',
            borderRight: '1px solid rgba(212,175,55,0.08)',
            boxShadow: '0 0 90px rgba(212,175,55,0.05)',
          }}
        />
      </div>

      {/* Render invitation synchronously at full opacity underneath while EnvelopeOverlay fades out */}
      {isRevealed && (
        <div
          key="content"
          onClick={handleInvitationTap}
          className="relative z-10 mx-auto w-full max-w-xl md:max-w-3xl px-3 sm:px-6 bg-midnight min-h-dvh shadow-2xl shadow-gold/5 md:border-x md:border-gold/10"
        >
          <InvitationContent
            guestOverride={wedding.isHostMode ? hostGuest : undefined}
            eventIds={activeEventIds}
          />
        </div>
      )}

      <AnimatePresence>
        {!isRevealed && (
          <EnvelopeOverlay
            key="overlay"
            guestOverride={wedding.isHostMode ? hostGuest : undefined}
            eventIds={activeEventIds}
            onPrepare={preloadBismillah}
            onStartReveal={handleStartReveal}
            onReveal={() => setIsRevealed(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
