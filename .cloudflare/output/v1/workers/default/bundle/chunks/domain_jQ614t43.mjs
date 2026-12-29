globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { C as object, k as string } from "./schemas_BUx4pITq.mjs";
import { n as getConfiguredOrigin } from "./site-origin_bUPFBCB4.mjs";
import { t as getChosenSiteOrigin } from "./site-url-enes-MbI_DbW4-zar.mjs";
import { n as siteSettingsTag } from "./chrome-tags-DhJ6fKq-_Cp3m7Yuw.mjs";
import { i as unwrapResult, n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
import { n as handleSiteDomainChange } from "./site-domain-UTXsTM2F_JgVDrKEA.mjs";
// node_modules/emdash/dist/astro/routes/api/settings/domain.mjs
var domain_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var siteDomainBody = object({ domain: string().min(1).max(253) });
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "settings:read");
	if (denied) return denied;
	try {
		const siteOrigin = await getChosenSiteOrigin(emdash.db, emdash.config) ?? null;
		return apiSuccess({
			configuredUrl: getConfiguredOrigin(emdash.config) ?? null,
			siteOrigin
		});
	} catch (error) {
		return handleError(error, "Failed to read the site domain", "SITE_DOMAIN_ERROR");
	}
};
var POST = async ({ request, locals, cache }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "settings:manage");
	if (denied) return denied;
	try {
		const body = await parseBody(request, siteDomainBody);
		if (isParseError(body)) return body;
		const result = await handleSiteDomainChange(emdash.db, body.domain);
		if (result.success) await invalidateRouteCache(cache, [siteSettingsTag()]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to change the site domain", "SITE_DOMAIN_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/settings/domain@_@mjs
var page = () => domain_exports;
export { page };
