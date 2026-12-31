#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";

const patches = [
  {
    file: "node_modules/emdash/dist/hook-result-BEjUpDbZ.mjs",
    from: `			if (existing?.status === "published" && existing.slug && published.slug && existing.slug !== published.slug) redirectChanged = await createSlugChangeRedirect(trx, collection, existing.slug, published.slug, resolvedId, existing.publishedAt ?? null, published.publishedAt ?? null);
			redirectChanged = await removeShadowingAutoRedirect(trx, collection, published.slug, published.id, published.publishedAt) || redirectChanged;`,
    to: `			if (publishConfig.routable && existing?.status === "published" && existing.slug && published.slug && existing.slug !== published.slug) redirectChanged = await createSlugChangeRedirect(trx, collection, existing.slug, published.slug, resolvedId, existing.publishedAt ?? null, published.publishedAt ?? null);
			if (publishConfig.routable) redirectChanged = await removeShadowingAutoRedirect(trx, collection, published.slug, published.id, published.publishedAt) || redirectChanged;`,
  },
  {
    file: "node_modules/emdash/src/api/handlers/content.ts",
    from: `			if (
				existing?.status === "published" &&
				existing.slug &&
				published.slug &&
				existing.slug !== published.slug
			) {
				redirectChanged = await createSlugChangeRedirect(
					trx,
					collection,
					existing.slug,
					published.slug,
					resolvedId,
					existing.publishedAt ?? null,
					published.publishedAt ?? null,
				);
			}

			// A publish that lands a slug on top of an auto-redirect's \`fromSlug\`
			// leaves the redirect table shadowing a live entry with a 301. The
			// runtime never serves a redirect in that case (isEntryPath wins), but
			// the dead row accumulates. Drop it so the table stays in sync.
			redirectChanged =
				(await removeShadowingAutoRedirect(
					trx,
					collection,
					published.slug,
					published.id,
					published.publishedAt,
				)) || redirectChanged;`,
    to: `			// Non-routable collections never serve slug routes; skip redirect work.
			if (
				publishConfig.routable &&
				existing?.status === "published" &&
				existing.slug &&
				published.slug &&
				existing.slug !== published.slug
			) {
				redirectChanged = await createSlugChangeRedirect(
					trx,
					collection,
					existing.slug,
					published.slug,
					resolvedId,
					existing.publishedAt ?? null,
					published.publishedAt ?? null,
				);
			}

			// A publish that lands a slug on top of an auto-redirect's \`fromSlug\`
			// leaves the redirect table shadowing a live entry with a 301. The
			// runtime never serves a redirect in that case (isEntryPath wins), but
			// the dead row accumulates. Drop it so the table stays in sync.
			if (publishConfig.routable) {
				redirectChanged =
					(await removeShadowingAutoRedirect(
						trx,
						collection,
						published.slug,
						published.id,
						published.publishedAt,
					)) || redirectChanged;
			}`,
  },
];

for (const p of patches) {
  let s = await readFile(p.file, "utf8").catch(() => null);
  if (s == null) { console.warn(`[patch] skip missing ${p.file}`); continue; }
  if (s.includes(p.to)) { console.log(`[patch] already applied ${p.file}`); continue; }
  if (!s.includes(p.from)) {
    const msg = `[patch] pattern not found ${p.file}`;
    if (p.file.includes("/dist/")) { console.error(msg); process.exitCode = 1; } else { console.warn(msg); }
    continue;
  }
  await writeFile(p.file, s.replace(p.from, p.to));
  console.log(`[patch] applied ${p.file}`);
}
