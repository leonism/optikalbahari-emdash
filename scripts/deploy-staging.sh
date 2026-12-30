#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  echo "CLOUDFLARE_API_TOKEN is required to deploy the staging Worker." >&2
  exit 1
fi

if [[ -n "${CLOUDINARY_API_KEY:-}" && -n "${CLOUDINARY_API_SECRET:-}" ]]; then
  secret_file="$(mktemp)"
  trap 'rm -f "$secret_file"' EXIT
  printf 'CLOUDINARY_API_KEY=%s\nCLOUDINARY_API_SECRET=%s\n' "$CLOUDINARY_API_KEY" "$CLOUDINARY_API_SECRET" > "$secret_file"
  DEPLOY_TARGET=cloudflare npx cf deploy --mode staging --no-provision --force --secrets-file "$secret_file"
else
  DEPLOY_TARGET=cloudflare npx cf deploy --mode staging --no-provision --force
fi
