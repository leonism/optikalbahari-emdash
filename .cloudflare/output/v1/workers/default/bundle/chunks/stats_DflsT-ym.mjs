globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { t as getSearchStats } from "./search-DBez97OE_CGdNToJO.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as requireSearchSupport } from "./search-Bk6_28RT_BeVvaIfg.mjs";
// node_modules/emdash/dist/astro/routes/api/search/stats.mjs
var stats_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
/**
* Get search index statistics
*/
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "search:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash not configured", 500);
	const unavailable = requireSearchSupport(emdash.db);
	if (unavailable) return unavailable;
	try {
		return apiSuccess(await getSearchStats(emdash.db));
	} catch (error) {
		return handleError(error, "Failed to get stats", "STATS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/search/stats@_@mjs
var page = () => stats_exports;
export { page };
