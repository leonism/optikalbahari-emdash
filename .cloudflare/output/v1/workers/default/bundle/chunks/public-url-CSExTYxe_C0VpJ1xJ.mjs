globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as getSiteOrigin } from "./site-origin_bUPFBCB4.mjs";
// node_modules/emdash/dist/public-url-CSExTYxe.mjs
/**
* Base-path helpers and the passkey origin allow-list. The site's origin is
* decided in `site-origin.ts`.
*
* Workers-safe: no Node.js imports.
*/
var TRAILING_SLASH_RE = /\/$/;
/**
* Resolve additional accepted passkey origins from runtime environment.
*
* Reads `EMDASH_ALLOWED_ORIGINS` (comma-separated list of origins) for
* multi-origin deployments where the same RP is reachable under several
* hostnames sharing the registrable parent domain (e.g. apex + preview).
*
* Each entry is parsed via `new URL()` and reduced to its `origin`. Unlike
* `getEnvSiteUrl` (which silently falls back to `url.origin` on bad input),
* this throws on any unparseable or non-http(s) entry — `EMDASH_ALLOWED_ORIGINS`
* is an allowlist for passkey verification, so silently dropping a typo would
* surface as "I can't authenticate on this origin" with no diagnostic. Fail
* loud at first read.
*
* Uses `process.env` (Vite leaves it untouched at runtime). Result is cached
* on success.
*/
var _envAllowedOrigins = null;
function getEnvAllowedOrigins() {
	if (_envAllowedOrigins !== null) return _envAllowedOrigins;
	const raw = typeof process !== "undefined" ? process.env?.EMDASH_ALLOWED_ORIGINS || "" : "";
	const parsed = [];
	for (const entry of raw.split(",")) {
		const trimmed = entry.trim();
		if (!trimmed) continue;
		let u;
		try {
			u = new URL(trimmed);
		} catch (e) {
			throw new Error(`EmDash config error in EMDASH_ALLOWED_ORIGINS: invalid URL: "${trimmed}"`, { cause: e });
		}
		if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error(`EmDash config error in EMDASH_ALLOWED_ORIGINS: origin must be http or https: "${trimmed}" (got ${u.protocol})`);
		parsed.push(u.origin);
	}
	_envAllowedOrigins = parsed;
	return parsed;
}
/** Public site root including Astro's base, without duplicating a stored base path. */
function getPublicSiteUrl(url, config, storedUrl, base) {
	return withBasePath(storedUrl || getSiteOrigin(url, config), base);
}
/** Astro's base without its trailing slash: `""` at the root, `"/blog"` under a base. */
function getBasePath() {
	return (Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, { _: "/Volumes/DATA/emdash/optikalbahari/node_modules/.bin/astro" })?.BASE_URL ?? "/").replace(TRAILING_SLASH_RE, "");
}
/**
* `pathname` without Astro's base, for comparing with base-free route paths
* such as `/_emdash/api`. Astro also serves routes without the base, so a
* pathname that does not start with it is returned unchanged.
*
* Astro serves a base such as `/über` at its percent-encoded form, so the base
* is compared with the decoded leading segments. The rest of the pathname
* keeps its original encoding.
*/
function stripBasePath(pathname) {
	const base = getBasePath();
	if (!base) return pathname;
	if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length);
	const baseSegments = base.slice(1).split("/");
	const segments = pathname.slice(1).split("/");
	if (!pathname.startsWith("/") || segments.length <= baseSegments.length) return pathname;
	for (const [index, baseSegment] of baseSegments.entries()) {
		const segment = decodePathSegment(segments[index] ?? "");
		if (segment === void 0 || segment !== (decodePathSegment(baseSegment) ?? baseSegment)) return pathname;
	}
	return `/${segments.slice(baseSegments.length).join("/")}`;
}
function decodePathSegment(segment) {
	try {
		return decodeURIComponent(segment);
	} catch {
		return;
	}
}
/** Prefix a root-relative site path with Astro's base. */
function withBase(path) {
	return `${getBasePath()}${path}`;
}
/** Append Astro's base to an absolute site URL unless its pathname already ends with it. */
function withBasePath(siteUrl, base) {
	const trimmed = siteUrl.replace(TRAILING_SLASH_RE, "");
	const basePath = base.replace(TRAILING_SLASH_RE, "");
	if (!basePath) return trimmed;
	return new URL(trimmed).pathname.replace(TRAILING_SLASH_RE, "").endsWith(basePath) ? trimmed : `${trimmed}${basePath}`;
}
export { withBase as a, stripBasePath as i, getEnvAllowedOrigins as n, withBasePath as o, getPublicSiteUrl as r, getBasePath as t };
