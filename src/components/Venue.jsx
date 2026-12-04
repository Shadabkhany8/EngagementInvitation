import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaDirections, FaMapMarkerAlt, FaPalette } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Venue Section — Luminous Silk Ivory Canvas with Deep Velvet Emerald Venue Card
 */
export default function Venue() {
  const { venue } = INVITATION_CONTENT;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-ivory-radial py-20 sm:py-28 px-4 sm:px-6 text-emerald-dark"
    >
      <div className="pointer-events-none absolute inset-0 ivory-pattern" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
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
              {venue.eyebrow}
            </p>
            <span className="h-[1px] w-10 bg-gold/70" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
            {venue.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Deep Velvet Emerald Venue Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-emerald-radial p-7 sm:p-9 text-cream border border-gold/45 shadow-ivory flex flex-col justify-between"
          >
            <div className="pointer-events-none absolute inset-0 islamic-pattern opacity-40" />

            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/45 bg-emerald-dark/80 text-gold-bright mb-5 shadow-gold">
                <FaMapMarkerAlt className="text-xl" />
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-gold-gradient">
                {venue.name}
              </h3>

              <div className="mt-5 space-y-4 text-sm text-cream/85">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="mt-1 text-gold-bright shrink-0" />
                  <div>
                    <p className="font-medium text-cream">{venue.addressLine1}</p>
                    <p className="text-cream/70">{venue.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaClock className="mt-1 text-rosegold shrink-0" />
                  <p>{venue.timing}</p>
                </div>

                {/* Dress Code Palette Box with Visual Color Swatches */}
                <div className="mt-6 rounded-2xl border border-gold/30 bg-emerald-dark/70 p-4">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                    <FaPalette className="text-sm text-rosegold-light" />
                    <span>{venue.dressCodeTitle}</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-cream/85 leading-relaxed">
                    {venue.dressCode}
                  </p>
                  {venue.dressCodeSwatches && (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {venue.dressCodeSwatches.map((swatch) => (
                        <div key={swatch.name} className="flex items-center gap-1.5">
                          <span
                            className="h-4 w-4 rounded-full border border-gold/60 shadow-sm"
                            style={{ backgroundColor: swatch.color }}
                            title={swatch.name}
                          />
                          <span className="text-[11px] text-cream/75">{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <motion.a
              href={venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative z-10 mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-shimmer px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-emerald-dark shadow-gold transition hover:shadow-gold-lg"
            >
              <FaDirections className="text-base" />
              <span>{venue.directionsLabel}</span>
            </motion.a>
          </motion.div>

          {/* Silk Ivory & Champagne Gold Framed Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 ivory-foil-card relative rounded-3xl p-3 sm:p-4 overflow-hidden min-h-[340px] sm:min-h-[440px] flex"
          >
            <div className="pointer-events-none absolute top-6 left-6 z-10 inline-flex items-center gap-2 rounded-full bg-emerald-deep/90 backdrop-blur-md border border-gold/50 px-4 py-1.5 text-xs font-medium text-gold-light shadow-md">
              <FaMapMarkerAlt className="text-gold-bright" />
              <span>{venue.name}</span>
            </div>
            <iframe
              title="Map showing Green Oasis Farm"
              src={venue.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px] rounded-2xl border border-gold/30"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
