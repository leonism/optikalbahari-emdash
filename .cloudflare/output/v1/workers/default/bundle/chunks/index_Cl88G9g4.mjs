globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as handleOrphanedTableList } from "./schema-Bo9WWJbt_CfZnj9Gi.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/schema/orphans/index.mjs
var orphans_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	return unwrapResult(await handleOrphanedTableList(emdash.db));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/schema/orphans/index@_@mjs
var page = () => orphans_exports;
export { page };
