globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { R as contentTrashQuery } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/trash.mjs
var trash_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	if (!emdash?.handleContentListTrashed) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read_drafts");
	if (denied) return denied;
	const query = parseQuery(url, contentTrashQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await emdash.handleContentListTrashed(collection, query));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/trash@_@mjs
var page = () => trash_exports;
export { page };
