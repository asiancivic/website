import type { Locale } from './config';
import { localizePath } from './utils';

export const historyLocales = ['en', 'zh-hans', 'zh-hant'] as const;
export type HistoryLocale = (typeof historyLocales)[number];

export function isHistoryLocale(value: string | undefined | null): value is HistoryLocale {
  return !!value && (historyLocales as readonly string[]).includes(value);
}

export function resolveHistoryLocale(locale: Locale): HistoryLocale {
  return isHistoryLocale(locale) ? locale : 'en';
}

export const historySlugs = [
  'prologue',
  'timeline',
  'chapter-1',
  'chapter-2',
  'chapter-3',
  'chapter-4',
  'chapter-5',
  'chapter-6',
  'memorial',
  'about',
] as const;

export type HistorySlug = (typeof historySlugs)[number];

type HistoryUi = {
  section: string;
  exhibit: string;
  hubLead: string;
  indexTitle: string;
  indexLead: string;
  indexNote: string;
  backHome: string;
  backHistory: string;
  contents: string;
  prev: string;
  next: string;
  pageOf: (current: number, total: number) => string;
};

export type HistoryExhibit = {
  id: string;
  title: string;
  description: string;
  path: string;
};

type HistoryPageMeta = {
  slug: HistorySlug;
  title: string;
  eyebrow: string;
  description: string;
};

const uiByLocale: Record<HistoryLocale, HistoryUi> = {
  en: {
    section: 'History',
    exhibit: 'Asian American',
    hubLead: 'Collected histories. More exhibits may be added over time.',
    indexTitle: 'Still a stranger here.',
    indexLead: 'A city, and a history of migration — leaving, living, and looking for belonging.',
    indexNote: 'Read one section at a time. Use Prev and Next to move between pages.',
    backHome: 'Asian Civic home',
    backHistory: 'All history',
    contents: 'Contents',
    prev: 'Prev',
    next: 'Next',
    pageOf: (current, total) => `${current} / ${total}`,
  },
  'zh-hans': {
    section: '历史',
    exhibit: 'Asian American',
    hubLead: '历史专题列表。之后还会继续增加其他条目。',
    indexTitle: '在这里，仍是异乡。',
    indexLead: '一座城市，一段移民史。关于离开、生活，与寻找归属。',
    indexNote: '分页阅读。使用「上一页」「下一页」翻页。',
    backHome: 'Asian Civic 首页',
    backHistory: '全部历史',
    contents: '目录',
    prev: '上一页',
    next: '下一页',
    pageOf: (current, total) => `${current} / ${total}`,
  },
  'zh-hant': {
    section: '歷史',
    exhibit: 'Asian American',
    hubLead: '歷史專題列表。之後還會繼續增加其他條目。',
    indexTitle: '在這裡，仍是異鄉。',
    indexLead: '一座城市，一段移民史。關於離開、生活，與尋找歸屬。',
    indexNote: '分頁閱讀。使用「上一頁」「下一頁」翻頁。',
    backHome: 'Asian Civic 首頁',
    backHistory: '全部歷史',
    contents: '目錄',
    prev: '上一頁',
    next: '下一頁',
    pageOf: (current, total) => `${current} / ${total}`,
  },
};

const exhibitsByLocale: Record<HistoryLocale, HistoryExhibit[]> = {
  en: [
    {
      id: 'asianamerican',
      title: 'Asian American',
      description: 'New York Asian American stories — migration, exclusion, work, and belonging.',
      path: '/history/asianamerican/',
    },
  ],
  'zh-hans': [
    {
      id: 'asianamerican',
      title: 'Asian American',
      description: '纽约亚裔美国人故事——迁移、排斥、工作与归属。',
      path: '/history/asianamerican/',
    },
  ],
  'zh-hant': [
    {
      id: 'asianamerican',
      title: 'Asian American',
      description: '紐約亞裔美國人故事——遷移、排斥、工作與歸屬。',
      path: '/history/asianamerican/',
    },
  ],
};

