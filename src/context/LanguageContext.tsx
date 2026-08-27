'use client';

// ==============================================================================
// Language Context & Provider for English / Hindi Bilingual Support
// ==============================================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import { I18N_DICTIONARY } from '@/lib/constants';

type Language = 'en' | 'hi';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof I18N_DICTIONARY.en) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('jh_portal_lang') as Language;
    if (saved && (saved === 'en' || saved === 'hi')) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('jh_portal_lang', newLang);
    }
  };

  const t = (key: keyof typeof I18N_DICTIONARY.en): string => {
    const dict = I18N_DICTIONARY[lang] || I18N_DICTIONARY.en;
    return dict[key] || I18N_DICTIONARY.en[key] || (key as string);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
