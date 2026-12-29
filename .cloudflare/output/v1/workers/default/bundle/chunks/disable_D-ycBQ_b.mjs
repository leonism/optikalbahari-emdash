globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as checkSiteWriteFence } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as disableRuntimePlugin } from "./lifecycle-CdqR5r2R_DeIOgcrJ.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/_id_/disable.mjs
var disable_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const { id } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:manage");
	if (denied) return denied;
	const writeFence = await checkSiteWriteFence(emdash.db);
	if (writeFence) return writeFence;
	if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
	return unwrapResult(await disableRuntimePlugin(emdash, id));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/_id_/disable@_@mjs
var page = () => disable_exports;
export { page };
