globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { ct as entryLockAcquireBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { a as requireAnyPerm, s as requireEntryEditPerm } from "./authorize_BQGU7YzA.mjs";
import { a as handleEntryLockRelease, i as handleEntryLockRead, r as handleEntryLockAcquire } from "./entry-lock-DBu3E_mz_BAuV2I8L.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/lock.mjs
var lock_exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
/**
* Resolves the entry the way every other single-entry route does, and applies
* the same edit permission, since holding a lock is the prelude to a write.
*/
async function resolveEntry(locals, collection, id, locale) {
	const { emdash, user } = locals;
	if (!emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const roleDenied = requireAnyPerm(user, ["content:edit_own", "content:edit_own_drafts"]);
	if (roleDenied) return roleDenied;
	const existing = await emdash.handleContentGetForWrite(collection, id, locale);
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const existingItem = existing.data.item;
	const denied = requireEntryEditPerm(user, {
		authorId: existingItem.authorId ?? "",
		status: existingItem.status
	});
	if (denied) return denied;
	return {
		emdash,
		resolvedId: existingItem.id,
		userId: user.id
	};
}
var GET = async ({ params, locals, url }) => {
	const collection = params.collection;
	const resolved = await resolveEntry(locals, collection, params.id, url.searchParams.get("locale") || void 0);
	if (resolved instanceof Response) return resolved;
	return unwrapResult(await handleEntryLockRead(resolved.emdash.db, collection, resolved.resolvedId, resolved.userId, { rooms: resolved.emdash.rooms }));
};
var POST = async ({ params, request, locals, url }) => {
	const collection = params.collection;
	const id = params.id;
	const body = await parseOptionalBody(request, entryLockAcquireBody, {});
	if (isParseError(body)) return body;
	const resolved = await resolveEntry(locals, collection, id, url.searchParams.get("locale") || void 0);
	if (resolved instanceof Response) return resolved;
	return unwrapResult(await handleEntryLockAcquire(resolved.emdash.db, collection, resolved.resolvedId, resolved.userId, {
		takeover: body?.takeover,
		token: body?.token,
		rooms: resolved.emdash.rooms
	}));
};
var DELETE = async ({ params, locals, url }) => {
	const collection = params.collection;
	const resolved = await resolveEntry(locals, collection, params.id, url.searchParams.get("locale") || void 0);
	if (resolved instanceof Response) return resolved;
	return unwrapResult(await handleEntryLockRelease(resolved.emdash.db, collection, resolved.resolvedId, resolved.userId, { token: url.searchParams.get("token") ?? void 0 }));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/lock@_@mjs
var page = () => lock_exports;
export { page };
