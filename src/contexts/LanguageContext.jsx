import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Lang } from '../lang';
import { SITE } from '../i18n/site';
import { PORTAL } from '../i18n/portal';

const LanguageContext = createContext();

export const LANGUAGES = ['en', 'ar', 'es', 'pt'];

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// The original copy (src/lang.jsx) with the redesigned sections' copy merged
// on top; English fills any key a translation is missing.
const buildCopy = (code) => ({
  ...Lang.en, ...SITE.en, ...PORTAL.en,
  ...(Lang[code] || {}), ...(SITE[code] || {}), ...(PORTAL[code] || {}),
});

export const LanguageProvider = ({ children }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    const saved = localStorage.getItem('lang');
    return LANGUAGES.includes(saved) ? saved : 'en';
  });

  const langValue = useMemo(() => buildCopy(selectedLanguage), [selectedLanguage]);

  useEffect(() => {
    localStorage.setItem('lang', selectedLanguage);
    // Set document direction for RTL support
    const dir = selectedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = selectedLanguage;
  }, [selectedLanguage]);

  const changeLanguage = (language) => {
    if (LANGUAGES.includes(language)) setSelectedLanguage(language);
  };

  const value = {
    selectedLanguage,
    langValue,
    changeLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
