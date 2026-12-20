import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaFilm, FaMusic, FaVolumeMute } from 'react-icons/fa';
import { INVITATION_CONTENT as content } from './data/content';
import WebGLBackdrop from './components/WebGLBackdrop';
import WebGLIntro from './components/WebGLIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SaveTheDate from './components/SaveTheDate';
import Venue from './components/Venue';

/**
 * Floating Ambient Music Toggle
 */
function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const playSoftNote = (ctx, freq, delay = 0, duration = 2.6) => {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  };

  const startSynthesizedChime = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }

    const chords = [
      [293.66, 369.99, 440.0, 587.33],
      [246.94, 369.99, 440.0, 493.88],
      [220.0, 329.63, 440.0, 554.37],
      [196.0, 293.66, 369.99, 493.88],
    ];
    let step = 0;

    const triggerBar = () => {
      if (!ctxRef.current) return;
      const chord = chords[step % chords.length];
      chord.forEach((freq, idx) => {
        playSoftNote(ctxRef.current, freq, idx * 0.42, 3.0);
      });
      step += 1;
    };

    triggerBar();
    intervalRef.current = setInterval(triggerBar, 3200);
  };

  const stopSynthesizedChime = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const toggleMusic = () => {
    const { audioUrl } = content.music;
    if (audioUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(audioUrl);
        audioRef.current.loop = true;
        audioRef.current.volume = 0.35;
      }
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }

    if (isPlaying) {
      stopSynthesizedChime();
      setIsPlaying(false);
    } else {
      startSynthesizedChime();
      setIsPlaying(true);
    }
  };

  if (!content.music.enabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <motion.button
        type="button"
        onClick={toggleMusic}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? content.music.ariaMute : content.music.ariaPlay}
        title={isPlaying ? content.music.ariaMute : content.music.ariaPlay}
        className="flex items-center gap-2 rounded-full ivory-card px-3.5 py-2 text-xs font-medium text-ink shadow-soft transition hover:border-mauve-deep/60"
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full ${
            isPlaying ? 'bg-mauve-deep text-ivory-paper animate-pulse' : 'bg-mauve/20 text-mauve-deep'
          }`}
        >
          {isPlaying ? <FaMusic className="text-xs" /> : <FaVolumeMute className="text-xs" />}
        </span>
        <span className="hidden sm:inline tracking-wide">
          {isPlaying ? content.music.soundOn : content.music.soundOff}
        </span>
      </motion.button>
    </div>
  );
}

function FloatingControls({ onReplayIntro }) {
  return (
    <motion.button
      type="button"
      onClick={onReplayIntro}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.45 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      aria-label={content.replayIntro}
      title={content.replayIntro}
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full ivory-card px-3.5 py-2 text-xs font-medium text-ink shadow-soft transition hover:border-mauve-deep/60"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mauve/20 text-mauve-deep">
        <FaFilm className="text-xs" />
      </span>
      <span className="hidden sm:inline tracking-wide">{content.replayIntro}</span>
    </motion.button>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroRunKey((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen bg-ivory-canvas text-ink selection:bg-mauve/25 selection:text-ink">
      <AnimatePresence>
        {showIntro && (
          <WebGLIntro key={introRunKey} onComplete={handleCompleteIntro} />
        )}
      </AnimatePresence>

      {/* Full-Viewport Interactive WebGL Silk Shader & 3D Bokeh Particles */}
      <WebGLBackdrop />

      {/* Main Invitation UI — Smoothly Revealed When Intro Completes */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={
          showIntro
            ? { opacity: 0, y: 20, scale: 0.985 }
            : {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              }
        }
        style={{ pointerEvents: showIntro ? 'none' : 'auto' }}
      >
        {/* Top Sticky Transparent -> Solid Navigation */}
        <Navbar />

        {/* Main Invitation Sections in Order */}
        <main className="relative z-10">
          <Hero isVisible={!showIntro} />
          <SaveTheDate />
          <Venue />
        </main>
      </motion.div>

      <AnimatePresence>
        {!showIntro && <FloatingControls onReplayIntro={handleReplayIntro} />}
      </AnimatePresence>
      <AnimatePresence>{!showIntro && <MusicToggle />}</AnimatePresence>
    </div>
  );
}
