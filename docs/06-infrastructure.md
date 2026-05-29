# 06 — Infrastructure

Target: a managed Kubernetes cluster. Continuwuity is greenfield — standing it
up is in scope. Everything below lives under `infra/`.

```
infra/
  continuwuity/      homeserver config, appservice registration
  k8s/
    base/            Kustomize base manifests
    overlays/
      local/         OrbStack k8s — Tilt-driven dev loop
      staging/
      production/
  migrations/        symlink/copy of apps/api/migrations for the migrate Job
  ci/                pipeline definitions if not in .github/
```

## Cluster topology

Two public hostnames, one cluster:

| Host | Serves | Backed by |
|---|---|---|
| `community.unerror.com` | the forum UI | `web` Deployment (Next.js) |
| `unerror.dev` | Matrix homeserver + `.well-known` delegation | `continuwuity` + ingress |
| `api.unerror.com` *(or `community.unerror.com/api`)* | REST + WS | `api` Deployment |

The API also has a **cluster-internal** address Continuwuity pushes
transactions to — never exposed publicly.

### Workloads

| Component | Kind | Why |
|---|---|---|
| `web` | Deployment, 2+ replicas | stateless Next.js; scales freely |
| `api` | Deployment, **1 replica for v1** | in-process WS hub (`05-backend.md`); see scale-out below |
| `continuwuity` | StatefulSet, 1 replica + PVC | RocksDB on disk; single-writer |
| `postgres` | managed service *(preferred)* or StatefulSet + PVC | source of truth — managed gets PITR/backups for free |
| `migrate` | Job (pre-deploy hook) | runs SQL migrations before `api` rolls |

**Postgres recommendation:** use the cloud provider's managed Postgres rather
than an in-cluster StatefulSet. It is the one component where data loss is
unrecoverable, and managed gives point-in-time recovery, failover, and patching
without operational burden. In-cluster Postgres is acceptable only if the
project must be cloud-portable.

### API single-replica caveat

The WebSocket hub is in-process (`03-api.md`, `05-backend.md`). For v1, run
**one `api` replica** and accept brief unavailability on deploy
(`maxUnavailable` rollout, fast readiness). The appservice push stream is
resilient — Continuwuity retries failed transactions, so a short API gap loses
nothing. To scale the API horizontally later, add a fan-out bus (Postgres
`LISTEN/NOTIFY` for small scale, NATS beyond) so any replica can deliver a
delta to any connection. This is a deliberate v2 item, flagged in `07-roadmap.md`.

## Continuwuity deployment

- StatefulSet, single replica, PVC for the RocksDB data dir.
- Config (`infra/continuwuity/continuwuity.toml`) as a ConfigMap; secrets
  (registration shared secret, signing keys) as Secrets.
- Appservice registration YAML (`04-matrix-integration.md`) mounted in; the
  `as_token`/`hs_token` come from a Secret, not committed.
- Federation: allowlist enabled; the allowlist is updated by the API when an
  admin promotes a peer (`04-matrix-integration.md`).
- Resource requests sized for RocksDB working set; set a PodDisruptionBudget so
  it is never evicted casually.

### Well-known delegation

`unerror.dev` must serve, with `Content-Type: application/json` and permissive
CORS on the client one:

```
/.well-known/matrix/server  → {"m.server": "unerror.dev:443"}
/.well-known/matrix/client  → {"m.homeserver": {"base_url": "https://unerror.dev"}}
```

Serve these from the ingress or a tiny static path — they pin the federation
and identity name.

## Ingress, TLS, DNS

- Ingress controller (`ingress-nginx` or the cloud LB ingress).
- `cert-manager` + Let's Encrypt for TLS on all three hosts.
- Federation needs port 443 reachable for `unerror.dev` (or SRV/well-known
  pointing at the right port — well-known above keeps it on 443).
- WebSocket: ensure the ingress allows upgrade + a long read timeout for `/ws`.

## Secrets

Never commit secrets. Use **External Secrets Operator** (backed by the cloud
secret manager) or **Sealed Secrets**. Secrets needed:

