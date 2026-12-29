globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { c as requireOwnerPerm, l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/restore.mjs
var restore_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, locals, cache, url }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	if (!emdash?.handleContentRestore || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const roleDenied = requirePerm(user, "content:edit_own");
	if (roleDenied) return roleDenied;
	const locale = url.searchParams.get("locale") || void 0;
	const existing = await emdash.handleContentGetForWrite(collection, id, locale, { includeTrashed: true });
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const existingItem = existing.data.item;
	const denied = requireOwnerPerm(user, existingItem.authorId ?? "", "content:edit_own", "content:edit_any");
	if (denied) return denied;
	const resolvedId = existingItem.id;
	const result = await emdash.handleContentRestore(collection, resolvedId, { actor: user ? {
		id: user.id,
		role: user.role,
		source: "api"
	} : void 0 });
	if (!result.success) return unwrapResult(result);
	await invalidateRouteCache(cache, [collection, resolvedId]);
	return unwrapResult(result);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/restore@_@mjs
var page = () => restore_exports;
export { page };
