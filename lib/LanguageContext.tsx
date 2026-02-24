'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, languages, type TranslationKey, type Language } from './translations';

type LanguageContextType = {
  language: string;
  setLanguage: (code: string) => void;
  t: (key: keyof TranslationKey) => string;
  currentLanguage: Language;
  dir: 'ltr' | 'rtl';
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<string>('en');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('oilgasre_lang') : null;
    if (saved && translations[saved]) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((code: string) => {
    setLanguageState(code);
    localStorage.setItem('oilgasre_lang', code);
    const lang = languages.find((l) => l.code === code);
    document.documentElement.dir = lang?.dir ?? 'ltr';
    document.documentElement.lang = code;
  }, []);

  const t = useCallback(
    (key: keyof TranslationKey): string => {
      return translations[language]?.[key] ?? translations['en'][key];
    },
    [language]
  );

  const currentLanguage = languages.find((l) => l.code === language) ?? languages[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLanguage, dir: currentLanguage.dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
