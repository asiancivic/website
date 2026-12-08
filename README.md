# Asian Civic website

Public site for [Asian Civic](https://asiancivic.org) — a pan-Asian civic platform.

## Stack

- [Astro](https://astro.build) + MDX
- Tailwind CSS v4
- Deploy target: Cloudflare Pages

## Local development

```bash
npm install
npm run dev
```

## Cloudflare Web Analytics

The site loads Cloudflare’s privacy-friendly beacon when `PUBLIC_CF_BEACON_TOKEN` is set.

1. In Cloudflare → **Analytics & Logs** → **Web Analytics**, add `asiancivic.org` (or enable it under the Pages project **Metrics** tab).
2. Copy the site token from **Manage site**.
3. Set `PUBLIC_CF_BEACON_TOKEN` in Cloudflare Pages → **Settings** → **Environment variables** for Production (and Preview if you want it there). Astro inlines `PUBLIC_*` values at build time, so redeploy after changing the token. Optionally copy `.env.example` to `.env` for local builds.

Do not enable automatic JS injection in the dashboard if you use this snippet — only one beacon should run per page.

## Identity

GitHub org: [`asiancivic`](https://github.com/asiancivic)
