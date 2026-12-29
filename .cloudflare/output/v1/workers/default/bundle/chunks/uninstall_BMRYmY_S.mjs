globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { C as object, p as boolean } from "./schemas_BUx4pITq.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as checkSiteWriteFence } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { n as handleRegistryUninstall } from "./registry-DKd6JHle_DwyUpTad.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/_id_/uninstall.mjs
var uninstall_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var uninstallBodySchema = object({ deleteData: boolean().optional() });
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const { id } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:manage");
	if (denied) return denied;
	const writeFence = await checkSiteWriteFence(emdash.db);
	if (writeFence) return writeFence;
	if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
	const body = await parseOptionalBody(request, uninstallBodySchema, {});
	if (isParseError(body)) return body;
	const result = await handleRegistryUninstall(emdash.db, emdash.storage, id, {
		deleteData: body.deleteData ?? false,
		beforeDelete: () => emdash.runPluginUninstallLifecycle(id, body.deleteData ?? false)
	});
	if (!result.success) return unwrapResult(result);
	await emdash.syncRegistryPlugins();
	return unwrapResult(result);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/_id_/uninstall@_@mjs
var page = () => uninstall_exports;
export { page };
