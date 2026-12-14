import fr from './locales/fr';
import en from './locales/en';

export const languages = {
  fr: 'Français',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const locales = Object.keys(languages) as Lang[];

export const defaultLang: Lang = 'fr';
export const showDefaultLang = false;

/** All UI strings, one dictionary per locale (see ./locales). */
export const ui = { fr, en } as const;

export type TranslationKey = keyof typeof fr;

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in ui;
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  return isLang(lang) ? lang : defaultLang;
}

/**
 * Returns `t(key, vars?)`. Values may contain `{name}` placeholders that are
 * filled from `vars`, e.g. t('cta.familyBusinessSince', { founded: 1998 }).
 */
export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey, vars?: Record<string, string | number>): string {
    const text: string = ui[lang][key] ?? ui[defaultLang][key];
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) =>
      name in vars ? String(vars[name]) : match,
    );
  };
}
