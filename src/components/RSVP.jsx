import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FaCheckCircle, FaPaperPlane, FaTimes } from 'react-icons/fa';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Fires celebratory gold, emerald, cream, and rose-gold confetti bursts on RSVP submit.
 */
function fireCelebrationConfetti() {
  const colors = ['#D4AF37', '#F3DF99', '#0B3D2E', '#FDF6E3', '#D49B94'];
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.65 },
    colors,
  });
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.7 },
      colors,
    });
  }, 200);
}

/**
 * RSVP Section
 * Gold-bordered glassmorphic form with validation, confetti burst, and success toast.
 */
export default function RSVP() {
  const { rsvp } = INVITATION_CONTENT;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '2',
    attending: 'yes',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const guestCount = Number(formData.guests);
    if (
      formData.attending === 'yes' &&
      (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 15)
    ) {
      nextErrors.guests = 'Please choose between 1 and 15 guests.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    fireCelebrationConfetti();
    setSubmittedRecord({ ...formData });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 6000);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData({
      name: '',
      email: '',
      guests: '2',
      attending: 'yes',
      message: '',
    });
    setErrors({});
  };

  const inputBaseClass =
    'w-full rounded-xl border border-gold/35 bg-emerald-dark/65 px-4 py-3 text-sm text-cream placeholder-cream/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30';

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-dark via-emerald-deep to-emerald-dark py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 floral-pattern opacity-65" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-gold font-medium">
            {rsvp.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-cream">
            {rsvp.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-cream/75">
            {rsvp.subtitle}
          </p>
          <span className="mt-3 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs tracking-wider text-gold-light">
            {rsvp.deadlineNote}
          </span>
        </motion.div>

        {/* Glassmorphic RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-6 sm:p-10 shadow-2xl"
        >
          {submittedRecord ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold-light">
                <FaCheckCircle className="text-3xl" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
                {rsvp.successTitle}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-cream/85 leading-relaxed">
                {submittedRecord.attending === 'yes'
                  ? rsvp.successMessageYes
                  : rsvp.successMessageNo}
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-gold/25 bg-emerald-dark/55 p-4 text-left text-xs sm:text-sm text-cream/80 space-y-1.5">
                <p>
                  <span className="text-gold-light font-medium">Guest:</span>{' '}
                  {submittedRecord.name}
                </p>
                <p>
                  <span className="text-gold-light font-medium">Response:</span>{' '}
                  {submittedRecord.attending === 'yes'
                    ? `Joyfully Attending (${submittedRecord.guests} ${
                        Number(submittedRecord.guests) === 1 ? 'Guest' : 'Guests'
                      })`
                    : 'Unable to Attend'}
                </p>
                {submittedRecord.message.trim() && (
                  <p>
                    <span className="text-gold-light font-medium">Blessing / Note:</span>{' '}
                    {submittedRecord.message}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-7 rounded-full border border-gold/50 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-emerald-dark"
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-gold-light"
                  >
                    Full Name *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Ayesha Siddiqui"
                    className={inputBaseClass}
                    required
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rosegold-light">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="rsvp-email"
                    className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-gold-light"
                  >
                    Email Address *
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className={inputBaseClass}
                    required
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rosegold-light">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Attending Toggle */}
                <div>
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-gold-light">
                    Attending Engagement? *
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'yes', label: 'Yes, In Sha Allah' },
                      { value: 'no', label: 'Regretfully No' },
                    ].map((opt) => {
                      const active = formData.attending === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, attending: opt.value }))
                          }
                          className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-medium transition ${
                            active
                              ? 'border-gold bg-gold/20 text-gold-light shadow-gold'
                              : 'border-gold/30 bg-emerald-dark/50 text-cream/70 hover:border-gold/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-gold-light"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={formData.guests}
                    onChange={handleChange('guests')}
                    disabled={formData.attending === 'no'}
                    className={`${inputBaseClass} disabled:opacity-50`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={String(num)} className="bg-emerald-dark text-cream">
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="mt-1.5 text-xs text-rosegold-light">{errors.guests}</p>
                  )}
                </div>
              </div>

              {/* Message / Dua */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-gold-light"
                >
                  Warm Wishes &amp; Duas (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Share a blessing or note for Mehvish & Fahad..."
                  className={inputBaseClass}
                />
              </div>

              {/* Submit CTA */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-shimmer px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-emerald-dark shadow-gold transition hover:shadow-gold-lg"
              >
                <FaPaperPlane />
                <span>{rsvp.submitLabel}</span>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Success Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 w-[92%] max-w-md rounded-2xl border border-gold/60 bg-emerald-dark/95 px-5 py-4 text-cream shadow-gold-lg backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <FaCheckCircle className="mt-0.5 text-lg text-gold shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gold-light">{rsvp.successTitle}</p>
                <p className="mt-0.5 text-xs text-cream/80">
                  Thank you, {submittedRecord?.name}! Your response has been recorded.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowToast(false)}
                aria-label="Dismiss notification"
                className="text-cream/60 hover:text-gold-light"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
