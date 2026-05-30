# Unerror local dev loop — OrbStack's built-in Kubernetes (docs/06-infrastructure.md).
#
#   tilt up      bring the stack up (web + api + Continuwuity + Postgres)
#   tilt down    tear it down
#
# Uses the SAME manifests as the cloud (the `local` Kustomize overlay) so there's
# no Compose to drift. Port-forwards are provided so M0 can be verified without
# an ingress controller; the Ingress object still applies but only routes if a
# controller is installed.

# Guard: this is meant for the local OrbStack cluster, not a real one.
allow_k8s_contexts('orbstack')
if k8s_context() != 'orbstack':
    fail("Tiltfile is local-only. Switch context: `kubectl config use-context orbstack` (current: %s)" % k8s_context())

# 1) Generate DEV-ONLY secrets (gitignored) before the kustomization references them.
local(['bash', 'infra/k8s/overlays/local/gen-secrets.sh'], quiet=False)

# 2) Apply the local overlay.
# NOTE: if this repo lives in iCloud Drive (~/Library/Mobile Documents/...),
# Tilt's file-watcher does NOT receive change events from iCloud's virtual
# filesystem — edits to the Tiltfile or manifests won't hot-reload. Workaround:
# `tilt down && tilt up` after edits, or move the repo onto a local-disk path.
k8s_yaml(kustomize('infra/k8s/overlays/local'))

# 3) Images.
# web: build the Dockerfile `dev` stage and live-sync source for next-dev HMR.
docker_build(
    'unerror/web',
    context='apps/web',
    dockerfile='apps/web/Dockerfile',
    target='dev',
    live_update=[
        # A dependency change requires a full rebuild, not a sync. fall_back_on
        # steps MUST come first in the list (Tilt requirement).
        fall_back_on(['apps/web/package.json', 'apps/web/package-lock.json']),
        # Sync source dirs only — never node_modules (installed in the image).
        sync('apps/web/app', '/app/app'),
        sync('apps/web/public', '/app/public'),
        sync('apps/web/next.config.mjs', '/app/next.config.mjs'),
        sync('apps/web/jsconfig.json', '/app/jsconfig.json'),
    ],
)

# api: M0 stub is stdlib-only; a plain multi-stage rebuild on change is robust
# and matches CI. (M1 can switch to compile-on-host + binary-sync live_update.)
docker_build(
    'unerror/api',
    context='apps/api',
    dockerfile='apps/api/Dockerfile',
)

# 4) Resources: friendly names, port-forwards, dependency ordering.
k8s_resource('postgres', port_forwards='5432:5432', labels=['data'])
k8s_resource('continuwuity', port_forwards='6167:6167', labels=['matrix'])
k8s_resource('well-known', port_forwards='8081:8080', labels=['matrix'])
# migrate is an M0 no-op placeholder; surface it but don't auto-open.
k8s_resource('migrate', labels=['data'], resource_deps=['postgres'])
k8s_resource('api', port_forwards='8080:8080', labels=['app'], resource_deps=['migrate'])
k8s_resource('web', port_forwards='3000:3000', labels=['app'])

print("""
Unerror local stack:
  web          http://localhost:3000
  api          http://localhost:8080/healthz
  continuwuity http://localhost:6167/_matrix/client/versions
  well-known   http://localhost:8081/.well-known/matrix/server
""")
