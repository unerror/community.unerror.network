# staging overlay (THIN STUB)

Not ready to apply. Deferred until a cloud provider is chosen (roadmap M0 open
items #2 managed Postgres, #3 GitOps, #5 API exposure, #7 staging HS name).

## To finish when the cloud lands

1. **Homeserver name** — set the real staging domain in
   `patch-continuwuity-toml.yaml` and the `.well-known` ConfigMap (patch it like
   production will). Federation binds to this name; it must differ from prod.
2. **Managed Postgres** — remove the in-cluster `postgres` StatefulSet/Service
   (a `$patch: delete`) and let `DATABASE_URL` come from `postgres-credentials`
   (External Secret) pointing at the managed instance.
3. **Ingress** — set `ingressClassName`, cert-manager TLS, and the WebSocket
   read-timeout annotation on the `/api/v1/ws` route (controller-specific).
4. **External Secrets** — install ESO, create the `cloud` ClusterSecretStore for
   your provider, and fill the `remoteRef` keys in `external-secrets.yaml`.
5. **Images** — CI sets real image refs (`kustomize edit set image`).

## Why a stub now

Per the M0 plan: local-first. Staging/production carry the right _shape_ (ESO,
federation-on config, namespace) so the cloud wiring is a fill-in, not a
redesign — but nothing here is exercised until the provider exists.
