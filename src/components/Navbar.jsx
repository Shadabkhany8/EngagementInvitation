import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { GiRing } from 'react-icons/gi';
import { INVITATION_CONTENT } from '../data/content';

/**
 * Sticky Luxury Floating Navbar
 * Transparent at top of Hero, transitioning into a sleek champagne-gold bordered
 * emerald glass pill on scroll with active section tracking.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = INVITATION_CONTENT.navigation.map((item) => item.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'max-w-5xl rounded-full bg-emerald-dark/90 backdrop-blur-xl border border-gold/35 shadow-glass px-5 sm:px-7 py-2.5'
            : 'max-w-6xl px-4 sm:px-6 lg:px-8 py-5 bg-transparent'
        }`}
      >
        {/* Couple Monogram Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-cream focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-emerald-deep/80 text-gold-bright transition-transform duration-300 group-hover:scale-105 group-hover:border-gold-light">
            <GiRing className="text-lg" />
          </span>
          <span className="font-script text-2xl sm:text-3xl text-gold-gradient leading-none pt-1">
            {INVITATION_CONTENT.couple.monogram}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {INVITATION_CONTENT.navigation.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[11px] uppercase tracking-[0.22em] transition-colors ${
                  isActive ? 'text-gold-light font-medium' : 'text-cream/80 hover:text-gold-light'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveDot"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-light"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Quick Save the Date CTA */}
        <div className="hidden md:block">
          <a
            href="#date"
            className="rounded-full border border-gold/55 bg-gold/15 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light transition-all hover:bg-gold-shimmer hover:text-emerald-dark hover:shadow-gold"
          >
            Save the Date
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-emerald-deep/80 text-gold-light transition hover:border-gold"
        >
          {mobileOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            aria-label="Mobile navigation"
            className="md:hidden mx-3 mt-2 overflow-hidden rounded-3xl border border-gold/30 bg-emerald-dark/95 backdrop-blur-xl shadow-glass"
          >
            <div className="flex flex-col space-y-1 px-5 py-4">
              {INVITATION_CONTENT.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`rounded-xl px-4 py-2.5 text-xs uppercase tracking-[0.22em] transition ${
                    activeHref === item.href
                      ? 'bg-gold/15 text-gold-light font-medium'
                      : 'text-cream/85 hover:bg-gold/10 hover:text-gold-light'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
