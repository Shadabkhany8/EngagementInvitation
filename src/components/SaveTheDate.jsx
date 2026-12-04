import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';

/**
 * Generates and triggers download of an .ics calendar file for the Engagement ceremony.
 */
function downloadEngagementIcs(content) {
  const { couple, event, venue } = content;

  const formatIcsDate = (iso) => {
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, '0');
    return (
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T` +
      `${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
    );
  };

  const escapeIcs = (str) =>
    String(str).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MehvishAndFahad//EngagementInvitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:engagement-mehvish-fahad-${event.year}@oasisgreenfarms`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(event.isoStartDateTime)}`,
    `DTEND:${formatIcsDate(event.isoEndDateTime)}`,
    `SUMMARY:${escapeIcs(`${couple.bride} & ${couple.groom} — Engagement & Ring Ceremony`)}`,
    `DESCRIPTION:${escapeIcs(event.calendarDescription)}`,
    `LOCATION:${escapeIcs(`${venue.name}, ${venue.addressLine1}`)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mehvish-and-Fahad-Engagement-29-Dec.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Save The Date Section
 * Features large "29" + "December" typography, a calendar-style card highlighting the 29th,
 * Oasis Green Farms details, and an "Add to Calendar" (.ics) download button.
 */
export default function SaveTheDate() {
  const { content } = useLanguage();
  const { event, saveTheDate, venue } = content;

  // Build accurate December grid for the configured year
  const calendarDays = useMemo(() => {
    const targetDay = Number(event.dayNumber) || 29;
    const firstWeekday = new Date(event.year, 11, 1).getDay(); // 0=Sun..6=Sat
    const daysInDec = 31;
    const cells = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push({ key: `empty-${i}`, day: null, isTarget: false });
    }
    for (let d = 1; d <= daysInDec; d += 1) {
      cells.push({ key: `day-${d}`, day: d, isTarget: d === targetDay });
    }
    return cells;
  }, [event.dayNumber, event.year]);

  const weekdays = saveTheDate.weekdays;

  return (
    <section
      id="date"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-dark via-emerald-deep to-emerald-dark py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Subtle floral texture */}
      <div className="pointer-events-none absolute inset-0 floral-pattern opacity-70" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-gold font-medium">
            {saveTheDate.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-cream">
            {saveTheDate.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-cream/75 leading-relaxed">
            {saveTheDate.description}
          </p>
        </motion.div>

        {/* Two-Column Glassmorphic Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Large "29 December" + Event Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 glass-card rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
          >
            {/* Corner ornaments */}
            <div className="pointer-events-none absolute top-3 left-3 h-8 w-8 border-t-2 border-l-2 border-gold/45 rounded-tl-xl" />
            <div className="pointer-events-none absolute bottom-3 right-3 h-8 w-8 border-b-2 border-r-2 border-gold/45 rounded-br-xl" />

            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs uppercase tracking-[0.22em] text-gold-light">
              <GiRing className="text-base text-gold" />
              <span>{event.title}</span>
            </div>

            <div className="my-6">
              <span className="block font-serif text-7xl sm:text-8xl font-bold leading-none text-gold-gradient">
                {event.dayNumber}
              </span>
              <span className="mt-2 block font-script text-4xl sm:text-5xl text-rosegold-light">
                {event.monthName}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-[0.3em] text-cream/70">
                {event.weekday}
              </span>
            </div>

            <div className="space-y-3 border-t border-gold/20 pt-6 text-sm text-cream/90">
              <div className="flex items-center justify-center gap-2.5">
                <FaMapMarkerAlt className="text-gold shrink-0" />
                <span className="font-medium text-gold-light">{venue.name}</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-cream/80">
                <FaClock className="text-rosegold shrink-0" />
                <span>{event.timeDisplay}</span>
              </div>
              <p className="text-xs italic text-cream/70">{event.ceremonyNote}</p>
            </div>

            <motion.button
              type="button"
              onClick={() => downloadEngagementIcs(content)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-shimmer px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-emerald-dark shadow-gold transition hover:shadow-gold-lg"
            >
              <FaCalendarPlus className="text-base" />
              <span>{saveTheDate.buttonLabel}</span>
            </motion.button>
          </motion.div>

          {/* Right Column: Calendar-Style Card Highlighting December 29 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 glass-card-cream rounded-3xl p-6 sm:p-8 text-emerald-dark shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-emerald-deep/15 pb-4 mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-rich font-semibold">
                  {saveTheDate.calendarMarkLabel}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-deep">
                  {event.monthName} {event.year}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-deep text-gold shadow-md">
                <GiRing className="text-2xl" />
              </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wider text-emerald-rich/75 mb-2">
              {weekdays.map((day) => (
                <div key={day} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Month Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
              {calendarDays.map((cell) => {
                if (!cell.day) {
                  return <div key={cell.key} className="h-9 sm:h-11" />;
                }

                return (
                  <div
                    key={cell.key}
                    className={`relative flex h-9 sm:h-11 items-center justify-center rounded-full text-sm font-medium transition ${cell.isTarget
                      ? 'bg-emerald-deep text-gold-light font-bold shadow-lg ring-2 ring-gold ring-offset-2 ring-offset-cream'
                      : 'text-emerald-dark/80 hover:bg-emerald-deep/10'
                      }`}
                  >
                    <span>{cell.day}</span>
                    {cell.isTarget && (
                      <motion.span
                        animate={{ scale: [1, 1.28, 1], opacity: [0.8, 0.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Highlight Legend */}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-emerald-deep/10 px-4 py-3 text-xs sm:text-sm text-emerald-deep">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-emerald-deep ring-2 ring-gold" />
                <span className="font-semibold">
                  {event.fullDateDisplay} — {event.title}
                </span>
              </div>
              <span className="hidden sm:inline font-serif italic text-emerald-rich">
                {venue.name}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
