globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { l as handleSchemaCollectionReorder } from "./schema-Bo9WWJbt_CfZnj9Gi.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { v as collectionReorderBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/schema/collections/reorder.mjs
var reorder_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const body = await parseBody(request, collectionReorderBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleSchemaCollectionReorder(emdash.db, body.slugs));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/schema/collections/reorder@_@mjs
var page = () => reorder_exports;
export { page };
