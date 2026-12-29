globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/api/site-origin.mjs
var LOOPBACK_HOSTS = /* @__PURE__ */ new Set([
	"localhost",
	"127.0.0.1",
	"[::1]"
]);
/**
* Reads `process.env`, not `import.meta.env`: Vite inlines `import.meta.env` at
* build time, and container deployments set these at runtime. On Workers
* `process.env` is empty unless `nodejs_compat_populate_process_env` is on.
*/
var _envSiteUrl = null;
function getEnvSiteUrl() {
	if (_envSiteUrl !== null) return _envSiteUrl || void 0;
	try {
		const value = typeof process !== "undefined" && process.env?.EMDASH_SITE_URL || typeof process !== "undefined" && process.env?.SITE_URL || "";
		if (value) {
			const parsed = new URL(value);
			_envSiteUrl = parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.origin : "";
		} else _envSiteUrl = "";
	} catch {
		_envSiteUrl = "";
	}
	return _envSiteUrl || void 0;
}
/** The operator-configured origin: `config.siteUrl`, then the env vars. */
function getConfiguredOrigin(config) {
	return config?.siteUrl || getEnvSiteUrl() || void 0;
}
/** Sign-in tokens travel in links built from this, so plain HTTP is only accepted for loopback hosts. */
function siteUrlSettingOrigin(value) {
	if (typeof value !== "string" || !URL.canParse(value)) return void 0;
	const url = new URL(value);
	if (url.protocol === "https:") return url.origin;
	if (url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname)) return url.origin;
}
function httpOrigin(value) {
	if (typeof value !== "string" || !URL.canParse(value)) return void 0;
	const url = new URL(value);
	return url.protocol === "http:" || url.protocol === "https:" ? url.origin : void 0;
}
/** The site's known origin in the precedence above, or `undefined` when none is known. */
function resolveSiteOrigin(sources = {}) {
	return getConfiguredOrigin(sources.config) ?? siteUrlSettingOrigin(sources.siteUrlSetting) ?? httpOrigin(sources.setupUrl);
}
/**
* The site's canonical origin. Falls back to the request's own origin only
* when no origin is known: local development, first run before setup, and
* sites that have configured none.
*
* @param requestUrl The request URL (`new URL(request.url)` or `Astro.url`)
* @param config The EmDash config (`locals.emdash?.config`)
* @param stored Stored values the caller has already read
*/
function getSiteOrigin(requestUrl, config, stored) {
	return resolveSiteOrigin({
		...stored,
		config
	}) ?? requestUrl.origin;
}
/**
* The origin the browser sent this request to, for request checks such as
* passkey ceremonies, same-origin checks and whether a cookie is `Secure`:
* the configured origin (behind a proxy the request URL is internal), else
* the request's own. Not for values that leave the request; use
* {@link getSiteOrigin}.
*/
function getBrowserOrigin(requestUrl, config) {
	return getConfiguredOrigin(config) ?? requestUrl.origin;
}
export { siteUrlSettingOrigin as a, resolveSiteOrigin as i, getConfiguredOrigin as n, getSiteOrigin as r, getBrowserOrigin as t };
