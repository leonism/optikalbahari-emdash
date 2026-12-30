#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  echo "CLOUDFLARE_API_TOKEN is required to deploy the staging Worker and migrate staging D1." >&2
  exit 1
fi

export DEPLOY_TARGET=cloudflare
export EMDASH_MIGRATIONS_RUNTIME=check

# Build once in the staging mode so the migration manifest and Worker artifact
# resolve the same isolated D1/R2/KV bindings.
npx cf build --mode staging

status_output="$(npx emdash migrate --status --json --cloudflare-config cloudflare.config.ts --cloudflare-mode staging)"
printf '%s\n' "$status_output"
status_json="$(printf '%s\n' "$status_output" | grep -E '^\\{' | tail -n 1)"
if [[ -z "$status_json" ]]; then
  echo "Could not read the EmDash staging migration status JSON." >&2
  exit 1
fi

target_fingerprint="$(node -e 'const s = JSON.parse(process.argv[1]); console.log(s.target?.fingerprint ?? "")' "$status_json")"
lock_id="$(node -e 'const s = JSON.parse(process.argv[1]); console.log(s.lock?.id ?? "")' "$status_json")"
if [[ -z "$target_fingerprint" ]]; then
  echo "EmDash did not return a staging target fingerprint; refusing to migrate." >&2
  exit 1
fi

migration_args=(--expected-target-fingerprint "$target_fingerprint" --cloudflare-config cloudflare.config.ts --cloudflare-mode staging)
if [[ -n "$lock_id" ]]; then
  echo "Taking over stale staging D1 migration lock $lock_id and applying pending migrations."
  npx emdash migrate --take-over-lock "$lock_id" "${migration_args[@]}"
else
  echo "Applying pending staging D1 migrations."
  npx emdash migrate "${migration_args[@]}"
fi

if [[ -n "${CLOUDINARY_API_KEY:-}" && -n "${CLOUDINARY_API_SECRET:-}" ]]; then
  secret_file="$(mktemp)"
  trap 'rm -f "$secret_file"' EXIT
  printf 'CLOUDINARY_API_KEY=%s\nCLOUDINARY_API_SECRET=%s\n' "$CLOUDINARY_API_KEY" "$CLOUDINARY_API_SECRET" > "$secret_file"
  npx cf deploy --prebuilt --mode staging --no-provision --force --secrets-file "$secret_file"
else
  echo "::warning::Cloudinary API credentials are not configured; the CMS will deploy, but Cloudinary asset browsing will remain unavailable."
  npx cf deploy --prebuilt --mode staging --no-provision --force
fi

npx emdash migrate --check --cloudflare-config cloudflare.config.ts --cloudflare-mode staging
