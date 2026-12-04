import React from 'react';
import { motion } from 'framer-motion';
import { FaComments, FaHeart, FaStar } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import { INVITATION_CONTENT } from '../data/content';

const ICON_MAP = {
  sparkles: FaStar,
  chat: FaComments,
  heart: FaHeart,
  ring: GiRing,
};

/**
 * Our Story Timeline Section — Midnight Emerald Velvet Canvas
 */
export default function OurStory() {
  const { story } = INVITATION_CONTENT;

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-emerald-radial py-20 sm:py-28 px-4 sm:px-6"
    >
      <div
        className="pointer-events-none absolute inset-0 islamic-pattern opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[30rem] w-[30rem] rounded-full bg-gold/5 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold/60" />
            <p className="text-xs uppercase tracking-[0.34em] text-gold-light font-medium">
              {story.eyebrow}
            </p>
            <span className="h-[1px] w-10 bg-gold/60" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-gold-gradient">
            {story.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-cream/75 leading-relaxed">
            {story.subtitle}
          </p>
        </motion.div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Center Spine on Desktop / Left Spine on Mobile */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/65 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-14">
            {story.milestones.map((item, idx) => {
              const IconComponent = ICON_MAP[item.icon] || FaHeart;
              const isLeftOnDesktop = idx % 2 === 0;
              const chapterNumber = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative flex items-start md:items-center"
                >
                  {/* Milestone Diamond Medallion */}
                  <div className="absolute left-6 md:left-1/2 z-10 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-2xl rotate-45 border border-gold/80 bg-emerald-dark text-gold-bright shadow-gold">
                    <IconComponent className="-rotate-45 text-base" />
                  </div>

                  {/* Alternating Card Wrapper */}
                  <div
                    className={`w-full pl-16 md:pl-0 md:w-1/2 ${
                      isLeftOnDesktop ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12 md:text-left'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7 transition-colors hover:border-gold/55"
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                      <div
                        className={`flex items-center gap-2.5 ${
                          isLeftOnDesktop ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="font-serif text-sm italic text-gold/75">
                          Chapter {chapterNumber}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-rosegold" />
                        <span className="inline-block rounded-full border border-rosegold/40 bg-rosegold/10 px-3 py-0.5 text-[10px] uppercase tracking-[0.2em] text-rosegold-light">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-gold-light">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
