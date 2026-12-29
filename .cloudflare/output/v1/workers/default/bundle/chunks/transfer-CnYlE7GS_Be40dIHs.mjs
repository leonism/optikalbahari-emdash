globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, E as record, M as unknown, O as strictObject, S as number, f as array, j as union, k as string, l as _enum, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { n as number$1 } from "./coerce_B3WW5mbA.mjs";
import { a as IMPORT_STATES, r as EXPORT_STATES, t as APPROVAL_STATUSES } from "./approvals-BD1p4a27_BffPKkYp.mjs";
import { a as siteImportDecisionsInputSchema, o as siteImportPlanSchema } from "./plan-BjPi7GDb_DoxBPU6T.mjs";
// node_modules/emdash/dist/transfer-CnYlE7GS.mjs
var sha256DigestSchema = string().regex(/^sha256:[0-9a-f]{64}$/);
var transferPaginationQuery = object({
	cursor: string().min(1).max(2048).optional().meta({ description: "Opaque cursor from the previous page's `nextCursor`" }),
	limit: number$1().int().min(1).max(100).optional().default(50).meta({ description: "Maximum number of items to return (1-100, default 50)" })
});
var transferApprovalListQuery = transferPaginationQuery.extend({ status: _enum(APPROVAL_STATUSES).optional().meta({ description: "Only approvals in this status" }) });
var transferImportAnalyzeBody = object({ decisions: siteImportDecisionsInputSchema.optional().meta({ description: "Principal mappings and site title/tagline choices. Applied once analysis has produced a plan; omitted values keep the plan's defaults." }) }).meta({ id: "TransferImportAnalyzeBody" });
var transferOperationSchema = object({
	id: string(),
	kind: _enum(["export", "import"]),
	state: union([_enum(EXPORT_STATES), _enum(IMPORT_STATES)]),
	stage: string().nullable(),
	cursor: unknown().nullable(),
	progress: object({
		done: number().int().min(0),
		total: number().int().min(0),
		records: number().int().min(0).optional().meta({ description: "Records an export has written so far" }),
		bytesDone: number().int().min(0).optional(),
		bytesTotal: number().int().min(0).optional()
	}).nullable(),
	options: unknown(),
	idempotencyKey: string().nullable(),
	packageDigest: sha256DigestSchema.nullable(),
	planDigest: sha256DigestSchema.nullable(),
	originSiteId: string().nullable(),
	receipt: unknown().nullable(),
	errorCode: string().nullable(),
	errorDetail: record(string(), unknown()).nullable(),
	writeEpoch: number().int(),
	attemptCount: number().int(),
	leaseExpiresAt: string().nullable(),
	runtimeGeneration: number().int(),
	cancelRequestedAt: string().nullable(),
	mutationStartedAt: string().nullable(),
	createdBy: string(),
	createdAt: string(),
	updatedAt: string(),
	completedAt: string().nullable(),
	expiresAt: string().nullable(),
	stagingCollectedAt: string().nullable()
}).meta({ id: "TransferOperation" });
var transferOperationResponseSchema = object({ operation: transferOperationSchema }).meta({ id: "TransferOperationResponse" });
var transferOperationListResponseSchema = object({
	items: array(transferOperationSchema),
	nextCursor: string().optional()
}).meta({ id: "TransferOperationListResponse" });
var transferMissingFileSchema = object({
	path: string(),
	bytes: number().int().min(0),
	sha256: string().regex(/^[0-9a-f]{64}$/)
}).meta({ id: "TransferMissingFile" });
var transferMissingFilesResponseSchema = object({
	items: array(transferMissingFileSchema),
	nextCursor: string().optional()
}).meta({ id: "TransferMissingFilesResponse" });
var transferImportCreateResponseSchema = object({
	operation: transferOperationSchema,
	created: boolean(),
	missing: transferMissingFilesResponseSchema
}).meta({ id: "TransferImportCreateResponse" });
var transferImportStatusResponseSchema = object({
	operation: transferOperationSchema,
	files: object({
		declared: number().int().min(0),
		verified: number().int().min(0)
	})
}).meta({ id: "TransferImportStatusResponse" });
var transferFileUploadResponseSchema = object({
	path: string(),
	bytes: number().int().min(0),
	alreadyVerified: boolean(),
	remaining: number().int().min(0)
}).meta({ id: "TransferFileUploadResponse" });
var transferImportAnalyzeResponseSchema = object({
	operation: transferOperationSchema,
	plan: siteImportPlanSchema.optional(),
	planDigest: sha256DigestSchema.optional(),
	nextRequestInMs: number().int().min(0).nullable()
}).meta({ id: "TransferImportAnalyzeResponse" });
var transferImportPlanResponseSchema = object({
	plan: siteImportPlanSchema,
	planDigest: sha256DigestSchema
}).meta({ id: "TransferImportPlanResponse" });
var transferCapabilitiesSchema = object({
	formatVersions: array(string()),
	features: array(string()),
	optionalFeatures: array(string()),
	limits: object({
		manifestBytes: number().int(),
		recordLineBytes: number().int(),
		chunkBytes: number().int(),
		chunkRecords: number().int(),
		totalRecords: number().int(),
		totalFiles: number().int(),
		indexChunks: number().int(),
		jsonDepth: number().int(),
		maxBlobBytes: number().int()
	}),
	portableDomain: object({
		empty: boolean(),
		blockers: array(record(string(), string())),
		seededScaffold: array(record(string(), string()))
	})
}).meta({ id: "TransferCapabilities" });
var transferApprovalSchema = object({
	id: string(),
	status: _enum(APPROVAL_STATUSES),
	action: _enum(["export", "import"]),
	userId: string(),
	requestedByTokenId: string().nullable(),
	approvedBy: string().nullable(),
	operationId: string().nullable(),
	paramsDigest: sha256DigestSchema.nullable(),
	packageDigest: sha256DigestSchema.nullable(),
	planDigest: sha256DigestSchema.nullable(),
	expiresAt: string(),
	createdAt: string(),
	decidedAt: string().nullable(),
	consumedAt: string().nullable()
}).meta({ id: "TransferApproval" });
var transferApprovalResponseSchema = object({ approval: transferApprovalSchema }).meta({ id: "TransferApprovalResponse" });
var transferApprovalListResponseSchema = object({
	items: array(transferApprovalSchema),
	nextCursor: string().optional()
}).meta({ id: "TransferApprovalListResponse" });
var transferImportExecuteBody = object({
	packageDigest: sha256DigestSchema,
	planDigest: sha256DigestSchema
}).meta({ id: "TransferImportExecuteBody" });
var transferExportCreateBody = strictObject({ comments: boolean().optional().meta({ description: "Include comments and reactions (default true)" }) }).meta({ id: "TransferExportCreateBody" });
var transferExportCreateResponseSchema = object({
	operation: transferOperationSchema,
	created: boolean()
}).meta({ id: "TransferExportCreateResponse" });
var transferAdvanceResponseSchema = object({
	operation: transferOperationSchema,
	nextRequestInMs: number().int().min(0).nullable()
}).meta({ id: "TransferAdvanceResponse" });
var transferImportReceiptSchema = object({
	operationId: string(),
	packageDigest: sha256DigestSchema,
	planDigest: sha256DigestSchema,
	targetSiteId: string(),
	originSiteId: string(),
	formatVersion: string(),
	importerEmDashVersion: string(),
	completedAt: string(),
	logicalDigest: sha256DigestSchema,
	counts: record(string(), number().int().min(0)),
	warnings: array(object({
		code: string(),
		message: string()
	})),
	verification: literal("verified"),
	receiptDigest: sha256DigestSchema.meta({ description: "Digest of the canonical JSON of every other receipt field" })
}).meta({ id: "TransferImportReceipt" });
var transferImportReceiptResponseSchema = object({ receipt: transferImportReceiptSchema }).meta({ id: "TransferImportReceiptResponse" });
export { transferOperationListResponseSchema as _, transferCapabilitiesSchema as a, transferFileUploadResponseSchema as c, transferImportCreateResponseSchema as d, transferImportExecuteBody as f, transferMissingFilesResponseSchema as g, transferImportStatusResponseSchema as h, transferApprovalResponseSchema as i, transferImportAnalyzeBody as l, transferImportReceiptResponseSchema as m, transferApprovalListQuery as n, transferExportCreateBody as o, transferImportPlanResponseSchema as p, transferApprovalListResponseSchema as r, transferExportCreateResponseSchema as s, transferAdvanceResponseSchema as t, transferImportAnalyzeResponseSchema as u, transferOperationResponseSchema as v, transferPaginationQuery as y };
