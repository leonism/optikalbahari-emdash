globalThis.process ??= {};
globalThis.process.env ??= {};
import { o as hostFetch, t as PUBLIC_HOSTS } from "./host-fetch-CyU4WbI__BD4w10aM.mjs";
// node_modules/emdash/dist/ssrf-B4uhy1d6.mjs
/**
* Address and redirect checks for outbound HTTP requests. The checks live in
* `src/egress/`; this module keeps the names existing callers import.
*/
/** Maximum number of redirects to follow in ssrfSafeFetch */
var MAX_REDIRECTS = 5;
/** Headers that must be stripped when a redirect crosses origins */
var CREDENTIAL_HEADERS = [
	"authorization",
	"cookie",
	"proxy-authorization"
];
/**
* Fetch a public URL, following up to five redirects. Equivalent to
* `hostFetch(url, PUBLIC_HOSTS, ...)`.
*
* @throws SsrfError if the initial URL or any redirect target is not public
*/
async function ssrfSafeFetch(url, init, options) {
	const { redirect: _redirect, window: _window, ...rest } = init ?? {};
	return hostFetch(url, PUBLIC_HOSTS, {
		...rest,
		maxRedirects: MAX_REDIRECTS,
		resolver: options?.resolver,
		httpsOnly: options?.httpsOnly
	});
}
/**
* Return a copy of init with credential headers removed.
*/
function stripCredentialHeaders(init) {
	if (!init.headers) return init;
	const headers = new Headers(init.headers);
	for (const name of CREDENTIAL_HEADERS) headers.delete(name);
	return {
		...init,
		headers
	};
}
export { stripCredentialHeaders as n, ssrfSafeFetch as t };