```
postgres-credentials          DATABASE_URL
appservice-tokens             APPSERVICE_AS_TOKEN, APPSERVICE_HS_TOKEN
oidc-client                   OIDC_CLIENT_ID, OIDC_CLIENT_SECRET
session-key                   SESSION_ENC_KEY (32 random bytes)
continuwuity-keys             registration shared secret, signing key
```

`SESSION_ENC_KEY` rotation invalidates all stored Matrix tokens (users
re-login) — document that. Generate it once, treat it as long-lived.

## CI/CD

GitHub Actions, two pipelines:

**CI (every PR):**
- `web`: `npm ci`, `next build`, lint.
- `api`: `go vet`, `go test ./...` (Postgres service container for store tests),
  `go build`.
- Build container images, tag with the commit SHA, push to the registry.

**CD (merge to main / release tag):**
- Update the Kustomize overlay image tags.
- `kubectl apply -k overlays/<env>` — or Argo CD / Flux watching the repo
  (GitOps preferred: the cluster state is then a reviewable artifact).
- The `migrate` Job runs as a pre-sync hook and must succeed before `api`
  rolls. Migrations are forward-only and additive where possible; never drop a
  column in the same release that stops writing it.

Deploy order on a schema change: migrate → `api` → `web`.

## Observability

- **Logs:** `log/slog` JSON to stdout; cluster log agent ships to the platform
  (Loki / cloud logging). Include a request-id from `http/middleware`.
- **Metrics:** `/metrics` Prometheus endpoint on `api`. Track at minimum:
  appservice txn lag, projection lag (newest `stream_ordering` vs newest
  projected), WS connection count, HTTP latency/error rate, DB pool stats.
- **Health:** `/healthz` (liveness) and `/readyz` (readiness — Postgres +
  Continuwuity reachable). Wire to k8s probes.
- **Alerts:** projection lag growing, appservice transactions failing
  repeatedly, Continuwuity disk pressure, Postgres connection saturation.
- **Tracing:** optional; OpenTelemetry if request-path latency needs it later.

## Backups & DR

| Data | Strategy |
|---|---|
| Postgres | managed PITR + a daily logical dump retained off-cluster |
| Continuwuity RocksDB | scheduled volume snapshot (CSI `VolumeSnapshot`); RocksDB is the irreplaceable Matrix state |
| Secrets | held in the cloud secret manager — already durable |

Restore drill: the verbatim `matrix_events` log means the **projection** can
always be rebuilt from Postgres alone, but Matrix room state lives in
Continuwuity's RocksDB — both must be backed up. Test a restore before launch.

## Environments

`staging` and `production` Kustomize overlays. Staging gets its own
Continuwuity instance on a separate domain (federation is sensitive to the
server name — do not share one homeserver between environments). Lower
resource requests and a single `web` replica in staging.

## Local development

The full stack runs on a laptop via **OrbStack's built-in Kubernetes**, driven
by **Tilt** — the same manifests as the cloud, no Docker Compose to drift out
of sync.

- `infra/k8s/overlays/local/` — a Kustomize overlay for OrbStack: single
  replicas, low resource requests, `*.localhost` hostnames, dev TLS off.
- A repo-root `Tiltfile` builds the `api` and `web` images, applies the
  `local` overlay, and runs **live-update** — Go rebuilds and Next.js
  hot-reloads in-cluster without a full image rebuild.
- Continuwuity and Postgres run in-cluster too, so OIDC, the appservice push
  stream, and the projection engine all exercise locally. A throwaway
  homeserver name (e.g. `unerror.localhost`) keeps it off federation.
- `tilt up` brings the stack up; `tilt down` tears it down.

`local` is a first-class environment alongside `staging` and `production` — it
is where the appservice/projection loop is developed before M1 lands.

## Scaling notes (v2+)

- API horizontal scale → fan-out bus (above).
- Continuwuity is single-writer; vertical scale + fast disk is the lever.
- Postgres read replicas if projection reads dominate.
- Search → Meilisearch/OpenSearch if Postgres FTS pinches (`02-data-model.md`).
