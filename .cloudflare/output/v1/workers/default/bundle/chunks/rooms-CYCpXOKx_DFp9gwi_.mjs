globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as isMissingTableError } from "./db-errors-DFMn-g6o_Dx4FaWCY.mjs";
import { l as resolveConfiguredLocale } from "./config_DV0ghPXI.mjs";
import { t as ContentRepository } from "./content-CncwGA63_Cy75Sqf_.mjs";
import { i as roomId } from "./types-Do1gYEap_Br7BjRxk.mjs";
import { i as EmDashValidationError } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { n as RevisionRepository } from "./revision-CK-9ueq5_R3z8PH_O.mjs";
import { t as EntryLockRepository } from "./entry-locks-DXkEXgNp_BkRDWOQ4.mjs";
import { n as encodeRev } from "./rev-SJuN0EMs_qLBzae19.mjs";
import { t as ErrorCode } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { t as apiPath } from "./api-path_t4TRpQls.mjs";
import { i as entryEditAccess } from "./authorize_BQGU7YzA.mjs";
import { n as entryLockedBy } from "./entry-lock-DBu3E_mz_BAuV2I8L.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/rooms-CYCpXOKx.mjs
/**
* Co-editing room handlers: joining an entry's room, and recovery revisions.
*/
var LOG = "[co-editing]";
function failure(code, message) {
	return {
		success: false,
		error: {
			code,
			message
		}
	};
}
var singleEditor = () => ({
	success: true,
	data: { mode: "single-editor" }
});
var roomBusy = () => failure(ErrorCode.ROOM_BUSY, "The entry's room isn't available here right now. Join again soon.");
/** The join route's own path, where the client opens its socket. */
function roomUrl(basePath, collection, entryId) {
	return `${basePath}${String(apiPath`/_emdash/api/content/${collection}/${entryId}/room`)}`;
}
function findEntry(db, input, options) {
	const repo = new ContentRepository(db);
	const locale = input.locale ? resolveConfiguredLocale(input.locale) : void 0;
	return options.includeTrashed ? repo.findByIdOrSlugIncludingTrashed(input.collection, input.id, locale) : repo.findByIdOrSlug(input.collection, input.id, locale);
}
/**
* Joins the entry's room, or tells the client which mode to open in. `rooms` is null where
* co-editing is off or the host can't run rooms.
*/
async function handleRoomJoin(db, rooms, input) {
	try {
		const { user } = input;
		if (!user) return failure(ErrorCode.UNAUTHORIZED, "Authentication required");
		if (!hasPermission(user, "content:read_drafts")) return failure(ErrorCode.FORBIDDEN, "Insufficient permissions");
		const first = await joinOnce(db, rooms, input, user);
		if (first !== "stale") return first;
		const second = await joinOnce(db, rooms, input, user);
		return second === "stale" ? roomBusy() : second;
	} catch (error) {
		if (isMissingTableError(error)) return failure(ErrorCode.NOT_FOUND, "Content item not found");
		console.error(`${LOG} join failed:`, error);
		return failure("ROOM_JOIN_ERROR", "Failed to join the room");
	}
}
async function joinOnce(db, rooms, input, user) {
	const entry = await findEntry(db, input, { includeTrashed: false });
	if (!entry) return failure(ErrorCode.NOT_FOUND, "Content item not found");
	const room = roomId({
		collection: input.collection,
		id: entry.id
	});
	if (!rooms || input.playground) return singleEditor();
	const manifest = await input.getManifest();
	if (!manifest.collections[input.collection]?.supports.includes("revisions")) return singleEditor();
	if (input.body.singleEditor) {
		await rooms.forgetTokens(room, user.id);
		console.warn(`${LOG} ${room}: a client's sockets didn't open, so it edits in single-editor mode`);
		return singleEditor();
	}
	const locks = new EntryLockRepository(db);
	const lock = await locks.findLive(input.collection, entry.id);
	if (lock?.userId === user.id) return singleEditor();
	const editable = {
		authorId: entry.authorId ?? "",
		status: entry.status
	};
	const holder = lock ? await locks.findEnforceable(input.collection, entry.id) : null;
	if (holder && holder.userId !== user.id) {
		if (!input.body.takeover) {
			const refusal = entryLockedBy(holder);
			return {
				success: false,
				error: {
					code: refusal.code,
					message: refusal.message,
					details: { ...refusal.details }
				}
			};
		}
		if (!entryEditAccess(user, editable)) return failure(ErrorCode.FORBIDDEN, "Insufficient permissions");
	}
	const { version, commit, hash } = input.body.fingerprint;
	if (version !== manifest.version || commit !== manifest.commit || hash !== manifest.hash) return failure(ErrorCode.CLIENT_OUTDATED, "The admin is out of date. Reload it to keep editing.");
	const access = entryEditAccess(user, editable) ? "edit" : "view";
	const issued = await rooms.issueToken(room, {
		userId: user.id,
		name: user.name ?? "",
		access,
		fingerprint: {
			version,
			commit,
			hash
		},
		rev: encodeRev(entry),
		status: entry.status,
		authorId: entry.authorId
	});
	if (issued === "stale") return "stale";
	if (issued === "busy") return roomBusy();
	if (issued === "full") return {
		success: true,
		data: { mode: "read-only" }
	};
	if (issued === null) return singleEditor();
	if (holder && holder.userId !== user.id) await locks.releaseEntry(input.collection, entry.id);
	return {
		success: true,
		data: {
			mode: "room",
			url: roomUrl(input.basePath, input.collection, entry.id),
			token: issued.token,
			access
		}
	};
}
/**
* Stores a client's document as a recovery revision authored by the caller, for entries in Trash
* too. Checks edit access but not edit locks or fields, so content from before a schema change
* still saves, and moves neither the draft nor the live pointer.
*/
async function handleRecoveryRevisionCreate(db, input) {
	try {
		if (!input.user) return failure(ErrorCode.UNAUTHORIZED, "Authentication required");
		if (!hasPermission(input.user, "content:edit_own") && !hasPermission(input.user, "content:edit_own_drafts")) return failure(ErrorCode.FORBIDDEN, "Insufficient permissions");
		const entry = await findEntry(db, input, { includeTrashed: true });
		if (!entry) return failure(ErrorCode.NOT_FOUND, "Content item not found");
		if (!entryEditAccess(input.user, {
			authorId: entry.authorId ?? "",
			status: entry.status
		})) return failure(ErrorCode.FORBIDDEN, "Insufficient permissions");
		return {
			success: true,
			data: { id: (await new RevisionRepository(db).create({
				collection: input.collection,
				entryId: entry.id,
				data: {
					...input.data,
					_slug: input.slug
				},
				authorId: input.user.id,
				kind: "recovery"
			})).id }
		};
	} catch (error) {
		if (isMissingTableError(error)) return failure(ErrorCode.NOT_FOUND, "Content item not found");
		if (error instanceof EmDashValidationError) return failure(ErrorCode.VALIDATION_ERROR, error.message);
		console.error(`${LOG} recovery revision failed:`, error);
		return failure("RECOVERY_REVISION_ERROR", "Failed to save the recovery revision");
	}
}
export { handleRoomJoin as n, handleRecoveryRevisionCreate as t };
