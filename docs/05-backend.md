# 05 — Backend (Go)

The Go API lives at `apps/api/`. Stdlib-first: a new dependency must clear the
bar "the stdlib version would be materially worse, and the dep is small and
maintained" (`CLAUDE.md`).

## Dependencies — locked + proposed

| Concern | Choice | Notes |
|---|---|---|
| HTTP routing | `chi` | locked |
| WebSocket | `nhooyr.io/websocket` (`coder/websocket`) | locked |
| DB driver | `database/sql` + `pgx` stdlib | locked |
| Query building | `squirrel` (pure builder, **no codegen**) | replaces sqlc; chosen for composable dynamic filters |
| Row scanning | `database/sql` `rows.Scan` + small generic helpers | stdlib |
| Logging | `log/slog` | locked |
| JSON | `encoding/json` | locked |
| Errors | stdlib `errors` + `fmt.Errorf("%w")` | locked |
| Tests | stdlib `testing` (+ `testify/require` only if noise demands) | locked |
| Migrations | `golang-migrate` **or** a 30-line in-house runner | proposed — see below |
| Metrics | `prometheus/client_golang` | proposed — stdlib has no metrics |
| OIDC | `coreos/go-oidc` + `golang.org/x/oauth2` | proposed — discovery + JWKS by hand is error-prone |
| UUIDs | `google/uuid` | proposed — small, ubiquitous |

`squirrel`, `golang-migrate`, `go-oidc`, and `oauth2` are the deps worth
pulling; each replaces code that is genuinely worse to maintain by hand.
`squirrel` is settled (it replaces sqlc); confirm the rest before adding (see
`07-roadmap.md` open items).

Store-layer note: configure squirrel for Postgres placeholders —
`sq.StatementBuilder.PlaceholderFormat(sq.Dollar)` — so it emits `$1, $2, …`.
`squirrel` only builds SQL; execution and scanning stay on `database/sql`.

## Package layout

```
apps/api/
  cmd/api/main.go            wire config → stores → services → HTTP/WS; serve
  internal/
    config/                  env parsing, validation
    domain/                  core types: Post, Thread, Board, User, ... (no deps)
    store/                   db handle, squirrel builders, row scanning, tx helpers
    matrix/
      appservice/            inbound txn handler, outbound as_token client
      client/                per-user client API calls
      oidc/                  the OIDC dance
      sync/                  lazy per-user /sync loops
    projection/              event → projection reducers (pure)
    ws/                      hub, connection, fan-out, replay
    http/
      handler/               REST handlers grouped by resource
      middleware/            auth, request-id, recover, logging, ratelimit
      router.go              chi mux assembly
    auth/                    session issue/verify, cookie, token crypto
    service/                 use-case orchestration across stores + matrix
  migrations/                NNNN_name.up.sql / .down.sql
  go.mod
```

### Layer rules

- `domain` imports nothing internal — pure types.
- `store` and `matrix` are I/O adapters; they depend on `domain`.
- `service` orchestrates `store` + `matrix`; HTTP/WS handlers are thin and call
  `service`. No SQL or Matrix calls in handlers.
- `projection` is a **pure function of the event stream** — given the same
  events it produces the same tables. No wall-clock, no request context, no
  hidden state. This is what makes re-projection (`02-data-model.md`) safe.

## The projection engine

The heart of the read side. One reducer per Matrix event type:

```
func Project(tx, event) error    // dispatches on event.Type / state_key
    m.room.message + msgtype dev.unerror.post  → upsert posts, bump counts
    m.room.message + m.replace                 → apply edit to posts row
    m.reaction                                 → upsert reactions
    redaction                                  → mark posts/reactions redacted
    dev.unerror.thread (state)                 → upsert threads
    dev.unerror.board  (state)                 → upsert boards
    dev.unerror.archived (state)               → set threads.archived
    m.room.name / m.room.topic                 → update thread/board text
    m.room.power_levels                        → recompute threads.locked
    m.room.member                              → upsert room_memberships, users
    dev.unerror.board.pins (state)             → boards.pinned_threads
```

Each reducer runs inside the same transaction that appended the event to
`matrix_events`, so the verbatim log and the projection never diverge. After
commit, the affected `(room_id, delta)` is handed to the WS hub.

State resolution: for state events, last-writer-wins by
`(origin_server_ts, event_id)` — store the winning event's id alongside the
projected row so out-of-order delivery can be reconciled.

## Auth flow in code

- `auth` package: `IssueSession(user, matrixToken) → cookie`,
  `VerifySession(cookie) → user`, AES-GCM helpers for the Matrix token.
- `matrix/oidc`: `BeginLogin() → (redirectURL, flowState)`,
  `CompleteLogin(code, flowState) → (matrixIdentity, matrixToken)`.
- `middleware.RequireAuth` resolves cookie → user, injects into request
  context; `middleware.RequireRole(...)` and `RequirePermission(...)` gate
  admin routes against `roles`.

## WebSocket hub

- One goroutine per connection (read pump + write pump).
- Hub holds `map[connID]*conn` and, per conn, the room interest set + user id.
- Projection commits push `(room_id, frame)` onto a channel the hub drains;
  fan-out to subscribed conns. Per-user frames addressed by user id.
- Replay on connect: query `matrix_events WHERE stream_ordering > cursor`,
  re-derive frames, send, then `sync.complete`.
- Single API replica for v1 keeps the hub in-process. Multi-replica needs a bus
  (`06-infrastructure.md`).

## Configuration

12-factor, env vars only, parsed and validated at boot in `config`:

```
DATABASE_URL
CONTINUWUITY_URL                 internal HS base URL
APPSERVICE_AS_TOKEN              (from secret)
APPSERVICE_HS_TOKEN              (from secret)
OIDC_ISSUER / OIDC_CLIENT_ID / OIDC_CLIENT_SECRET
SESSION_ENC_KEY                  32 bytes, base64 (from secret)
PUBLIC_API_URL / PUBLIC_WEB_URL
LISTEN_ADDR                      default :8080
LOG_LEVEL
```

## Testing

- `domain` and `projection`: pure unit tests — feed events, assert table state.
  This is the bulk of the value; the projection engine is where bugs hide.
- `store`: integration tests against a real Postgres (`CLAUDE.md` working
  notes — no mocked DB). `testcontainers` or a CI service container.
- `matrix/appservice`: table-driven tests of the inbound txn handler with
  recorded event fixtures.
- HTTP: `httptest` against the assembled router with a test DB.
- A fixture corpus of real Matrix events doubles as the re-projection test:
  replay it, snapshot the projection, assert stability.

## Migrations

Numbered SQL pairs in `apps/api/migrations/`. Run as an init step / k8s Job
before the API starts (`06-infrastructure.md`). If `golang-migrate` is not
adopted, a ~30-line runner over `embed.FS` + a `schema_migrations` table is
acceptable and stays stdlib-first.

## Frontend integration (apps/web)

When the backend lands:
- Move the Next.js app from repo root to `apps/web/`; update `jsconfig.json`
  and `CLAUDE.md` repo-layout section.
- Replace `app/_lib/data.js` and `app/admin/_data/fixtures.js` fixture exports
  with API-backed data — keep the **field names identical** so views don't
  churn (`CLAUDE.md` working notes).
- Add the WS-backed store (`03-api.md`); REST one-shots stay `fetch`+`useState`.
- `setThemeAction` keeps its cookie path; add `PATCH /me/preferences` for the
  server-side mirror once accounts exist.
