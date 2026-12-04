import React from 'react';
import { motion } from 'framer-motion';
import { GiRing } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';

/**
 * Footer Section
 * Displays closing In Sha Allah message, #MehvishAndFahad hashtag, Dua, and love credit.
 */
export default function Footer() {
  const { lang, content } = useLanguage();
  const { couple, event, footer, venue } = content;

  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-emerald-dark pt-16 pb-12 px-4 sm:px-6 text-center">
      <div className="pointer-events-none absolute inset-0 islamic-pattern opacity-35" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <GiRing className="text-2xl" />
        </div>

        <h2
          className={`font-serif font-semibold text-3xl sm:text-5xl tracking-wide text-gold-gradient ${
            lang === 'hi' ? 'not-italic' : 'italic'
          }`}
        >
          {couple.bride} &amp; {couple.groom}
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-serif text-lg sm:text-2xl italic text-cream/90">
          {footer.headline}
        </p>

        {/* Hashtag Pill */}
        <div className="mt-6">
          <span className="inline-block rounded-full border border-gold/45 bg-gold/10 px-6 py-2 text-sm font-medium tracking-[0.16em] text-gold-light shadow-gold">
            {couple.hashtag}
          </span>
        </div>

        {/* Dua / Blessing Box */}
        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-gold/20 bg-emerald-deep/45 px-6 py-5">
          <p className="font-arabic text-xl sm:text-2xl text-gold-light" dir="rtl" lang="ar">
            {footer.duaArabic}
          </p>
          <p className="mt-2 text-xs sm:text-sm italic text-cream/75 leading-relaxed">
            “{footer.duaEnglish}”
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-10 border-t border-gold/15 pt-6 text-xs text-cream/60 space-y-1.5">
          <p>
            {event.fullDateDisplay} • {venue.name} • {event.shortLabel}
          </p>
          <p className="text-cream/75">{footer.credit}</p>
        </div>
      </motion.div>
    </footer>
  );
}
