import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import Countdown from './Countdown';
import {
  BottomLeftFloralCluster,
  BottomRightFloralCluster,
  CenterRoseWatermark,
  EditorialFlourish,
  TopLeftFloralCluster,
  TopRightFloralCluster,
} from './FloralBotanicals';

/**
 * Delicate Interlocking Engagement Rings Sketch (matching reference illustration)
 */
function DelicateRingsSketch() {
  return (
    <svg
      viewBox="0 0 88 52"
      fill="none"
      aria-hidden="true"
      className="h-9 w-16 text-ink-soft/75"
    >
      <circle cx="31" cy="29" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="31" cy="29" r="11" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      <circle cx="53" cy="29" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="53" cy="29" r="11" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      {/* Small diamond solitaire */}
      <polygon
        points="53,8 59,14 53,20 47,14"
        fill="#FFFDFB"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M47 14 H59" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * Hero Section: Classical Floral Arch Engagement Invitation Card
 * Features layered dusty-rose arch molding, watercolor corner florals, center rose
 * watermark, classical serif typography, circular date seal, and live countdown.
 */
export default function Hero() {
  const { lang, content } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const { bismillah, bismillahTranslation, couple, event, venue, scrollLabel } = content;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-blush-radial pt-24 pb-16 px-3 sm:px-6"
    >
      {/* Parallax Soft Botanical Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 botanical-lattice opacity-80"
        aria-hidden="true"
      />

      {/* Soft ambient blush & sage washes */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-mauve-light/35 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-sage-soft/55 blur-[110px]"
        aria-hidden="true"
      />

      {/* Bismillah Top Blessing */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mb-5 text-center px-2"
      >
        <p className="font-arabic text-xl sm:text-2xl text-mauve-deep" dir="rtl" lang="ar">
          {bismillah}
        </p>
        <p className="mt-0.5 text-[10px] sm:text-xs tracking-[0.16em] uppercase text-ink-muted">
          {bismillahTranslation}
        </p>
      </motion.div>

      {/* Architectural Floral Arch Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 mx-auto w-full max-w-[540px] px-2 sm:px-4"
      >
        {/* Watercolor Botanical Corner Clusters */}
        <TopLeftFloralCluster className="absolute -top-8 -left-6 sm:-top-10 sm:-left-12 z-20 w-36 sm:w-52" />
        <TopRightFloralCluster className="absolute -top-8 -right-6 sm:-top-10 sm:-right-12 z-20 w-36 sm:w-52" />
        <BottomLeftFloralCluster className="absolute -bottom-8 -left-6 sm:-bottom-10 sm:-left-12 z-20 w-36 sm:w-52" />
        <BottomRightFloralCluster className="absolute -bottom-8 -right-6 sm:-bottom-10 sm:-right-12 z-20 w-36 sm:w-52" />

        {/* Outer Dusty-Rose Architectural Molding Frame */}
        <div className="arch-outer-frame relative rounded-t-[270px] rounded-b-[28px] p-3 sm:p-5">
          {/* Architectural Keystone Ornament at Arch Apex */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -top-1.5 z-10 -translate-x-1/2 h-9 w-12 rounded-b-lg border border-mauve-deep/30 bg-gradient-to-b from-[#EFE0DA] to-[#C8A69E] shadow-sm"
          />

          {/* Stepped Inner Arch Groove */}
          <div className="rounded-t-[256px] rounded-b-[20px] border border-[#9E7872]/35 bg-[#EAD8D2]/60 p-2 sm:p-3">
            {/* Inner Cream-Ivory Paper Canvas */}
            <div className="arch-inner-paper relative overflow-hidden rounded-t-[244px] rounded-b-[14px] px-5 pt-16 pb-12 sm:px-10 sm:pt-20 sm:pb-14 text-center">
              {/* Faint Center Rose Watermark */}
              <CenterRoseWatermark className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80" />

              {/* Inner Content */}
              <div className="relative z-10">
                <EditorialFlourish className="mb-4" />

                <h2 className="font-display text-lg sm:text-2xl font-medium tracking-[0.2em] uppercase text-ink">
                  {event.title}
                </h2>

                <p className="mt-3 font-display text-[11px] sm:text-xs tracking-[0.18em] uppercase text-ink-soft leading-relaxed max-w-xs mx-auto">
                  {couple.inviteEyebrow}
                </p>

                {/* Couple Names */}
                <div className="relative my-6 sm:my-7">
                  <h1
                    className={`font-serif font-semibold text-4xl sm:text-5xl md:text-[52px] leading-tight text-antique-gradient ${
                      lang === 'hi' ? 'not-italic' : 'italic'
                    }`}
                  >
                    <span className="block">{couple.bride}</span>
                    <span className="my-1 block font-serif text-2xl sm:text-3xl italic text-mauve-deep">
                      &amp;
                    </span>
                    <span className="block">{couple.groom}</span>
                  </h1>

                  {/* Delicate Interlocking Rings beside the names */}
                  <div className="mt-2 flex justify-center sm:absolute sm:right-2 sm:top-1/2 sm:-translate-y-1/2 sm:mt-0">
                    <DelicateRingsSketch />
                  </div>
                </div>

                {/* Editorial Date Seal Bar: 2026 | (29 DEC) | 7 PM Onwards */}
                <div className="mx-auto my-6 flex max-w-sm items-center justify-center gap-3 sm:gap-5">
                  <div className="flex-1 border-y border-ink-soft/35 py-1.5 text-xs sm:text-sm font-display tracking-[0.16em] text-ink">
                    {event.year}
                  </div>

                  <div className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 flex-col items-center justify-center rounded-full border border-ink-soft/60 bg-ivory-paper/85 shadow-sm">
                    <span className="font-serif text-2xl sm:text-[26px] font-semibold leading-none text-ink">
                      {event.dayNumber}
                    </span>
                    <span className="mt-0.5 font-display text-[10px] tracking-[0.14em] uppercase text-ink-soft">
                      {event.shortMonth}
                    </span>
                  </div>

                  <div className="flex-1 border-y border-ink-soft/35 py-1.5 text-[11px] sm:text-xs font-display tracking-[0.1em] uppercase text-ink">
                    {event.timeDisplay}
                  </div>
                </div>

                {/* Venue Name & City */}
                <p className="font-display text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-ink">
                  {venue.name}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs tracking-[0.12em] uppercase text-ink-muted">
                  {venue.addressLine2}
                </p>

                <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-ink-soft/90">
                  {couple.tagline}
                </p>

                <EditorialFlourish className="mt-5" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Live Countdown Below Arch Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35 }}
        className="relative z-10 mt-10 w-full max-w-md"
      >
        <Countdown />
      </motion.div>

      {/* Scroll-Down Indicator */}
      <motion.a
        href="#date"
        aria-label="Scroll down to Save the Date"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 mt-8 inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-mauve-deep transition hover:text-ink"
      >
        <span>{scrollLabel}</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FaChevronDown className="text-sm" />
        </motion.span>
      </motion.a>
    </section>
  );
}
