# 01 — Architecture

## System context

```
                    ┌──────────────────────────────────────────┐
   Browser ───────► │  Next.js (apps/web)                       │
                    │  · App Router, RSC, server actions        │
                    │  · NEVER imports matrix-js-sdk            │
                    │  · holds only our session cookie          │
                    └───────────────┬──────────────────────────┘
                                    │  HTTPS (REST) + WSS
                                    ▼
                    ┌──────────────────────────────────────────┐
                    │  Go API (apps/api)                        │
                    │  · chi HTTP router                        │
                    │  · WebSocket hub (coder/websocket)        │
                    │  · projection engine (events → tables)    │
                    │  · OIDC client + session custody          │
                    │  · Matrix appservice + admin client       │
                    └───────┬───────────────────────┬──────────┘
                            │                       │
                Postgres ◄──┘                       └──► Continuwuity
              (verbatim events                          (Matrix homeserver
               + projections)                            on unerror.dev)
                                                              │
                                                          Federation (S2S)
```

The invariant from `CLAUDE.md`: **backend-mediated, always.** The browser talks
only to the Go API. Next.js server actions either call the Go API or do
nothing — they are not a second backend. Nothing in the browser ever holds a
Matrix access token or speaks the Matrix client API.

## Components

### apps/web — Next.js frontend
Already built as a prototype. Work remaining: replace fixture imports
(`app/_lib/data.js`, `app/admin/_data/fixtures.js`) with calls to the Go API,
add a WebSocket-backed store, and wire the OIDC login redirect. The frontend
moves from the repo root to `apps/web/` when the backend lands.

### apps/api — Go backend
The whole system's brain. Five responsibilities:

1. **HTTP API** — REST for the frontend (`03-api.md`).
2. **WebSocket hub** — one live subscription per browser; fan-out of
   projection deltas.
3. **Matrix appservice** — receives the homeserver's event push stream,
   registers users, calls the admin API.
4. **Projection engine** — folds raw Matrix events into the forum-shaped
   projection tables.
5. **Auth** — runs the OIDC dance, custodies Matrix tokens, issues our
   session cookies.

### Continuwuity — Matrix homeserver
Runs on `unerror.dev`. Source of truth for room state, federation, media, and
E2EE. The Go API is registered against it as an **appservice**.

### Postgres
Two roles, kept strictly separate (`02-data-model.md`):
- **Verbatim event log** — every ingested Matrix event, stored raw. Audit
  trail + the escape hatch to re-project from scratch.
- **Projection tables** — forum-shaped (boards, threads, posts, memberships,
  read positions, users, moderation). Every API read hits these, never the
  event log directly.

## The sync model

This is the load-bearing design choice. Three mechanisms, in priority order.

### 1. Appservice push stream (primary)

The Go API registers an appservice namespace with Continuwuity. The homeserver
**pushes** every event in our namespace to the API via
`PUT /_matrix/app/v1/transactions/{txnId}`. One stream covers all boards,
threads, and rooms the appservice participates in — its cost is independent of
how many users are registered or online.

Per-user state (read markers, unread counts, mention highlights) is **not
synced**. It is *computed* on demand from:

```
unread(user, room) = events in room  with  stream_ordering >
                     read_positions[user, room].last_read_stream_ordering
```

### 2. Lazy per-user `/sync` (escape hatch only)

Some rooms the appservice is not a member of: DMs, and private federated rooms
a user joined on another client. For those, the API opens a Matrix `/sync`
loop **only while that user has a live WebSocket**, and tears it down after an
idle timeout. Cost is O(active users), not O(registered users).

### 3. Direct admin/client calls

Account creation, power-level changes, redactions, room creation — one-shot
calls to Continuwuity's client/admin API using the appservice token (or a
user's stored token where the action must be attributed to that user).

## Request → live-update data flow

A user posts a reply:

```
1. Browser        POST /threads/{id}/posts          → Go API
2. Go API         validate, build m.room.message    (msgtype dev.unerror.post)
3. Go API         PUT /_matrix/client/v3/rooms/.../send/...  → Continuwuity
                  (sent as the posting user via their stored token)
4. Continuwuity   persists, federates, and pushes the event back...
5. Continuwuity   PUT /_matrix/app/v1/transactions/{txn}     → Go API
6. Go API         append to verbatim log, run projection reducer
                  → INSERT into posts, bump threads.reply_count
7. Go API         WebSocket hub fan-out: {type:"post.created", payload, seq}
8. Browsers       subscribed to that thread render the new post
```

Note step 4→5: the API does **not** optimistically update its own projection
on send. The projection is only ever advanced by the appservice push stream.
This keeps one code path for "an event happened" whether the event originated
locally or via federation. The POST in step 1 returns the `event_id` so the
browser can reconcile its optimistic UI against the pushed event.

## Why this shape

- **Room-per-thread** (locked) means forum primitives — lock, pin, archive,
  per-thread mod power — are Matrix room primitives we get for free.
- **Verbatim + projection** means we can change the forum projection schema
  whenever the product needs it and rebuild from the event log, without data
  migration risk on the source of truth.
- **Computed per-user state** is what makes the system scale: the expensive
  thing (a sync stream) is shared, and the cheap thing (a position cursor) is
  per-user.

## Cross-cutting concerns

- **Auth**: OIDC auth-code + PKCE; session cookie is `HttpOnly`, `Secure`,
  `SameSite=Lax`. Details in `04-matrix-integration.md`.
- **Encryption labeling**: public boards unencrypted (searchable). Private
  rooms encrypted at rest + on the wire; the backend custodies keys. UI says
  **"encrypted," never "E2EE"** — the backend can see private-room content.
- **Federation**: allowlist-with-discovery. Unknown peers surface as admin
  proposals before any S2S traffic flows.
- **Observability**: `log/slog` structured logs to stdout; Prometheus metrics;
  `/healthz` + `/readyz`. See `06-infrastructure.md`.
