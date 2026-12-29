globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/permanent.mjs
var permanent_exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	prerender: () => false
});
var DELETE = async ({ params, locals, cache, url }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	if (!emdash?.handleContentPermanentDelete || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:delete_permanent");
	if (denied) return denied;
	const locale = url.searchParams.get("locale") || void 0;
	const existing = await emdash.handleContentGetForWrite(collection, id, locale, { includeTrashed: true });
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const resolvedId = existing.data.item.id;
	const result = await emdash.handleContentPermanentDelete(collection, resolvedId, user ? {
		id: user.id,
		role: user.role,
		source: "api"
	} : void 0);
	if (!result.success) return unwrapResult(result);
	await invalidateRouteCache(cache, [collection, resolvedId]);
	return unwrapResult(result);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/permanent@_@mjs
var page = () => permanent_exports;
export { page };
