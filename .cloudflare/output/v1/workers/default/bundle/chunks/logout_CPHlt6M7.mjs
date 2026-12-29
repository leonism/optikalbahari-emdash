globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as apiSuccess, r as handleError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as deleteUnprefixedSessionCookie } from "./auth-cookie_C_L1qS6N.mjs";
import { t as config_default } from "./config_Ddj08dox.mjs";
// node_modules/emdash/dist/redirect-DLY_TT5h.mjs
var CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;
/**
* Validate that a redirect URL is a safe local path.
*
* Rejects:
* - Protocol-relative URLs (`//evil.com`)
* - Backslash bypass (`/\evil.com` — browsers normalize `\` to `/` in Location headers)
* - Control characters (`/\t/evil.com` — browsers strip tab/CR/LF, leaving `//evil.com`)
* - Absolute URLs (`https://evil.com`)
* - Empty / nullish values
*/
function isSafeRedirect(url) {
	return typeof url === "string" && url.startsWith("/") && !url.startsWith("//") && !url.includes("\\") && !CONTROL_CHARACTERS.test(url);
}
// node_modules/emdash/dist/astro/routes/api/auth/logout.mjs
var logout_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ session, url, cookies }) => {
	try {
		if (session) session.destroy();
		deleteUnprefixedSessionCookie(cookies, config_default?.sessionCookieCarryOver);
		const redirect = url.searchParams.get("redirect");
		if (isSafeRedirect(redirect)) return new Response(null, {
			status: 302,
			headers: { Location: redirect }
		});
		return apiSuccess({
			success: true,
			message: "Logged out successfully"
		});
	} catch (error) {
		return handleError(error, "Logout failed", "LOGOUT_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/logout@_@mjs
var page = () => logout_exports;
export { page };
