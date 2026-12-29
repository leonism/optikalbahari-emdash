globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as handleReferenceChildrenGet } from "./relations-ujsUqdSR_28SDNOpU.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { n as cursorPaginationQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/references/_relation_/children.mjs
var children_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const { collection, id, relation } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read");
	if (denied) return denied;
	if (!collection || !id || !relation) return apiError("VALIDATION_ERROR", "Collection, id, and relation required", 400);
	const query = parseQuery(new URL(request.url), cursorPaginationQuery);
	if (isParseError(query)) return query;
	try {
		return unwrapResult(await handleReferenceChildrenGet(emdash.db, collection, id, relation, {
			limit: query.limit,
			cursor: query.cursor
		}, hasPermission(user, "content:read_drafts")));
	} catch (error) {
		return handleError(error, "Failed to get references", "REFERENCES_GET_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/references/_relation_/children@_@mjs
var page = () => children_exports;
export { page };
