# Navigation and chapters

## What it does

Sticky top navigation with in-page anchors. A **目录** dropdown lists all six chapters. Mobile layout collapses the logo and keeps the menu tappable.

## Anchors

| Anchor | Section |
| --- | --- |
| `#top` | Cover / brand line |
| `#story` | Prologue |
| `#time` | Timeline |
| `#population-map` | Population map |
| `#chapter1` | 初到纽约 |
| `#chapter2` | 被拒绝的人 |
| `#chapter3` | 影像与想象 |
| `#chapter4` | 门开了一点 |
| `#chapter5` | 新的纽约 |
| `#chapter6` | 走到今天 |
| `#remember` | Memorial |
| `#community` | Mutual aid |
| `#about` | About |

## Chapter themes (high level)

1. **初到纽约** — Early arrivals, Lee Chew’s testimony, storefront community life.
2. **被拒绝的人** — Exclusion laws, registration papers, hate violence, community response.
3. **影像与想象** — Hollywood stereotypes, Anna May Wong, film posters / tabs.
4. **门开了一点** — Repeal of Exclusion, paper families, postwar waiting and reunion.
5. **新的纽约** — Post-1965 migration, garment workers, 1982 Chinatown strike, new communities.
6. **走到今天** — Contemporary journeys, mutual care, unfinished roads.

## Implementation notes

- Single `index.html` hosts every chapter; no separate Astro routes yet.
- Chapter chrome uses large cover blocks and research expansions (`details` / `summary`).
