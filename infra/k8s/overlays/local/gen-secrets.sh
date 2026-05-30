#!/usr/bin/env bash
# Generate DEV-ONLY local secrets for the `local` overlay.
#
# Writes ./secrets/*.env with random throwaway values, idempotently — existing
# files are left untouched so values are stable across `tilt up` runs. These
# files are gitignored and must NEVER hold real credentials. The Tiltfile runs
# this before applying the kustomization. Safe only because the local homeserver
# is throwaway and federation is off.
set -euo pipefail

cd "$(dirname "$0")"
mkdir -p secrets

rand_hex() { openssl rand -hex "${1:-32}"; }
rand_b64_32() { openssl rand -base64 32; }  # 32 bytes -> SESSION_ENC_KEY

# Only true secrets go in the Secret. POSTGRES_USER / POSTGRES_DB are plain
# literals in postgres.yaml (a username is not a credential, and storing
# "unerror" as a secret value makes Tilt redact it everywhere — including paths).
if [[ ! -f secrets/postgres.env ]]; then
  pw="$(rand_hex 16)"
  cat > secrets/postgres.env <<EOF
POSTGRES_PASSWORD=${pw}
DATABASE_URL=postgres://unerror:${pw}@postgres.unerror.svc.cluster.local:5432/unerror?sslmode=disable
EOF
  echo "[gen-secrets] wrote secrets/postgres.env"
fi

if [[ ! -f secrets/appservice.env ]]; then
  cat > secrets/appservice.env <<EOF
APPSERVICE_AS_TOKEN=dev-as-$(rand_hex 32)
APPSERVICE_HS_TOKEN=dev-hs-$(rand_hex 32)
EOF
  echo "[gen-secrets] wrote secrets/appservice.env"
fi

if [[ ! -f secrets/session.env ]]; then
  cat > secrets/session.env <<EOF
SESSION_ENC_KEY=$(rand_b64_32)
EOF
  echo "[gen-secrets] wrote secrets/session.env"
fi

echo "[gen-secrets] local dev secrets ready (gitignored)"