const pagesByLocale: Record<HistoryLocale, HistoryPageMeta[]> = {
  en: [
    {
      slug: 'prologue',
      title: 'If one day you must leave home',
      eyebrow: 'Prologue',
      description: 'A prologue about leaving, arrival, and belonging.',
    },
    {
      slug: 'timeline',
      title: 'From here, into New York',
      eyebrow: 'Timeline',
      description: 'A chapter guide arranged by time.',
    },
    {
      slug: 'chapter-1',
      title: 'Arriving in New York',
      eyebrow: 'Chapter 1 · Mid-to-late 19th century',
      description: 'Early migration routes, laundries, and community formation.',
    },
    {
      slug: 'chapter-2',
      title: 'The people who were refused',
      eyebrow: 'Chapter 2 · Exclusion and violence',
      description: 'Exclusion laws, violence, and community response.',
    },
    {
      slug: 'chapter-3',
      title: 'They had already seen you',
      eyebrow: 'Chapter 3 · Images and imagination',
      description: 'Newspapers, Yellow Peril narratives, and Hollywood images.',
    },
    {
      slug: 'chapter-4',
      title: 'The door opened a little. Families still waited.',
      eyebrow: 'Chapter 4 · 1943–1965',
      description: 'Repeal of Exclusion, paper sons, and family reunion.',
    },
    {
      slug: 'chapter-5',
      title: 'New faces, a new New York',
      eyebrow: 'Chapter 5 · 1965–late 20th century',
      description: 'Migration, garment workers, strikes, and new communities.',
    },
    {
      slug: 'chapter-6',
      title: 'The road ends; life continues',
      eyebrow: 'Chapter 6 · Into today',
      description: 'Contemporary journeys, work, and mutual care.',
    },
    {
      slug: 'memorial',
      title: 'Their names',
      eyebrow: 'Memorial',
      description: 'A memorial list with short notes.',
    },
    {
      slug: 'about',
      title: 'About',
      eyebrow: 'About this page',
      description: 'Credits and source notes.',
    },
  ],
  'zh-hans': [
    {
      slug: 'prologue',
      title: '如果有一天，你必须离开家乡',
      eyebrow: '序言',
      description: '一段关于离开、抵达与归属的序言。',
    },
    {
      slug: 'timeline',
      title: '从这里，走进纽约',
      eyebrow: '时间线',
      description: '按时间排列的章节导览。',
    },
    {
      slug: 'chapter-1',
      title: '初到纽约',
      eyebrow: '第一章 · 19 世纪中后期',
      description: '早期移民路线、洗衣店与社区形成。',
    },
    {
      slug: 'chapter-2',
      title: '被拒绝的人',
      eyebrow: '第二章 · 排斥与暴力',
      description: '排华法律、暴力事件与社区回应。',
    },
    {
      slug: 'chapter-3',
      title: '在他们认识你之前，已经看过你',
      eyebrow: '第三章 · 影像与想象',
      description: '报刊、黄祸叙事与好莱坞影像。',
    },
    {
      slug: 'chapter-4',
      title: '门开了一点。家人还在等',
      eyebrow: '第四章 · 1943—1965',
      description: '废止排华、纸儿子与家庭团聚。',
    },
    {
      slug: 'chapter-5',
      title: '新的面孔，新的纽约',
      eyebrow: '第五章 · 1965—20 世纪末',
      description: '移民、制衣工人、罢工与新社群。',
    },
    {
      slug: 'chapter-6',
      title: '路走完了，日子还要继续',
      eyebrow: '第六章 · 走到今天',
      description: '当代迁移、工作与互相照应。',
    },
    {
      slug: 'memorial',
      title: '他们的名字',
      eyebrow: '纪念',
      description: '纪念区：名字与简短说明。',
    },
    {
      slug: 'about',
      title: '关于',
      eyebrow: '关于本页',
      description: '整理说明与资料提示。',
    },
  ],
  'zh-hant': [
    {
      slug: 'prologue',
      title: '如果有一天，你必須離開家鄉',
      eyebrow: '序言',
      description: '一段關於離開、抵達與歸屬的序言。',
    },
    {
      slug: 'timeline',
      title: '從這裡，走進紐約',
      eyebrow: '時間線',
      description: '按時間排列的章節導覽。',
    },
    {
      slug: 'chapter-1',
      title: '初到紐約',
      eyebrow: '第一章 · 19 世紀中後期',
      description: '早期移民路線、洗衣店與社區形成。',
    },
    {
      slug: 'chapter-2',
      title: '被拒絕的人',
      eyebrow: '第二章 · 排斥與暴力',
      description: '排華法律、暴力事件與社區回應。',
    },
    {
      slug: 'chapter-3',
      title: '在他們認識你之前，已經看過你',
      eyebrow: '第三章 · 影像與想像',
      description: '報刊、黃禍敘事與好萊塢影像。',
    },
    {
      slug: 'chapter-4',
      title: '門開了一點。家人還在等',
      eyebrow: '第四章 · 1943—1965',
      description: '廢止排華、紙兒子與家庭團聚。',
    },
    {
      slug: 'chapter-5',
      title: '新的面孔，新的紐約',
      eyebrow: '第五章 · 1965—20 世紀末',
      description: '移民、製衣工人、罷工與新社群。',
    },
    {
      slug: 'chapter-6',
      title: '路走完了，日子還要繼續',
      eyebrow: '第六章 · 走到今天',
      description: '當代遷移、工作與互相照應。',
    },
    {
      slug: 'memorial',
      title: '他們的名字',
      eyebrow: '紀念',
      description: '紀念區：名字與簡短說明。',
    },
    {
      slug: 'about',
      title: '關於',
      eyebrow: '關於本頁',
      description: '整理說明與資料提示。',
    },
  ],
};

export function historyUi(locale: Locale): HistoryUi {
  return uiByLocale[resolveHistoryLocale(locale)];
}

export function historyPages(locale: Locale): HistoryPageMeta[] {
  return pagesByLocale[resolveHistoryLocale(locale)];
}

export function historyExhibits(locale: Locale): HistoryExhibit[] {
  return exhibitsByLocale[resolveHistoryLocale(locale)];
}

export function historySectionHref(locale: Locale): string {
  return localizePath('/history/', resolveHistoryLocale(locale));
}

export function historyHref(slug: HistorySlug | '', locale: Locale): string {
  const base =
    slug === '' ? '/history/asianamerican/' : `/history/asianamerican/${slug}/`;
  return localizePath(base, resolveHistoryLocale(locale));
}

export function getHistoryNeighbors(slug: HistorySlug, locale: Locale) {
  const pages = historyPages(locale);
  const index = pages.findIndex((page) => page.slug === slug);
  const withHref = (page: HistoryPageMeta | undefined) =>
    page
      ? {
          ...page,
          href: historyHref(page.slug, locale),
        }
      : null;

  return {
    index,
    prev: withHref(index > 0 ? pages[index - 1] : undefined),
    next: withHref(index >= 0 && index < pages.length - 1 ? pages[index + 1] : undefined),
    current: withHref(index >= 0 ? pages[index] : undefined),
    total: pages.length,
  };
}
