'use client';

import { useState, useEffect } from 'react';
import { Language } from '@/types';
import { getLanguageFromCookie, setLanguageCookie } from '@/lib/i18n';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('pt-BR');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = getLanguageFromCookie();
    setLanguage(savedLang);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    setLanguageCookie(lang);
  };

  return {
    language: mounted ? language : 'pt-BR',
    changeLanguage,
    mounted,
  };
}

