globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { b as setupAdminBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { c as setAuthCookie, s as publicOriginIsHttps } from "./auth-cookie_C_L1qS6N.mjs";
import { t as getSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { t as getAuthMode } from "./mode-BBBazBDw_DqWsH15S.mjs";
import { n as createChallengeStore } from "./challenge-store-B0eSiJui_CQBAxBqm.mjs";
import { t as getPasskeyConfig } from "./passkey-config-CP0gUfhk_DpmHRHMG.mjs";
import { n as SETUP_NONCE_MAX_AGE_SECONDS, t as SETUP_NONCE_COOKIE } from "./setup-nonce-DQEHklmt_CIy1QQW8.mjs";
import "./dist_D1hTyQAw.mjs";
import { t as createKyselyAdapter } from "./kysely_DAeWrDcy.mjs";
import { l as generateRegistrationOptions, u as generateToken } from "./passkey_DgeaDMq_.mjs";
// node_modules/emdash/dist/astro/routes/api/setup/admin.mjs
var admin_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ cookies, request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (getAuthMode(emdash.config).type === "external") return apiError("NOT_SUPPORTED", "Users sign in through an external provider", 400);
	try {
		const options = new OptionsRepository(emdash.db);
		const setupComplete = await options.get("emdash:setup_complete");
		const isComplete = setupComplete === true || setupComplete === "true";
		if (await createKyselyAdapter(emdash.db).countUsers() > 0) {
			if (isComplete) return apiError("SETUP_COMPLETE", "Setup already complete", 400);
			return apiError("ADMIN_EXISTS", "Admin user already exists", 400);
		}
		const body = await parseBody(request, setupAdminBody);
		if (isParseError(body)) return body;
		const existingState = await options.get("emdash:setup_state");
		const nonce = generateToken();
		const url = new URL(request.url);
		const passkeyConfig = getPasskeyConfig(url, await getSiteTitle(options), getBrowserOrigin(url, emdash?.config));
		const challengeStore = createChallengeStore(emdash.db);
		const tempUser = {
			id: `setup-${Date.now()}`,
			email: body.email.toLowerCase(),
			name: body.name || null
		};
		const registrationOptions = await generateRegistrationOptions(passkeyConfig, tempUser, [], challengeStore);
		await options.set("emdash:setup_state", {
			...existingState,
			step: "admin",
			email: body.email.toLowerCase(),
			name: body.name || null,
			tempUserId: tempUser.id,
			nonce
		});
		setAuthCookie(cookies, SETUP_NONCE_COOKIE, publicOriginIsHttps(url, emdash?.config), nonce, SETUP_NONCE_MAX_AGE_SECONDS);
		return apiSuccess({
			success: true,
			options: registrationOptions
		});
	} catch (error) {
		return handleError(error, "Failed to create admin", "SETUP_ADMIN_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/setup/admin@_@mjs
var page = () => admin_exports;
export { page };
