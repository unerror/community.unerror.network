# 02 — Data model

Postgres has two strictly separated halves:

- **Verbatim event log** — one table, append-only, the audit trail and the
  re-projection escape hatch. Nothing reads it on the request path.
- **Projection** — forum-shaped tables that every API read hits. Disposable:
  truncate and rebuild from the event log at any time.

Driver: `database/sql` with the pgx stdlib driver. Queries are composed with
`squirrel` — a pure query builder, **no codegen** — which emits the SQL string
and args for `database/sql` to execute; rows are scanned with plain
`rows.Scan`, wrapped in small generic helpers. Migrations: plain numbered SQL
files (`05-backend.md`).

## Conventions

- Matrix IDs (`room_id`, `event_id`, `@user:server`) are the natural keys —
  use them directly as `text` PKs. Surrogate UUIDs only for rows with no
  Matrix identity (reports, sessions, announcements).
- Timestamps: `timestamptz`. Matrix `origin_server_ts` is also kept as
  `bigint` (ms epoch) where ordering against Matrix matters.
- `stream_ordering bigserial` on the event log is the global cursor — it
  drives WebSocket replay and projection progress.
- All custom Matrix content lives under `dev.unerror.*` keys (see `CLAUDE.md`).

## Verbatim event log

```sql
CREATE TABLE matrix_events (
    stream_ordering   BIGSERIAL    PRIMARY KEY,   -- our ingestion order, global cursor
    event_id          TEXT         NOT NULL UNIQUE,
    room_id           TEXT         NOT NULL,
    type              TEXT         NOT NULL,      -- m.room.message, dev.unerror.thread, ...
    state_key         TEXT,                       -- NULL for non-state events
    sender            TEXT         NOT NULL,
    origin_server_ts  BIGINT       NOT NULL,
    content           JSONB        NOT NULL,
    unsigned          JSONB,
    redacts           TEXT,                       -- event_id this redaction targets
    txn_id            TEXT,                       -- appservice transaction it arrived in
    received_at       TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX ON matrix_events (room_id, stream_ordering);
CREATE INDEX ON matrix_events (type, room_id);
CREATE INDEX ON matrix_events (redacts) WHERE redacts IS NOT NULL;
```

Appservice transactions are idempotent: the `event_id UNIQUE` constraint makes
re-delivery a no-op (`ON CONFLICT DO NOTHING`).

## Projection tables

### Spaces, boards, threads, posts

The Matrix hierarchy is `space-category → board-space → thread-room`. The
frontend's `BOARDS[].space` grouping ("Build Lab", "Show & Tell", "Help Desk")
is the top space category.

