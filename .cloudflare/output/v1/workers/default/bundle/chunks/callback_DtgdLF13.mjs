globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { m as encodeBase64 } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { _ as secureCompare } from "./passkey_DgeaDMq_.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/import/wordpress-plugin/callback.mjs
var callback_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
/**
* The import wizard sets this cookie before sending the browser to WordPress
* and passes the same value in `success_url`, so it comes back as `state`.
*/
var STATE_COOKIE = "emdash_wp_auth_state";
var GET = async ({ url, cookies, redirect, locals }) => {
	const denied = requirePerm(locals.user, "import:execute");
	if (denied) return denied;
	const state = url.searchParams.get("state");
	const expectedState = cookies.get(STATE_COOKIE)?.value;
	cookies.delete(STATE_COOKIE, { path: "/_emdash/" });
	if (!state || !expectedState || !secureCompare(state, expectedState)) return redirect("/_emdash/admin/import/wordpress?error=auth_rejected");
	const siteUrl = url.searchParams.get("site_url");
	const userLogin = url.searchParams.get("user_login");
	const password = url.searchParams.get("password");
	if (!siteUrl || !userLogin || !password) return redirect("/_emdash/admin/import/wordpress?error=auth_rejected");
	const token = encodeBase64(`${userLogin}:${password}`);
	const encodedAuth = encodeBase64(JSON.stringify({
		siteUrl,
		userLogin,
		token,
		timestamp: Date.now()
	}));
	cookies.set("emdash_wp_auth", encodedAuth, {
		path: "/_emdash/",
		maxAge: 300,
		httpOnly: false,
		secure: url.protocol === "https:",
		sameSite: "lax"
	});
	return redirect("/_emdash/admin/import/wordpress?auth=success");
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/import/wordpress-plugin/callback@_@mjs
var page = () => callback_exports;
export { page };
