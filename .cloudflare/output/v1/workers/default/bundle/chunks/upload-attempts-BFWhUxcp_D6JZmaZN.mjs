globalThis.process ??= {};
globalThis.process.env ??= {};
import { s as ulid } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/upload-attempts-BFWhUxcp.mjs
/** A fresh key beside `key`, with its extension, that no client has been handed. */
function createUploadAttemptKey(key) {
	const pathSeparator = key.lastIndexOf("/");
	const extensionSeparator = key.lastIndexOf(".");
	if (extensionSeparator > pathSeparator) return `${key.slice(0, extensionSeparator)}.${ulid()}${key.slice(extensionSeparator)}`;
	return `${key}.${ulid()}`;
}
async function removeUploadAttempt(storage, repo, storageKey, options = {}) {
	try {
		if (!await repo.claimUploadAttemptForCleanup(storageKey)) {
			if (await repo.hasUploadAttempt(storageKey) || !options.allowUntracked) return false;
		}
	} catch (error) {
		console.error("[media] upload cleanup claim failed:", error);
		return false;
	}
	try {
		await storage.delete(storageKey);
	} catch (error) {
		console.error("[media] upload cleanup failed:", error);
		try {
			await repo.deferUploadAttemptCleanup(storageKey);
		} catch (deferError) {
			console.error("[media] upload cleanup deferral failed:", deferError);
		}
		return false;
	}
	try {
		await repo.deleteUploadAttempt(storageKey);
	} catch (error) {
		console.error("[media] upload cleanup record deletion failed:", error);
	}
	return true;
}
/**
* Copy an object that arrived through a signed upload URL to a fresh upload
* attempt key and return that key.
*
* A signed upload URL keeps accepting uploads to its key until it expires, so
* a ready item must not keep that key or its file could still change. Callers
* verify the copy, publish it with `publishPendingStorageKey` and then call
* `retireSignedUploadKey`. A copy that is never published is
* removed by the upload attempt cleanup.
*/
async function copySignedUpload(storage, repo, media) {
	const attemptKey = createUploadAttemptKey(media.storageKey);
	await repo.createUploadAttempt(media.id, attemptKey);
	try {
		if (storage.copy) await storage.copy({
			sourceKey: media.storageKey,
			key: attemptKey,
			contentType: media.mimeType
		});
		else {
			const source = await storage.download(media.storageKey);
			await storage.upload({
				key: attemptKey,
				body: source.body,
				contentType: media.mimeType
			});
		}
	} catch (error) {
		await removeUploadAttempt(storage, repo, attemptKey);
		throw error;
	}
	return attemptKey;
}
/**
* Delete the object under a signed upload URL's key once its copy is published.
*
* The URL can still write the key until it expires, so the key stays on record
* as an upload attempt: the cleanup sweep deletes whatever is stored under it
* once the attempt is older than the cleanup age, which is derived from
* `SIGNED_UPLOAD_URL_EXPIRES_IN_SECONDS`.
*/
async function retireSignedUploadKey(storage, repo, mediaId, storageKey) {
	try {
		await repo.createUploadAttempt(mediaId, storageKey);
	} catch (error) {
		console.error("[media] signed upload key tracking failed:", error);
	}
	try {
		if (!await repo.isStorageKeyReferenced(storageKey)) await storage.delete(storageKey);
	} catch (error) {
		console.error("[media] signed upload key cleanup failed:", error);
	}
}
export { retireSignedUploadKey as i, createUploadAttemptKey as n, removeUploadAttempt as r, copySignedUpload as t };
