globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as isMissingTableError } from "./db-errors-DFMn-g6o_Dx4FaWCY.mjs";
import { T as validateIdentifier } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { i as getLocaleCandidates, l as resolveConfiguredLocale, r as getI18nConfig } from "./config_DV0ghPXI.mjs";
import { g as invalidateTaxonomyObjectCache, l as invalidateBylineObjectCache, u as invalidateCollectionCache, y as isObjectCacheConfigured } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { f as hasScope } from "./passkey_DgeaDMq_.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { t as AuditRepository } from "./audit-DzfE2Ivo_DaRKaU0W.mjs";
import { i as widgetAreaTag, n as siteSettingsTag, r as taxonomyTag, t as menuTag } from "./chrome-tags-DhJ6fKq-_Cp3m7Yuw.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { p as cacheInvalidateBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { t as extractRequestMeta } from "./request-meta-BUCLwzrB_DejZgheM.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as invalidateRouteCacheTagBatches } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { t as invalidateAllContentObjectCaches } from "./all-content-object-caches-DnNXL_pF_jm3AmtOX.mjs";
import { n as redirectSourceCachePaths } from "./redirect-paths-CTTO0RjU_CwyzjyEu.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/settings/cache/invalidate.mjs
var invalidate_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var MAX_MANUAL_CACHE_PURGE_REQUESTS = 10;
var ULID_PATTERN = /^[0-9A-Z]{26}$/;
async function listCollectionSlugs(db, filterSlugs) {
	try {
		if (filterSlugs && filterSlugs.length > 0) {
			const found = [];
			for (const batch of chunks(filterSlugs, 50)) {
				const rows = await db.selectFrom("_emdash_collections").select("slug").where("slug", "in", batch).execute();
				for (const row of rows) found.push(row.slug);
			}
			return found;
		}
		return (await db.selectFrom("_emdash_collections").select("slug").orderBy("slug", "asc").execute()).map((row) => row.slug);
	} catch (error) {
		if (isMissingTableError(error)) return [];
		throw error;
	}
}
async function listDistinctNames(db, table) {
	try {
		return (await db.selectFrom(table).select("name").distinct().orderBy("name", "asc").execute()).map((row) => row.name);
	} catch (error) {
		if (isMissingTableError(error)) return [];
		throw error;
	}
}
function uniqueStrings(values) {
	return [...new Set(values)];
}
function localeCandidateRank(storedLocale, candidates) {
	const value = storedLocale ?? "en";
	return candidates.indexOf(value);
}
function pickMatchingEntry(rowsById, rowsBySlug, entry, defaultCandidates) {
	const explicitCandidates = entry.locale ? getLocaleCandidates(resolveConfiguredLocale(entry.locale)) : null;
	const slugCandidates = explicitCandidates ?? defaultCandidates;
	const matchById = () => {
		const row = rowsById.get(entry.id);
		if (!row) return null;
		if (explicitCandidates && localeCandidateRank(row.locale, explicitCandidates) === -1) return null;
		return row.id;
	};
	const matchBySlug = () => {
		const matches = rowsBySlug.get(entry.id);
		if (!matches || matches.length === 0) return null;
		let best = null;
		for (const row of matches) {
			const rank = localeCandidateRank(row.locale, slugCandidates);
			if (rank === -1) continue;
			const isDeleted = row.deleted_at !== null;
			if (!best || best.isDeleted && !isDeleted || best.isDeleted === isDeleted && (rank < best.rank || rank === best.rank && row.id < best.id)) best = {
				id: row.id,
				isDeleted,
				rank
			};
		}
		return best?.id ?? null;
	};
	if (ULID_PATTERN.test(entry.id)) return matchById() ?? matchBySlug();
	return matchBySlug() ?? matchById();
}
async function resolveEntriesForCollection(db, collection, unscopedIds, scopedIds, slugIdentifiers, localeCandidates) {
	validateIdentifier(collection, "collection");
	const tableName = `ec_${collection}`;
	const rowsById = /* @__PURE__ */ new Map();
	const rowsBySlug = /* @__PURE__ */ new Map();
	const seenSlugRowIds = /* @__PURE__ */ new Set();
	const uniqueLocales = uniqueStrings(localeCandidates);
	const maxLocaleChunkSize = Math.max(1, Math.floor(25));
	try {
		for (const idBatch of chunks(unscopedIds, 50)) {
			const idResult = await sql`
				SELECT id, slug, locale, deleted_at
				FROM ${sql.ref(tableName)}
				WHERE id IN (${sql.join(idBatch)})
			`.execute(db);
			for (const row of idResult.rows) rowsById.set(row.id, row);
		}
		for (const localeBatch of chunks(uniqueLocales, maxLocaleChunkSize)) {
			const batchSize = Math.max(1, 50 - localeBatch.length);
			for (const idBatch of chunks(scopedIds, batchSize)) {
				const idResult = await sql`
					SELECT id, slug, locale, deleted_at
					FROM ${sql.ref(tableName)}
					WHERE id IN (${sql.join(idBatch)})
						AND COALESCE(locale, 'en') IN (${sql.join(localeBatch)})
				`.execute(db);
				for (const row of idResult.rows) rowsById.set(row.id, row);
			}
			for (const slugBatch of chunks(slugIdentifiers, batchSize)) {
				const slugResult = await sql`
					SELECT id, slug, locale, deleted_at
					FROM ${sql.ref(tableName)}
					WHERE slug IN (${sql.join(slugBatch)})
						AND COALESCE(locale, 'en') IN (${sql.join(localeBatch)})
				`.execute(db);
				for (const row of slugResult.rows) {
					rowsById.set(row.id, row);
					if (row.slug !== null && !seenSlugRowIds.has(row.id)) {
						seenSlugRowIds.add(row.id);
						const list = rowsBySlug.get(row.slug);
						if (list) list.push(row);
						else rowsBySlug.set(row.slug, [row]);
					}
				}
			}
		}
	} catch (error) {
		if (isMissingTableError(error)) return {
			rowsById,
			rowsBySlug
		};
		throw error;
	}
	return {
		rowsById,
		rowsBySlug
	};
}
/**
* Resolve requested manual cache-invalidation targets, enforce the purge-request
* ceiling when route caching is enabled, invalidate the configured object and
* route caches, and attempt to write an audit entry.
*/
async function handleManualCacheInvalidate(options) {
	const { db, cache, input, actorId, actorIp, tokenScopes } = options;
	const tagsList = [];
	const responseTagsList = [];
	const pathsList = [];
	const entryCollections = /* @__PURE__ */ new Set();
	let allCollectionSlugs = [];
	if (input.all === true) {
		const [collections, menus, taxonomies, widgetAreas] = await Promise.all([
			listCollectionSlugs(db),
			listDistinctNames(db, "_emdash_menus"),
			listDistinctNames(db, "_emdash_taxonomy_defs"),
			listDistinctNames(db, "_emdash_widget_areas")
		]);
		const canListSchemas = !tokenScopes || hasScope(tokenScopes, "schema:read");
		const canListContentResources = !tokenScopes || hasScope(tokenScopes, "content:read");
		allCollectionSlugs = collections;
		tagsList.push(...collections);
		if (canListSchemas) responseTagsList.push(...collections);
		const settingsTag = siteSettingsTag();
		tagsList.push(settingsTag);
		responseTagsList.push(settingsTag);
		for (const name of menus) {
			const tag = menuTag(name);
			tagsList.push(tag);
			if (canListContentResources) responseTagsList.push(tag);
		}
		for (const name of taxonomies) {
			const tag = taxonomyTag(name);
			tagsList.push(tag);
			if (canListContentResources) responseTagsList.push(tag);
		}
		for (const name of widgetAreas) {
			const tag = widgetAreaTag(name);
			tagsList.push(tag);
			if (canListContentResources) responseTagsList.push(tag);
		}
	} else {
		const entries = input.entries ?? [];
		if (entries.length > 0) {
			const requestedCollections = uniqueStrings(entries.map((entry) => entry.collection));
			const knownCollections = new Set(await listCollectionSlugs(db, requestedCollections));
			for (const entry of entries) if (!knownCollections.has(entry.collection)) return {
				success: false,
				error: {
					code: "VALIDATION_ERROR",
					message: `Unknown collection "${entry.collection}"`
				}
			};
			const defaultCandidates = getLocaleCandidates(getI18nConfig()?.defaultLocale ?? "en");
			const idsByCollection = /* @__PURE__ */ new Map();
			for (const entry of entries) {
				let bucket = idsByCollection.get(entry.collection);
				if (!bucket) {
					bucket = {
						unscopedIds: /* @__PURE__ */ new Set(),
						scopedIds: /* @__PURE__ */ new Set(),
						slugIdentifiers: /* @__PURE__ */ new Set(),
						locales: /* @__PURE__ */ new Set()
					};
					idsByCollection.set(entry.collection, bucket);
				}
				bucket.slugIdentifiers.add(entry.id);
				if (entry.locale) bucket.scopedIds.add(entry.id);
				else bucket.unscopedIds.add(entry.id);
				const entryLocales = entry.locale ? getLocaleCandidates(resolveConfiguredLocale(entry.locale)) : defaultCandidates;
				for (const loc of entryLocales) bucket.locales.add(loc);
			}
			const resolvedByCollection = /* @__PURE__ */ new Map();
			for (const [collection, bucket] of idsByCollection) resolvedByCollection.set(collection, await resolveEntriesForCollection(db, collection, [...bucket.unscopedIds], [...bucket.scopedIds], [...bucket.slugIdentifiers], [...bucket.locales]));
			for (const entry of entries) {
				const lookup = resolvedByCollection.get(entry.collection);
				const resolvedId = lookup ? pickMatchingEntry(lookup.rowsById, lookup.rowsBySlug, entry, defaultCandidates) : null;
				if (!resolvedId) return {
					success: false,
					error: {
						code: "NOT_FOUND",
						message: `Entry "${entry.id}" was not found in collection "${entry.collection}"`
					}
				};
				entryCollections.add(entry.collection);
				tagsList.push(entry.collection, resolvedId);
			}
		}
		if (input.paths && input.paths.length > 0) {
			const normalizedPaths = [];
			for (const path of input.paths) {
				const url = new URL("http://localhost");
				url.pathname = path;
				if (!url.pathname.startsWith("/") || url.pathname.startsWith("//")) return {
					success: false,
					error: {
						code: "VALIDATION_ERROR",
						message: "Path must normalize to a single leading '/'"
					}
				};
				normalizedPaths.push(url.pathname);
			}
			for (const spec of redirectSourceCachePaths(...normalizedPaths)) pathsList.push(spec.path);
		}
		if (input.tags && input.tags.length > 0) tagsList.push(...input.tags);
		responseTagsList.push(...tagsList);
	}
	const tags = uniqueStrings(tagsList);
	const responseTags = uniqueStrings(responseTagsList);
	const paths = uniqueStrings(pathsList);
	const routeCacheEnabled = cache?.enabled === true;
	const totalPurgeRequests = chunks(tags, 100).length + paths.length;
	if (routeCacheEnabled && totalPurgeRequests > MAX_MANUAL_CACHE_PURGE_REQUESTS) return {
		success: false,
		error: {
			code: "VALIDATION_ERROR",
			message: `Cache invalidation request requires ${totalPurgeRequests} purge requests, exceeding the limit of ${MAX_MANUAL_CACHE_PURGE_REQUESTS}`
		}
	};
	const objectCacheTargeted = input.all === true || entryCollections.size > 0;
	const objectCacheConfigured = await isObjectCacheConfigured();
	if (input.all === true) await invalidateAllContentObjectCaches(allCollectionSlugs);
	else if (entryCollections.size > 0) {
		for (const collection of entryCollections) invalidateCollectionCache(collection);
		invalidateBylineObjectCache();
		invalidateTaxonomyObjectCache();
	}
	let completedPurges = 0;
	if (routeCacheEnabled && cache) try {
		await invalidateRouteCacheTagBatches(cache, tags, (completedTagBatches) => {
			completedPurges = completedTagBatches;
		});
		for (const path of paths) {
			await cache.invalidate({ path });
			completedPurges++;
		}
	} catch (error) {
		console.error("[cache] Manual route cache invalidation failed:", error);
		return {
			success: false,
			error: {
				code: "CACHE_INVALIDATE_FAILED",
				message: completedPurges > 0 ? "Route cache invalidation failed after earlier purge batches had already succeeded. Batches sent before the failure remain invalidated." : "Route cache invalidation failed.",
				...completedPurges > 0 ? { details: {
					partial: true,
					completedPurges
				} } : {}
			}
		};
	}
	const routeCacheStatus = routeCacheEnabled ? "invalidated" : "not_configured";
	const objectCacheStatus = !objectCacheTargeted ? "not_requested" : objectCacheConfigured ? "invalidated" : "not_configured";
	try {
		await new AuditRepository(db).log({
			actorId,
			actorIp,
			action: "cache_invalidate",
			resourceType: "cache",
			details: {
				all: input.all === true,
				entries: input.entries?.length ?? 0,
				paths: input.paths?.length ?? 0,
				tags: input.tags?.length ?? 0,
				resolvedTags: tags.length,
				resolvedPaths: paths.length,
				routePurgeRequests: routeCacheEnabled ? completedPurges : 0,
				routeCache: routeCacheStatus,
				objectCache: objectCacheStatus
			},
			status: "success"
		});
	} catch (error) {
		console.error("[cache] Failed to write cache invalidation audit log:", error);
	}
	return {
		success: true,
		data: {
			routeCache: routeCacheStatus,
			objectCache: objectCacheStatus,
			tags: responseTags,
			paths
		}
	};
}
var POST = async ({ request, locals, cache }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "settings:manage");
	if (denied) return denied;
	try {
		const body = await parseBody(request, cacheInvalidateBody, { emptyBodyMessage: "Specify all: true or at least one of entries, paths, or tags" });
		if (isParseError(body)) return body;
		if (body.entries && body.entries.length > 0) {
			const scopeDenied = requireScope(locals, "content:read");
			if (scopeDenied) return scopeDenied;
		}
		const meta = extractRequestMeta(request, emdash.config);
		return unwrapResult(await handleManualCacheInvalidate({
			db: emdash.db,
			cache,
			input: body,
			actorId: user?.id,
			actorIp: meta.ip ?? void 0,
			tokenScopes: locals.tokenScopes
		}));
	} catch (error) {
		return handleError(error, "Failed to invalidate cache", "CACHE_INVALIDATE_FAILED");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/settings/cache/invalidate@_@mjs
var page = () => invalidate_exports;
export { page };
