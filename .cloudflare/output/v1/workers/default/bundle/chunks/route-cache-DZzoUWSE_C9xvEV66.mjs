globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
/**
* Purge `tags` from Astro's route cache in batches of at most 100 tags.
* Propagates provider errors so callers that need to report failures can handle them.
* Returns the number of purge batches that succeeded before completion.
*/
async function invalidateRouteCacheTagBatches(cache, tags, onBatchComplete) {
	if (!cache?.enabled || tags.length === 0) return 0;
	let completed = 0;
	for (const batch of chunks([...tags], 100)) {
		await cache.invalidate({ tags: batch });
		completed++;
		onBatchComplete?.(completed);
	}
	return completed;
}
/**
* Purge `tags` from Astro's route cache when a cache provider is configured.
*
* Never throws: callers run it after a committed write, and a rejected purge
* must not fail that write. The pages stay cached until a later purge or their
* `maxAge`.
*/
async function invalidateRouteCache(cache, tags) {
	if (!cache?.enabled || tags.length === 0) return;
	try {
		await invalidateRouteCacheTagBatches(cache, tags);
	} catch (error) {
		console.error(`[cache] Failed to invalidate route cache tags ${tags.join(", ")}:`, error);
	}
}
export { invalidateRouteCacheTagBatches as n, invalidateRouteCache as t };
