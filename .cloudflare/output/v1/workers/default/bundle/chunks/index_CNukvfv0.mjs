globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as handleMediaUsageWorkList } from "./media-usage-work-BKtgcIxH_BozeGhxx.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { W as mediaUsageWorkListQuery } from "./media-DC4rZIC2_BP-R2Chx.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/media-usage/work/index.mjs
var work_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "admin");
	if (scopeDenied) return scopeDenied;
	const query = parseQuery(new URL(request.url), mediaUsageWorkListQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleMediaUsageWorkList(emdash.db, query));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/media-usage/work/index@_@mjs
var page = () => work_exports;
export { page };
