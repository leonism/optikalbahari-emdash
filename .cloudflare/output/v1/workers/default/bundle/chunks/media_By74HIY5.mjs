globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as MediaRepository } from "./media-s6XVC1aI_CVVwOyfW.mjs";
import { t as enrichImageMetadata } from "./enrich-BCpwvqyA_DBGMeyHJ.mjs";
import { n as computeContentHash } from "./hash-CY4QdeMJ_UijNJiNg.mjs";
import { m as validateExternalUrl, t as SsrfError } from "./validate-DcBphqcV_BdOplGqV.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as readBodyWithLimit, t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { t as ssrfSafeFetch } from "./ssrf-B4uhy1d6_AbMwi3dt.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { n as DEFAULT_MAX_UPLOAD_SIZE } from "./media-DC4rZIC2_BP-R2Chx.mjs";
import { E as wpMediaImportBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
import * as path from "node:path";
import { t as index_lite_default } from "./index_lite_DgLJnJz7.mjs";
// node_modules/emdash/dist/astro/routes/api/import/wordpress/media.mjs
var media_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	importMediaWithProgress: () => importMediaWithProgress,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "import:execute");
	if (denied) return denied;
	if (!emdash?.storage) return apiError("NO_STORAGE", "Storage not configured. Media import requires storage.", 501);
	if (!emdash?.db) return apiError("NO_DB", "Database not initialized", 500);
	const { storage } = emdash;
	try {
		const body = await parseBody(request, wpMediaImportBody);
		if (isParseError(body)) return body;
		const attachments = body.attachments;
		if (body.stream !== false) {
			const stream = new ReadableStream({ async start(controller) {
				const encoder = new TextEncoder();
				const sendProgress = (progress) => {
					controller.enqueue(encoder.encode(JSON.stringify(progress) + "\n"));
				};
				const result = await importMediaWithProgress(attachments, emdash.db, storage, sendProgress, emdash.config?.imagePlaceholders ?? true, emdash.config?.maxUploadSize);
				controller.enqueue(encoder.encode(JSON.stringify({
					...result,
					type: "result"
				}) + "\n"));
				controller.close();
			} });
			return new Response(stream, {
				status: 200,
				headers: {
					"Content-Type": "application/x-ndjson",
					"Cache-Control": "private, no-store",
					"Transfer-Encoding": "chunked"
				}
			});
		}
		return apiSuccess(await importMediaWithProgress(attachments, emdash.db, storage, () => {}, emdash.config?.imagePlaceholders ?? true, emdash.config?.maxUploadSize));
	} catch (error) {
		return handleError(error, "Failed to import media", "IMPORT_ERROR");
	}
};
async function importMediaWithProgress(attachments, db, storage, onProgress, imagePlaceholders = true, maxUploadSize = DEFAULT_MAX_UPLOAD_SIZE) {
	const repo = new MediaRepository(db);
	const total = attachments.length;
	const result = {
		imported: [],
		failed: [],
		urlMap: {}
	};
	for (let i = 0; i < attachments.length; i++) {
		const attachment = attachments[i];
		const current = i + 1;
		const filename = attachment.filename || `file-${attachment.id}`;
		if (!attachment.url) {
			result.failed.push({
				wpId: attachment.id,
				originalUrl: "",
				error: "No URL provided"
			});
			onProgress({
				type: "progress",
				current,
				total,
				filename,
				status: "failed",
				error: "No URL provided"
			});
			continue;
		}
		try {
			try {
				validateExternalUrl(attachment.url);
			} catch (e) {
				const msg = e instanceof SsrfError ? e.message : "Invalid URL";
				result.failed.push({
					wpId: attachment.id,
					originalUrl: attachment.url,
					error: `Blocked: ${msg}`
				});
				onProgress({
					type: "progress",
					current,
					total,
					filename,
					status: "failed",
					error: `Blocked: ${msg}`
				});
				continue;
			}
			onProgress({
				type: "progress",
				current,
				total,
				filename,
				status: "downloading"
			});
			const response = await ssrfSafeFetch(attachment.url, { headers: { "User-Agent": "EmDash-Importer/1.0" } });
			if (!response.ok) {
				result.failed.push({
					wpId: attachment.id,
					originalUrl: attachment.url,
					error: `HTTP ${response.status}: ${response.statusText}`
				});
				onProgress({
					type: "progress",
					current,
					total,
					filename,
					status: "failed",
					error: `HTTP ${response.status}`
				});
				continue;
			}
			const contentType = response.headers.get("content-type") || attachment.mimeType || "application/octet-stream";
			const buffer = await readBodyWithLimit(response, maxUploadSize);
			const size = buffer.byteLength;
			const contentHash = await computeContentHash(buffer);
			const existing = await repo.findByContentHash(contentHash);
			if (existing) {
				const existingUrl = `/_emdash/api/media/file/${existing.storageKey}`;
				result.urlMap[attachment.url] = existingUrl;
				result.imported.push({
					wpId: attachment.id,
					originalUrl: attachment.url,
					newUrl: existingUrl,
					mediaId: existing.id
				});
				onProgress({
					type: "progress",
					current,
					total,
					filename,
					status: "skipped"
				});
				continue;
			}
			onProgress({
				type: "progress",
				current,
				total,
				filename,
				status: "uploading"
			});
			const id = ulid();
			const ext = attachment.filename ? path.extname(attachment.filename) : getExtensionFromMimeType(contentType);
			const storageKey = `${id}${ext}`;
			await storage.upload({
				key: storageKey,
				body: buffer,
				contentType
			});
			const enriched = await enrichImageMetadata(buffer, contentType, { placeholders: imagePlaceholders });
			const mediaItem = await repo.create({
				filename: attachment.filename || `media-${attachment.id}${ext}`,
				mimeType: contentType,
				size,
				storageKey,
				contentHash,
				width: enriched.width,
				height: enriched.height,
				blurhash: enriched.blurhash,
				dominantColor: enriched.dominantColor,
				alt: attachment.alt || void 0,
				caption: attachment.caption || void 0
			});
			const newUrl = `/_emdash/api/media/file/${storageKey}`;
			result.imported.push({
				wpId: attachment.id,
				originalUrl: attachment.url,
				newUrl,
				mediaId: mediaItem.id
			});
			result.urlMap[attachment.url] = newUrl;
			onProgress({
				type: "progress",
				current,
				total,
				filename,
				status: "done"
			});
		} catch (error) {
			console.error(`Media import error for "${filename}":`, error);
			const errorMsg = error instanceof BodyTooLargeError ? "File exceeds the upload size limit" : "Failed to import media";
			result.failed.push({
				wpId: attachment.id,
				originalUrl: attachment.url,
				error: errorMsg
			});
			onProgress({
				type: "progress",
				current,
				total,
				filename,
				status: "failed",
				error: errorMsg
			});
		}
	}
	return result;
}
function getExtensionFromMimeType(mimeType) {
	const ext = index_lite_default.getExtension(mimeType);
	return ext ? `.${ext}` : "";
}
export { media_exports as n, importMediaWithProgress as t };
