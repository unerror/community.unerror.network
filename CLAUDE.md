# Unerror — agent notes

User-facing project description, pitch, and high-level architecture overview live in `README.md`. This file is the working reference for the coding agent: conventions to follow, decisions already made (and _why_), schemas, and open questions.

## Stack — locked

- **Frontend**: Next.js 14 (App Router), React 18, plain CSS with tokens in `app/globals.css`. JS not TS (`jsconfig.json` only). Path alias `@/*` → repo root.
- **Backend**: Go, lives in this monorepo (planned: `apps/api`). HTTP routing: **chi**. WebSocket: **nhooyr.io/websocket** (a.k.a. `coder/websocket`). DB: `database/sql` + **pgx** stdlib driver; SQL composed with **squirrel** (query builder, no codegen). Logging: `log/slog`. JSON: `encoding/json`. Errors: stdlib `errors` + `fmt.Errorf("...%w", err)`. Tests: stdlib `testing` (+ `testify/require` only if assertion noise gets bad).
- **Homeserver**: Continuwuity on `unerror.dev`.
- **Auth**: OIDC (auth-code + PKCE) against the existing Continuwuity-fronted IdP. Backend handles the OIDC dance, stores the Matrix access token server-side, sets our own session cookie. No passwords in our code, no Matrix tokens in the browser.

**Stdlib-first.** The bar for a new Go dependency: "the stdlib version would be materially worse, and the dep is small and maintained." When in doubt, write it.

## Architecture — locked

