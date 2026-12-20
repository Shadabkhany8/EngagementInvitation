import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';
import { EditorialFlourish } from './FloralBotanicals';
import WebGLSeal3D from './WebGLSeal3D';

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
 * Warm blush-ivory editorial showcase with December 29 highlight card and .ics calendar export.
 */
export default function SaveTheDate() {
  const { content } = useLanguage();
  const { event, saveTheDate, venue } = content;

  const calendarDays = useMemo(() => {
    const targetDay = Number(event.dayNumber) || 29;
    const firstWeekday = new Date(event.year, 11, 1).getDay();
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
      className="relative overflow-hidden bg-ivory-blush/40 backdrop-blur-[1px] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 botanical-lattice opacity-55" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="font-display text-xs uppercase tracking-[0.3em] text-mauve-deep font-medium">
            {saveTheDate.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ink">
            {saveTheDate.heading}
          </h2>
          <EditorialFlourish className="mt-3" />
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-ink-soft leading-relaxed">
            {saveTheDate.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Large "29 December" Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 ivory-card rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
          >
            <div className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t border-l border-mauve/55 rounded-tl-xl" />
            <div className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b border-r border-mauve/55 rounded-br-xl" />

            {/* 3D WebGL Champagne & Rose Medallion Crest */}
            <WebGLSeal3D className="-mt-2 mb-2" />

            <div className="inline-flex items-center gap-2 rounded-full border border-mauve/40 bg-ivory-blush/80 px-4 py-1 text-xs uppercase tracking-[0.2em] text-mauve-deep">
              <GiRing className="text-base text-gold-dark" />
              <span>{event.title}</span>
            </div>

            <div className="my-6">
              <span className="block font-serif text-7xl sm:text-8xl font-bold leading-none text-antique-gradient">
                {event.dayNumber}
              </span>
              <span className="mt-2 block font-serif italic text-3xl sm:text-4xl text-mauve-deep">
                {event.monthName}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-[0.3em] text-ink-muted">
                {event.weekday}
              </span>
            </div>

            <div className="space-y-3 border-t border-mauve/25 pt-6 text-sm text-ink-soft">
              <div className="flex items-center justify-center gap-2.5">
                <FaMapMarkerAlt className="text-mauve-deep shrink-0" />
                <span className="font-semibold text-ink">{venue.name}</span>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <FaClock className="text-sage shrink-0" />
                <span>{event.timeDisplay}</span>
              </div>
              <p className="text-xs italic text-ink-muted">{event.ceremonyNote}</p>
            </div>

            <motion.button
              type="button"
              onClick={() => downloadEngagementIcs(content)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-mauve-shimmer px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-ivory-paper shadow-soft transition hover:opacity-95"
            >
              <FaCalendarPlus className="text-base" />
              <span>{saveTheDate.buttonLabel}</span>
            </motion.button>
          </motion.div>

          {/* Right Column: Calendar Card Highlighting December 29 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 ivory-card rounded-3xl p-6 sm:p-8 text-ink"
          >
            <div className="flex items-center justify-between border-b border-mauve/25 pb-4 mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sage font-semibold">
                  {saveTheDate.calendarMarkLabel}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                  {event.monthName} {event.year}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-mauve/35 bg-ivory-blush text-mauve-deep shadow-sm">
                <GiRing className="text-2xl" />
              </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wider text-mauve-deep mb-2">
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
                    className={`relative flex h-9 sm:h-11 items-center justify-center rounded-full text-sm font-medium transition ${
                      cell.isTarget
                        ? 'bg-mauve-deep text-ivory-paper font-bold shadow-md ring-2 ring-gold-light ring-offset-2 ring-offset-ivory-paper'
                        : 'text-ink-soft hover:bg-ivory-blush'
                    }`}
                  >
                    <span>{cell.day}</span>
                    {cell.isTarget && (
                      <motion.span
                        animate={{ scale: [1, 1.24, 1], opacity: [0.85, 0.2, 0.85] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-mauve"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Highlight Legend */}
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-mauve/25 bg-ivory-blush/80 px-4 py-3 text-xs sm:text-sm text-ink">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-mauve-deep ring-2 ring-gold-light" />
                <span className="font-semibold">
                  {event.fullDateDisplay} — {event.title}
                </span>
              </div>
              <span className="hidden sm:inline font-serif italic text-mauve-deep">
                {venue.name}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
