#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  echo "CLOUDFLARE_API_TOKEN is required to deploy the staging preview." >&2
  exit 1
fi

preview_args=()
if [[ -n "${CF_PREVIEW_NAME:-}" ]]; then
  preview_args+=(--preview-name "$CF_PREVIEW_NAME")
fi

if [[ -n "${CLOUDINARY_API_KEY:-}" && -n "${CLOUDINARY_API_SECRET:-}" ]]; then
  secret_file="$(mktemp)"
  trap 'rm -f "$secret_file"' EXIT
  printf 'CLOUDINARY_API_KEY=%s\nCLOUDINARY_API_SECRET=%s\n' "$CLOUDINARY_API_KEY" "$CLOUDINARY_API_SECRET" > "$secret_file"
  DEPLOY_TARGET=cloudflare npx cf previews deploy "${preview_args[@]}" --secrets-file "$secret_file"
else
  DEPLOY_TARGET=cloudflare npx cf previews deploy "${preview_args[@]}"
fi
