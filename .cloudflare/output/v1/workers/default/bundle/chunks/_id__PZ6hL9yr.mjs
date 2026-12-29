globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, n as apiSuccess, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { z as contentUpdateBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { c as requireOwnerPerm, d as toPublishedView, l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as saveContent } from "./content-save-D5iQwAk6_DQUSLHbF.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
import { t as claimEntryLockForWrite } from "./entry-lock-DBu3E_mz_BAuV2I8L.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	PUT: () => PUT,
	prerender: () => false
});
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.handleContentGet) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read");
	if (denied) return denied;
	const collection = params.collection;
	const id = params.id;
	const locale = url.searchParams.get("locale") || void 0;
	const result = await emdash.handleContentGet(collection, id, locale, { includeDrafts: hasPermission(user, "content:read_drafts") });
	if (result.success && !hasPermission(user, "content:read_drafts")) {
		if (result.data.item.status !== "published") return apiError("NOT_FOUND", `Content item not found: ${id}`, 404);
		const { _rev: _unusedRev, ...data } = result.data;
		return apiSuccess({
			...data,
			item: toPublishedView(result.data.item)
		});
	}
	return unwrapResult(result);
};
var PUT = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	const locale = new URL(request.url).searchParams.get("locale") || void 0;
	const body = await parseBody(request, contentUpdateBody);
	if (isParseError(body)) return body;
	if (!emdash?.handleContentUpdate || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const { overrideLock, status, ...saveBody } = body;
	let unpublishing = false;
	if (status === "draft") {
		const existing = await emdash.handleContentGet(collection, id, locale);
		if (!existing.success) return unwrapResult(existing);
		const existingItem = existing.data.item;
		if (existingItem.status !== "draft" || existingItem.liveRevisionId || existingItem.scheduledAt) {
			const denied = requireOwnerPerm(user, existingItem.authorId ?? "", "content:publish_own", "content:publish_any");
			if (denied) return denied;
			unpublishing = true;
		}
	}
	let resolvedId = id;
	const result = await saveContent(emdash, {
		collection,
		id,
		locale,
		user,
		body: saveBody,
		beforeWrite: async (entryId) => {
			resolvedId = entryId;
			const refusal = await claimEntryLockForWrite(emdash.db, collection, entryId, user.id, { override: overrideLock });
			return refusal && {
				code: refusal.code,
				message: refusal.message,
				details: { ...refusal.details }
			};
		}
	});
	if (!result.success) return unwrapResult(result);
	if (unpublishing) {
		const saved = result.data;
		const savedRev = result.saved?.rev ?? (saved && typeof saved === "object" && "_rev" in saved && typeof saved._rev === "string" ? saved._rev : void 0);
		const unpublished = await emdash.handleContentUnpublish(collection, resolvedId, {
			_rev: saveBody._rev === void 0 ? void 0 : savedRev,
			actor: {
				id: user.id,
				role: user.role
			},
			origin: { source: "api" }
		});
		if (unpublished.success || result.liveContentChanged !== false) await invalidateRouteCache(cache, [collection, resolvedId]);
		if (!unpublished.success) {
			const { code, message, details } = unpublished.error;
			return apiError(code, `The fields were saved, but the unpublish failed: ${message}`, mapErrorStatus(code), {
				...details,
				_rev: savedRev
			});
		}
		return unwrapResult(await emdash.handleContentGet(collection, resolvedId, locale));
	}
	if (result.liveContentChanged !== false) await invalidateRouteCache(cache, [collection, resolvedId]);
	return unwrapResult(result);
};
var DELETE = async ({ params, locals, url, cache }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	if (!emdash?.handleContentDelete || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const locale = url.searchParams.get("locale") || void 0;
	const roleDenied = requirePerm(user, "content:delete_own");
	if (roleDenied) return roleDenied;
	const existing = await emdash.handleContentGetForWrite(collection, id, locale);
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const deleteItem = existing.data.item;
	const deleteDenied = requireOwnerPerm(user, deleteItem.authorId ?? "", "content:delete_own", "content:delete_any");
	if (deleteDenied) return deleteDenied;
	const resolvedId = deleteItem.id;
	const refusal = await claimEntryLockForWrite(emdash.db, collection, resolvedId, user.id, { override: url.searchParams.get("overrideLock") === "true" });
	if (refusal) return apiError(refusal.code, refusal.message, mapErrorStatus(refusal.code), { ...refusal.details });
	const result = await emdash.handleContentDelete(collection, resolvedId, { actor: {
		id: user.id,
		role: user.role,
		source: "api"
	} });
	if (!result.success) return unwrapResult(result);
	await invalidateRouteCache(cache, [collection, resolvedId]);
	return unwrapResult(result);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_@_@mjs
var page = () => _id__exports;
export { page };
