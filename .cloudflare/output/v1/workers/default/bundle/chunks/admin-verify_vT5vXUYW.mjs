globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { x as setupAdminVerifyBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { n as validateAllowedOrigins, t as getConfiguredAllowedOrigins } from "./allowed-origins-CiVENhoo_B5V-XCfX.mjs";
import { a as getAuthCookie, r as deleteAuthCookie, s as publicOriginIsHttps } from "./auth-cookie_C_L1qS6N.mjs";
import { t as getSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { t as getAuthMode } from "./mode-BBBazBDw_DqWsH15S.mjs";
import { n as createChallengeStore } from "./challenge-store-B0eSiJui_CQBAxBqm.mjs";
import { r as sessionUnavailableError } from "./session-user-BhP4ddG__hL0soQe1.mjs";
import { n as createFirstAdmin } from "./setup-complete-DPfc74yj_Dx1MpAun.mjs";
import { t as startUserSession } from "./start-user-session-Ctpkf_at_BFIyOmL7.mjs";
import { t as getPasskeyConfig } from "./passkey-config-CP0gUfhk_DpmHRHMG.mjs";
import { t as SETUP_NONCE_COOKIE } from "./setup-nonce-DQEHklmt_CIy1QQW8.mjs";
import "./dist_D1hTyQAw.mjs";
import { t as createKyselyAdapter } from "./kysely_DAeWrDcy.mjs";
import { _ as secureCompare, g as registerPasskey, v as verifyRegistrationResponse } from "./passkey_DgeaDMq_.mjs";
// node_modules/emdash/dist/astro/routes/api/setup/admin-verify.mjs
var admin_verify_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ cookies, request, locals, session }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (getAuthMode(emdash.config).type === "external") return apiError("NOT_SUPPORTED", "Users sign in through an external provider", 400);
	if (!session) return sessionUnavailableError();
	try {
		const options = new OptionsRepository(emdash.db);
		const setupComplete = await options.get("emdash:setup_complete");
		const isComplete = setupComplete === true || setupComplete === "true";
		const adapter = createKyselyAdapter(emdash.db);
		if (await adapter.countUsers() > 0) {
			if (isComplete) return apiError("SETUP_COMPLETE", "Setup already complete", 400);
			return apiError("ADMIN_EXISTS", "Admin user already exists", 400);
		}
		const setupState = await options.get("emdash:setup_state");
		if (!setupState || setupState.step !== "admin") return apiError("INVALID_STATE", "Invalid setup state. Please restart setup.", 400);
		const cookieNonce = getAuthCookie(cookies, SETUP_NONCE_COOKIE, publicOriginIsHttps(new URL(request.url), emdash?.config));
		if (!setupState.nonce || !cookieNonce || !secureCompare(cookieNonce, setupState.nonce)) return apiError("INVALID_STATE", "Setup session expired or tampered with. Please restart the admin step.", 400);
		if (!setupState.email) return apiError("INVALID_STATE", "Invalid setup state. Please restart setup.", 400);
		const body = await parseBody(request, setupAdminVerifyBody);
		if (isParseError(body)) return body;
		const url = new URL(request.url);
		const siteName = await getSiteTitle(options);
		const siteUrl = getBrowserOrigin(url, emdash?.config);
		const passkeyConfig = getPasskeyConfig(url, siteName, siteUrl, validateAllowedOrigins(siteUrl, getConfiguredAllowedOrigins(emdash?.config)));
		const challengeStore = createChallengeStore(emdash.db);
		const verified = await verifyRegistrationResponse(passkeyConfig, body.credential, challengeStore);
		const user = await createFirstAdmin(emdash.db, {
			email: setupState.email,
			name: setupState.name ?? null,
			emailVerified: true
		});
		if (!user) return apiError("ADMIN_EXISTS", "Admin user already exists", 400);
		await registerPasskey(adapter, user.id, verified, "Setup passkey");
		await options.set("emdash:setup_complete", true);
		await startUserSession(emdash.db, session, user.id);
		await options.delete("emdash:setup_state");
		deleteAuthCookie(cookies, SETUP_NONCE_COOKIE);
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
		return handleError(error, "Failed to verify admin setup", "SETUP_VERIFY_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/setup/admin-verify@_@mjs
var page = () => admin_verify_exports;
export { page };
