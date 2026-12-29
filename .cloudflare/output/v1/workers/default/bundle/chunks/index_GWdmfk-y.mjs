globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as after } from "./after-C3fg9Hyh_DqZAfp96.mjs";
import { t as BylineRepository } from "./byline-Dq0eRCqm_DFwfTsAU.mjs";
import { i as unwrapResult, n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { d as bylineUpdateBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { i as handleBylineUpdate } from "./bylines-CLPrOKZT_ao8_daxX.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/bylines/_id_/index.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	PUT: () => PUT,
	prerender: () => false
});
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "bylines:read");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const byline = await new BylineRepository(emdash.db).findById(params.id);
		if (!byline) return apiError("NOT_FOUND", "Byline not found", 404);
		return apiSuccess(byline);
	} catch (error) {
		return handleError(error, "Failed to get byline", "BYLINE_GET_ERROR");
	}
};
var PUT = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "bylines:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const body = await parseBody(request, bylineUpdateBody);
	if (isParseError(body)) return body;
	const result = await handleBylineUpdate(emdash.db, params.id, {
		slug: body.slug,
		displayName: body.displayName,
		bio: body.bio,
		avatarMediaId: body.avatarMediaId,
		websiteUrl: body.websiteUrl,
		userId: body.userId,
		isGuest: body.isGuest,
		customFields: body.customFields
	});
	if (result.success) {
		const byline = result.data;
		after(() => emdash.hooks.runBylineAfterSave(byline, false));
	}
	return unwrapResult(result);
};
var DELETE = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "bylines:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const repo = new BylineRepository(emdash.db);
		const existing = emdash.hooks.hasHooks("byline:afterDelete") ? await repo.findById(params.id) : null;
		if (!await repo.delete(params.id)) return apiError("NOT_FOUND", "Byline not found", 404);
		if (existing) after(() => emdash.hooks.runBylineAfterDelete(existing));
		return apiSuccess({ deleted: true });
	} catch (error) {
		return handleError(error, "Failed to delete byline", "BYLINE_DELETE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/bylines/_id_/index@_@mjs
var page = () => _id__exports;
export { page };
