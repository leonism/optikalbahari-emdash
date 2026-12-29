globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as FTSManager } from "./fts-manager-CN8eY5XV_B675zAxf.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { xt as searchEnableBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as requireSearchSupport } from "./search-Bk6_28RT_BeVvaIfg.mjs";
// node_modules/emdash/dist/astro/routes/api/search/enable.mjs
var enable_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
/**
* Enable or disable search for a collection
*
* Body:
* - collection: Collection slug (required)
* - enabled: boolean (required)
* - weights: Optional field weights for ranking
* - tokenize: Optional FTS5 tokenizer configuration
*/
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash not configured", 500);
	const denied = requirePerm(user, "search:manage");
	if (denied) return denied;
	const body = await parseBody(request, searchEnableBody);
	if (isParseError(body)) return body;
	const unavailable = requireSearchSupport(emdash.db);
	if (unavailable) return unavailable;
	const ftsManager = new FTSManager(emdash.db);
	try {
		if (body.enabled) {
			await ftsManager.enableSearch(body.collection, {
				weights: body.weights,
				tokenize: body.tokenize
			});
			const stats = await ftsManager.getIndexStats(body.collection);
			return apiSuccess({
				collection: body.collection,
				enabled: true,
				indexed: stats?.indexed ?? 0
			});
		} else {
			await ftsManager.disableSearch(body.collection);
			return apiSuccess({
				collection: body.collection,
				enabled: false
			});
		}
	} catch (error) {
		return handleError(error, "Failed to update search config", "SEARCH_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/search/enable@_@mjs
var page = () => enable_exports;
export { page };
