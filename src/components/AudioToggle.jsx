import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { wedding } from '../weddingConfig';

const AudioToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const audioRef = useRef(null);
  const wasPlayingBeforeHideRef = useRef(false);

  useEffect(() => {
    if (userMuted) return undefined;

    const attemptPlay = () => {
      if (audioRef.current && audioRef.current.paused && !userMuted) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };

    const handleFirstGesture = () => {
      attemptPlay();
    };

    window.addEventListener('click', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstGesture);
    };
  }, [userMuted]);

  // Pause background music when switching browser tabs / minimizing, resume on return
  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          audio.pause();
          setIsPlaying(false);
        }
      } else if (wasPlayingBeforeHideRef.current && !userMuted) {
        wasPlayingBeforeHideRef.current = false;
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [userMuted]);

  const toggleAudio = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      setUserMuted(true);
    } else {
      setUserMuted(false);
      audioRef.current
        ?.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="fixed right-3 z-[70] bottom-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <audio ref={audioRef} loop preload="none" src={wedding.musicUrl} />
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute music' : 'Play music'}
        aria-pressed={isPlaying}
        className="w-10 h-10 rounded-full bg-[#120E06]/95 border border-gold/40 flex items-center justify-center text-gold shadow-lg shadow-black/60 relative"
      >
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full animate-ping pointer-events-none"
            style={{ background: 'rgba(212,175,55,0.2)' }}
          />
        )}
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Volume2 size={19} />
            </motion.div>
          ) : (
            <motion.div
              key="muted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <VolumeX size={19} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default AudioToggle;
