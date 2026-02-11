import { Language, Translations } from '@/types';
import ptBR from '@/locales/pt-BR.json';
import enUS from '@/locales/en-US.json';
import esES from '@/locales/es-ES.json';

const translations: Record<Language, Translations> = {
  'pt-BR': ptBR as unknown as Translations,
  'en-US': enUS as unknown as Translations,
  'es-ES': esES as unknown as Translations,
};

export function getTranslations(lang: Language = 'pt-BR'): Translations {
  return translations[lang] || translations['pt-BR'];
}

export function setLanguageCookie(lang: Language) {
  if (typeof document !== 'undefined') {
    document.cookie = `lang=${lang}; path=/; max-age=31536000`;
  }
}

export function getLanguageFromCookie(): Language {
  if (typeof document !== 'undefined') {
    const cookies = document.cookie.split(';');
    const langCookie = cookies.find((c) => c.trim().startsWith('lang='));
    if (langCookie) {
      const lang = langCookie.split('=')[1].trim() as Language;
      if (['pt-BR', 'en-US', 'es-ES'].includes(lang)) {
        return lang;
      }
    }
  }
  return 'pt-BR';
}