```sql
CREATE TABLE space_categories (
    room_id      TEXT PRIMARY KEY,        -- the category space
    name         TEXT NOT NULL,
    sort_order   INT  NOT NULL DEFAULT 0
);

CREATE TABLE boards (
    room_id        TEXT PRIMARY KEY,                 -- board space room id
    slug           TEXT NOT NULL UNIQUE,             -- dev.unerror.board.slug
    name           TEXT NOT NULL,                    -- m.room.name
    description    TEXT,                             -- m.room.topic
    accent         TEXT,                             -- dev.unerror.board.accent (#hex)
    category_id    TEXT REFERENCES space_categories,
    hot            BOOLEAN NOT NULL DEFAULT false,
    visibility     TEXT NOT NULL DEFAULT 'public',   -- public | private
    posting_policy TEXT NOT NULL DEFAULT 'members',  -- members | mods | locked
    thread_count   INT NOT NULL DEFAULT 0,
    post_count     INT NOT NULL DEFAULT 0,
    pinned_threads TEXT[] NOT NULL DEFAULT '{}',     -- dev.unerror.board.pins
    created_at     TIMESTAMPTZ NOT NULL,
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE threads (
    room_id          TEXT PRIMARY KEY,               -- thread room id
    board_room_id    TEXT NOT NULL REFERENCES boards,
    slug             TEXT NOT NULL,                  -- dev.unerror.thread.slug
    title            TEXT NOT NULL,                  -- m.room.name
    topic            TEXT,                           -- m.room.topic
    tags             TEXT[] NOT NULL DEFAULT '{}',
    op_event_id      TEXT,                           -- dev.unerror.thread.op_event_id
    op_sender        TEXT,
    pinned           BOOLEAN NOT NULL DEFAULT false,
    locked           BOOLEAN NOT NULL DEFAULT false, -- derived from m.room.power_levels
    archived         BOOLEAN NOT NULL DEFAULT false,
    archived_reason  TEXT,
    archived_by      TEXT,
    reply_count      INT NOT NULL DEFAULT 0,
    view_count       INT NOT NULL DEFAULT 0,
    last_event_id    TEXT,
    last_sender      TEXT,
    last_activity_at TIMESTAMPTZ,
    opened_at        TIMESTAMPTZ NOT NULL,
    created_at       TIMESTAMPTZ NOT NULL,
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (board_room_id, slug)
);
CREATE INDEX ON threads (board_room_id, last_activity_at DESC);

CREATE TABLE posts (
    event_id         TEXT PRIMARY KEY,               -- the m.room.message event
    room_id          TEXT NOT NULL REFERENCES threads,
    sender           TEXT NOT NULL,
    parent_event_id  TEXT,                           -- m.relates_to.m.in_reply_to
    blocks           JSONB,                          -- dev.unerror.post.blocks
    body             TEXT NOT NULL,                  -- plaintext fallback
    formatted_body   TEXT,                           -- HTML fallback
    is_op            BOOLEAN NOT NULL DEFAULT false,
    edited           BOOLEAN NOT NULL DEFAULT false,
    edited_at        TIMESTAMPTZ,
    redacted         BOOLEAN NOT NULL DEFAULT false,
    redacted_by      TEXT,
    origin_server_ts BIGINT NOT NULL,
    created_at       TIMESTAMPTZ NOT NULL
);
CREATE INDEX ON posts (room_id, origin_server_ts);
CREATE INDEX ON posts (parent_event_id) WHERE parent_event_id IS NOT NULL;
```

Notes:
- `is_op` is convenience, denormalized from `threads.op_event_id` — the room is
  still the source of truth (`CLAUDE.md`).
- Edits (`m.replace`) update the post row in place; the original and the edit
  event both remain in `matrix_events`.
- `posts.blocks` follows the `dev.unerror.post` block schema in `CLAUDE.md`.
  Federated plain `m.text` posts get `blocks = [{"type":"p","text":body}]`.

### Reactions

```sql
CREATE TABLE reactions (
    event_id          TEXT PRIMARY KEY,              -- the m.reaction event
    target_event_id   TEXT NOT NULL,
    room_id           TEXT NOT NULL,
    sender            TEXT NOT NULL,
    key               TEXT NOT NULL,                 -- the emoji
    redacted          BOOLEAN NOT NULL DEFAULT false,
    created_at        TIMESTAMPTZ NOT NULL,
    UNIQUE (target_event_id, sender, key)
);
CREATE INDEX ON reactions (target_event_id) WHERE NOT redacted;
```

API aggregates `(key, count)` per target at read time, or via a materialized
`reaction_counts` view if it becomes hot.

### Users and profiles

