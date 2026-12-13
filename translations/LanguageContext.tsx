import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Language } from './types';
import { applyDomTranslations } from './translateDom';
import { setActiveStoryLanguage } from './storyLoader';

const STORAGE_KEY = 'gyeonggwan_language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
});

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt' || saved === 'ko') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const initial = getInitialLanguage();
    setActiveStoryLanguage(initial);
    return initial;
  });

  const setLanguage = useCallback((lang: Language) => {
    setActiveStoryLanguage(lang);
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    setActiveStoryLanguage(language);
    document.documentElement.lang =
      language === 'pt' ? 'pt-BR' : language === 'ko' ? 'ko-KR' : 'en';

    const root = document.getElementById('root');
    if (!root) return;

    // Immediately translate current DOM
    applyDomTranslations(root, language);

    // Observe dynamic React updates and keep them translated seamlessly
    if (language === 'en') return;

    let rafId: number | null = null;
    const observer = new MutationObserver(() => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        applyDomTranslations(root, language);
      });
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage }),
    [language, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
