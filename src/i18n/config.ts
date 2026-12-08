export const locales = ['en', 'ja', 'ko', 'th', 'tw', 'vi', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const localeCookie = 'ac_locale';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  th: 'ภาษาไทย',
  tw: '正體中文',
  vi: 'Tiếng Việt',
  zh: '简体中文',
};

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  th: 'th',
  tw: 'zh-Hant-TW',
  vi: 'vi',
  zh: 'zh-Hans',
};

export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
