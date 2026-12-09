export type HistoryPage = {
  slug: string;
  href: string;
  title: string;
  eyebrow: string;
  description: string;
};

/** Reading order for pagination (cover/TOC is separate). */
export const historyPages: HistoryPage[] = [
  {
    slug: 'prologue',
    href: '/history/asianamerican/prologue/',
    title: '如果有一天，你必须离开家乡',
    eyebrow: '序言',
    description: '一段关于离开、抵达与归属的序言。',
  },
  {
    slug: 'timeline',
    href: '/history/asianamerican/timeline/',
    title: '从这里，走进纽约',
    eyebrow: '时间线',
    description: '按时间排列的章节导览。',
  },
  {
    slug: 'chapter-1',
    href: '/history/asianamerican/chapter-1/',
    title: '初到纽约',
    eyebrow: '第一章 · 19 世纪中后期',
    description: '早期移民路线、洗衣店与社区形成。',
  },
  {
    slug: 'chapter-2',
    href: '/history/asianamerican/chapter-2/',
    title: '被拒绝的人',
    eyebrow: '第二章 · 排斥与暴力',
    description: '排华法律、暴力事件与社区回应。',
  },
  {
    slug: 'chapter-3',
    href: '/history/asianamerican/chapter-3/',
    title: '在他们认识你之前，已经看过你',
    eyebrow: '第三章 · 影像与想象',
    description: '报刊、黄祸叙事与好莱坞影像。',
  },
  {
    slug: 'chapter-4',
    href: '/history/asianamerican/chapter-4/',
    title: '门开了一点。家人还在等',
    eyebrow: '第四章 · 1943—1965',
    description: '废止排华、纸儿子与家庭团聚。',
  },
  {
    slug: 'chapter-5',
    href: '/history/asianamerican/chapter-5/',
    title: '新的面孔，新的纽约',
    eyebrow: '第五章 · 1965—20 世纪末',
    description: '移民、制衣工人、罢工与新社群。',
  },
  {
    slug: 'chapter-6',
    href: '/history/asianamerican/chapter-6/',
    title: '路走完了，日子还要继续',
    eyebrow: '第六章 · 走到今天',
    description: '当代迁移、工作与互相照应。',
  },
  {
    slug: 'memorial',
    href: '/history/asianamerican/memorial/',
    title: '他们的名字',
    eyebrow: '纪念',
    description: '纪念区：名字与简短说明。',
  },
  {
    slug: 'about',
    href: '/history/asianamerican/about/',
    title: '关于',
    eyebrow: '关于本页',
    description: '整理说明与资料提示。',
  },
];

export function getHistoryNeighbors(slug: string) {
  const index = historyPages.findIndex((page) => page.slug === slug);
  return {
    index,
    prev: index > 0 ? historyPages[index - 1] : null,
    next: index >= 0 && index < historyPages.length - 1 ? historyPages[index + 1] : null,
    current: index >= 0 ? historyPages[index] : null,
  };
}
