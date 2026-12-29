globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { a as handleRelationCreate, c as handleRelationList } from "./relations-ujsUqdSR_28SDNOpU.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { U as createRelationBody, _t as relationListQuery } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/relations/index.mjs
var relations_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var GET = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:read");
	if (denied) return denied;
	const query = parseQuery(new URL(request.url), relationListQuery);
	if (isParseError(query)) return query;
	try {
		return unwrapResult(await handleRelationList(emdash.db, { collection: query.collection }));
	} catch (error) {
		return handleError(error, "Failed to list relations", "RELATION_LIST_ERROR");
	}
};
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	try {
		const body = await parseBody(request, createRelationBody);
		if (isParseError(body)) return body;
		return unwrapResult(await handleRelationCreate(emdash.db, body), 201);
	} catch (error) {
		return handleError(error, "Failed to create relation", "RELATION_CREATE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/relations/index@_@mjs
var page = () => relations_exports;
export { page };
