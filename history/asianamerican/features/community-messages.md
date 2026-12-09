# Community and shared messages

Two related but different surfaces live under `#community`.

## 1. Private mutual-aid draft

`#community-form` lets someone save a local draft (`need` / `offer` / `story`) in the browser. Others cannot read it. UI copy states it is a preview only.

## 2. Shared moderated board (draft API)

`#shared-message-form` + `#shared-message-list` (script: `assets/messages.js`) talk to `POST/GET /api/messages`.

| Field | Rules |
| --- | --- |
| `kind` | `need` \| `offer` \| `story` |
| `body` | 2–1000 characters |
| Visibility | Inserts as `pending`; only `approved` rows are listed |

Worker source and SQL live in `history/asianamerican/worker/`. Pages Function entry: `functions/api/messages.js`.

### Guardrails already in the draft

- Same-origin check on `POST`
- JSON-only content type
- Body size cap (~8 KB)
- No contact-info collection in the UI copy
- Not for emergencies; no guaranteed reply

### Still missing before public enablement

- Admin UI / review workflow beyond Wrangler SQL
- Rate limiting / abuse controls
- Confirmed D1 binding on the Asian Civic Cloudflare account
- Privacy notice + ops capacity
