import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types/news';
import { UI_TEXT } from '../data/translations';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof UI_TEXT)['gu'];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('ug_lang');
    if (saved === 'gu' || saved === 'en' || saved === 'hi') return saved;
    return 'gu';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('ug_lang', newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_TEXT[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
