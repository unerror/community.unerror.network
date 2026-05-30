# Unerror

A private community for builders, coders, and tinkerers. Federated, end-to-end encrypted, backed by Matrix.

Unerror reimagines the **old-school web forum** — boards, threads, signatures, post counts, reputation — on top of a modern, real-time, federated substrate. Think phpBB / vBulletin meets Element/Matrix: threaded async discussion _and_ live rooms, sharing the same identity, the same federation, the same encryption.

- Site: `community.unerror.com`
- Homeserver: `unerror.dev`

## What it is

Two first-class surfaces, both backed by Matrix rooms:

- **Boards** — slow, threaded, persistent discussion. A board is a Matrix space; each thread is its own Matrix room nested in that space; posts are timeline events with a forum-flavored content schema (OP, replies, quotes, code blocks, attachments).
- **Rooms** — real-time chat (`#help-now`, `#rust-club`). Same Matrix rooms, rendered as a chat timeline rather than a thread view. E2EE by default.

Plus the supporting cast: **spaces** (top-level groupings), **groups** (sub-communities, often federated from other homeservers), a personalized **feed**, **profiles** with Matrix identity + forum metadata, and an **admin/moderation** surface covering bans, mod queue, audit log, and federation peers.

The "old-school" twist surfaces in the UI: monospace substrip showing the homeserver and federation status, room IDs displayed as `!helpnow:unerror.dev`, signatures under posts, post-count badges, and retro/CRT theme variants alongside modern ones.

## Stack

| Tier       | What                                                            |
| ---------- | --------------------------------------------------------------- |
| Frontend   | Next.js 14 (App Router), React 18, plain CSS with design tokens |
| Backend    | Go (chi, nhooyr/coder websocket, pgx, slog), Postgres           |
| Homeserver | Continuwuity (Conduit lineage, single-binary Rust, RocksDB)     |
| Auth       | OIDC (auth-code + PKCE) against a Continuwuity-fronted IdP      |

## Architecture

**Backend-mediated, always.** The browser talks only to the Go backend over our own HTTP/JSON API + a WebSocket channel for live deltas. The Go backend is the only thing that holds Matrix credentials and the only thing that issues Matrix client-server / admin API calls. The browser never imports a Matrix SDK and never sees a homeserver access token.

**Appservice sync — not per-user `/sync`.** The Go backend is registered as a Matrix appservice against Continuwuity. One push stream from the homeserver covers every event in our namespace, regardless of how many users exist. Lazy per-user `/sync` runs only when a user has an active WebSocket and only for rooms the appservice isn't in (private federated rooms, DMs). Load is O(active users), not O(registered users), which keeps the system robust to dormant-account abuse.

**Federation: allowlist-with-discovery.** Continuwuity federates with an explicit allowlist of peer homeservers. When a user references or attempts to join a room on an unknown server, it surfaces as a _proposed_ peer in the admin Federation view; an admin promotes it (or rejects it) before any S2S traffic flows. Keeps the door open to organic federation growth without leaving the gate wide.

**Verbatim events + projected forum view.** Every Matrix event we ingest is stored raw in Postgres (audit trail, lets us re-project after a schema change). A separate set of projection tables — boards, threads, posts, memberships, read positions — is maintained from that event log and is what the API actually serves.

## Status

UI is scaffolded; backend and homeserver wiring are pending. Everything user-visible today is rendered from static fixtures in `app/_lib/data.js`. Federation badges, "12 homeservers," E2EE pills, and `matrix-go` version strings in the footer are UI placeholders.

## Getting started

The frontend on its own (fixtures, no backend):

```bash
cd apps/web
npm install
npm run dev
```

Or the full local stack (web + api + Continuwuity + Postgres) on OrbStack's
built-in Kubernetes via Tilt:

```bash
tilt up        # from the repo root; brings up the local overlay
```

That's the whole story while the rest is mocked. As the Go backend and Continuwuity infra fill in, this section grows.

## Repo layout

```
apps/
  web/        this Next.js app (moved here from the repo root in M0)
  api/        Go backend (M0: /healthz stub; real backend lands in M1)
infra/        Continuwuity config + Kustomize k8s manifests (base + overlays)
Tiltfile      local dev loop on OrbStack Kubernetes
```

See `docs/` for the full build plan (`docs/07-roadmap.md` sequences M0–M7).

## License

TBD.
