globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm, n as canReadUserEmails } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/authors.mjs
var authors_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	if (!emdash?.handleContentAuthors) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read_drafts");
	if (denied) return denied;
	return unwrapResult(await emdash.handleContentAuthors(collection, { includeEmail: canReadUserEmails(user, locals.tokenScopes) }));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/authors@_@mjs
var page = () => authors_exports;
export { page };
