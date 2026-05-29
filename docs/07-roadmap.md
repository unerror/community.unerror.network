# 07 — Roadmap

The build scope is full (every frontend feature). This doc sequences the work
so it lands in a dependency-respecting order — each milestone is shippable and
de-risks the next. Phases, not calendar dates.

## Dependency spine

```
Infra foundation ─► Continuwuity live ─► Appservice ingest ─► Projection
                                                                  │
        ┌─────────────────────────────────────────────────────────┤
        ▼                                                         ▼
   Auth (OIDC)                                            Read API + WS
        │                                                         │
        └────────────────────────► Write API ◄────────────────────┘
                                        │
                                        ▼
                          Frontend wiring ─► Admin ─► Federation ─► Billing/polish
```

## M0 — Infrastructure foundation

Stand up the ground everything runs on.

- k8s cluster, Kustomize base + `local`/`staging`/`production` overlays.
- Local dev cluster: Tilt on OrbStack's built-in Kubernetes, the `local`
  overlay, live-update for `api` + `web`.
- Managed Postgres provisioned; `migrate` Job wired.
- Continuwuity StatefulSet live on `staging`'s domain; `.well-known`
  delegation; federation allowlist on.
- Secrets management (External Secrets / Sealed Secrets) in place.
- CI pipeline: build/test/image-push for `web` and `api` skeletons.

**Exit:** `kubectl apply` brings up an empty-but-healthy stack; Continuwuity
serves `/.well-known` and a federation tester passes.

## M1 — Appservice ingest + projection

The read side's foundation. No UI yet.

- `apps/api` skeleton: config, `chi` router, `slog`, `/healthz`+`/readyz`.
- Postgres schema migrations: `matrix_events` + all projection tables
  (`02-data-model.md`).
- Appservice registered; inbound `PUT /transactions` handler; idempotent
  append to `matrix_events`.
- Projection engine: reducers for the core event types; re-projection command.
- `store` layer: `squirrel` query builders + `database/sql`; integration tests
  against real Postgres.

**Exit:** events sent into a Continuwuity room appear, projected, in Postgres;
`TRUNCATE` + replay reproduces the projection identically.

## M2 — Auth

- OIDC auth-code + PKCE dance (`04-matrix-integration.md`).
- First-login auto-provisioning via the appservice; `users` row;
  `profile_complete=false`.
- Session issuance, encrypted Matrix-token storage, `RequireAuth` middleware.
- `LoginView` wired to `/auth/login`; profile-completion step.

**Exit:** a real OIDC login creates a Matrix account and a session; the browser
holds only `unerror_session`.

## M3 — Read API + WebSocket

- REST reads: boards, threads, posts, feed, groups, rooms, profiles, search.
- WebSocket hub: envelope, subscribe, replay-on-connect, delta fan-out
  (`03-api.md`).
- Frontend: WS-backed store; swap `app/_lib/data.js` fixtures for API data,
  field names unchanged.

**Exit:** the public site renders entirely from live backend data; a post made
via `curl` to Continuwuity appears in the browser without a refresh.

## M4 — Write API

- Create thread / reply / edit / react / redact, each mapping to the Matrix
  events in `04-matrix-integration.md`, sent as the user.
- Read-marker advancement; computed unread/mention counts.
- `NewThreadView`, thread composer, reactions wired.
- Lazy per-user `/sync` for DMs / private federated rooms.

**Exit:** a user can do everything the public UI offers, end to end.

## M5 — Admin

- `/api/v1/admin/*` for all 18 views; role/permission gating; `audit_log` on
  every mutation.
- Moderation queue → action → audit flow.
- Admin frontend wired off `app/admin/_data/fixtures.js` replacements.

**Exit:** mods/admins operate the community from the admin app; every action
is audited.

## M6 — Federation

- Allowlist-with-discovery: unknown peers → `proposed`; admin promote/block
  updates Continuwuity's allowlist.
- Federation admin view: peers, bridges, blocklist.
- Verify a federated board renders foreign `m.text` posts via the reader
  contract (`CLAUDE.md`).

**Exit:** a second homeserver federates in after admin approval; federated
content renders as posts.

## M7 — Billing & polish

- Billing/finance data model + admin reporting views.
- API tokens, site settings, backups admin surfaces.
- Encryption for private rooms; UI labeling pass ("encrypted", not "E2EE").
- Backup/restore drill; alerting; load test; security review.

**Exit:** feature-complete against the frontend prototype; launch-ready.

## Cross-cutting, every milestone

- Tests land with the code (projection reducers especially).
- Migrations forward-only and additive; deploy order migrate → api → web.
- Update `CLAUDE.md` repo layout when `web` moves to `apps/web/`.
- Keep fixture field names as the API contract until each view is cut over.

## Open items to confirm before / during M1

These are decisions left for the implementer; none block starting M0.

1. **Go dependencies** — approve `golang-migrate`, `go-oidc`+`oauth2`,
   `prometheus/client_golang`, `google/uuid` (`05-backend.md`), or hand-roll.
2. **Postgres** — managed service vs in-cluster StatefulSet
   (`06-infrastructure.md` recommends managed).
3. **GitOps** — Argo CD / Flux vs `kubectl apply` from CI
   (`06-infrastructure.md` leans GitOps).
4. **OIDC IdP specifics** — exact issuer, client registration, and how the IdP
   relates to Continuwuity's next-gen auth; needed before M2.
5. **API exposure** — `api.unerror.com` subdomain vs `community.unerror.com/api`
   path. Path-based avoids a cert and CORS; subdomain is cleaner.
6. **Default boards** — which board spaces new users auto-join on provisioning.
7. **Staging homeserver name** — a distinct domain is required; pick it before
   M0 (federation binds to the server name).
8. **Foreign-homeserver login** — confirm bring-your-own-homeserver login is
   out of scope for the web UI (foreign users federate in, or take an
   `unerror.dev` identity), or schedule it as a v2 investigation. See
   `04-matrix-integration.md`.

## Carried-forward open decisions (CLAUDE.md)

- #3 E2EE scope/labeling — finalized in M7.
- The lower-priority list in `CLAUDE.md` (TypeScript migration, mobile/PWA,
  notification channels, DR specifics) stays deferred; revisit post-launch.
