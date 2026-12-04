import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Generates and triggers download of an .ics calendar file for the Engagement ceremony.
 */
function downloadEngagementIcs() {
  const { couple, event, venue } = INVITATION_CONTENT;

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
    `UID:engagement-mehvish-fahad-${event.year}@greenoasisfarm`,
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
 * Save The Date Section — Luminous Warm Silk Ivory Contrast Canvas
 */
export default function SaveTheDate() {
  const { event, saveTheDate, venue } = INVITATION_CONTENT;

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

  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <section
      id="date"
      className="relative overflow-hidden bg-ivory-radial py-20 sm:py-28 px-4 sm:px-6 text-emerald-dark"
    >
      {/* Subtle geometric pattern on ivory */}
      <div className="pointer-events-none absolute inset-0 ivory-pattern" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold/70" />
            <p className="text-xs uppercase tracking-[0.34em] text-gold-dark font-semibold">
              {saveTheDate.eyebrow}
            </p>
            <span className="h-[1px] w-10 bg-gold/70" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
            {saveTheDate.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-emerald-rich/80 leading-relaxed">
            {saveTheDate.description}
          </p>
        </motion.div>

        {/* Two-Column Luxury Foil Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Silk Ivory Foil Invitation Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 ivory-foil-card rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
          >
            {/* Double hairline gold inner frame */}
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/30" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-emerald-deep px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-gold-light shadow-sm">
                <GiRing className="text-base text-gold-bright" />
                <span>{event.title}</span>
              </div>

              <div className="my-6">
                <span className="block font-serif text-8xl sm:text-[6.5rem] font-bold leading-none text-emerald-deep tracking-tight">
                  {event.dayNumber}
                </span>
                <span className="mt-2 block font-script text-4xl sm:text-5xl text-gold-dark">
                  {event.monthName}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-[0.32em] text-rosegold-deep font-medium">
                  {event.weekday}
                </span>
              </div>

              <div className="space-y-3 border-t border-gold/30 pt-6 text-sm text-emerald-deep">
                <div className="flex items-center justify-center gap-2.5">
                  <FaMapMarkerAlt className="text-gold-dark shrink-0" />
                  <span className="font-semibold text-emerald-deep">{venue.name}</span>
                </div>
                <div className="flex items-center justify-center gap-2.5 text-emerald-rich">
                  <FaClock className="text-rosegold-deep shrink-0" />
                  <span>{event.timeDisplay}</span>
                </div>
                <p className="text-xs italic text-emerald-rich/80">{event.ceremonyNote}</p>
              </div>

              <motion.button
                type="button"
                onClick={downloadEngagementIcs}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-deep px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-gold-light border border-gold/60 shadow-ivory transition hover:bg-emerald-dark hover:shadow-gold"
              >
                <FaCalendarPlus className="text-base text-gold-bright" />
                <span>{saveTheDate.buttonLabel}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Deep Velvet Emerald Calendar Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl bg-emerald-radial p-6 sm:p-8 text-cream border border-gold/45 shadow-ivory relative overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 islamic-pattern opacity-45" />

            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-gold/25 pb-4 mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-rosegold-light font-medium">
                    Mark Your Calendar
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-gold-gradient">
                    {event.monthName} {event.year}
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-emerald-dark/80 text-gold-bright shadow-gold">
                  <GiRing className="text-2xl" />
                </div>
              </div>

              {/* Weekday Header */}
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-gold-light/70 mb-2">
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
                          ? 'bg-gold-shimmer text-emerald-dark font-bold shadow-gold ring-2 ring-gold-light ring-offset-2 ring-offset-emerald-deep'
                          : 'text-cream/80 hover:bg-gold/15 hover:text-gold-light'
                      }`}
                    >
                      <span>{cell.day}</span>
                      {cell.isTarget && (
                        <motion.span
                          animate={{ scale: [1, 1.32, 1], opacity: [0.85, 0.15, 0.85] }}
                          transition={{ repeat: Infinity, duration: 2.4 }}
                          className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Highlight Legend */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-gold/25 bg-emerald-dark/70 px-4 py-3 text-xs sm:text-sm text-cream">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full bg-gold-bright ring-2 ring-gold-light/50" />
                  <span className="font-medium text-gold-light">
                    {event.fullDateDisplay} — {event.title}
                  </span>
                </div>
                <span className="hidden sm:inline font-serif italic text-rosegold-light">
                  {venue.name}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
