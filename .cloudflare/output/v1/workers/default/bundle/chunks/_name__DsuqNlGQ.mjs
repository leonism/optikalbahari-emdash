globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as taxonomyTag } from "./chrome-tags-DhJ6fKq-_Cp3m7Yuw.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as handleTaxonomyGet, o as handleTaxonomyUpdate, r as handleTaxonomyDelete } from "./taxonomies-BmreiGoH_BywP8lyQ.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { o as localeFilterQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
import { Gt as updateTaxonomyDefBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
// node_modules/emdash/dist/astro/routes/api/taxonomies/_name_.mjs
var _name__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	PUT: () => PUT,
	prerender: () => false
});
/**
* Get a single taxonomy definition
*/
var GET = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const { name } = params;
	if (!name) return apiError("VALIDATION_ERROR", "Taxonomy name required", 400);
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "taxonomies:read");
	if (denied) return denied;
	const query = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(query)) return query;
	try {
		return unwrapResult(await handleTaxonomyGet(emdash.db, name, { locale: query.locale }));
	} catch (error) {
		return handleError(error, "Failed to get taxonomy", "TAXONOMY_GET_ERROR");
	}
};
/**
* Update a taxonomy definition
*/
var PUT = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const { name } = params;
	if (!name) return apiError("VALIDATION_ERROR", "Taxonomy name required", 400);
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "taxonomies:manage");
	if (denied) return denied;
	const query = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(query)) return query;
	try {
		const body = await parseBody(request, updateTaxonomyDefBody);
		if (isParseError(body)) return body;
		const result = await handleTaxonomyUpdate(emdash.db, name, {
			...body,
			locale: query.locale
		});
		if (!result.success) return unwrapResult(result);
		await invalidateRouteCache(cache, [taxonomyTag(name)]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to update taxonomy", "TAXONOMY_UPDATE_ERROR");
	}
};
/**
* Delete a taxonomy, its terms, and their content assignments
*/
var DELETE = async ({ params, locals, cache }) => {
	const { emdash, user } = locals;
	const { name } = params;
	if (!name) return apiError("VALIDATION_ERROR", "Taxonomy name required", 400);
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "taxonomies:manage");
	if (denied) return denied;
	try {
		const result = await handleTaxonomyDelete(emdash.db, name);
		if (!result.success) return unwrapResult(result);
		await invalidateRouteCache(cache, [taxonomyTag(name)]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to delete taxonomy", "TAXONOMY_DELETE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/taxonomies/_name_@_@mjs
var page = () => _name__exports;
export { page };
