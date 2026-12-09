# Shared messages Worker (draft)

Port of the original `asian-american-stories` Worker that backed `/api/messages` with Cloudflare D1.

## Files

- `worker.mjs` — original Workers-for-Platforms / Assets Worker entry (reference)
- `migrations/0001_messages.sql` — `messages` table + status index
- Site runtime entry used by this Astro/Pages repo: `functions/api/messages.js`

## D1 schema

Table `messages`: `id`, `kind` (`need|offer|story`), `body`, `status` (`pending|approved`), `created_at`.

## Binding

Configure a D1 database named `asian-stories-messages` (or equivalent) with binding `DB` for Pages. Do not commit secrets or a production database id without owner approval. Placeholder id from the handover pack was `REPLACE_WITH_DATABASE_ID`.

## Enablement checklist

1. Confirm account permission and existing D1 instance
2. Apply migration if the table is missing
3. Ensure `public/_routes.json` includes `/api/*`
4. Dry-run deploy; test GET/POST moderation flow
5. Add abuse controls before advertising the board publicly
