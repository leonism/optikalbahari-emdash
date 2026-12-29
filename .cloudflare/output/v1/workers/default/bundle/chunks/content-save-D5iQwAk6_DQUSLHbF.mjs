globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as readStagedSlug } from "./staged-slug-qoftep2q_cTHcfK3j.mjs";
import { n as assertSiteWriteAllowed, t as SiteWriteBlockedError } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { i as entryEditAccess } from "./authorize_BQGU7YzA.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/content-save-D5iQwAk6.mjs
/**
* The content save steps: the edit check, an optional lock check, an optional
* site-write fence, and the runtime update. The content `PUT` route saves
* through them, and so does any other caller that saves as a user.
*/
function failure(code, message) {
	return {
		success: false,
		error: {
			code,
			message
		}
	};
}
/**
* Save an entry as `input.user`, with the checks the content `PUT` makes.
*
* - `user` must be the actor's current, enabled account. A caller whose actor
*   was deleted or disabled treats the save as `FORBIDDEN` instead of calling
*   this.
* - In collections with revisions, field, slug, and reference changes are
*   staged in a draft until publication.
* - `saved` is present when the save went through the draft path (staging a
*   revision, or matching the current draft) and wrote no live metadata. Take
*   the write's `_rev` and stored values from it: reading the entry again can
*   pick up another write.
* - Nothing here purges route caches. `liveContentChanged: false` means the
*   save changed no live content.
*/
async function saveContent(site, input) {
	const { collection, locale, body } = input;
	const grant = await checkEditAccess(site, input);
	if ("code" in grant) return failure(grant.code, grant.message);
	const { user, access, checkedRev } = grant;
	if (access === "draft" && (!checkedRev || body._rev && body._rev !== checkedRev)) return failure("CONFLICT", "Content has been modified since last read (version conflict)");
	const rev = access === "draft" ? checkedRev : body._rev;
	if (body.publishedAt !== void 0 && !hasPermission(user, "content:publish_any")) return failure("FORBIDDEN", "Writing publishedAt requires content:publish_any permission");
	const resolvedId = grant.entryId;
	const refusal = await input.beforeWrite?.(resolvedId);
	if (refusal) return {
		success: false,
		error: refusal
	};
	let recordWrite;
	if (input.fence) {
		const fenced = await applyFence(site.db);
		if (typeof fenced !== "function") return failure(fenced.code, fenced.message);
		recordWrite = fenced;
	}
	const writeBody = body.authorId !== void 0 && hasPermission(user, "content:edit_any") ? body : {
		...body,
		authorId: void 0
	};
	const result = await site.handleContentUpdate(collection, resolvedId, {
		...writeBody,
		locale,
		_rev: rev,
		actor: {
			id: user.id,
			role: user.role
		},
		editedBy: input.editedBy
	});
	if (result.success) await recordWrite?.();
	return result;
}
/**
* The values a fresh read gives an entry: its live values under the draft revision's, without
* `_` keys, and the draft's staged slug, or else the live slug.
*/
function overlayDraft(live, draft) {
	if (!draft) return {
		data: { ...live.data },
		slug: live.slug
	};
	const stagedSlug = readStagedSlug(draft);
	return {
		data: {
			...live.data,
			...Object.fromEntries(Object.entries(draft).filter(([key]) => !key.startsWith("_")))
		},
		slug: stagedSlug !== void 0 ? stagedSlug : live.slug
	};
}
/** The checks a save makes before anything else: the entry exists and the user may edit it. */
async function checkEditAccess(site, input) {
	const { collection, id, locale, user } = input;
	if (!user) return {
		code: "UNAUTHORIZED",
		message: "Authentication required"
	};
	if (!hasPermission(user, "content:edit_own") && !hasPermission(user, "content:edit_own_drafts")) return {
		code: "FORBIDDEN",
		message: "Insufficient permissions"
	};
	const existing = await site.handleContentGetForWrite(collection, id, locale);
	if (!existing.success) return {
		code: existing.error?.code ?? "UNKNOWN_ERROR",
		message: existing.error?.message ?? "Unknown error"
	};
	const existingData = existing.data && typeof existing.data === "object" ? existing.data : void 0;
	const existingItem = existingData?.item && typeof existingData.item === "object" ? existingData.item : existingData;
	const access = entryEditAccess(user, {
		authorId: typeof existingItem?.authorId === "string" ? existingItem.authorId : "",
		status: existingItem?.status
	});
	if (!access) return {
		code: "FORBIDDEN",
		message: "Insufficient permissions"
	};
	return {
		user,
		entryId: typeof existingItem?.id === "string" ? existingItem.id : id,
		access,
		checkedRev: typeof existingData?._rev === "string" ? existingData._rev : void 0
	};
}
/** Applies the site-write fence: the refusal, or the function that records the write. */
async function applyFence(db) {
	try {
		return await assertSiteWriteAllowed(db);
	} catch (error) {
		if (error instanceof SiteWriteBlockedError) return {
			code: error.code,
			message: error.message
		};
		throw error;
	}
}
export { saveContent as n, overlayDraft as t };
