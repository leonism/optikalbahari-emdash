globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as canRunAfterResponse, t as after } from "./after-C3fg9Hyh_DqZAfp96.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { n as getSiteBaseUrl } from "./site-url-enes-MbI_DbW4-zar.mjs";
import { n as apiSuccess, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { T as signupRequestBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-CLJGQxVE_DE7xiwx4.mjs";
import { t as getSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { r as getClientNetwork, t as checkRateLimit } from "./rate-limit-C3O_T9Zv_hwKS10-j.mjs";
import { _ as requestSignup } from "./dist_D1hTyQAw.mjs";
import { t as createKyselyAdapter } from "./kysely_DAeWrDcy.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/signup/request.mjs
var request_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var GENERIC_SUCCESS = {
	success: true,
	message: "If your email domain is allowed, you'll receive a verification email."
};
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!emdash.email?.isAvailable()) return apiError("EMAIL_NOT_CONFIGURED", "Email not configured. Self-signup is unavailable.", 503);
	try {
		const body = await parseBody(request, signupRequestBody);
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "signup/request", 3, 300)).allowed) return apiSuccess(GENERIC_SUCCESS);
		const adapter = createKyselyAdapter(emdash.db);
		const siteName = await getSiteTitle(new OptionsRepository(emdash.db)) || "EmDash";
		const baseUrl = await getSiteBaseUrl(emdash.db, request, emdash.config);
		const deferred = await canRunAfterResponse();
		const config = {
			baseUrl,
			siteName,
			email: (message) => emdash.email.send(message, "system"),
			delayWhenUnsent: !deferred
		};
		const email = body.email.toLowerCase().trim();
		if (deferred) after(async () => {
			try {
				await new Promise((resolve) => setTimeout(resolve, 0));
				await requestSignup(config, adapter, email);
			} catch (error) {
				console.error("Signup request error:", error);
			}
		});
		else await requestSignup(config, adapter, email);
		return apiSuccess(GENERIC_SUCCESS);
	} catch (error) {
		console.error("Signup request error:", error);
		return apiSuccess(GENERIC_SUCCESS);
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/signup/request@_@mjs
var page = () => request_exports;
export { page };
