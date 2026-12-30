#!/usr/bin/env bash
set -euo pipefail

if [[ -n "${CLOUDINARY_API_KEY:-}" && -n "${CLOUDINARY_API_SECRET:-}" ]]; then
  secret_file="$(mktemp)"
  trap 'rm -f "$secret_file"' EXIT
  printf 'CLOUDINARY_API_KEY=%s\nCLOUDINARY_API_SECRET=%s\n' "$CLOUDINARY_API_KEY" "$CLOUDINARY_API_SECRET" > "$secret_file"
  npx cf previews deploy --secrets-file "$secret_file"
else
  npx cf previews deploy
fi
