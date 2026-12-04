import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaExpandAlt, FaTimes } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Masonry Photo Gallery with Hover Zoom & Interactive Lightbox
 */
export default function Gallery() {
  const { gallery } = INVITATION_CONTENT;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.photos.length) % gallery.photos.length
    );
  }, [gallery.photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % gallery.photos.length
    );
  }, [gallery.photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? gallery.photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-emerald-dark py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 islamic-pattern opacity-40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-gold font-medium">
            {gallery.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-cream">
            {gallery.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-cream/75">
            {gallery.subtitle}
          </p>
        </motion.div>

        {/* Masonry Column Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {gallery.photos.map((photo, index) => {
            const heightClass =
              photo.aspect === 'tall'
                ? 'h-80 sm:h-96'
                : photo.aspect === 'wide'
                ? 'h-56 sm:h-64'
                : 'h-64 sm:h-72';

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold/30 bg-emerald-deep/60 text-left shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
              >
                {failedImages[photo.id] ? (
                  <div
                    className={`flex ${heightClass} w-full flex-col items-center justify-center bg-emerald-deep/90 p-6 text-center`}
                  >
                    <span className="font-script text-3xl text-gold-light">
                      {INVITATION_CONTENT.couple.monogram}
                    </span>
                    <span className="mt-2 text-xs text-cream/70">{photo.caption}</span>
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className={`${heightClass} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110`}
                  />
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-emerald-dark/90 via-emerald-dark/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="self-end flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-emerald-dark/70 text-gold-light">
                    <FaExpandAlt className="text-xs" />
                  </div>
                  <p className="font-serif text-lg italic text-cream">{photo.caption}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-emerald-dark/80 text-gold-light transition hover:bg-gold hover:text-emerald-dark"
              >
                <FaTimes />
              </button>

              <div className="relative w-full overflow-hidden rounded-2xl border border-gold/40 bg-emerald-dark shadow-2xl">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[75vh] w-full object-contain mx-auto"
                />

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-emerald-dark/75 text-gold-light transition hover:bg-gold hover:text-emerald-dark"
                >
                  <FaChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-emerald-dark/75 text-gold-light transition hover:bg-gold hover:text-emerald-dark"
                >
                  <FaChevronRight />
                </button>
              </div>

              <p className="mt-4 font-serif text-lg sm:text-xl italic text-gold-light text-center">
                {activePhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
