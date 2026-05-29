# 03 — API

Two surfaces: a REST API for one-shot reads/writes, and a single WebSocket per
browser for live updates. `CLAUDE.md` open decision #6 (resolved): the frontend
data layer is a custom store fed by the WebSocket; REST is `fetch` + `useState`.

## Conventions

- Base path `/api/v1`. JSON request/response bodies.
- Auth via the session cookie (`unerror_session`, `HttpOnly`). The browser
  never sends a Matrix token; the API resolves the session → user → stored
  Matrix token server-side.
- IDs in URLs: human-facing routes use slugs (`/boards/hardware-tinkering`);
  write/mutation routes use Matrix IDs (`room_id`, `event_id`).
- Errors: `{ "error": { "code": "thread_locked", "message": "..." } }` with a
  matching HTTP status. `code` is a stable machine string; `message` is for
  logs, not necessarily UI.
- Pagination: cursor-based. `?limit=&cursor=`; responses carry
  `{ "items": [...], "next_cursor": "..." }`. The cursor encodes
  `stream_ordering` or `origin_server_ts` — never an array offset.
- Mutations are attributed to the session user; the API sends the underlying
  Matrix event as that user via their stored token.

## REST surface

### Auth — `/api/v1/auth`

| Method | Path | Purpose |
|--------|------|---------|
| GET  | `/auth/login` | Begin OIDC; 302 to the IdP with PKCE challenge |
| GET  | `/auth/callback` | OIDC redirect URI; exchanges code, creates session, 302 to app |
| POST | `/auth/logout` | Revoke session, clear cookie |
| GET  | `/auth/session` | Current user + `profile_complete` flag, or 401 |
| POST | `/auth/profile` | Complete the post-signup profile step (display name, bio, signature) |

### Boards & threads

| Method | Path | Purpose |
|--------|------|---------|
| GET   | `/boards` | All boards grouped by category; counts, hot flag, last activity |
| GET   | `/boards/{slug}` | One board: metadata + pinned threads |
| GET   | `/boards/{slug}/threads` | Threads in a board, paginated, `?sort=active\|new` |
| POST  | `/threads` | Create a thread (creates the Matrix room) |
| GET   | `/threads/{slug}` | Thread metadata + first page of posts |
| PATCH | `/threads/{room_id}` | Mod actions: `{pinned, locked, archived, archived_reason}` |

`POST /threads` body:
```json
{
  "board_room_id": "!hw:unerror.dev",
  "title": "STM32 SPI ghost clocking",
  "topic": "one-line summary",
  "tags": ["stm32", "spi"],
  "visibility": "public",
  "op": { "blocks": [ ... ], "body": "...", "formatted_body": "..." }
}
```
Creates the thread room nested under the board space, sets `dev.unerror.thread`
state, sends the OP `m.room.message`, returns `{ "room_id", "slug", "op_event_id" }`.

### Posts & reactions

| Method | Path | Purpose |
|--------|------|---------|
| GET    | `/threads/{room_id}/posts` | Posts in a thread, paginated |
| POST   | `/threads/{room_id}/posts` | Reply; body is a `dev.unerror.post` payload + optional `in_reply_to` |
| PATCH  | `/posts/{event_id}` | Edit own post (`m.replace`) |
| DELETE | `/posts/{event_id}` | Redact (own post, or mod) |
| PUT    | `/posts/{event_id}/reactions/{emoji}` | Add reaction |
| DELETE | `/posts/{event_id}/reactions/{emoji}` | Remove reaction (redacts the `m.reaction`) |
| POST   | `/posts/{event_id}/report` | File a moderation report |

### Feed, groups, rooms

| Method | Path | Purpose |
|--------|------|---------|
| GET  | `/feed` | Personalized feed; `?filter=all\|threads\|rooms\|posts\|groups` |
| GET  | `/groups` | Group/space discovery list |
| GET  | `/groups/{id}` | One group: activity, members, rules |
| POST | `/groups/{id}/join` / `/leave` | Membership |
| GET  | `/rooms/{room_id}/messages` | Chat room backfill, paginated |
| POST | `/rooms/{room_id}/messages` | Send a chat message |
| POST | `/rooms/{room_id}/read` | Advance read marker `{ last_read_event_id }` |

### Profile & users

| Method | Path | Purpose |
|--------|------|---------|
| GET   | `/users/{matrix_id}` | Public profile, stats, badges |
| GET   | `/me` | Own profile + settings |
| PATCH | `/me/profile` | Update `dev.unerror.profile` (bio, signature, flags) |
| PATCH | `/me/preferences` | Theme etc. (theme also has a cookie path) |
| GET   | `/me/devices` | Active sessions |
| DELETE| `/me/devices/{id}` | Revoke a session |

### Search & media

| Method | Path | Purpose |
|--------|------|---------|
| GET  | `/search` | Postgres FTS over posts/threads; `?q=&board=&type=` |
| POST | `/media` | Upload; proxies to Continuwuity media repo, returns `mxc://` |
| GET  | `/media/{server}/{id}` | Authenticated media fetch (proxied + access-checked) |

