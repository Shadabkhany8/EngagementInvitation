import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCalendarAlt, FaChevronDown, FaMapMarkerAlt } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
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
      {/* Outer delicate Islamic geometric mandala */}
      <svg
        viewBox="0 0 500 500"
        className="h-[460px] w-[460px] sm:h-[620px] sm:w-[620px] lg:h-[740px] lg:w-[740px] opacity-25 animate-spin-slow"
      >
        <g stroke="#DFC17B" strokeWidth="0.8" fill="none">
          <circle cx="250" cy="250" r="230" strokeDasharray="6 6" />
          <circle cx="250" cy="250" r="205" />
          <circle cx="250" cy="250" r="175" strokeDasharray="3 5" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 360) / 16;
            return (
              <g key={idx} transform={`rotate(${angle} 250 250)`}>
                <path d="M250 20 Q275 85 250 150 Q225 85 250 20 Z" strokeOpacity="0.55" />
                <circle cx="250" cy="36" r="3" fill="#DFC17B" fillOpacity="0.5" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Counter-rotating rose-gold inner ring */}
      <svg
        viewBox="0 0 360 360"
        className="absolute h-[320px] w-[320px] sm:h-[430px] sm:w-[430px] opacity-25 animate-spin-reverse-slow"
      >
        <g stroke="#D9A79C" strokeWidth="0.9" fill="none">
          <circle cx="180" cy="180" r="162" strokeDasharray="10 6" />
          <rect
            x="65"
            y="65"
            width="230"
            height="230"
            transform="rotate(45 180 180)"
            strokeOpacity="0.45"
          />
          <rect x="65" y="65" width="230" height="230" strokeOpacity="0.45" />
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
      className="mx-auto my-3 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 64" className="h-12 w-24 drop-shadow-[0_0_12px_rgba(223,193,123,0.45)]">
        <defs>
          <linearGradient id="ringGold1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF6DF" />
            <stop offset="50%" stopColor="#DFC17B" />
            <stop offset="100%" stopColor="#B08C46" />
          </linearGradient>
          <linearGradient id="ringRose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E4E0" />
            <stop offset="50%" stopColor="#D9A79C" />
            <stop offset="100%" stopColor="#B57A71" />
          </linearGradient>
        </defs>
        {/* Left Ring */}
        <circle cx="44" cy="34" r="19" fill="none" stroke="url(#ringGold1)" strokeWidth="4" />
        {/* Right Ring */}
        <circle cx="76" cy="34" r="19" fill="none" stroke="url(#ringRose)" strokeWidth="4" />
        {/* Diamond Sparkle on Top */}
        <polygon points="60,6 66,14 60,22 54,14" fill="#FFF9E8" stroke="#DFC17B" strokeWidth="1" />
      </svg>
    </motion.div>
  );
}

/**
 * Hero Section with Parallax Backdrop, Bismillah, Couple Names, Date, Venue & Countdown
 */
export default function Hero() {
  const { lang, content } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const { bismillah, bismillahTranslation, couple, event, venue, scrollLabel } = content;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-emerald-radial pt-24 pb-16 px-4 sm:px-6"
    >
      {/* Parallax Islamic & Floral Pattern Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 islamic-pattern floral-pattern opacity-90"
        aria-hidden="true"
      />

      {/* Ambient warm radial glow */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-gold/10 blur-[120px]"
        aria-hidden="true"
      />

      {/* Rotating Mandala SVG */}
      <MandalaRingDecoration />

      {/* Main Centered Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        {/* Bismillah Header */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-5"
        >
          <p
            className="font-arabic text-xl sm:text-2xl md:text-3xl text-gold-light drop-shadow-sm"
            dir="rtl"
            lang="ar"
          >
            {bismillah}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs tracking-[0.18em] uppercase text-cream/65">
            {bismillahTranslation}
          </p>
        </motion.div>

        {/* Ornamental Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mx-auto mb-5 flex items-center justify-center gap-3"
        >
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-gold/80" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-rosegold-light font-medium">
            {event.shortLabel}
          </span>
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-gold/80" />
        </motion.div>

        {/* Interlocking Rings */}
        <InterlockingRingsIcon />

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="my-2"
        >
          <h1
            className={`font-serif font-semibold text-4xl sm:text-6xl md:text-7xl leading-tight tracking-wide text-gold-gradient drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] ${
              lang === 'hi' ? 'not-italic' : 'italic'
            }`}
          >
            <span className="block">{couple.bride}</span>
            <span className="my-1 block font-serif text-2xl sm:text-3xl italic text-rosegold-light">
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
          className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-cream/80"
        >
          {couple.tagline}
        </motion.p>

        {/* Date & Venue Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-7 mb-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5"
        >
          <div className="glass-card inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm sm:text-base font-medium text-gold-light">
            <FaCalendarAlt className="text-gold shrink-0" />
            <span>{event.fullDateDisplay}</span>
          </div>
          <div className="glass-card inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm sm:text-base font-medium text-cream">
            <FaMapMarkerAlt className="text-rosegold shrink-0" />
            <span>{venue.name}</span>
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

        {/* Scroll-Down Indicator */}
        <motion.a
          href="#date"
          aria-label="Scroll down to Save the Date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-gold-light/80 transition hover:text-gold"
        >
          <span>{scrollLabel}</span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <FaChevronDown className="text-sm" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
