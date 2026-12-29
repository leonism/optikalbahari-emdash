globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { a as requireAnyPerm } from "./authorize_BQGU7YzA.mjs";
import { r as handleApprovalDecide } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/approvals/_id_/approve.mjs
var prerender = false;
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	const denied = requireAnyPerm(user, ["transfer:export", "transfer:import"]);
	if (denied) return denied;
	if (locals.tokenScopes !== void 0) return apiError("FORBIDDEN", "Transfer approvals require a signed-in session", 403);
	return unwrapResult(await handleApprovalDecide(emdash.db, {
		approvalId: params.id ?? "",
		decision: "approve",
		user
	}));
};
export { POST, prerender };