- **Backend-mediated, always.** Next.js → Go → Continuwuity. The browser never imports matrix-js-sdk, never holds a Matrix token. Next.js server actions either call Go or do nothing — they're not a second backend.
- **Appservice sync (primary).** The Go backend is a Matrix appservice registered against Continuwuity; one push stream covers everything in our namespace, independent of user count. Per-user state (read markers, unread counts, mentions) is _computed_ from `(shared event stream) + (per-user position in our DB)`, not synced. _Registration mechanism:_ Continuwuity is Conduit-lineage — it does **not** load appservices from a file/config key (that's the Synapse model). Registration is delivered at runtime via the `@conduit:unerror.dev` admin-room command `!admin appservices register`; the backend does this programmatically in M1. See `docs/04-matrix-integration.md` and `infra/continuwuity/README.md`.
- **Lazy per-user `/sync` (escape hatch only).** For rooms the appservice isn't in (DMs, private federated rooms a user joined elsewhere): backend starts a `/sync` only while a WebSocket is active, tears it down after idle. Load is O(active users), not O(registered users).
- **Live updates** reach the browser via WebSocket from Go. Design frontend around a single subscription primitive — not per-view polling.
- **Postgres = verbatim events + projected forum view.** Every ingested event stored raw (audit trail + re-projection escape hatch); separate projection tables (boards, threads, posts, memberships, read positions) power API reads.
- **Federation: allowlist-with-discovery.** Unknown peers referenced by users surface as proposals in admin; admin promotes before S2S traffic flows.
- **Room-per-thread, not MSC3440 threads.** Each forum thread is its own Matrix room nested in a board space. _Why:_ locks, pins, archival, per-thread mod actions map to room-level Matrix primitives (power levels, room state, ACLs) we get for free.
- **E2EE caveat.** Backend-mediated + E2EE means the backend custodies keys. Public boards stay unencrypted (search/indexability); private rooms get wire + at-rest encryption. **UI must say "encrypted," not "E2EE"** — be accurate about what the backend can see.
- **No Matrix calls from Next.js.** Anything needing server credentials (admin API, appservice tokens, DB) belongs in the Go backend.

## Repo layout

Monorepo, organized by tier:

```
apps/
  web/        Next.js app (moved here from repo root in M0). Dockerfile has a
              `dev` stage (Tilt live-reload) and a `runner` stage (standalone prod).
  api/        Go backend. M0: stdlib /healthz + /readyz stub only; the real
              chi/pgx/projection backend lands in M1 (see docs/05-backend.md).
infra/        Continuwuity config + Kustomize k8s manifests (base + local/staging/
              production overlays). See docs/06-infrastructure.md.
Tiltfile      Repo-root dev loop: builds web+api, applies the local overlay,
              live-updates both on OrbStack's built-in Kubernetes.
```

Update this section _and_ `apps/web/jsconfig.json` path aliases when the layout actually changes.

## Frontend conventions

Next.js App Router treats folders under `app/` as routes unless they start with `_` (private/colocated). This repo leans on that hard:

```
app/
  layout.jsx              root shell + theme provider
  page.jsx                / → HomeView (boards index)
  globals.css             design tokens + theme variants

  feed/ groups/ login/ new/ profile/ room/ thread/
                          each is a route; page.jsx is a thin wrapper
                          rendering the matching view component

  admin/                  self-contained admin app — own shell, own
                          state-based router. Opts out of the public
                          Shell via a pathname check in Shell.jsx.
    _components/ _views/ _data/

  _components/            shared UI (Shell, Avatar, Btn, Icon, Badge, …)
    views/<Name>View.jsx  actual page bodies — route page.jsx imports here
  _lib/                   data + helpers (theme cookie, fixtures, users)
  _actions/               server actions (call Go backend; never Matrix)
```

Rules when adding code:

- New route = folder with a `page.jsx` that imports `<NameView />` from `app/_components/views/`. Don't put substantial JSX in `page.jsx`.
- Shared UI → `app/_components/`. Route-local UI → that route's own `_components/` (see `app/admin/_components/`).
- Mock data lives in `app/_lib/data.js` and `app/admin/_data/fixtures.js`. When wiring real data, replace fixture imports — don't sprinkle `fetch` calls into views.
- Theme tokens live in `app/globals.css`. Don't hardcode colors — use `var(--ink)`, `var(--bg-paper)`, `var(--accent)`, etc.

## Theming

Cookie-persisted (`unerror_theme`), server-read in `layout.jsx`, applied as `data-*` attributes on `<html>`. Globals.css selects from there. Axes:

- `theme`: `modern | dark | retro | crt`
- `typo`: `sans | serif | mono`
- `borders`: `flat | soft | skeu`
- `density`: `cozy | compact`
- `avatar`: `round | block | pixel`
- `accent`: any hex color

Respect all axes when adding components — use tokens, not literal colors; don't bake font sizes that break `density`.

## Forum event schema

All custom keys reverse-DNS prefixed: `dev.unerror.*`. Each event/state has one root content key holding our payload, with a `version` field inside so we can evolve without changing the `msgtype` string (changing the string breaks Element's fallback rendering).

### Post (timeline event)

`m.room.message` with custom `msgtype: dev.unerror.post`:

```json
{
  "msgtype": "dev.unerror.post",
  "body": "Markdown-flavored plaintext fallback for non-Unerror clients.",
  "format": "org.matrix.custom.html",
  "formatted_body": "<p>HTML fallback.</p>",
  "dev.unerror.post": {
    "version": 1,
    "blocks": [
      {
        "type": "p",
        "text": "Markdown paragraph; inline bold/italic/links/mentions/inline-code are MD."
      },
      { "type": "code", "lang": "c", "text": "..." },
      {
        "type": "quote",
        "event_id": "$abc:unerror.dev",
        "text": "the quoted passage"
      },
      { "type": "link", "href": "https://...", "label": "..." },
      {
        "type": "image",
        "mxc": "mxc://unerror.dev/...",
        "alt": "...",
        "w": 1024,
        "h": 768
      },
      {
        "type": "attach",
        "mxc": "mxc://unerror.dev/...",
        "label": "file.png",
        "size": 248000,
        "mime": "image/png"
      }
    ]
  },
  "m.mentions": { "user_ids": ["@kettle:unerror.dev"] },
  "m.relates_to": {
    "m.in_reply_to": { "event_id": "$parent:unerror.dev" }
  }
}
```

Key invariants:

- **`body` and `formatted_body` are always populated** as a faithful fallback. Element renders these; our reader ignores them and renders from `dev.unerror.post.blocks`.
- **`p` block text is markdown** — inline bold/italic/links/mentions/inline-code parsed by the renderer. Composer emits MD. Sanitize on render against the MD subset we accept.
- **Two-tier quote/reply model.** `m.relates_to.m.in_reply_to` is the post-level "this is a child of that" pointer (single, drives thread-tree rendering + notifications). `block.type = "quote"` is an inline content quote (many per post, each carrying source `event_id` so quotes hyperlink back).
- **Mentions** use Matrix's standard `m.mentions` — gets federated mention semantics + notification highlights for free.
- **Inline images vs attachments** are separate block types (rendered vs download-pill).
- **OP is not a per-post flag** — it's recorded in thread state (`dev.unerror.thread.op_event_id`). Avoids the "redacted OP" edge case and keeps "first post" a property of the room, not the event.

### Thread state (state events on the thread room)

```json
// state event: dev.unerror.thread (state_key: "")
{
  "version": 1,
  "slug": "stm32-spi-ghost-clocking",
  "tags": ["stm32", "spi", "hardware"],
  "op_event_id": "$opening:unerror.dev",
  "opened_at": 1747500000000
}
```

```json
// state event: dev.unerror.archived (state_key: "")
{
  "version": 1,
  "archived": true,
  "reason": "resolved",
  "by": "@mod:unerror.dev"
}
```

Reused standard Matrix state on the thread room:

- **Title** → `m.room.name`
- **Topic / one-liner** → `m.room.topic`
- **Parent board** → `m.space.parent`
- **In-thread pinned messages** → `m.room.pinned_events`
- **Lock** → bump `events.m.room.message` in `m.room.power_levels` to mod-only. No custom event needed.
- **Archive** → `dev.unerror.archived` (above). _Not_ `m.room.tombstone` — tombstone semantics mean "go to the successor room," which is wrong here.

### Board state (state events on the board space)

```json
// state event: dev.unerror.board (state_key: "")
{
  "version": 1,
  "slug": "hardware-tinkering",
  "accent": "#34d058",
  "description": "Soldering irons hot, FETs blown, oscilloscopes humming.",
  "hot": true
}
```

```json
// state event: dev.unerror.board.pins (state_key: "")
{
  "version": 1,
  "thread_room_ids": ["!opabc:unerror.dev", "!opdef:unerror.dev"]
}
```

Pinned-threads-in-a-board has to be custom — Matrix has no notion of "pinned child spaces."

### Edits, reactions, deletions

All standard Matrix — no custom schema:

- **Edit** = `m.replace` rel_type with the full new `m.room.message` in `m.new_content`. Backend reconciles edit history in the projection.
- **React** = `m.reaction`. Backend aggregates counts per emoji.
- **Delete** = redact. Backend marks projection row as redacted; keeps the verbatim row (now stripped per Matrix redaction rules) for audit.

### Per-user profile

Per-user, not per-post. Lives in Matrix **account data** under `dev.unerror.profile` (signature, bio, custom flags), plus standard `m.room.member` `displayname`/`avatar_url`. Per-user **rep and post counts are projections** computed in Postgres — never in events.

### Reader contract

Our reader accepts any `m.room.message` as a "post"; `msgtype: dev.unerror.post` gets the rich `blocks` treatment, plain `m.text` from a federated user becomes a single-block post (`[{type:"p", text: body}]`). This means we can participate in non-Unerror rooms (e.g. a federated `pcb-party` board) and they render as posts in our UI.

## Working notes

- Prefer editing existing views/components over creating parallel ones.
- Don't introduce a CSS framework — the design system is the CSS variables in `globals.css`. Add a token if you need one.
- Don't add TypeScript piecemeal; if we migrate, do it as a deliberate pass.
- Keep the fixture shape in `app/_lib/data.js` as the working API contract. When swapping in real data, match those field names so views don't churn. If the real shape genuinely doesn't fit, change fixture + view + Go API together.
- The "old-school forum" feel is a product requirement, not nostalgia — preserve signatures, post counts, board/thread/post hierarchy, monospace meta strips, and retro/crt theme variants when refactoring.

## Decisions still open

Ranked by how much they constrain early code. Resolve top-down.

1. **WebSocket protocol envelope.** Shape of frames, delta types, reconnection/replay semantics, backfill-on-connect. Lean: JSON-line frames, `{type, payload, seq}` envelope, server-side per-connection seq cursor, replay from cursor on reconnect.
2. **Account provisioning on first OIDC login.** Backend auto-creates the Matrix account on `unerror.dev` via admin API on first login, or users are pre-provisioned out-of-band? Lean: **auto-create** with a profile-completion step in the UI.
3. **E2EE scope and labeling.** Which rooms are encrypted, and what exactly the UI says about it. Lean: encrypted at rest + on the wire for private rooms; public boards unencrypted; UI says "encrypted," not "E2EE."
4. **Search.** Matrix has no good cross-federation search. Lean: Postgres FTS on the projection initially; revisit (Meilisearch / OpenSearch) only if it pinches.
5. **Media / attachments.** Matrix media repo (Continuwuity-managed) or our own S3-backed store mediated by the backend? Lean: Matrix media repo to stay federation-native; quotas at the homeserver.
6. **Frontend data layer.** Layer SWR/React Query for one-shot REST, or a thin custom store on top of the single WS subscription? Lean: custom store — the WS stream is the primary data path; REST is rare enough that `fetch` + `useState` suffices.

Lower-priority / can wait: TypeScript migration, mobile (PWA vs native), notifications channel mix, deployment target (single VPS vs k8s), backup/DR strategy for Continuwuity's RocksDB.
