import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { GiDiamondRing } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';

/**
 * Top Language Toggle Pill (English / हिंदी)
 */
function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full border border-mauve/45 bg-ivory-paper/85 p-0.5 text-[11px] font-medium shadow-sm"
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 transition-all ${
          lang === 'en'
            ? 'bg-mauve-deep text-ivory-paper font-semibold shadow-sm'
            : 'text-ink-soft hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        className={`rounded-full px-2.5 py-1 transition-all ${
          lang === 'hi'
            ? 'bg-mauve-deep text-ivory-paper font-semibold shadow-sm'
            : 'text-ink-soft hover:text-ink'
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}

/**
 * Sticky Responsive Navbar
 * Warm frosted ivory-blush header with crisp M & F monogram, EN/हिंदी switcher, and mobile drawer.
 */
export default function Navbar() {
  const { content } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory-paper/90 backdrop-blur-md border-b border-mauve/25 shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Couple Monogram Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-ink focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-mauve/55 bg-ivory-paper/85 text-mauve-deep shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-mauve-deep">
            <GiDiamondRing className="text-lg" />
          </span>
          <span className="font-serif text-xl sm:text-2xl font-semibold uppercase tracking-[0.16em] text-antique-gradient leading-none">
            {content.couple.monogram}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {content.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-mauve-deep after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-mauve-deep after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Top Language Toggle + CTA / Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageToggle />

          <a
            href="#date"
            className="hidden md:inline-block rounded-full border border-mauve-deep/45 bg-ivory-paper/85 px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-mauve-deep transition-all hover:bg-mauve-deep hover:text-ivory-paper shadow-sm"
          >
            {content.navCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-mauve/45 bg-ivory-paper/85 text-mauve-deep transition hover:border-mauve-deep"
          >
            {mobileOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden border-t border-mauve/25 bg-ivory-paper/95 backdrop-blur-lg"
          >
            <div className="flex flex-col space-y-1 px-6 py-5">
              {content.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-2.5 text-sm uppercase tracking-[0.2em] text-ink transition hover:bg-ivory-blush hover:text-mauve-deep"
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