```sql
CREATE TABLE users (
    matrix_id      TEXT PRIMARY KEY,                 -- @handle:server
    handle         TEXT NOT NULL,
    server         TEXT NOT NULL,
    display_name   TEXT,                             -- m.room.member displayname
    avatar_url     TEXT,                             -- mxc:// ...
    role           TEXT NOT NULL DEFAULT 'member',   -- admin | mod | member
    status         TEXT NOT NULL DEFAULT 'ok',       -- ok | warned | shadow | banned
    is_federated   BOOLEAN NOT NULL DEFAULT false,
    bio            TEXT,                             -- dev.unerror.profile
    signature      TEXT,                             -- dev.unerror.profile
    flags          JSONB NOT NULL DEFAULT '{}',      -- dev.unerror.profile custom flags
    post_count     INT NOT NULL DEFAULT 0,           -- projection, never an event
    rep            INT NOT NULL DEFAULT 0,           -- projection, never an event
    warns          INT NOT NULL DEFAULT 0,
    two_fa         BOOLEAN NOT NULL DEFAULT false,
    joined_at      TIMESTAMPTZ NOT NULL,
    last_seen_at   TIMESTAMPTZ,
    profile_complete BOOLEAN NOT NULL DEFAULT false  -- post-OIDC profile step
);
```

`post_count` and `rep` are projections (`CLAUDE.md`): recomputed by reducers,
never carried in Matrix events.

### Memberships and read positions

```sql
CREATE TABLE room_memberships (
    room_id      TEXT NOT NULL,
    user_id      TEXT NOT NULL,
    membership   TEXT NOT NULL,                      -- join | leave | invite | ban | knock
    display_name TEXT,
    avatar_url   TEXT,
    power_level  INT NOT NULL DEFAULT 0,
    updated_at   TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (room_id, user_id)
);
CREATE INDEX ON room_memberships (user_id) WHERE membership = 'join';

CREATE TABLE read_positions (
    user_id                    TEXT NOT NULL,
    room_id                    TEXT NOT NULL,
    last_read_event_id         TEXT,
    last_read_stream_ordering  BIGINT NOT NULL DEFAULT 0,
    updated_at                 TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, room_id)
);
```

Unread/mention counts are computed (`01-architecture.md` sync model), not
stored. A `mention_index` table can be added later if scanning the event log
for `m.mentions` proves slow.

### Auth sessions

```sql
CREATE TABLE sessions (
    id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                  TEXT NOT NULL REFERENCES users,
    matrix_access_token_enc  BYTEA NOT NULL,         -- AES-GCM, key from secret
    matrix_device_id         TEXT,
    created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at               TIMESTAMPTZ NOT NULL,
    last_used_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
    user_agent               TEXT,
    ip                       INET,
    revoked_at               TIMESTAMPTZ
);
CREATE INDEX ON sessions (user_id) WHERE revoked_at IS NULL;
```

Transient OIDC state (PKCE verifier, `state`, `nonce`) lives in a short-TTL
table `oidc_flows` or in-process cache — see `04-matrix-integration.md`.

### Federation

```sql
CREATE TABLE federation_peers (
    host          TEXT PRIMARY KEY,
    software      TEXT,                              -- detected from /version
    status        TEXT NOT NULL DEFAULT 'proposed',  -- proposed | allowed | blocked
    proposed_by   TEXT,
    proposed_at   TIMESTAMPTZ,
    decided_by    TEXT,
    decided_at    TIMESTAMPTZ,
    block_reason  TEXT,
    shared_rooms  INT NOT NULL DEFAULT 0,
    latency_ms    INT,
    last_seen_at  TIMESTAMPTZ
);

CREATE TABLE federation_bridges (
    id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kind    TEXT NOT NULL,                           -- irc | xmpp | bsky | email
    target  TEXT NOT NULL,
    status  TEXT NOT NULL,
    rooms   INT NOT NULL DEFAULT 0
);
```

### Moderation and admin

