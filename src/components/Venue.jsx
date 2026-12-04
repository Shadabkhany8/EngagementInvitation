import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaDirections, FaMapMarkerAlt, FaTshirt } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Venue Section
 * Displays Green Oasis Farm details, dress code, embedded Google Map, and Get Directions CTA.
 */
export default function Venue() {
  const { venue } = INVITATION_CONTENT;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-dark via-emerald-deep to-emerald-dark py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 floral-pattern opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-gold font-medium">
            {venue.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-cream">
            {venue.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Venue Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold mb-5">
                <FaMapMarkerAlt className="text-xl" />
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-gold-gradient">
                {venue.name}
              </h3>

              <div className="mt-5 space-y-4 text-sm text-cream/85">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="mt-1 text-gold shrink-0" />
                  <div>
                    <p className="font-medium text-cream">{venue.addressLine1}</p>
                    <p className="text-cream/70">{venue.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaClock className="mt-1 text-rosegold shrink-0" />
                  <p>{venue.timing}</p>
                </div>

                {/* Dress Code Box */}
                <div className="mt-6 rounded-2xl border border-rosegold/35 bg-rosegold/10 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-rosegold-light font-semibold">
                    <FaTshirt className="text-sm" />
                    <span>{venue.dressCodeTitle}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-cream/90 leading-relaxed">
                    {venue.dressCode}
                  </p>
                </div>
              </div>
            </div>

            <motion.a
              href={venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-shimmer px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-emerald-dark shadow-gold transition hover:shadow-gold-lg"
            >
              <FaDirections className="text-base" />
              <span>{venue.directionsLabel}</span>
            </motion.a>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-3xl p-2.5 sm:p-3 overflow-hidden min-h-[340px] sm:min-h-[420px] flex"
          >
            <iframe
              title="Map showing Green Oasis Farm"
              src={venue.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px] rounded-2xl border-0 grayscale-[15%] contrast-[1.05]"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
