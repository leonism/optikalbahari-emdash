globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as handleOrphanedTableRegister } from "./schema-Bo9WWJbt_CfZnj9Gi.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { ht as orphanRegisterBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/schema/orphans/_slug_.mjs
var _slug__exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const slug = params.slug;
	if (!slug) return apiError("VALIDATION_ERROR", "Slug is required", 400);
	const options = await parseOptionalBody(request, orphanRegisterBody, {});
	if (isParseError(options)) return options;
	return unwrapResult(await handleOrphanedTableRegister(emdash.db, slug, options), 201);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/schema/orphans/_slug_@_@mjs
var page = () => _slug__exports;
export { page };
