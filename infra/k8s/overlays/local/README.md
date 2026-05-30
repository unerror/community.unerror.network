# local overlay

Targets OrbStack's built-in Kubernetes, driven by Tilt. This is where the
appservice/projection loop is developed before M1.

## Secrets (DEV-ONLY)

`gen-secrets.sh` writes `secrets/*.env` with random throwaway values, consumed by
the kustomization's `secretGenerator`. The `secrets/` dir is **gitignored** —
nothing secret-shaped is ever committed. The Tiltfile runs the script
automatically before applying. Values are stable across runs (existing files are
not overwritten); delete `secrets/` to rotate.

This generator path is **local only**. Staging/production use External Secrets
(see `../staging`, `../production`). Do not copy this pattern to the cloud.

## Applying without Tilt

```bash
./gen-secrets.sh
kubectl apply -k .
```

(Normally just run `tilt up` from the repo root.)

## ⚠ Tilt hot-reload + iCloud Drive

If this repo lives under `~/Library/Mobile Documents/com~apple~CloudDocs/...`
(iCloud Drive), Tilt's file-watcher won't see edits — iCloud's virtual
filesystem doesn't emit the fsevents Tilt relies on. After editing the Tiltfile
or any manifest, run `tilt down && tilt up` (or move the repo to a local-disk
path for proper hot-reload).

## Verified M0 smoke test (2026-05-29, OrbStack)

All workloads Running; endpoints serving:

```
api /healthz                            -> ok
api /readyz                             -> ready
well-known /.well-known/matrix/server   -> {"m.server": "unerror.localhost:443"}
well-known /.well-known/matrix/client   -> {"m.homeserver": {"base_url": "https://unerror.localhost"}}
continuwuity /_matrix/client/versions   -> {"versions":[...]}
```
