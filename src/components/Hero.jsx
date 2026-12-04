import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCalendarAlt, FaChevronDown, FaMapMarkerAlt } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';
import Countdown from './Countdown';

/**
 * Rotating Mandala & Interlocking Gold Rings SVG Decoration
 */
function MandalaRingDecoration() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 500 500"
        className="h-[480px] w-[480px] sm:h-[660px] sm:w-[660px] lg:h-[780px] lg:w-[780px] opacity-20 animate-spin-slow"
      >
        <g stroke="#C9A24D" strokeWidth="0.7" fill="none">
          <circle cx="250" cy="250" r="236" strokeDasharray="5 7" />
          <circle cx="250" cy="250" r="210" />
          <circle cx="250" cy="250" r="180" strokeDasharray="2 5" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 360) / 16;
            return (
              <g key={idx} transform={`rotate(${angle} 250 250)`}>
                <path d="M250 18 Q276 85 250 152 Q224 85 250 18 Z" strokeOpacity="0.55" />
                <circle cx="250" cy="34" r="2.5" fill="#F2DEAA" fillOpacity="0.5" />
              </g>
            );
          })}
        </g>
      </svg>

      <svg
        viewBox="0 0 360 360"
        className="absolute h-[330px] w-[330px] sm:h-[450px] sm:w-[450px] opacity-20 animate-spin-reverse-slow"
      >
        <g stroke="#D8A7A1" strokeWidth="0.85" fill="none">
          <circle cx="180" cy="180" r="164" strokeDasharray="9 6" />
          <rect
            x="64"
            y="64"
            width="232"
            height="232"
            transform="rotate(45 180 180)"
            strokeOpacity="0.45"
          />
          <rect x="64" y="64" width="232" height="232" strokeOpacity="0.45" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Animated Interlocking Engagement Rings Emblem
 */
function InterlockingRingsIcon() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25 }}
      className="mx-auto my-2 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 64" className="h-11 w-24 drop-shadow-[0_0_14px_rgba(201,162,77,0.45)]">
        <defs>
          <linearGradient id="ringGold1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="50%" stopColor="#C9A24D" />
            <stop offset="100%" stopColor="#8F6B24" />
          </linearGradient>
          <linearGradient id="ringRose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5DFDB" />
            <stop offset="50%" stopColor="#D8A7A1" />
            <stop offset="100%" stopColor="#9E636A" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="35" r="18" fill="none" stroke="url(#ringGold1)" strokeWidth="3.6" />
        <circle cx="76" cy="35" r="18" fill="none" stroke="url(#ringRose)" strokeWidth="3.6" />
        <polygon points="60,6 66,14 60,22 54,14" fill="#FFF7DC" stroke="#C9A24D" strokeWidth="1" />
      </svg>
    </motion.div>
  );
}

/**
 * Hero Section framed inside a Royal Mughal Mehrab Arch Card
 */
export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const { bismillah, bismillahTranslation, couple, event } = INVITATION_CONTENT;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-emerald-radial pt-24 pb-16 px-4 sm:px-6"
    >
      {/* Parallax Islamic & Floral Pattern Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 islamic-pattern floral-pattern opacity-85"
        aria-hidden="true"
      />

      {/* Ambient warm champagne radial halo */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-[140px]"
        aria-hidden="true"
      />

      {/* Rotating Mandala SVG */}
      <MandalaRingDecoration />

      {/* Main Mughal Arch Centerpiece */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-3xl text-center"
      >
        <div className="relative arch-frame glass-card px-5 py-12 sm:px-12 sm:py-16 shadow-glass">
          {/* Inner hairline gold arch border */}
          <div
            className="pointer-events-none absolute inset-3 arch-frame border border-gold/25"
            aria-hidden="true"
          />

          {/* Bismillah Header */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <p
              className="font-arabic text-xl sm:text-2xl md:text-3xl text-gold-light drop-shadow-sm"
              dir="rtl"
              lang="ar"
            >
              {bismillah}
            </p>
            <p className="mt-1 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cream/60">
              {bismillahTranslation}
            </p>
          </motion.div>

          {/* Ornamental Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mx-auto mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/80" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-rosegold-light font-medium">
              {event.shortLabel}
            </span>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/80" />
          </motion.div>

          {/* Interlocking Rings */}
          <InterlockingRingsIcon />

          {/* Couple Names in Script */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="my-2"
          >
            <h1 className="font-script text-5xl sm:text-7xl md:text-[5.25rem] leading-[1.08] text-gold-gradient drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              <span className="block">{couple.bride}</span>
              <span className="my-1 block font-serif text-xl sm:text-2xl italic text-rosegold-light">
                &amp;
              </span>
              <span className="block">{couple.groom}</span>
            </h1>
          </motion.div>

          {/* Subtitle: "are getting engaged" */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-3 font-serif text-xl sm:text-2xl md:text-3xl italic tracking-wide text-cream"
          >
            {couple.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-3 max-w-lg text-xs sm:text-sm leading-relaxed text-cream/75"
          >
            {couple.tagline}
          </motion.p>

          {/* Date & Venue Luxury Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-7 mb-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-emerald-dark/70 px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wider text-gold-light shadow-gold">
              <FaCalendarAlt className="text-gold shrink-0" />
              <span>{event.fullDateDisplay}</span>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-rosegold/40 bg-emerald-dark/70 px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wider text-cream shadow-gold">
              <FaMapMarkerAlt className="text-rosegold shrink-0" />
              <span>{INVITATION_CONTENT.venue.name}</span>
            </div>
          </motion.div>

          {/* Live Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            <Countdown />
          </motion.div>
        </div>

        {/* Scroll-Down Indicator */}
        <motion.a
          href="#date"
          aria-label="Scroll down to Save the Date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-gold-light/80 transition hover:text-gold"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <FaChevronDown className="text-sm" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
