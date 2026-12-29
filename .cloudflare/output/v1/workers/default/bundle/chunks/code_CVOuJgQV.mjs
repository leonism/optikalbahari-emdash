globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { C as object, k as string } from "./schemas_BUx4pITq.mjs";
import { r as getSiteOrigin } from "./site-origin_bUPFBCB4.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-CLJGQxVE_DE7xiwx4.mjs";
import { i as rateLimitResponse, r as getClientNetwork, t as checkRateLimit } from "./rate-limit-C3O_T9Zv_hwKS10-j.mjs";
import { r as handleDeviceCodeRequest } from "./device-flow-n0SEkA-F_CmJuCzma.mjs";
// node_modules/emdash/dist/astro/routes/api/oauth/device/code.mjs
var code_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var deviceCodeSchema = object({
	client_id: string().optional(),
	scope: string().optional()
});
var POST = async ({ request, locals, url }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, deviceCodeSchema);
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "device/code", 10, 60)).allowed) return rateLimitResponse(60);
		const verificationUri = new URL("/_emdash/admin/device", getSiteOrigin(url, emdash?.config)).toString();
		return unwrapResult(await handleDeviceCodeRequest(emdash.db, body, verificationUri));
	} catch (error) {
		return handleError(error, "Failed to create device code", "DEVICE_CODE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/oauth/device/code@_@mjs
var page = () => code_exports;
export { page };
