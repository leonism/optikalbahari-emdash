globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { g as passkeyVerifyBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { n as validateAllowedOrigins, t as getConfiguredAllowedOrigins } from "./allowed-origins-CiVENhoo_B5V-XCfX.mjs";
import { t as getSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { n as createChallengeStore } from "./challenge-store-B0eSiJui_CQBAxBqm.mjs";
import { r as sessionUnavailableError } from "./session-user-BhP4ddG__hL0soQe1.mjs";
import { t as startUserSession } from "./start-user-session-Ctpkf_at_BFIyOmL7.mjs";
import { t as getPasskeyConfig } from "./passkey-config-CP0gUfhk_DpmHRHMG.mjs";
import { t as createKyselyAdapter } from "./kysely_DAeWrDcy.mjs";
import { a as authenticateWithPasskey, t as PasskeyAuthenticationError } from "./passkey_DgeaDMq_.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/passkey/verify.mjs
var verify_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals, session }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!session) return sessionUnavailableError();
	try {
		const body = await parseBody(request, passkeyVerifyBody);
		if (isParseError(body)) return body;
		const url = new URL(request.url);
		const siteName = await getSiteTitle(new OptionsRepository(emdash.db));
		const siteUrl = getBrowserOrigin(url, emdash?.config);
		const passkeyConfig = getPasskeyConfig(url, siteName, siteUrl, validateAllowedOrigins(siteUrl, getConfiguredAllowedOrigins(emdash?.config)));
		const adapter = createKyselyAdapter(emdash.db);
		const challengeStore = createChallengeStore(emdash.db);
		const user = await authenticateWithPasskey(passkeyConfig, adapter, body.credential, challengeStore);
		await startUserSession(emdash.db, session, user.id);
		return apiSuccess({
			success: true,
			user: {
				id: user.id,
				email: user.email,
				name: user.name,
				role: user.role
			}
		});
	} catch (error) {
		if (error instanceof PasskeyAuthenticationError) return apiError("UNAUTHORIZED", "Authentication failed", 401);
		return handleError(error, "Authentication failed", "PASSKEY_VERIFY_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/passkey/verify@_@mjs
var page = () => verify_exports;
export { page };
