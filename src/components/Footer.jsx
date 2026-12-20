import React from 'react';
import { motion } from 'framer-motion';
import { GiRing } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';
import { EditorialFlourish } from './FloralBotanicals';

/**
 * Footer Section
 * Warm blush-ivory footer with In Sha Allah headline, #MehvishAndFahad hashtag, Dua, and credit.
 */
export default function Footer() {
  const { lang, content } = useLanguage();
  const { couple, event, footer, venue } = content;

  return (
    <footer className="relative overflow-hidden border-t border-mauve/30 bg-ivory-canvas/55 backdrop-blur-sm pt-16 pb-12 px-4 sm:px-6 text-center">
      <div className="pointer-events-none absolute inset-0 botanical-lattice opacity-40" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-mauve/45 bg-ivory-blush text-mauve-deep">
          <GiRing className="text-2xl" />
        </div>

        <h2
          className={`font-serif font-semibold text-3xl sm:text-5xl tracking-wide text-antique-gradient ${
            lang === 'hi' ? 'not-italic' : 'italic'
          }`}
        >
          {couple.bride} &amp; {couple.groom}
        </h2>

        <EditorialFlourish className="mt-3" />

        <p className="mx-auto mt-4 max-w-xl font-serif text-lg sm:text-2xl italic text-ink-soft">
          {footer.headline}
        </p>

        {/* Hashtag Pill */}
        <div className="mt-6">
          <span className="inline-block rounded-full border border-mauve/45 bg-ivory-paper px-6 py-2 text-sm font-medium tracking-[0.16em] text-mauve-deep shadow-sm">
            {couple.hashtag}
          </span>
        </div>

        {/* Dua / Blessing Box */}
        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-mauve/30 bg-ivory-paper/90 px-6 py-5 shadow-sm">
          <p className="font-arabic text-xl sm:text-2xl text-mauve-deep" dir="rtl" lang="ar">
            {footer.duaArabic}
          </p>
          <p className="mt-2 text-xs sm:text-sm italic text-ink-soft leading-relaxed">
            “{footer.duaEnglish}”
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-10 border-t border-mauve/20 pt-6 text-xs text-ink-muted space-y-1.5">
          <p>
            {event.fullDateDisplay} • {venue.name} • {event.shortLabel}
          </p>
          <p className="text-ink-soft">{footer.credit}</p>
        </div>
      </motion.div>
    </footer>
  );
}
