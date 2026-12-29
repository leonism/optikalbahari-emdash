globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getRegistryConfigInput } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { C as object, k as string } from "./schemas_BUx4pITq.mjs";
import { n as VERSION } from "./version_DxCr1z_C.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { a as hostEnvFromVersions, t as handleRegistryInstall } from "./registry-DKd6JHle_DwyUpTad.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/verify.mjs
var verify_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var verifyBodySchema = object({
	did: string().min(1).max(2048).regex(/^did:[a-z]+:/, "Invalid DID"),
	slug: string().min(1).max(64).regex(/^[a-zA-Z][a-zA-Z0-9_-]*$/, "Invalid slug"),
	version: string().min(1).max(64).optional()
});
var POST = async ({ request, locals }) => {
	try {
		const { emdash, user } = locals;
		if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
		const denied = requirePerm(user, "plugins:manage");
		if (denied) return denied;
		const body = await parseBody(request, verifyBodySchema);
		if (isParseError(body)) return body;
		const reservedPluginIds = /* @__PURE__ */ new Set([...emdash.configuredPlugins.map((plugin) => plugin.id), ...(emdash.config.sandboxed ?? []).map((plugin) => plugin.id)]);
		return unwrapResult(await handleRegistryInstall(emdash.db, emdash.storage, emdash.getSandboxRunner(), getRegistryConfigInput(emdash.config.registry), body, {
			configuredPluginIds: reservedPluginIds,
			hostEnv: hostEnvFromVersions(VERSION, emdash.config.astroVersion),
			verifyOnly: true
		}));
	} catch (error) {
		console.error("[registry-verify] Unhandled error:", error);
		return handleError(error, "Failed to verify registry plugin", "VERIFICATION_FAILED");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/verify@_@mjs
var page = () => verify_exports;
export { page };
