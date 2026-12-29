globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getRegistryConfigInput } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { C as object, k as string, p as boolean } from "./schemas_BUx4pITq.mjs";
import { n as VERSION } from "./version_DxCr1z_C.mjs";
import { t as PluginStateRepository } from "./state-Dvlr8TkX_Dw62ve_p.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as checkSiteWriteFence } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { d as rollbackPluginUpdate } from "./marketplace-N3JqXqm6_BYGveeDz.mjs";
import { a as hostEnvFromVersions, r as handleRegistryUpdate } from "./registry-DKd6JHle_DwyUpTad.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { i as pluginPublicRouteAcknowledgementSchema } from "./routes-B8AtRBFF_DYNHi_3Z.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as finalizePluginUpdate } from "./install-finalization-DW96FOLj_CWv17d8R.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/_id_/update.mjs
var update_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var updateBodySchema = object({
	version: string().min(1).max(64).optional(),
	confirmCapabilityChanges: boolean().optional(),
	acknowledgedPublicRoutes: pluginPublicRouteAcknowledgementSchema.optional(),
	confirmMcpTools: boolean().optional(),
	acknowledgedProfileCid: string().min(1).max(256).optional(),
	acknowledgedReleaseCid: string().min(1).max(256).optional()
});
var POST = async ({ params, request, locals }) => {
	try {
		const { emdash, user } = locals;
		const { id } = params;
		if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
		const denied = requirePerm(user, "plugins:manage");
		if (denied) return denied;
		const writeFence = await checkSiteWriteFence(emdash.db);
		if (writeFence) return writeFence;
		if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
		const body = await parseOptionalBody(request, updateBodySchema, {});
		if (isParseError(body)) return body;
		const previousState = await new PluginStateRepository(emdash.db).get(id);
		const result = await handleRegistryUpdate(emdash.db, emdash.storage, emdash.getSandboxRunner(), getRegistryConfigInput(emdash.config.registry), id, {
			version: body.version,
			confirmCapabilityChanges: body.confirmCapabilityChanges,
			acknowledgedPublicRoutes: body.acknowledgedPublicRoutes,
			confirmMcpTools: body.confirmMcpTools,
			acknowledgedProfileCid: body.acknowledgedProfileCid,
			acknowledgedReleaseCid: body.acknowledgedReleaseCid,
			hostEnv: hostEnvFromVersions(VERSION, emdash.config.astroVersion)
		});
		if (!result.success) return unwrapResult(result);
		if (!previousState) return apiError("UPDATE_FAILED", "Failed to update plugin", 500);
		await finalizePluginUpdate({
			pluginId: id,
			syncRuntime: () => emdash.syncRegistryPlugins(),
			runLifecycle: () => previousState.status === "active" ? emdash.runPluginActivateLifecycle(id) : Promise.resolve(),
			rollback: () => rollbackPluginUpdate(emdash.db, emdash.storage, previousState, result.data.newVersion, "registry"),
			runRollbackLifecycle: () => previousState.status === "active" ? emdash.runPluginActivateLifecycle(id) : Promise.resolve()
		});
		return unwrapResult(result);
	} catch (error) {
		console.error("[registry-update] Unhandled error:", error);
		return handleError(error, "Failed to update plugin from registry", "UPDATE_FAILED");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/_id_/update@_@mjs
var page = () => update_exports;
export { page };
