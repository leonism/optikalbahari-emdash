globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { i as scheduledPolicyRejectionKey } from "./content-policy-BalX7UcX_DJFxpKjB.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/scheduled-policy-rejections/_collection_/_id_.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	prerender: () => false
});
var DELETE = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "content:publish_any");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const revision = url.searchParams.get("rev");
		if (!revision) return apiError("INVALID_INPUT", "Rejection revision is required", 400);
		if (!(await new OptionsRepository(emdash.db).compareAndDelete(scheduledPolicyRejectionKey(params.collection, params.id), revision)).applied) return apiError("CONFLICT", "Scheduled publication rejection has changed", 409);
		return apiSuccess({ dismissed: true });
	} catch (error) {
		return handleError(error, "Failed to dismiss scheduled publication rejection", "POLICY_REJECTION_DISMISS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/scheduled-policy-rejections/_collection_/_id_@_@mjs
var page = () => _id__exports;
export { page };
