globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as SIGNED_UPLOAD_URL_EXPIRES_IN_SECONDS, t as MediaRepository } from "./media-s6XVC1aI_CVVwOyfW.mjs";
import { a as resolveUploadMimeType, n as matchesMimeAllowlist, r as normalizeMime } from "./mime-bAmSwTpo_B4jsLwaR.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { O as mediaUploadUrlBody } from "./media-DC4rZIC2_BP-R2Chx.mjs";
import { n as resolveFieldAllowlist, t as GLOBAL_UPLOAD_ALLOWLIST } from "./media-allowlist-qDNNPUP9_bjpxiyev.mjs";
import { t as HookResultError } from "./hook-contract-BiO21RqS_B72NDkWO.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
import * as path from "node:path";
// node_modules/emdash/dist/astro/routes/api/media/upload-url.mjs
var upload_url_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
function isUnsupportedSignedUpload(error) {
	return error instanceof Error && "code" in error && error.code === "NOT_SUPPORTED";
}
/**
* Get a signed upload URL for direct-to-storage upload
*/
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "media:upload");
	if (denied) return denied;
	if (!emdash?.storage) return apiError("NO_STORAGE", "Storage not configured. Signed URL uploads require S3-compatible storage.", 501);
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const maxSize = emdash.config.maxUploadSize ?? 52428800;
		if (!Number.isFinite(maxSize) || maxSize <= 0) return apiError("CONFIGURATION_ERROR", "Invalid maxUploadSize configuration. Expected a positive finite number.", 500);
		const uploadSchema = mediaUploadUrlBody(maxSize);
		const body = await parseBody(request, uploadSchema);
		if (isParseError(body)) return body;
		let beforeUploadFile = {
			name: body.filename,
			type: body.contentType,
			size: body.size
		};
		if (emdash.hooks?.hasHooks("media:beforeUpload")) {
			let hookResult;
			try {
				hookResult = await emdash.hooks.runMediaBeforeUpload(beforeUploadFile);
			} catch (error) {
				if (error instanceof HookResultError) return apiError("VALIDATION_ERROR", "Invalid media:beforeUpload result", 400);
				throw error;
			}
			const metadata = uploadSchema.safeParse({
				filename: hookResult.file?.name,
				contentType: hookResult.file?.type,
				size: body.size
			});
			if (!metadata.success) return apiError("VALIDATION_ERROR", "Invalid media:beforeUpload result", 400);
			beforeUploadFile = {
				name: metadata.data.filename,
				type: metadata.data.contentType,
				size: body.size
			};
		}
		const mimeType = resolveUploadMimeType(beforeUploadFile.name, beforeUploadFile.type);
		const normalizedContentType = normalizeMime(mimeType);
		if (!matchesMimeAllowlist(mimeType, (body.fieldId ? await resolveFieldAllowlist(emdash.db, body.fieldId, body.blockType, body.blockVersion) : null) ?? [...GLOBAL_UPLOAD_ALLOWLIST])) return apiError("INVALID_TYPE", "File type not allowed", 400);
		const repo = new MediaRepository(emdash.db);
		if (body.deduplicate !== false && body.contentHash && body.size > 0) {
			const existing = await repo.findByContentHash(body.contentHash);
			if (existing && existing.mimeType === normalizedContentType && existing.size === body.size) return apiSuccess({
				existing: true,
				mediaId: existing.id,
				storageKey: existing.storageKey,
				url: `/_emdash/api/media/file/${existing.storageKey}`
			});
		}
		const filename = body.ensureUniqueFilename ? await repo.findAvailableFilename(beforeUploadFile.name) : beforeUploadFile.name;
		const storageKey = `${ulid()}${path.extname(filename) || ""}`;
		let signedUrl;
		try {
			signedUrl = await emdash.storage.getSignedUploadUrl({
				key: storageKey,
				contentType: mimeType,
				size: body.size,
				expiresIn: SIGNED_UPLOAD_URL_EXPIRES_IN_SECONDS
			});
		} catch (error) {
			if (!isUnsupportedSignedUpload(error)) throw error;
			signedUrl = null;
		}
		const mediaItem = await repo.createPending({
			filename,
			mimeType: normalizedContentType,
			size: body.size,
			storageKey,
			authorId: user?.id,
			folderId: body.folderId
		});
		return apiSuccess({
			uploadUrl: signedUrl?.url ?? `/_emdash/api/media/${mediaItem.id}/upload`,
			method: signedUrl?.method ?? "PUT",
			headers: signedUrl?.headers ?? {
				"Content-Type": normalizedContentType,
				"X-EmDash-Request": "1"
			},
			mediaId: mediaItem.id,
			storageKey,
			expiresAt: signedUrl?.expiresAt ?? new Date(Date.now() + 36e5).toISOString()
		});
	} catch (error) {
		return handleError(error, "Failed to generate upload URL", "UPLOAD_URL_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/media/upload-url@_@mjs
var page = () => upload_url_exports;
export { page };
