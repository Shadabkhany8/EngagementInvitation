import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';
import Countdown from './Countdown';
import WebGLRings3D from './WebGLRings3D';
import {
  BotanicalCornerFlourish,
  CenterRoseWatermark,
  EditorialFlourish,
} from './FloralBotanicals';

/**
 * Hero Section: Interactive 3D-Tilt Floral Arch Invitation over WebGL Silk Canvas
 * Features real 3D WebGL interlocking rings + diamond, fine-art botanical corners,
 * balanced above-the-fold framing, and live countdown.
 */
export default function Hero({ isVisible = true }) {
  const cardRef = useRef(null);

  // Smooth spring 3D tilt for the invitation card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { bismillah, bismillahTranslation, couple, event, venue, scrollLabel } = INVITATION_CONTENT;

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20 pb-14 px-3 sm:px-6"
    >
      {/* Bismillah Header with Clean Clearance */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mb-5 sm:mb-7 text-center px-3"
      >
        <p className="font-arabic text-xl sm:text-2xl text-mauve-deep drop-shadow-sm" dir="rtl" lang="ar">
          {bismillah}
        </p>
        <p className="mt-1 text-[10px] sm:text-xs tracking-[0.16em] uppercase text-ink-soft/85">
          {bismillahTranslation}
        </p>
      </motion.div>

      {/* Interactive 3D Perspective Floral Arch Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={
          isVisible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 28, scale: 0.96 }
        }
        transition={{ duration: 1.05, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{
          perspective: 1100,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 mx-auto w-full max-w-[490px] px-2 sm:px-3"
      >
        {/* Fine-Art Botanical Corner Flourishes positioned cleanly on card edges */}
        <BotanicalCornerFlourish className="absolute -top-6 -left-4 sm:-top-7 sm:-left-7 z-20 w-28 sm:w-36" />
        <BotanicalCornerFlourish
          flipX
          className="absolute -top-6 -right-4 sm:-top-7 sm:-right-7 z-20 w-28 sm:w-36"
        />
        <BotanicalCornerFlourish
          flipY
          className="absolute -bottom-6 -left-4 sm:-bottom-7 sm:-left-7 z-20 w-28 sm:w-36"
        />
        <BotanicalCornerFlourish
          flipX
          flipY
          className="absolute -bottom-6 -right-4 sm:-bottom-7 sm:-right-7 z-20 w-28 sm:w-36"
        />

        {/* Outer Dusty-Rose Architectural Molding Frame */}
        <div className="arch-outer-frame relative rounded-t-[250px] rounded-b-[28px] p-2.5 sm:p-4">
          {/* Architectural Keystone Ornament */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -top-1 z-10 -translate-x-1/2 h-7 w-10 rounded-b-lg border border-mauve-deep/30 bg-gradient-to-b from-[#EFE0DA] to-[#C8A69E] shadow-sm"
          />

          {/* Stepped Inner Arch Groove */}
          <div className="rounded-t-[238px] rounded-b-[20px] border border-[#9E7872]/35 bg-[#EAD8D2]/55 p-1.5 sm:p-2.5">
            {/* Inner Frosted Ivory Paper Canvas */}
            <div className="arch-inner-paper relative overflow-hidden rounded-t-[228px] rounded-b-[14px] px-5 pt-10 pb-9 sm:px-9 sm:pt-12 sm:pb-10 text-center">
              {/* Faint Center Rose Watermark */}
              <CenterRoseWatermark className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-68" />

              <div className="relative z-10">
                {/* Real-Time 3D WebGL Interlocking Gold & Rose-Gold Rings */}
                <WebGLRings3D className="mb-1" />

                <EditorialFlourish className="mb-3" />

                <h2 className="font-display text-base sm:text-xl font-medium tracking-[0.22em] uppercase text-ink">
                  {event.title}
                </h2>

                <p className="mt-2 font-display text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft leading-relaxed max-w-xs mx-auto">
                  {couple.inviteEyebrow}
                </p>

                {/* Couple Names */}
                <div className="my-4 sm:my-5">
                  <h1 className="font-serif italic font-semibold text-4xl sm:text-5xl leading-[1.12] text-antique-gradient">
                    <span className="block">{couple.bride}</span>
                    <span className="my-0.5 block font-serif text-xl sm:text-2xl italic text-mauve-deep">
                      &amp;
                    </span>
                    <span className="block">{couple.groom}</span>
                  </h1>
                </div>

                {/* Editorial Date Seal Bar: 2026 | (29 DEC) | 7 PM Onwards */}
                <div className="mx-auto my-4 sm:my-5 flex max-w-[340px] items-center justify-center gap-3 sm:gap-4">
                  <div className="flex-1 border-y border-ink-soft/35 py-1 text-xs sm:text-sm font-display tracking-[0.16em] text-ink">
                    {event.year}
                  </div>

                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 flex-col items-center justify-center rounded-full border border-ink-soft/60 bg-ivory-paper/90 shadow-sm">
                    <span className="font-serif text-xl sm:text-2xl font-semibold leading-none text-ink">
                      {event.dayNumber}
                    </span>
                    <span className="mt-0.5 font-display text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-ink-soft">
                      {event.shortMonth}
                    </span>
                  </div>

                  <div className="flex-1 border-y border-ink-soft/35 py-1 text-[10px] sm:text-xs font-display tracking-[0.08em] uppercase text-ink">
                    {event.timeDisplay}
                  </div>
                </div>

                {/* Venue Name & City */}
                <p className="font-display text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-ink">
                  {venue.name}
                </p>
                <p className="mt-1 text-[10px] sm:text-xs tracking-[0.12em] uppercase text-ink-muted">
                  {venue.addressLine2}
                </p>

                <p className="mx-auto mt-3 max-w-xs text-[11px] sm:text-xs leading-relaxed text-ink-soft/90">
                  {couple.tagline}
                </p>

                <EditorialFlourish className="mt-4" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Live Countdown Below Arch Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-8 w-full max-w-md"
      >
        <Countdown />
      </motion.div>

      {/* Scroll-Down Indicator */}
      <motion.a
        href="#date"
        aria-label="Scroll down to Save the Date"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.85 }}
        className="relative z-10 mt-7 inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-mauve-deep transition hover:text-ink"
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
