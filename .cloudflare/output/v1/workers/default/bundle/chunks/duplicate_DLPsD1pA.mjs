globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { c as requireOwnerPerm, l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/duplicate.mjs
var duplicate_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	if (!emdash?.handleContentDuplicate || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:create");
	if (denied) return denied;
	const existing = await emdash.handleContentGetForWrite(collection, id);
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const existingItem = existing.data.item;
	const readDenied = requireOwnerPerm(user, existingItem.authorId ?? "", "content:edit_own", "content:edit_any");
	if (readDenied) return readDenied;
	const resolvedId = existingItem.id;
	return unwrapResult(await emdash.handleContentDuplicate(collection, resolvedId, user?.id), 201);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/duplicate@_@mjs
var page = () => duplicate_exports;
export { page };
