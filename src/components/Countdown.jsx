import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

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
  const { content } = useLanguage();
  const targetIso = content.event.isoStartDateTime;
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetIso));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIso));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetIso]);

  if (timeLeft.total === 0) {
    return (
      <div className="glass-card mx-auto inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wider text-gold-light">
        <span>{content.countdown.todayBanner}</span>
      </div>
    );
  }

  const units = [
    { key: 'days', label: content.countdown.units.days, value: timeLeft.days },
    { key: 'hours', label: content.countdown.units.hours, value: timeLeft.hours },
    { key: 'minutes', label: content.countdown.units.minutes, value: timeLeft.minutes },
    { key: 'seconds', label: content.countdown.units.seconds, value: timeLeft.seconds },
  ];

  return (
    <div
      className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4"
      role="timer"
      aria-label={content.countdown.ariaLabel}
    >
      {units.map((unit) => (
        <motion.div
          key={unit.key}
          whileHover={{ y: -3 }}
          className="glass-card flex flex-col items-center justify-center rounded-2xl px-2 py-3 sm:px-4 sm:py-4"
        >
          <span className="font-serif text-2xl font-semibold text-gold-light sm:text-4xl tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-cream/75 sm:text-xs">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
