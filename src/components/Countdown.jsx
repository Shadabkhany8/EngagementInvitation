import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Calculates remaining days, hours, minutes, and seconds until target ISO timestamp.
 */
function calculateTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Live Countdown Timer to 29th December Engagement Ceremony
 */
export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(INVITATION_CONTENT.event.isoStartDateTime)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(INVITATION_CONTENT.event.isoStartDateTime));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (timeLeft.total === 0) {
    return (
      <div className="glass-card mx-auto inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wider text-gold-light">
        <span>✨ Today is our Engagement &amp; Ring Ceremony! ✨</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div
      className="mx-auto grid max-w-md grid-cols-4 gap-2 sm:gap-3.5"
      role="timer"
      aria-label="Countdown to engagement"
    >
      {units.map((unit) => (
        <motion.div
          key={unit.label}
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-2xl border border-gold/30 bg-emerald-dark/70 backdrop-blur-md px-2 py-3 sm:px-4 sm:py-4 shadow-gold"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-light/70 to-transparent" />
          <span className="block font-serif text-2xl font-semibold text-gold-gradient sm:text-4xl tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.22em] text-cream/70 sm:text-[11px]">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
