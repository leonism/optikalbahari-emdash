globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { n as commentBulkBody } from "./comments-DhQSoMfZ_CWibMKh0.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as handleCommentBulk } from "./comments-y4_0Sgy8_BI3Dc-Jc.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
import { t as getCommentRouteCacheTags } from "./route-cache-D1FNIxAl_s4PP9Vs3.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/comments/bulk.mjs
var bulk_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var MAX_CACHE_PURGE_TAGS = 100;
var POST = async ({ request, locals, cache }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, commentBulkBody);
		if (isParseError(body)) return body;
		if (body.action === "delete") {
			const denied = requirePerm(user, "comments:delete");
			if (denied) return denied;
		} else {
			const denied = requirePerm(user, "comments:moderate");
			if (denied) return denied;
		}
		const tags = cache?.enabled ? await getCommentRouteCacheTags(emdash.db, body.ids, body.action) : [];
		try {
			return unwrapResult(await handleCommentBulk(emdash.db, body.ids, body.action));
		} finally {
			for (const tagBatch of chunks(tags, MAX_CACHE_PURGE_TAGS)) await invalidateRouteCache(cache, tagBatch);
		}
	} catch (error) {
		return handleError(error, "Failed to perform bulk operation", "COMMENT_BULK_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/comments/bulk@_@mjs
var page = () => bulk_exports;
export { page };
