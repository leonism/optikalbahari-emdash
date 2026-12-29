globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as after } from "./after-C3fg9Hyh_DqZAfp96.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { f as passkeyOptionsBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-CLJGQxVE_DE7xiwx4.mjs";
import { t as getSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { n as createChallengeStore, t as cleanupExpiredChallenges } from "./challenge-store-B0eSiJui_CQBAxBqm.mjs";
import { i as rateLimitResponse, r as getClientNetwork, t as checkRateLimit } from "./rate-limit-C3O_T9Zv_hwKS10-j.mjs";
import { t as getPasskeyConfig } from "./passkey-config-CP0gUfhk_DpmHRHMG.mjs";
import { s as generateAuthenticationOptions } from "./passkey_DgeaDMq_.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/passkey/options.mjs
var options_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		after(async () => {
			try {
				await cleanupExpiredChallenges(emdash.db);
			} catch (error) {
				console.error("[passkey] failed to delete expired challenges:", error);
			}
		});
		const body = await parseOptionalBody(request, passkeyOptionsBody, {});
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "passkey/options", 10, 60)).allowed) return rateLimitResponse(60);
		const url = new URL(request.url);
		return apiSuccess({
			success: true,
			options: await generateAuthenticationOptions(getPasskeyConfig(url, await getSiteTitle(new OptionsRepository(emdash.db)), getBrowserOrigin(url, emdash?.config)), [], createChallengeStore(emdash.db))
		});
	} catch (error) {
		return handleError(error, "Failed to generate passkey options", "PASSKEY_OPTIONS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/passkey/options@_@mjs
var page = () => options_exports;
export { page };
