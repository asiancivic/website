import {
  defaultLocale,
  isLocale,
  localeCookie,
  locales,
  prefixedLocales,
  type Locale,
} from './config';

export function getLocaleFromPath(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  if (isLocale(seg) && seg !== defaultLocale) return seg;
  return defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && isLocale(parts[0]) && parts[0] !== defaultLocale) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return pathname || '/';
}

export function localizePath(pathname: string, locale: Locale): string {
  const base = stripLocalePrefix(pathname);
  if (locale === defaultLocale) {
    return base.endsWith('/') || base === '/' ? base : `${base}/`;
  }
  if (base === '/') return `/${locale}/`;
  const cleaned = base.replace(/\/$/, '');
  return `/${locale}${cleaned}/`;
}

function matchTagToLocale(tag: string, available: readonly Locale[]): Locale | null {
  const lower = tag.toLowerCase();
  const language = lower.split('-')[0];

  // Traditional Chinese (Taiwan / Hong Kong / Macau / Hant) → tw
  if (
    available.includes('tw') &&
    (lower.startsWith('zh-tw') ||
      lower.startsWith('zh-hk') ||
      lower.startsWith('zh-mo') ||
      lower.includes('hant') ||
      lower === 'tw')
  ) {
    return 'tw';
  }

  // Simplified Chinese / generic zh → zh
  if (available.includes('zh') && (language === 'zh' || lower.startsWith('zh-'))) {
    return 'zh';
  }

  if (isLocale(language) && available.includes(language)) {
    return language;
  }

  return null;
}

export function parseAcceptLanguage(
  header: string | null,
  available: readonly Locale[] = locales,
): Locale {
  if (!header) return defaultLocale;

  const ranked = header
    .split(',')
    .map((part, index) => {
      const [tagRaw, ...params] = part.trim().split(';');
      const tag = tagRaw.toLowerCase();
      let q = 1;
      for (const p of params) {
        const m = p.trim().match(/^q=([0-9.]+)$/);
        if (m) q = Number(m[1]);
      }
      return { tag, q, index };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of ranked) {
    const matched = matchTagToLocale(tag, available);
    if (matched) return matched;
  }
  return defaultLocale;
}

export function readLocaleCookie(cookieHeader: string | null): Locale | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${localeCookie}=([^;]+)`));
  if (!match) return null;
  try {
    const value = decodeURIComponent(match[1]);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function resolvePreferredLocale(request: Request): Locale {
  return (
    readLocaleCookie(request.headers.get('cookie')) ??
    parseAcceptLanguage(request.headers.get('accept-language'))
  );
}

export { defaultLocale, localeCookie, locales, prefixedLocales };