```sql
CREATE TABLE reports (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kind            TEXT NOT NULL,                   -- post | thread | dm | profile | avatar
    target_event_id TEXT,
    target_room_id  TEXT,
    target_user_id  TEXT,
    snippet         TEXT,
    reporter_id     TEXT NOT NULL,
    reason          TEXT NOT NULL,                   -- spam | harassment | nsfw | ...
    severity        TEXT NOT NULL,                   -- high | medium | low
    board_room_id   TEXT,
    status          TEXT NOT NULL DEFAULT 'open',    -- open | actioned | dismissed
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    resolved_by     TEXT,
    resolved_at     TIMESTAMPTZ,
    resolution_note TEXT
);
CREATE INDEX ON reports (status, severity);

CREATE TABLE audit_log (
    id          BIGSERIAL PRIMARY KEY,
    actor_id    TEXT NOT NULL,
    action      TEXT NOT NULL,                       -- ban.create, thread.lock, ...
    target      TEXT,
    detail      JSONB NOT NULL DEFAULT '{}',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX ON audit_log (created_at DESC);

CREATE TABLE bans (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kind        TEXT NOT NULL,                       -- user | ip | server
    subject     TEXT NOT NULL,
    reason      TEXT,
    created_by  TEXT NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at  TIMESTAMPTZ
);

CREATE TABLE roles (
    name         TEXT PRIMARY KEY,                   -- admin | mod | member | ...
    permissions  TEXT[] NOT NULL DEFAULT '{}'        -- PERMS keys from admin fixtures
);

CREATE TABLE announcements (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tag         TEXT NOT NULL,                       -- PINNED | NEW
    title       TEXT NOT NULL,
    body        TEXT,
    author_id   TEXT NOT NULL,
    active      BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE api_tokens (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT NOT NULL,
    token_hash  BYTEA NOT NULL,                      -- store hash, never the token
    scopes      TEXT[] NOT NULL DEFAULT '{}',
    created_by  TEXT NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_used_at TIMESTAMPTZ,
    revoked_at  TIMESTAMPTZ
);

CREATE TABLE site_settings (
    key    TEXT PRIMARY KEY,
    value  JSONB NOT NULL,
    updated_by TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

`backups` and `billing/finance` admin views are reporting surfaces, not core
domain data — model them when those features are built (`07-roadmap.md`).

## Search

Postgres FTS for v1 (`CLAUDE.md` open decision #4, resolved). A generated
`tsvector` column over `posts.body` + `threads.title`:

```sql
ALTER TABLE posts ADD COLUMN search_tsv tsvector
    GENERATED ALWAYS AS (to_tsvector('english', coalesce(body,''))) STORED;
CREATE INDEX posts_search_idx ON posts USING GIN (search_tsv);
```

Revisit Meilisearch/OpenSearch only if cross-board ranking or federation
search pinches.

## Re-projection

Because every projection table is derived, a full rebuild is:

```
TRUNCATE <all projection tables>;
replay matrix_events ORDER BY stream_ordering → projection reducers;
```

This is the escape hatch that makes projection-schema changes safe. The
projection engine must therefore be a pure function of the event stream — no
hidden state, no reliance on wall-clock time. See `05-backend.md`.

## Mapping prototype fixtures → tables

| Fixture (`app/_lib/data.js`, `admin/_data/fixtures.js`) | Table(s) |
|---|---|
| `BOARDS[].space` | `space_categories` |
| `BOARDS[].boards[]` | `boards` |
| `POSTS[]` | `posts` (+ `threads`, `users`) |
| `CHAT[]` | `matrix_events` → `posts` for chat rooms |
| `GROUPS[]` | `boards`/rooms with `visibility`, `federation_peers` for federated ones |
| `ANNOUNCEMENTS` / `ANN_ITEMS` | `announcements` |
| `ONLINE` | computed presence (not stored; from active WS + `/sync`) |
| `ADMIN_USERS` | `users` |
| `REPORTS` | `reports` |
| `ADMIN_BOARDS/THREADS/ROOMS/GROUPS` | `boards`, `threads`, room projections |
| `FED_SERVERS/BRIDGES/BLOCKLIST` | `federation_peers`, `federation_bridges` |
| `AUDIT` | `audit_log` |
| `ROLES` / `PERMS` / `PERM_MATRIX` | `roles` |
| `BANS` | `bans` |
| `TOKENS` | `api_tokens` |
| `SITE_SETTINGS` | `site_settings` |
