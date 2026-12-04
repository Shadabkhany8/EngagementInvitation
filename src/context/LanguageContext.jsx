import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getContent } from '../data/content';

const LanguageContext = createContext(null);

/**
 * Provides active language ('en' by default, or 'hi') and localized content.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      content: getContent(lang),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Hook to access current language ('en' | 'hi'), setter, and localized content.
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
