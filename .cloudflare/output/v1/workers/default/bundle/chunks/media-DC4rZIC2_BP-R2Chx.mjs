globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, E as record, S as number, f as array, h as discriminatedUnion, j as union, k as string, l as _enum, p as boolean, u as _null, y as literal } from "./schemas_BUx4pITq.mjs";
import { n as number$1 } from "./coerce_B3WW5mbA.mjs";
import { n as isValidFocalPointUpdate } from "./focal-point_Dv3CEP67.mjs";
import { t as MEDIA_USAGE_SITE_SETTINGS } from "./site-settings-CviapiZI_DstZpNUL.mjs";
import { l as slugPattern, n as cursorPaginationQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
// node_modules/emdash/dist/media-DC4rZIC2.mjs
var mediaUsageCoverageStatusSchema = _enum([
	"complete",
	"never",
	"running",
	"partial",
	"failed",
	"stale",
	"unknown"
]).meta({ id: "MediaUsageCoverageStatus" });
var mediaUsageCoverageSchema = object({
	scope: literal("all_content_collections"),
	status: mediaUsageCoverageStatusSchema
}).meta({ id: "MediaUsageCoverage" });
var mediaUsageProgressSchema = object({
	status: _enum([
		"indexing",
		"ready",
		"needs_attention"
	]),
	readyCollections: number().int().min(0),
	totalCollections: number().int().min(0)
}).meta({ id: "MediaUsageProgress" });
var mediaUsageSummarySchema = object({
	count: number().int().min(0).nullable(),
	coverage: mediaUsageCoverageSchema
}).meta({ id: "MediaUsageSummary" });
var mediaUsageDetailsQuery = object({
	cursor: string().min(1).max(2048).optional().meta({ description: "Opaque content-entry-group cursor" }),
	limit: number$1().int().min(1).max(100).optional().default(50).meta({ description: "Maximum number of content entry groups to return (1-100, default 50)" })
});
var mediaUsageOccurrenceDetailSchema = object({
	fieldSlug: string(),
	fieldPath: string(),
	occurrenceIndex: number().int().min(0),
	referenceType: _enum([
		"image_field",
		"file_field",
		"portable_text_image",
		"portable_text_video",
		"link",
		"unknown"
	])
}).meta({ id: "MediaUsageOccurrenceDetail" });
var mediaUsageSourceDetailSchema = object({
	variant: _enum(["columns", "draft_overlay"]),
	occurrences: array(mediaUsageOccurrenceDetailSchema)
}).meta({ id: "MediaUsageSourceDetail" });
var mediaUsageEntryDetailSchema = object({
	collection: string(),
	contentId: string(),
	title: string().nullable(),
	slug: string().nullable(),
	locale: string().nullable(),
	status: string().nullable(),
	scheduledAt: string().nullable(),
	deletedAt: string().nullable(),
	sources: array(mediaUsageSourceDetailSchema)
}).meta({ id: "MediaUsageEntryDetail" });
var mediaUsageSiteSettingDetailSchema = object({ setting: _enum(MEDIA_USAGE_SITE_SETTINGS) }).meta({ id: "MediaUsageSiteSettingDetail" });
var mediaUsageDetailsResponseSchema = object({
	items: array(mediaUsageEntryDetailSchema),
	nextCursor: string().optional(),
	siteSettings: array(mediaUsageSiteSettingDetailSchema).meta({ description: "Site settings that select the media item, repeated on every page" }),
	coverage: mediaUsageCoverageSchema
}).meta({ id: "MediaUsageDetailsResponse" });
var mediaUsageRepairStatusSchema = _enum([
	"complete",
	"partial",
	"failed",
	"stale"
]).meta({ id: "MediaUsageRepairStatus" });
var mediaUsageRepairCollectionBody = object({
	scope: literal("collection"),
	collection: string().min(1).max(63).regex(slugPattern, "Invalid collection slug")
}).strict();
var mediaUsageRepairAllBody = object({ scope: literal("all") }).strict();
var mediaUsageRepairBody = discriminatedUnion("scope", [mediaUsageRepairCollectionBody, mediaUsageRepairAllBody]).meta({ id: "MediaUsageRepairBody" });
var mediaUsageRepairCollectionSummarySchema = object({
	collection: string(),
	status: mediaUsageRepairStatusSchema,
	indexedSourceCount: number().int().min(0),
	failedSourceCount: number().int().min(0),
	skippedSourceCount: number().int().min(0),
	deletedSourceCount: number().int().min(0),
	lastErrorCode: string().nullable(),
	startedAt: string(),
	completedAt: string().nullable()
}).meta({ id: "MediaUsageRepairCollectionSummary" });
var mediaUsageRepairResponseSchema = object({
	status: mediaUsageRepairStatusSchema,
	indexedSourceCount: number().int().min(0),
	failedSourceCount: number().int().min(0),
	skippedSourceCount: number().int().min(0),
	deletedSourceCount: number().int().min(0),
	collections: array(mediaUsageRepairCollectionSummarySchema)
}).meta({ id: "MediaUsageRepairResponse" });
var mediaUsageWorkStateSchema = _enum([
	"pending",
	"retry",
	"leased",
	"failed"
]).meta({ id: "MediaUsageWorkState" });
var mediaUsageWorkListQuery = object({
	collection: string().min(1).max(63).regex(slugPattern, "Invalid collection slug"),
	state: mediaUsageWorkStateSchema.optional(),
	cursor: string().min(1).max(2048).optional().meta({ description: "Opaque work-page cursor" }),
	limit: number$1().int().min(1).max(100).optional().default(50).meta({ description: "Maximum number of work items to return (1-100, default 50)" })
});
var mediaUsageWorkItemSchema = object({
	collectionId: string(),
	collectionSlug: string(),
	contentId: string(),
	state: mediaUsageWorkStateSchema,
	attemptCount: number().int().min(0),
	nextAttemptAt: string(),
	leaseExpiresAt: string().nullable(),
	lastAttemptedAt: string().nullable(),
	lastErrorCode: string().nullable(),
	updatedAt: string()
}).meta({ id: "MediaUsageWorkItem" });
var mediaUsageWorkListResponseSchema = object({
	items: array(mediaUsageWorkItemSchema),
	nextCursor: string().optional()
}).meta({ id: "MediaUsageWorkListResponse" });
var boundedOpaqueMediaUsageId = string().min(1).max(2048);
var mediaUsageWorkRetryBody = object({
	collectionId: boundedOpaqueMediaUsageId.meta({ description: "Current immutable collection identity" }),
	contentId: boundedOpaqueMediaUsageId.meta({ description: "Content entry identity, including a deleted entry" })
}).strict().meta({ id: "MediaUsageWorkRetryBody" });
var mediaUsageWorkRetryResponseSchema = object({
	changed: boolean(),
	item: mediaUsageWorkItemSchema
}).meta({ id: "MediaUsageWorkRetryResponse" });
var mediaUsageWorkRetryConflictSchema = object({
	success: literal(false),
	error: discriminatedUnion("code", [object({
		code: literal("WORK_LEASE_ACTIVE"),
		message: string(),
		details: object({ leaseExpiresAt: string() })
	}), object({
		code: literal("WORK_CHANGED"),
		message: string()
	})])
});
var mediaUsageActivationStateSchema = _enum([
	"expanded",
	"activating",
	"active"
]).meta({ id: "MediaUsageActivationState" });
var mediaUsageActivationStatusSchema = object({
	state: mediaUsageActivationStateSchema,
	collectionCursor: string().nullable(),
	attemptCount: number().int().min(0),
	drainConfirmedAt: string().nullable(),
	lastAttemptedAt: string().nullable(),
	lastErrorCode: literal("MEDIA_USAGE_ACTIVATION_FAILED").nullable(),
	leaseExpiresAt: string().nullable(),
	activatedAt: string().nullable(),
	updatedAt: string()
}).meta({ id: "MediaUsageActivationStatus" });
var mediaUsageActivationAdvanceBody = object({ writersDrained: literal(true) }).strict().meta({ id: "MediaUsageActivationAdvanceBody" });
var mediaUsageActivationAdvanceResponseSchema = object({
	outcome: _enum(["activating", "active"]),
	processedCollections: number().int().min(0).max(1),
	activation: mediaUsageActivationStatusSchema
}).meta({ id: "MediaUsageActivationAdvanceResponse" });
var mediaUsageProgressAdvanceResponseSchema = object({
	activation: mediaUsageActivationStatusSchema,
	progress: mediaUsageProgressSchema.nullable(),
	nextRequestInMs: union([
		literal(0),
		literal(3e4),
		_null()
	])
}).meta({ id: "MediaUsageProgressAdvanceResponse" });
var mediaUsageActivationConflictSchema = object({
	success: literal(false),
	error: discriminatedUnion("code", [
		object({
			code: literal("MEDIA_USAGE_ACTIVATION_BUSY"),
			message: string(),
			details: object({ leaseExpiresAt: string() })
		}),
		object({
			code: literal("MEDIA_USAGE_ACTIVATION_CONFLICT"),
			message: string()
		}),
		object({
			code: literal("MEDIA_USAGE_ACTIVATION_VERSION_MISMATCH"),
			message: string()
		})
	])
});
var mediaUsageCollectionDeletionStateSchema = _enum([
	"pending",
	"retry",
	"leased",
	"failed"
]).meta({ id: "MediaUsageCollectionDeletionState" });
var mediaUsageCollectionDeletionPhaseSchema = _enum([
	"fence",
	"registry",
	"table",
	"work",
	"sources",
	"status",
	"finalize"
]).meta({ id: "MediaUsageCollectionDeletionPhase" });
var mediaUsageCollectionDeletionListQuery = object({
	state: mediaUsageCollectionDeletionStateSchema.optional().default("failed"),
	cursor: string().min(1).max(2048).optional(),
	limit: number$1().int().min(1).max(100).optional().default(50)
}).meta({ id: "MediaUsageCollectionDeletionListQuery" });
var mediaUsageCollectionDeletionItemSchema = object({
	collectionId: string(),
	collectionSlug: string(),
	state: mediaUsageCollectionDeletionStateSchema,
	phase: mediaUsageCollectionDeletionPhaseSchema,
	attemptCount: number().int().min(0),
	nextAttemptAt: string(),
	leaseExpiresAt: string().nullable(),
	lastErrorCode: string().nullable(),
	updatedAt: string()
}).meta({ id: "MediaUsageCollectionDeletionItem" });
var mediaUsageCollectionDeletionListResponseSchema = object({
	items: array(mediaUsageCollectionDeletionItemSchema),
	nextCursor: string().optional()
}).meta({ id: "MediaUsageCollectionDeletionListResponse" });
var mediaUsageCollectionDeletionRetryBody = object({ collectionId: boundedOpaqueMediaUsageId }).strict().meta({ id: "MediaUsageCollectionDeletionRetryBody" });
var mediaUsageCollectionDeletionRetryResponseSchema = object({
	changed: boolean(),
	item: mediaUsageCollectionDeletionItemSchema
}).meta({ id: "MediaUsageCollectionDeletionRetryResponse" });
/**
* Accepts a comma-separated string (from URL query params) or an array of
* strings (from JSON body or programmatic use) and normalises to string[].
*/
var mimeTypeFilter = union([string(), array(string())]).transform((v) => {
	return (Array.isArray(v) ? v : v.split(",")).map((s) => s.trim()).filter((s) => s.length > 0);
}).optional();
var mediaListQuery = cursorPaginationQuery.extend({
	page: number$1().int().min(1).max(Number.MAX_SAFE_INTEGER).optional(),
	mimeType: mimeTypeFilter,
	folderId: union([literal("unfiled"), string().min(1).max(64)]).optional().meta({ description: "Filter by a media folder ID. Use `unfiled` for the Main library; omit for all media." }),
	q: string().trim().min(1).max(200).optional(),
	includeUsage: literal("1").optional().meta({ description: "Include a coverage-aware usage summary on each media item" })
}).refine(({ cursor, page }) => cursor === void 0 || page === void 0, {
	message: "cursor and page cannot be used together",
	path: ["page"]
}).meta({ id: "MediaListQuery" });
var mediaGetQuery = object({ includeUsage: literal("1").optional().meta({ description: "Include a coverage-aware usage summary on the media item" }) }).meta({ id: "MediaGetQuery" });
var mediaUpdateBody = object({
	alt: string().optional(),
	caption: string().optional(),
	width: number().int().positive().optional(),
	height: number().int().positive().optional(),
	folderId: union([literal("unfiled"), string().min(1).max(64)]).nullable().optional().transform((value) => value === "unfiled" ? null : value).meta({ description: "Assign a media folder ID, or use null or `unfiled` to return the item to the Main library." }),
	focalX: number().min(0).max(1).nullable().optional(),
	focalY: number().min(0).max(1).nullable().optional()
}).superRefine((value, context) => {
	if (!isValidFocalPointUpdate(value)) context.addIssue({
		code: "custom",
		message: "focalX and focalY must both be numbers or both be null",
		path: ["focalX"]
	});
}).meta({ id: "MediaUpdateBody" });
var mediaFolderIdSchema = string().min(1).max(64);
var mediaFolderListQuery = cursorPaginationQuery.extend({ q: string().trim().min(1).max(200).optional() }).meta({ id: "MediaFolderListQuery" });
var mediaFolderNameSchema = string().refine((value) => {
	const length = value.trim().length;
	return length >= 1 && length <= 200;
}, { message: "Folder name must be between 1 and 200 characters" });
var mediaFolderBody = object({ name: mediaFolderNameSchema }).meta({ id: "MediaFolderBody" });
/** Default maximum allowed file upload size (50 MB). */
var DEFAULT_MAX_UPLOAD_SIZE = 52428800;
function formatFileSize(bytes) {
	if (bytes < 1024) return `${bytes}B`;
	if (bytes < 1048576) return `${Math.floor(bytes / 1024)}KB`;
	return `${Math.floor(bytes / 1024 / 1024)}MB`;
}
var CONTENT_TYPE_RE = /^[a-z0-9][a-z0-9!#$&^_+\-.]*\/[a-z0-9!#$&^_+\-.]+(\s*;[^\r\n]*)?$/i;
function mediaUploadUrlBody(maxSize) {
	if (!Number.isFinite(maxSize) || maxSize <= 0) throw new Error(`EmDash: maxUploadSize must be a positive finite number, got ${maxSize}`);
	return object({
		filename: string().min(1, "filename is required"),
		contentType: string().min(1, "contentType is required").regex(CONTENT_TYPE_RE, "Invalid content type"),
		size: number().int().nonnegative().max(maxSize, `File size must not exceed ${formatFileSize(maxSize)}`),
		contentHash: string().optional(),
		fieldId: string().optional().describe("Schema field ID, repeaterFieldId.subFieldSlug, or outerFieldId:blockKey:fieldSlug[.subFieldSlug] for a block field"),
		blockType: string().optional().describe("Block type slug for a composite block fieldId"),
		blockVersion: number().int().positive().max(Number.MAX_SAFE_INTEGER).optional().describe("Retained block version containing the nested media field"),
		deduplicate: boolean().optional(),
		ensureUniqueFilename: boolean().optional(),
		folderId: mediaFolderIdSchema.nullable().optional()
	}).meta({ id: "MediaUploadUrlBody" });
}
var mediaUploadDeduplicateForm = _enum(["true", "false"]).default("true").transform((value) => value === "true");
var mediaUploadEnsureUniqueFilenameForm = _enum(["true", "false"]).default("false").transform((value) => value === "true");
var optionalMediaTextForm = string().optional().transform((value) => value === "" ? void 0 : value);
var mediaUploadMetadataForm = object({
	alt: optionalMediaTextForm,
	caption: optionalMediaTextForm
});
var mediaReplaceMetadataForm = object({
	width: number$1().int().positive().max(Number.MAX_SAFE_INTEGER),
	height: number$1().int().positive().max(Number.MAX_SAFE_INTEGER)
});
var binaryFileSchema = string().meta({ format: "binary" });
var mediaDirectUploadBody = object({
	file: binaryFileSchema,
	alt: string().optional(),
	caption: string().optional(),
	width: string().optional(),
	height: string().optional(),
	thumbnail: binaryFileSchema.optional(),
	fieldId: string().optional().describe("Schema field ID, repeaterFieldId.subFieldSlug, or outerFieldId:blockKey:fieldSlug[.subFieldSlug] for a block field"),
	blockType: string().optional().describe("Block type slug for a composite block fieldId"),
	blockVersion: string().optional().describe("Retained block version number as a string"),
	deduplicate: _enum(["true", "false"]).optional(),
	ensureUniqueFilename: _enum(["true", "false"]).optional(),
	folderId: union([mediaFolderIdSchema, literal("unfiled")]).optional()
}).meta({ id: "MediaDirectUploadBody" });
var mediaReplaceBody = object({
	file: binaryFileSchema,
	width: number().int().positive(),
	height: number().int().positive()
}).meta({ id: "MediaReplaceBody" });
var mediaConfirmBody = object({
	size: number().int().nonnegative().optional(),
	width: number().int().positive().optional(),
	height: number().int().positive().optional(),
	thumbnail: object({
		contentType: _enum(["image/jpeg", "image/png"]),
		data: string().max(32768)
	}).optional().meta({ description: "Optional base64-encoded JPEG or PNG thumbnail for LQIP generation. Used instead of decoding the full-resolution original when imagePlaceholders is enabled, on every runtime." })
}).meta({ id: "MediaConfirmBody" });
cursorPaginationQuery.extend({
	query: string().optional(),
	mimeType: mimeTypeFilter
}).meta({ id: "MediaProviderListQuery" });
var mediaStatusSchema = _enum([
	"pending",
	"ready",
	"failed"
]);
var mediaItemSchema = object({
	id: string(),
	filename: string(),
	mimeType: string(),
	size: number().nullable(),
	width: number().nullable(),
	height: number().nullable(),
	focalX: number().nullable(),
	focalY: number().nullable(),
	alt: string().nullable(),
	caption: string().nullable(),
	storageKey: string(),
	status: mediaStatusSchema,
	contentHash: string().nullable(),
	blurhash: string().nullable(),
	dominantColor: string().nullable(),
	createdAt: string(),
	authorId: string().nullable(),
	folderId: string().nullable()
}).meta({ id: "MediaItem" });
var mediaFolderSchema = object({
	id: string(),
	name: string()
}).meta({ id: "MediaFolder" });
var mediaFolderResponseSchema = object({ item: mediaFolderSchema }).meta({ id: "MediaFolderResponse" });
var mediaFolderListResponseSchema = object({
	items: array(mediaFolderSchema),
	nextCursor: string().optional()
}).meta({ id: "MediaFolderListResponse" });
var mediaResponseSchema = object({ item: mediaItemSchema }).meta({ id: "MediaResponse" });
var mediaReadItemSchema = mediaItemSchema.extend({ usage: mediaUsageSummarySchema.optional() }).meta({ id: "MediaReadItem" });
var mediaReadResponseSchema = object({ item: mediaReadItemSchema }).meta({ id: "MediaReadResponse" });
var mediaListReadItemSchema = mediaReadItemSchema.extend({ url: string() }).meta({ id: "MediaListReadItem" });
var mediaListReadResponseSchema = object({
	items: array(mediaListReadItemSchema),
	nextCursor: string().optional(),
	totalCount: number().int().nonnegative().optional()
}).meta({ id: "MediaListReadResponse" });
var mediaListResponseSchema = object({
	items: array(mediaItemSchema),
	nextCursor: string().optional(),
	totalCount: number().int().nonnegative().optional()
}).meta({ id: "MediaListResponse" });
var mediaUploadUrlResponseSchema = object({
	uploadUrl: string(),
	method: literal("PUT"),
	headers: record(string(), string()),
	mediaId: string(),
	storageKey: string(),
	expiresAt: string()
}).meta({ id: "MediaUploadUrlResponse" });
var mediaExistingResponseSchema = object({
	existing: literal(true),
	mediaId: string(),
	storageKey: string(),
	url: string()
}).meta({ id: "MediaExistingResponse" });
var mediaConfirmResponseSchema = object({ item: mediaItemSchema.extend({ url: string() }) }).meta({ id: "MediaConfirmResponse" });
var mediaUploadResponseSchema = object({
	item: mediaItemSchema.extend({ url: string() }),
	deduplicated: literal(true).optional()
}).meta({ id: "MediaUploadResponse" });
var mediaReplaceResponseSchema = object({ item: mediaItemSchema.extend({ url: string() }) }).meta({ id: "MediaReplaceResponse" });
var mediaStreamUploadResponseSchema = object({
	uploaded: literal(true),
	size: number().int().nonnegative()
}).meta({ id: "MediaStreamUploadResponse" });
export { mediaUsageActivationAdvanceBody as A, mediaUsageProgressAdvanceResponseSchema as B, mediaUpdateBody as C, mediaUploadResponseSchema as D, mediaUploadMetadataForm as E, mediaUsageCollectionDeletionListResponseSchema as F, mediaUsageWorkListResponseSchema as G, mediaUsageRepairBody as H, mediaUsageCollectionDeletionRetryBody as I, mediaUsageWorkRetryResponseSchema as J, mediaUsageWorkRetryBody as K, mediaUsageCollectionDeletionRetryResponseSchema as L, mediaUsageActivationConflictSchema as M, mediaUsageActivationStatusSchema as N, mediaUploadUrlBody as O, mediaUsageCollectionDeletionListQuery as P, mediaUsageDetailsQuery as R, mediaStreamUploadResponseSchema as S, mediaUploadEnsureUniqueFilenameForm as T, mediaUsageRepairResponseSchema as U, mediaUsageProgressSchema as V, mediaUsageWorkListQuery as W, mediaReadResponseSchema as _, mediaConfirmResponseSchema as a, mediaReplaceResponseSchema as b, mediaFolderBody as c, mediaFolderListResponseSchema as d, mediaFolderResponseSchema as f, mediaListResponseSchema as g, mediaListReadResponseSchema as h, mediaConfirmBody as i, mediaUsageActivationAdvanceResponseSchema as j, mediaUploadUrlResponseSchema as k, mediaFolderIdSchema as l, mediaListQuery as m, DEFAULT_MAX_UPLOAD_SIZE as n, mediaDirectUploadBody as o, mediaGetQuery as p, mediaUsageWorkRetryConflictSchema as q, formatFileSize as r, mediaExistingResponseSchema as s, CONTENT_TYPE_RE as t, mediaFolderListQuery as u, mediaReplaceBody as v, mediaUploadDeduplicateForm as w, mediaResponseSchema as x, mediaReplaceMetadataForm as y, mediaUsageDetailsResponseSchema as z };
