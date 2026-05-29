# Unerror — build scoping docs

This directory is the implementation plan for everything that does not yet exist:
the Go backend, the Postgres data layer, the Matrix integration, and the
infrastructure. The frontend (`app/`) is a complete, fixture-driven prototype;
these docs describe what it takes to make it real.

Read `CLAUDE.md` first — it holds the *locked* architecture decisions and the
forum event schema. These docs expand on it; they never contradict it.

## The docs

| Doc | What it covers |
|-----|----------------|
| [01-architecture.md](01-architecture.md) | System context, components, data flow, the appservice/sync model |
| [02-data-model.md](02-data-model.md) | Postgres schema: verbatim events + projection tables, migrations |
| [03-api.md](03-api.md) | REST surface and the WebSocket protocol envelope |
| [04-matrix-integration.md](04-matrix-integration.md) | Appservice registration, OIDC dance, account provisioning, federation |
| [05-backend.md](05-backend.md) | Go application layout, package boundaries, conventions |
| [06-infrastructure.md](06-infrastructure.md) | Kubernetes topology, Continuwuity deployment, CI/CD, secrets, observability, backups |
| [07-roadmap.md](07-roadmap.md) | Workstreams, milestones, dependency ordering |

## Decisions made during scoping

These resolve the questions raised while writing this plan. They are now
binding for the docs below; promote any that prove durable into `CLAUDE.md`.

- **Deployment target: Kubernetes.** Infra docs assume a managed k8s cluster.
- **Continuwuity is greenfield.** Standing up the homeserver on `unerror.dev`
  is in scope — deployment, config, appservice registration, federation.
- **Build scope: full.** Every frontend feature, including the 18-view admin
  app, federation discovery, and billing, is planned. `07-roadmap.md` still
  sequences the work so it can land incrementally.
- **Account provisioning: auto-create.** First OIDC login auto-creates the
  Matrix account on `unerror.dev`, followed by a profile-completion UI step
  (resolves `CLAUDE.md` open decision #2).
- **Query layer: `squirrel`.** Postgres queries are composed with the
  `squirrel` builder — no codegen. `sqlc` was dropped.

## Open decisions from CLAUDE.md — status

| # | Decision | Status in these docs |
|---|----------|----------------------|
| 1 | WebSocket envelope | **Resolved** — `03-api.md` specifies `{type,payload,seq}` + replay |
| 2 | Account provisioning | **Resolved** — auto-create (above) |
| 3 | E2EE scope/labeling | Carried forward — public boards unencrypted, private rooms "encrypted" |
| 4 | Search | **Resolved for v1** — Postgres FTS; Meilisearch deferred |
| 5 | Media/attachments | **Resolved** — Continuwuity media repo, quotas at homeserver |
| 6 | Frontend data layer | **Resolved** — custom WS-backed store; `fetch` for one-shot REST |
