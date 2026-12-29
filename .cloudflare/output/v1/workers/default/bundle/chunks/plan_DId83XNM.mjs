globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as requireAnyScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { x as handleImportPlan } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/plan.mjs
var prerender = false;
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireAnyScope(locals, ["transfer:analyze", "transfer:execute"]);
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	return unwrapResult(await handleImportPlan(emdash.db, emdash.storage, params.id ?? ""));
};
export { GET, prerender };
