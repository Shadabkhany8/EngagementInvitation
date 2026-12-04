import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaMusic, FaVolumeMute } from 'react-icons/fa';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Petals from './components/Petals';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SaveTheDate from './components/SaveTheDate';
import OurStory from './components/OurStory';
import Venue from './components/Venue';
import Footer from './components/Footer';

/**
 * Golden Ring Page Loader
 * Displays briefly on initial load with a dual-ring gold spinner and couple monogram.
 */
function GoldenLoader() {
  const { content } = useLanguage();

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-emerald-dark islamic-pattern"
      aria-label="Loading engagement invitation"
    >
      <div className="relative flex items-center justify-center w-32 h-32">
        {/* Outer rotating gold ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-gold/25 border-t-gold border-r-rosegold"
        />
        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'linear' }}
          className="absolute inset-3 rounded-full border border-gold-light/20 border-b-gold-light"
        />
        {/* Monogram */}
        <span className="font-serif text-2xl font-semibold uppercase tracking-[0.14em] text-gold-gradient">
          {content.couple.monogram}
        </span>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-5 font-arabic text-xl text-gold-light/90"
        dir="rtl"
      >
        {content.bismillah}
      </motion.p>
      <p className="mt-1 text-xs uppercase tracking-[0.28em] text-cream/70">
        {content.loaderLabel}
      </p>
    </motion.div>
  );
}

/**
 * Floating Ambient Music Toggle
 * Uses optional audioUrl from content.js or synthesizes a soothing golden chime progression
 * via the browser Web Audio API so it works reliably offline without external audio files.
 */
function MusicToggle() {
  const { content } = useLanguage();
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

    // Gentle D-major / Hijaz-inspired warm harp arpeggio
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
    <motion.button
      type="button"
      onClick={toggleMusic}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? content.music.ariaMute : content.music.ariaPlay}
      title={isPlaying ? content.music.ariaMute : content.music.ariaPlay}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full glass-card px-4 py-2.5 text-xs font-medium text-gold-light shadow-gold transition hover:border-gold/70"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full ${
          isPlaying ? 'bg-gold text-emerald-dark animate-pulse' : 'bg-gold/15 text-gold'
        }`}
      >
        {isPlaying ? <FaMusic className="text-xs" /> : <FaVolumeMute className="text-xs" />}
      </span>
      <span className="hidden sm:inline tracking-wide">
        {isPlaying ? content.music.soundOn : content.music.soundOff}
      </span>
    </motion.button>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-emerald-dark text-cream selection:bg-gold/30 selection:text-cream">
        <AnimatePresence>{loading && <GoldenLoader />}</AnimatePresence>

        {/* Ambient Floating Golden Petals */}
        <Petals />

        {/* Top Sticky Transparent -> Solid Navigation */}
        <Navbar />

        {/* Main Invitation Sections in Order */}
        <main className="relative z-10">
          <Hero />
          <SaveTheDate />
          <OurStory />
          <Venue />
        </main>

        <Footer />
        <MusicToggle />
      </div>
    </LanguageProvider>
  );
}
