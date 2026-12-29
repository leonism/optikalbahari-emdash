globalThis.process ??= {};
globalThis.process.env ??= {};
import { p as invalidateObjectCache, t as CacheNamespace, u as invalidateCollectionCache } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { a as invalidateSchemaCache } from "./zod-generator-CHQYAK9Q_DjCgbvNh.mjs";
import { i as resetRegisteredCollectionsCache } from "./collection-slugs-cache-CSmLzLbc_DZhUtk68.mjs";
import { a as invalidateSiteSettingsCache } from "./settings_DgZQMRUJ.mjs";
// node_modules/emdash/dist/all-content-object-caches-DnNXL_pF.mjs
/**
* Clear every object-cache namespace and isolate-local cache for EmDash content
* and site chrome, without touching database state such as redirect artifacts.
*/
async function invalidateAllContentObjectCaches(collectionSlugs) {
	for (const namespace of Object.values(CacheNamespace)) invalidateObjectCache(namespace);
	for (const slug of collectionSlugs) {
		invalidateCollectionCache(slug);
		invalidateSchemaCache(slug);
	}
	invalidateSiteSettingsCache();
	resetRegisteredCollectionsCache();
	const { invalidateTermCache, invalidateTaxonomyDefsCache } = await import("./taxonomies_D-Xm8qXw.mjs");
	const { invalidateRedirectCache } = await import("./cache-DXO1SIEO_CPR1v6w5.mjs").then((n) => n.t);
	const { invalidateUrlPatternCache } = await import("./query_D5-ctXPK.mjs");
	invalidateTermCache();
	invalidateTaxonomyDefsCache();
	invalidateRedirectCache();
	invalidateUrlPatternCache();
}
export { invalidateAllContentObjectCaches as t };
