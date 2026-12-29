import { useEffect, useState } from 'react';
import { getTranslations } from '../translations';
import type { Language } from '../translations';

export type Theme = 'dark' | 'light';

function readLanguage(): Language {
  try {
    return localStorage.getItem('mahsa-lang') === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
}

function readTheme(): Theme {
  try {
    return localStorage.getItem('mahsa-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function useSitePreferences() {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'fa' ? 'rtl' : 'ltr';
    root.dataset.theme = theme;

    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute('content', theme === 'dark' ? '#1f1f1f' : '#fbfbfb');

    try {
      localStorage.setItem('mahsa-lang', language);
      localStorage.setItem('mahsa-theme', theme);
    } catch {
      // Preferences remain usable when browser storage is unavailable.
    }
  }, [language, theme]);

  return { language, setLanguage, theme, setTheme, text: getTranslations(language) };
}