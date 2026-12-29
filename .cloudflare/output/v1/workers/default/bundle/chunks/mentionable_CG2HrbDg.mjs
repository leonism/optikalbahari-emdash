globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { et as editorialMentionableQuery } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { o as requireEditorialPerm } from "./authorize_BQGU7YzA.mjs";
import { s as handleEditorialMentionable } from "./editorial-comments-DEUvVi3k_Bd2dL8As.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/mentionable.mjs
var mentionable_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const query = parseQuery(url, editorialMentionableQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleEditorialMentionable(emdash.db, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, query.q));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/mentionable@_@mjs
var page = () => mentionable_exports;
export { page };
