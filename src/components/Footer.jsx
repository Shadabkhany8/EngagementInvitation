import React from 'react';
import { motion } from 'framer-motion';
import { GiRing } from 'react-icons/gi';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Footer Sanctuary — Deep Midnight Emerald with Champagne Gold Seal & Dua
 */
export default function Footer() {
  const { couple, event, footer, venue } = INVITATION_CONTENT;

  return (
    <footer className="relative overflow-hidden border-t border-gold/30 bg-emerald-radial pt-20 pb-14 px-4 sm:px-6 text-center">
      <div className="pointer-events-none absolute inset-0 islamic-pattern opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-gold/10 blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-emerald-dark/80 text-gold-bright shadow-gold">
          <GiRing className="text-2xl" />
        </div>

        <h2 className="font-script text-4xl sm:text-6xl text-gold-gradient">
          {couple.bride} &amp; {couple.groom}
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-serif text-lg sm:text-2xl italic text-cream/90">
          {footer.headline}
        </p>

        {/* Hashtag Seal */}
        <div className="mt-6">
          <span className="inline-block rounded-full border border-gold/50 bg-emerald-dark/75 px-7 py-2.5 text-sm font-medium tracking-[0.18em] text-gold-light shadow-gold">
            {couple.hashtag}
          </span>
        </div>

        {/* Dua / Blessing Box */}
        <div className="mx-auto mt-9 max-w-xl glass-card rounded-3xl px-6 py-6">
          <p className="font-arabic text-xl sm:text-2xl text-gold-light" dir="rtl" lang="ar">
            {footer.duaArabic}
          </p>
          <p className="mt-2.5 text-xs sm:text-sm italic text-cream/80 leading-relaxed">
            “{footer.duaEnglish}”
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-10 border-t border-gold/20 pt-6 text-xs text-cream/60 space-y-1.5">
          <p className="tracking-wider uppercase text-[11px] text-gold-light/75">
            {event.fullDateDisplay} • {venue.name} • {event.shortLabel}
          </p>
          <p className="text-cream/75">{footer.credit}</p>
        </div>
      </motion.div>
    </footer>
  );
}
