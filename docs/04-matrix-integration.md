# 04 — Matrix integration

The Go API is a Matrix **appservice** registered against Continuwuity on
`unerror.dev`. This doc covers registration, the OIDC login dance, account
provisioning, federation, and how forum operations map to Matrix events.

## Appservice registration

The API and the homeserver share two secrets through an appservice registration:

```yaml
# infra/continuwuity/appservice-unerror.yaml
id: unerror-forum
url: http://api.unerror.svc.cluster.local # where the HS pushes txns
as_token: "<APPSERVICE_AS_TOKEN>" # API authenticates to HS with this
hs_token: "<APPSERVICE_HS_TOKEN>" # HS authenticates to API with this
sender_localpart: unerror # the appservice's own user, @unerror:unerror.dev
namespaces:
  users:
    - exclusive: true
      regex: "@.*:unerror.dev" # the appservice owns all local users
  aliases:
    - exclusive: true
      regex: "#.*:unerror.dev"
  rooms: []
rate_limited: false
```

`exclusive: true` on the user namespace means the appservice is the only thing
that creates local accounts — which is exactly the auto-provisioning model.

> **How this registration is delivered — Continuwuity is not Synapse.**
> Continuwuity is Conduit-lineage and does **not** load appservices from a
> config key or a mounted file. Registration happens at **runtime** via an
> admin-room command to the server bot account `@conduit:unerror.dev` (the
> `@conduit` localpart is a Conduit legacy, not `@continuwuity`):
> send `!admin appservices register` followed by the registration YAML in a
> fenced code block. Confirm with `!admin appservices list`; remove with
> `unregister-appservice <id>`. It persists in RocksDB and needs no restart.
> Reaching the admin room on a fresh homeserver needs `emergency_password` set
> in the config (log in as `@conduit`) or the server console.
>
> **In M1**, the Go backend (or a one-shot bootstrap Job) performs this
> registration programmatically, substituting the real `as_token`/`hs_token`
> from the `appservice-tokens` secret. The registration artifact + the exact
> command live in `infra/continuwuity/` (see its README). Verified against
> Continuwuity/conduwuit appservice docs, 2026-05.

### Inbound: the push stream

Continuwuity calls `PUT /_matrix/app/v1/transactions/{txnId}` on the API with a
batch of events. The API:

1. Verifies the `hs_token` (bearer / query param).
2. For each event: `INSERT INTO matrix_events ... ON CONFLICT (event_id) DO NOTHING`.
3. Runs the projection reducer for newly-inserted events.
4. Returns `200 {}`. Returning non-2xx makes the HS retry the _same_ `txnId` —
   so ingestion must be idempotent (the `ON CONFLICT` guarantees it).

`txnId` de-duplication is also recorded (`matrix_events.txn_id`) for debugging.

### Outbound: acting on the homeserver

The API holds two kinds of credentials:

- **`as_token`** — for appservice-scoped calls and for acting as any user in
  the namespace via `?user_id=` masquerading (room creation, sending the OP).
- **Per-user Matrix access tokens** — stored encrypted in `sessions`. Used when
  an action must be a genuine user action (sending a reply, reacting) so it
  federates and notifies correctly.

## OIDC login

**One login path for everyone.** A returning user, a Matrix account that
predates Unerror, and a brand-new app signup all authenticate identically:
OIDC auth-code + PKCE against the Continuwuity-fronted IdP. The browser never
sees a Matrix token (`CLAUDE.md`).

The "existing Matrix user vs. new app user" distinction is **not** a fork in
_how_ someone logs in. It is a fork in what the backend does _after_ the OIDC
callback — and that fork is keyed purely on whether a Matrix identity already
exists for the IdP subject.

```
Browser            Go API                     IdP / Continuwuity
   │  GET /auth/login                                 │
   │─────────────►│  build state, nonce, PKCE         │
   │              │  store in oidc_flows (short TTL)  │
   │  302 ────────┤  → IdP authorize URL              │
   │──────────────────────────────────────────────────►│
   │              │            user authenticates     │
   │  302 /auth/callback?code&state                    │
   │─────────────►│  validate state                   │
   │              │  exchange code+verifier ─────────►│  tokens
   │              │  ◄──────────────────────── id_token, access
   │              │  resolve Matrix identity          │
   │              │  reconcile identity (see below)   │
   │              │  encrypt+store Matrix token       │
   │              │  INSERT session                   │
   │  302 app ────┤  Set-Cookie: unerror_session      │
```

### After the callback — reconcile, don't assume

The IdP is the single identity authority. Continuwuity's account auth and the
IdP are the same system (next-gen / MSC3861-style auth), so "an existing Matrix
user on `unerror.dev`" and "an IdP account" are the same thing. After a valid
callback the backend has the IdP subject and looks up the corresponding
`users` row / Matrix account:

| State for this IdP subject            | Action                                       |
| ------------------------------------- | -------------------------------------------- |
| `users` row exists                    | **returning login** — mint session, done     |
| no `users` row, Matrix account exists | **existing Matrix user** (Case A) — adopt it |
| no `users` row, no Matrix account     | **new app user** (Case B) — provision        |

### Case A — existing Matrix user

Someone who already has `@alice:unerror.dev` — created in Element, another
Matrix client, or simply registered at the IdP without ever opening Unerror.
The Matrix account already exists; the backend must **not** try to create it.
Instead:

1. Back-fill the `users` projection row from the homeserver: profile
   (`displayname`, `avatar_url`), `dev.unerror.profile` account data, current
   memberships.
2. Acquire an access token for the user (see _Token acquisition_ below).
3. If `dev.unerror.profile` is unset, route through the profile-completion
   step; otherwise straight into the app.

