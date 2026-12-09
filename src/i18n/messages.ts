import { parse as parseYaml } from 'yaml';
import { locales, type Locale } from './config';

type Pillar = { title: string; body: string };
type Affirmation = {
  eyebrow: string;
  title: string;
  lines: string[];
  cta: string;
  note: string;
};
type ManifestoSection = { heading: string; paragraphs: string[] };
type PrincipleItem = { heading: string; body: string };

export type Messages = {
  meta: { siteDescription: string };
  nav: {
    home: string;
    manifesto: string;
    principles: string;
    philosophy: string;
    participate: string;
    history: string;
    skip: string;
    language: string;
    enlargeText: string;
    reduceText: string;
  };
  footer: { tagline: string; disclaimer: string };
  home: {
    eyebrow: string;
    headline: string;
    lead: string;
    description: string;
    ctaManifesto: string;
    ctaParticipate: string;
    pillars: Pillar[];
    affirmation: Affirmation;
  };
  manifesto: {
    title: string;
    eyebrow: string;
    description: string;
    subtitle: string;
    sections: ManifestoSection[];
    closing: [string, string] | string[];
  };
  principles: {
    title: string;
    eyebrow: string;
    description: string;
    intro: string;
    items: PrincipleItem[];
  };
  philosophy: {
    title: string;
    eyebrow: string;
    description: string;
    paragraphs: string[];
    listTitle: string;
    items: string[];
    closing: string;
  };
  participate: {
    title: string;
    eyebrow: string;
    description: string;
    intro: string;
    waysTitle: string;
    ways: string[];
    contactTitle: string;
    contactBody: string;
    githubLabel: string;
  };
};

const rawFiles = import.meta.glob('../content/i18n/*/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function splitFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw.trim() };
  return {
    data: (parseYaml(match[1]) as Record<string, unknown>) ?? {},
    body: match[2].trim(),
  };
}

function paragraphsFromBody(body: string): string[] {
  if (!body) return [];
  return body
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
}

function sectionsFromBody(body: string): ManifestoSection[] {
  if (!body) return [];
  return body
    .split(/^## /m)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const nl = part.indexOf('\n');
      const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
      const rest = nl === -1 ? '' : part.slice(nl + 1).trim();
      return { heading, paragraphs: paragraphsFromBody(rest) };
    });
}

function principleItemsFromBody(body: string): PrincipleItem[] {
  return sectionsFromBody(body).map((section) => ({
    heading: section.heading,
    body: section.paragraphs.join('\n\n'),
  }));
}

function loadLocale(locale: Locale): Messages {
  const prefix = `../content/i18n/${locale}/`;
  const read = (name: string) => {
    const key = Object.keys(rawFiles).find((k) => k.endsWith(`${locale}/${name}.md`));
    if (!key) throw new Error(`Missing i18n markdown: ${prefix}${name}.md`);
    return splitFrontmatter(rawFiles[key]);
  };

  const site = read('site');
  const home = read('home');
  const manifesto = read('manifesto');
  const principles = read('principles');
  const philosophy = read('philosophy');
  const participate = read('participate');

  return {
    meta: site.data.meta as Messages['meta'],
    nav: site.data.nav as Messages['nav'],
    footer: site.data.footer as Messages['footer'],
    home: home.data as Messages['home'],
    manifesto: {
      ...(manifesto.data as Omit<Messages['manifesto'], 'sections'>),
      sections: sectionsFromBody(manifesto.body),
    },
    principles: {
      ...(principles.data as Omit<Messages['principles'], 'items'>),
      items: principleItemsFromBody(principles.body),
    },
    philosophy: {
      ...(philosophy.data as Omit<Messages['philosophy'], 'paragraphs'>),
      paragraphs: paragraphsFromBody(philosophy.body),
    },
    participate: participate.data as Messages['participate'],
  };
}

export const messages = Object.fromEntries(
  locales.map((locale) => [locale, loadLocale(locale)]),
) as Record<Locale, Messages>;

export function t(locale: Locale): Messages {
  return messages[locale];
}
