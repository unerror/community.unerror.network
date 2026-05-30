# infra/continuwuity

Continuwuity (Matrix homeserver) artifacts.

## Files

- `appservice-unerror.yaml` — the Unerror appservice **registration content**.
  See the ⚠ at the top of that file: it is **not** mounted into the homeserver.

## How the homeserver is configured

The homeserver's TOML config lives at `infra/k8s/base/continuwuity.toml` (next to
the StatefulSet that consumes it, so Kustomize's `configMapGenerator` can build a
ConfigMap from it without cross-directory file references). Overlays override
`server_name` and `allow_federation` per environment.

## How appservices are registered (IMPORTANT — differs from the docs)

`docs/04-matrix-integration.md` and `CLAUDE.md` describe Continuwuity "loading an
appservice registration YAML." That is the **Synapse** model. Continuwuity is
Conduit-lineage and does **not** load appservices from a file or config key.

Registration is done at **runtime** by sending an admin-room command to the
server bot account `@conduit:<server>` (note: `@conduit`, a Conduit legacy name,
not `@continuwuity`). In the admin room, send `!admin appservices register`
immediately followed by a fenced code block containing the contents of
`appservice-unerror.yaml`.

- Confirm: `!admin appservices list`
- Remove: `unregister-appservice <id>`
- Persists in RocksDB; no homeserver restart needed.

To reach the admin room on a fresh homeserver, set `emergency_password` in the
config and log into `@conduit:<server>` from a Matrix client, or use the server
console.

**M1 admin bootstrap (decided):** use `emergency_password` (from a secret), not
the first-user registration flow. On a fresh HS, Continuwuity prints a boot
banner that temporarily enables registration with an ephemeral token so a human
can register the first user (who auto-joins the admin room) — but that's manual
and non-reproducible. The M1 backend / bootstrap Job should instead log in as
`@conduit:<server>` via `emergency_password` and issue the registration command.
Not wired in M0 (M0 needs no user account; the banner is expected, not an error).

**Plan:** in **M1**, the Go backend (or a one-shot bootstrap Job) performs this
registration programmatically, substituting the real `as_token`/`hs_token` from
the `appservice-tokens` secret. Until then the registration is **inactive** —
the M0 api is only a `/healthz` stub.

Verified against Continuwuity/conduwuit/Conduit appservice docs, 2026-05-29.
