globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { f as handleImportAdvance } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/advance.mjs
var prerender = false;
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:execute");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	return unwrapResult(await handleImportAdvance(emdash.db, emdash.storage, {
		operationId: params.id ?? "",
		userId: user.id
	}));
};
export { POST, prerender };
