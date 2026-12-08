export const locales = ['en', 'ja', 'ko', 'th', 'vi', 'zh-hans', 'zh-hant'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const localeCookie = 'ac_locale';

/** Legacy cookie/path values migrated to script-based codes. */
export const legacyLocaleMap: Record<string, Locale> = {
  zh: 'zh-hans',
  tw: 'zh-hant',
};

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  th: 'ภาษาไทย',
  vi: 'Tiếng Việt',
  'zh-hans': '简体中文',
  'zh-hant': '正體中文',
};

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  th: 'th',
  vi: 'vi',
  'zh-hans': 'zh-Hans',
  'zh-hant': 'zh-Hant',
};

export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function normalizeLocale(value: string | undefined | null): Locale | null {
  if (!value) return null;
  if (isLocale(value)) return value;
  return legacyLocaleMap[value] ?? null;
}
