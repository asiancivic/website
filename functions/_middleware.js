const LOCALES = ['en', 'zh', 'ja', 'ko'];
const DEFAULT_LOCALE = 'en';
const COOKIE = 'ac_locale';

function isLocale(value) {
  return LOCALES.includes(value);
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
    const language = tag.split('-')[0];
    if (isLocale(language)) return language;
  }
  return DEFAULT_LOCALE;
}

function readCookie(header) {
  if (!header) return null;
  const match = header.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return null;
  try {
    const value = decodeURIComponent(match[1]);
    return isLocale(value) ? value : null;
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