This is what makes the flow work "regardless" — an account that predates
Unerror is adopted, never rejected and never duplicated.

### Case B — new app-based user

No Matrix account yet. The backend provisions one on `unerror.dev`:

1. Derive the localpart from the IdP subject / chosen handle.
2. Ensure the Matrix account exists. With MSC3861-style auth the IdP
   registration already created it — the backend just confirms. If the IdP
   does not create the HS account, the appservice registers it
   (`POST /_matrix/client/v3/register`, `type: m.login.application_service`,
   allowed by the `exclusive` namespace).
3. `INSERT INTO users` (`role='member'`, `status='ok'`,
   `profile_complete=false`).
4. Auto-join the default board spaces.
5. Redirect into the **profile-completion** UI step (display name, avatar,
   bio, signature) — `GET /auth/session` reports `profile_complete=false`
   until `POST /auth/profile` is called.

### Token acquisition

The backend needs a Matrix access token to act as the user. Two mechanisms,
both covering existing and new users identically:

- **MSC3861 / next-gen auth (preferred):** the OIDC token response _is_ the
  Matrix credential — the access token from the code exchange is usable
  directly against the client API. No extra step; ready the moment the
  callback completes.
- **Fallback (classic auth):** for any local user the backend mints a token via
  the Continuwuity admin API (admin-issued login token / impersonation); the
  appservice can also obtain a token for users in its namespace.

Either way the token is encrypted into `sessions.matrix_access_token_enc` and
never reaches the browser.

### Foreign-homeserver accounts — open decision

A user whose account lives on _another_ homeserver (`@bob:matrix.org`) is a
different problem. The backend cannot custody a `matrix.org` token without
being an OAuth client of matrix.org's IdP, and the appservice push stream does
not cover that user's rooms. Under the locked architecture they participate
two ways:

- **Federate in** — they read/post on Unerror boards from their own Matrix
  client via federation; the reader contract renders their `m.room.message`
  events as posts. They never log into the Unerror web UI.
- **Take an Unerror identity** — they sign up (Case B), getting
  `@handle:unerror.dev`, and may _link_ their foreign identity as a verified
  profile attribute in `dev.unerror.profile`.

True "bring-your-own-homeserver" login — authenticating to the web UI _as_
`@bob:matrix.org` with the backend driving that foreign account — contradicts
the backend-mediated, appservice-primary model. Whether to support it is an
**open product decision** (`07-roadmap.md`); the default answer is no.

### Session cookie

`unerror_session` — opaque session id, `HttpOnly`, `Secure`, `SameSite=Lax`,
rotation on privilege change. The Matrix access token is **never** in a cookie;
it lives encrypted in `sessions.matrix_access_token_enc` (AES-GCM, key from a
k8s secret).

## Forum operations → Matrix events

Per the `CLAUDE.md` schema. Room-per-thread, board-as-space.

| Forum action        | Matrix operation                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| Create board        | Create a space room; set `dev.unerror.board` state, `m.room.name`, `m.room.topic`                   |
| Create thread       | Create a room; `m.space.parent` → board; `m.space.child` from board; set `dev.unerror.thread` state |
| Post / reply        | `m.room.message`, `msgtype: dev.unerror.post`, `body`+`formatted_body` fallbacks always populated   |
| Reply-to            | `m.relates_to.m.in_reply_to` (post-level parent pointer)                                            |
| Inline quote        | `dev.unerror.post.blocks[].type="quote"` with source `event_id`                                     |
| Edit                | `m.replace` with full new message in `m.new_content`                                                |
| React               | `m.reaction`                                                                                        |
| Delete              | redaction                                                                                           |
| Lock thread         | raise `events["m.room.message"]` in `m.room.power_levels` to mod-only                               |
| Pin in thread       | `m.room.pinned_events`                                                                              |
| Pin thread in board | `dev.unerror.board.pins` state on the board space                                                   |
| Archive thread      | `dev.unerror.archived` state (NOT `m.room.tombstone`)                                               |
| Mentions            | `m.mentions.user_ids`                                                                               |
| Profile             | account data `dev.unerror.profile` + `m.room.member` displayname/avatar                             |

The projection engine is the only consumer of these events on the read side —
it never trusts request input for projected state, only the pushed event.

## Federation — allowlist with discovery

Continuwuity is configured to federate **only** with allowlisted servers. When
a user references an unknown server (joins a federated room, mentions a remote
user), the API records it in `federation_peers` with `status='proposed'`. It
surfaces in the admin Federation view; an admin promotes it to `allowed` (which
updates Continuwuity's allowlist) before S2S traffic flows. Blocking writes
`status='blocked'` + `block_reason` and adds the host to Continuwuity's deny
list.

Well-known delegation (`/.well-known/matrix/server` and `/client`) is served so
`unerror.dev` is the federation/identity name — see `06-infrastructure.md`.

## Lazy `/sync` escape hatch

For rooms the appservice is not in (DMs, private federated rooms joined
elsewhere), the API runs a Matrix `/sync` loop **per active user, only while
that user has a live WebSocket**, using that user's stored token. It stops
after an idle timeout. Events from these syncs land in `matrix_events` and the
projection just like appservice-pushed events — same code path downstream.

## Encryption

Public boards: unencrypted (searchable, indexable). Private rooms: encrypted on
the wire and at rest, with the backend custodying keys (it must, to project and
moderate). The UI says **"encrypted," never "E2EE"** — the backend can read
private-room content (`CLAUDE.md`).

## Media

Continuwuity's media repo (`CLAUDE.md` open decision #5, resolved).
`POST /api/v1/media` proxies the upload to the homeserver and returns the
`mxc://` URI; downloads are proxied through the API so access can be checked
against room membership. Quotas/retention are enforced at the homeserver.
