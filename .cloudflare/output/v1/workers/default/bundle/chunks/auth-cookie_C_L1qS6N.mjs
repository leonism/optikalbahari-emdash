globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
// node_modules/emdash/dist/auth/auth-cookie.mjs
var HOST_COOKIE_PREFIX = "__Host-";
/**
* Whether this response reaches the browser over HTTPS. Behind a
* TLS-terminating proxy the request URL can be `http:` while browsers see
* `https:`, so this follows the configured site URL when there is one. The
* stored **Site URL** is not used: it can name another scheme than the one
* serving this request, and a `__Host-` cookie on a plain-HTTP response is
* dropped.
*/
function publicOriginIsHttps(url, config) {
	return new URL(getBrowserOrigin(url, config)).protocol === "https:";
}
function authCookieName(cookie, secure) {
	return secure ? withHostPrefix(cookie.name) : cookie.name;
}
function setAuthCookie(cookies, cookie, secure, value, maxAge) {
	markAuthCookieSet(cookies);
	cookies.set(authCookieName(cookie, secure), value, {
		path: secure ? "/" : cookie.unprefixedPath ?? "/",
		secure,
		httpOnly: cookie.httpOnly ?? true,
		sameSite: cookie.sameSite,
		...maxAge === void 0 ? {} : { maxAge }
	});
}
var AUTH_COOKIE_SET = Symbol.for("emdash:auth-cookie-set");
/**
* Record on the request's cookie jar that EmDash set or cleared an auth
* cookie, so the response is kept out of shared caches. Cookies the site sets
* itself are not recorded and leave its caching alone.
*/
function markAuthCookieSet(cookies) {
	Reflect.set(cookies, AUTH_COOKIE_SET, true);
}
function hasAuthCookieSet(cookies) {
	return Reflect.get(cookies, AUTH_COOKIE_SET) === true;
}
/**
* The cookie's value, preferring the `__Host-` name. Over HTTP the prefixed
* name is still read first, because a browser on HTTPS behind a proxy that
* the server sees as HTTP can set it from a client script.
*/
function getAuthCookie(cookies, cookie, secure) {
	const prefixed = cookies.get(withHostPrefix(cookie.name))?.value;
	if (prefixed) return prefixed;
	if (secure) return readUnprefixedFallback(cookies, cookie);
	return cookies.get(cookie.name)?.value || void 0;
}
/** Clears both names, whichever the browser holds. */
function deleteAuthCookie(cookies, cookie) {
	markAuthCookieSet(cookies);
	const httpOnly = cookie.httpOnly ?? true;
	cookies.delete(withHostPrefix(cookie.name), {
		path: "/",
		secure: true,
		httpOnly,
		sameSite: cookie.sameSite
	});
	if (cookie.name.startsWith("__Host-")) return;
	cookies.delete(cookie.name, { path: cookie.unprefixedPath ?? "/" });
}
/**
* Reads a cookie that a browser on HTTPS still holds under its unprefixed
* name. Delete this function after one release, along with
* `adoptUnprefixedSessionCookie()`; HTTPS reads then use the `__Host-` name only.
*/
function readUnprefixedFallback(cookies, cookie) {
	return cookies.get(cookie.name)?.value || void 0;
}
var DEFAULT_SESSION_COOKIE = "astro-session";
/**
* Copies a session id that the browser holds only under the unprefixed session
* cookie name to the `__Host-` name, before anything reads the session, so
* Astro's session layer finds it. Astro reads cookies set earlier in the same
* request, so no session lookup is added. Returns the id it copied.
*
* The unprefixed cookie is left in place, so a request served by the previous
* version during a rollback or gradual deployment still finds the session.
* Once the browser holds the `__Host-` cookie this does nothing, so a cookie
* the site cannot delete (one a sibling app set with a `Domain`) never adds a
* `Set-Cookie` to later responses.
*
* Delete this function after one release, along with `readUnprefixedFallback()`.
*/
function adoptUnprefixedSessionCookie(cookies, name, carryOver) {
	if (!carryOver || cookies.get(name)?.value) return void 0;
	const legacy = cookies.get(carryOver.from)?.value;
	if (!legacy) return void 0;
	markAuthCookieSet(cookies);
	cookies.set(name, legacy, {
		path: "/",
		secure: true,
		httpOnly: true,
		sameSite: carryOver.sameSite ?? "lax",
		...carryOver.maxAge === void 0 ? {} : { maxAge: carryOver.maxAge }
	});
	return legacy;
}
/**
* Clears the unprefixed session cookie that {@link adoptUnprefixedSessionCookie}
* leaves in place, at sign-out. Delete it along with that function.
*/
function deleteUnprefixedSessionCookie(cookies, carryOver) {
	if (carryOver && cookies.get(carryOver.from)?.value) {
		markAuthCookieSet(cookies);
		cookies.delete(carryOver.from, { path: "/" });
	}
}
function withHostPrefix(name) {
	return name.startsWith("__Host-") ? name : HOST_COOKIE_PREFIX + name;
}
export { getAuthCookie as a, setAuthCookie as c, deleteUnprefixedSessionCookie as i, adoptUnprefixedSessionCookie as n, hasAuthCookieSet as o, deleteAuthCookie as r, publicOriginIsHttps as s, DEFAULT_SESSION_COOKIE as t };