### Admin — `/api/v1/admin`

Gated by `role IN (admin, mod)` and per-route permission checks against
`roles.permissions`. Every mutation writes an `audit_log` row. Routes mirror
the 18 admin views:

```
/admin/dashboard              GET    stats, sparklines, recent audit
/admin/audit                  GET    full audit log, paginated
/admin/reports                GET    mod queue
/admin/reports/{id}           PATCH  resolve/dismiss + action
/admin/rules                  GET PUT  code of conduct
/admin/users                  GET    user table
/admin/users/{id}             PATCH  role/status/warns
/admin/roles                  GET PUT  role → permission matrix
/admin/bans                   GET POST DELETE
/admin/boards                 GET POST PATCH    board CRUD
/admin/threads                GET PATCH
/admin/rooms                  GET POST PATCH
/admin/groups                 GET PATCH
/admin/announcements          GET POST PATCH DELETE
/admin/federation             GET                peers, bridges, blocklist
/admin/federation/peers/{host} PATCH             promote / block a proposal
/admin/settings               GET PUT
/admin/billing                GET
/admin/tokens                 GET POST DELETE
/admin/backups                GET POST           list / trigger snapshot
```

### Health

`/healthz` (liveness, no deps) and `/readyz` (checks Postgres + Continuwuity
reachability). Not under `/api/v1`.

## WebSocket protocol

`CLAUDE.md` open decision #1 (resolved). One WebSocket per browser tab:
`GET /api/v1/ws` (cookie-authenticated, upgraded). `coder/websocket` server side.

### Envelope

Every frame, both directions, is one JSON object:

```json
{ "type": "post.created", "payload": { ... }, "seq": 84213 }
```

- `type` — dotted event name.
- `payload` — type-specific object.
- `seq` — monotonic per connection. For server→client frames carrying a
  projection delta, `seq` equals the source event's `matrix_events.stream_ordering`,
  so it doubles as the replay cursor. Control frames (`ping`, `subscribe.ok`)
  carry the last data `seq` seen.

### Lifecycle

```
1. Client connects:  GET /api/v1/ws?cursor=<last seq>     (cursor optional)
2. Server replays any deltas with stream_ordering > cursor,
   then sends  {type:"sync.complete", seq:<current>}
3. Client sends  {type:"subscribe", payload:{rooms:["!a","!b"]}}
   Server replies {type:"subscribe.ok"}
4. Steady state: server pushes deltas for subscribed rooms;
   client sends read-markers, typing, ping.
```

### Reconnection & replay

On reconnect the client reopens with `?cursor=<highest seq it processed>`. The
server replays missed deltas from `matrix_events` ordered by `stream_ordering`.
If the cursor is older than the retained window, the server sends
`{type:"resync.required"}` and the client refetches via REST. Retention window:
keep replay feasible for at least a 24h disconnect (the event log is permanent
anyway; the limit is practical replay cost).

### Client → server frames

| `type` | `payload` |
|--------|-----------|
| `subscribe` | `{ rooms: [room_id] }` — add rooms to this connection's interest set |
| `unsubscribe` | `{ rooms: [room_id] }` |
| `read` | `{ room_id, last_read_event_id }` — advances `read_positions` |
| `typing` | `{ room_id, typing: bool }` |
| `ping` | `{}` — heartbeat; server replies `pong` |

### Server → client frames

| `type` | `payload` |
|--------|-----------|
| `sync.complete` | `{ cursor }` — replay finished |
| `subscribe.ok` / `unsubscribe.ok` | `{ rooms }` |
| `post.created` | full projected post |
| `post.edited` | post with new content + `edited_at` |
| `post.redacted` | `{ event_id, room_id }` |
| `reaction.changed` | `{ target_event_id, room_id, counts: [{key,count}] }` |
| `thread.created` | projected thread summary |
| `thread.updated` | thread with changed `pinned/locked/archived/...` |
| `room.message` | chat message for live rooms |
| `presence` | `{ user_id, status }` |
| `typing` | `{ room_id, user_ids }` |
| `unread.changed` | `{ room_id, unread, mentions }` — recomputed per the sync model |
| `notice` | `{ level, message }` — server-pushed banners (e.g. maintenance) |
| `resync.required` | `{}` — cursor too old, refetch via REST |
| `pong` | `{}` |

### Fan-out

The hub keeps, per connection, an interest set of `room_id`s and the user. The
projection engine, after committing a delta, hands the hub
`(room_id, frame)`; the hub delivers to every connection subscribed to that
room. Per-user frames (`unread.changed`, `presence`) are addressed by user.
The hub is in-process for a single API replica; with multiple replicas it
needs a fan-out bus — see `06-infrastructure.md` (run a single API replica for
v1, or add Postgres `LISTEN/NOTIFY` / NATS when scaling out).
