globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as INTERNAL_MEDIA_PREFIX } from "./normalize_nVL6taSS.mjs";
import { t as index_lite_default } from "./index_lite_DgLJnJz7.mjs";
// node_modules/emdash/dist/media/image-endpoint.mjs
/** Weak prefix on an ETag, stripped for weak comparison per RFC 7232. */
var WEAK_ETAG_PREFIX = /^W\//;
/**
* Strip surrounding whitespace and the weak prefix from an ETag value for
* weak comparison. Defined at module scope so it is not recreated per request.
*/
function stripWeakEtagPrefix(value) {
	return value.trim().replace(WEAK_ETAG_PREFIX, "");
}
/** Long-lived cache for content-addressed image URLs. */
var IMMUTABLE_IMAGE_CACHE = "public, max-age=31536000, immutable";
/** Cache policy for media keys that Replace original may overwrite. */
var MUTABLE_MEDIA_CACHE_CONTROL = "public, max-age=0, must-revalidate";
/** Route cache lifetime for media responses; replace and delete purge them sooner. */
var MEDIA_ROUTE_CACHE_MAX_AGE = 31536e3;
/** Route cache tag for the original file and every variant of a storage key. */
function mediaCacheTag(storageKey) {
	return `emdash:media:${storageKey}`;
}
/** Cloudflare drops tags longer than 1024 characters but still caches the response. */
function isCacheableMediaKey(storageKey) {
	return isSafeTransformKey(storageKey) && mediaCacheTag(storageKey).length <= 1024;
}
/**
* Whether media of this type and key can be in the route cache, so deleting its file needs a purge.
* Storage backends that infer the served type from the key's extension can serve an image even
* when the stored MIME type is not one.
*/
function isRouteCachedMedia(storageKey, mimeType) {
	if (!isCacheableMediaKey(storageKey)) return false;
	return mimeType.startsWith("image/") || (index_lite_default.getType(storageKey) ?? "").startsWith("image/");
}
/** Store the current response in the route cache only when its tag can be purged. */
function cacheMediaResponse(cache, storageKey) {
	if (!cache?.enabled || !isCacheableMediaKey(storageKey)) return;
	cache.set({
		maxAge: MEDIA_ROUTE_CACHE_MAX_AGE,
		tags: [mediaCacheTag(storageKey)]
	});
}
/**
* Format a Date as an HTTP-date (RFC 7231).
*/
function formatHttpDate(date) {
	return date.toUTCString();
}
/**
* Build a weak validator from representation metadata. Weak because it is based
* on size and modification time rather than a content hash. Keeps the same
* shape for stored files and derived transforms so replacements change the tag.
*/
function makeWeakEtag(size, lastModified, suffix) {
	let value = String(size);
	if (lastModified) value += `-${lastModified.getTime()}`;
	if (suffix) value += `-${suffix}`;
	return `W/"${value}"`;
}
/**
* Check whether a request's preconditions are satisfied for the given
* representation. Returns true when the client already has the current version.
*/
function isNotModified(request, size, lastModified, suffix) {
	const etag = makeWeakEtag(size, lastModified, suffix);
	const ifNoneMatch = request.headers.get("If-None-Match");
	if (ifNoneMatch !== null) {
		if (ifNoneMatch.trim() === "*") return true;
		return ifNoneMatch.split(",").map(stripWeakEtagPrefix).includes(stripWeakEtagPrefix(etag));
	}
	const ifModifiedSince = request.headers.get("If-Modified-Since");
	if (ifModifiedSince !== null && lastModified) {
		const since = Date.parse(ifModifiedSince);
		if (!Number.isNaN(since)) return Math.floor(lastModified.getTime() / 1e3) * 1e3 <= since;
	}
	return false;
}
/**
* Headers that make a mutable representation conditionally cacheable.
*/
function validatorHeaders(size, lastModified, suffix) {
	const headers = { ETag: makeWeakEtag(size, lastModified, suffix) };
	if (lastModified) headers["Last-Modified"] = formatHttpDate(lastModified);
	return headers;
}
/** Storage keys safe to serve: the flat `{ulid}{ext}` shape, no slashes/traversal. */
var SAFE_STORAGE_KEY = /^[A-Za-z0-9._-]+$/;
/** Whether a storage key is safe to resolve against the storage backend. */
function isSafeTransformKey(key) {
	return SAFE_STORAGE_KEY.test(key);
}
/**
* If `href` points at the internal EmDash media route
* (`/_emdash/api/media/file/{key}`) with a safe key, return the key; otherwise
* `null` (the endpoint then delegates to the stock image endpoint for bundled
* assets, allowed remote, and `publicUrl` media).
*
* The component absolutizes same-origin media (Astro only optimizes absolute,
* remote-allowed URLs), so `href` is typically `https://site/_emdash/...` but
* may be relative. We match on the **pathname** only and never fetch `href` —
* the key is read from our own storage. Hrefs that don't match are checked by
* {@link canDelegateImageHref} before the stock endpoint may fetch them. A
* dummy base resolves both absolute and relative forms and strips any
* query/fragment.
*/
function matchInternalMediaKey(href) {
	const pathname = internalMediaPathname(href);
	if (pathname === null) return null;
	const key = pathname.slice(INTERNAL_MEDIA_PREFIX.length);
	if (!key || !isSafeTransformKey(key)) return null;
	return key;
}
function internalMediaPathname(href) {
	if (!href) return null;
	let pathname;
	try {
		pathname = new URL(href, "http://localhost").pathname;
	} catch {
		return null;
	}
	return pathname.startsWith("/_emdash/api/media/file/") ? pathname : null;
}
export { formatHttpDate as a, isRouteCachedMedia as c, matchInternalMediaKey as d, mediaCacheTag as f, cacheMediaResponse as i, isSafeTransformKey as l, MEDIA_ROUTE_CACHE_MAX_AGE as n, isCacheableMediaKey as o, validatorHeaders as p, MUTABLE_MEDIA_CACHE_CONTROL as r, isNotModified as s, IMMUTABLE_IMAGE_CACHE as t, makeWeakEtag as u };
