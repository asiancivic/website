const LOCALES = ['en', 'ja', 'ko', 'th', 'vi', 'zh-hans', 'zh-hant', 'bo', 'sa'];
const LEGACY_LOCALES = { zh: 'zh-hans', tw: 'zh-hant' };
const DEFAULT_LOCALE = 'en';
const COOKIE = 'ac_locale';

function isLocale(value) {
  return LOCALES.includes(value);
}

function normalizeLocale(value) {
  if (!value) return null;
  if (isLocale(value)) return value;
  return LEGACY_LOCALES[value] ?? null;
}

function matchTagToLocale(tag) {
  const lower = tag.toLowerCase();
  const language = lower.split('-')[0];

  // Traditional Chinese by script (and common browser region tags).
  if (
    lower.includes('hant') ||
    lower.startsWith('zh-tw') ||
    lower.startsWith('zh-hk') ||
    lower.startsWith('zh-mo')
  ) {
    return 'zh-hant';
  }

  // Simplified Chinese by script, or generic zh.
  if (lower.includes('hans') || language === 'zh' || lower.startsWith('zh-')) {
    return 'zh-hans';
  }

  // Exact locale codes and simple two-letter tags.
  // Do not treat bare `tw` as Chinese — that is the ISO 639-1 code for Twi.
  if (isLocale(lower)) return lower;
  if (isLocale(language)) return language;
  return null;
}

function parseAcceptLanguage(header) {
  if (!header) return DEFAULT_LOCALE;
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
    const matched = matchTagToLocale(tag);
    if (matched) return matched;
  }
  return DEFAULT_LOCALE;
}

function readCookie(header) {
  if (!header) return null;
  const match = header.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return null;
  try {
    const value = decodeURIComponent(match[1]);
    return normalizeLocale(value);
  } catch {
    return null;
  }
}

function isAsset(pathname) {
  if (pathname.startsWith('/_astro/') || pathname.startsWith('/favicon')) return true;
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}

function localeCookieHeader(locale) {
  return `${COOKIE}=${encodeURIComponent(locale)}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

/**
 * Negotiate locale once, only on bare `/`, and only when `ac_locale` is unset.
 * Prefixed routes and later visits keep the URL the visitor asked for.
 */
export async function onRequest(context) {
  const { next, request } = context;
  const url = new URL(request.url);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return next();
  }
  if (isAsset(url.pathname)) return next();
  if (url.pathname !== '/') return next();

  const cookieLocale = readCookie(request.headers.get('Cookie'));
  if (cookieLocale) return next();

  const preferred = parseAcceptLanguage(request.headers.get('Accept-Language'));

  if (preferred === DEFAULT_LOCALE) {
    const response = await next();
    const headers = new Headers(response.headers);
    headers.append('Set-Cookie', localeCookieHeader(preferred));
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const target = new URL(`/${preferred}/`, url.origin);
  target.search = url.search;
  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      'Set-Cookie': localeCookieHeader(preferred),
    },
  });
}
