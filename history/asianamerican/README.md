# Asian American Stories · `/history/asianamerican`

Narrative site about Asian American history centered on New York, merged into the Asian Civic website as a self-contained static experience.

## Public URL

After deploy: `https://asiancivic.org/history/asianamerican/`

Source of the live page and assets: `public/history/asianamerican/`.

## What’s in this folder

| Path | Purpose |
| --- | --- |
| `features/` | Key feature notes extracted from the current site |
| `HANDOVER.md` | Handover / known limits from the original project pack |
| `worker/` | Draft Cloudflare Worker + D1 migration for the shared message board |

## Stack notes

- The page is a large single-file HTML experience with embedded CSS/JS and local assets.
- Chapter navigation, map, labs, memorial, and mutual-aid UI ship with the static page.
- Shared public messages need a Cloudflare Pages Function + D1 binding (see `worker/` and `functions/api/messages.js`). That path is still a draft: pending moderation, no admin UI yet.

## Local check

```bash
npm run build
# then open dist/history/asianamerican/index.html via preview, or:
npx astro preview
```
