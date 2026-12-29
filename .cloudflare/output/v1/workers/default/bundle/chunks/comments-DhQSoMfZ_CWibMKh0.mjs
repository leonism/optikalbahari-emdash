globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, S as number, d as any, f as array, g as email, k as string, l as _enum, p as boolean } from "./schemas_BUx4pITq.mjs";
import { n as number$1 } from "./coerce_B3WW5mbA.mjs";
// node_modules/emdash/dist/comments-DhQSoMfZ.mjs
var createCommentBody = object({
	authorName: string().min(1).max(100),
	authorEmail: email().max(254),
	body: string().min(1).max(5e3),
	parentId: string().optional(),
	website_url: string().optional(),
	turnstileToken: string().max(2048).optional()
}).meta({ id: "CreateCommentBody" });
var createReactionBody = object({
	commentId: string().min(1),
	reaction: string().min(1).max(20).default("like"),
	website_url: string().optional()
}).meta({ id: "CreateReactionBody" });
var commentStatusBody = object({ status: _enum([
	"approved",
	"pending",
	"spam",
	"trash"
]) }).meta({ id: "CommentStatusBody" });
var commentBulkBody = object({
	ids: array(string().min(1)).min(1).max(100),
	action: _enum([
		"approve",
		"spam",
		"trash",
		"delete"
	])
}).meta({ id: "CommentBulkBody" });
var commentListQuery = object({
	status: _enum([
		"pending",
		"approved",
		"spam",
		"trash"
	]).optional(),
	collection: string().optional(),
	search: string().optional(),
	limit: number$1().int().min(1).max(100).optional().default(50),
	cursor: string().max(2048).optional()
}).meta({ id: "CommentListQuery" });
var commentStatusValues = _enum([
	"pending",
	"approved",
	"spam",
	"trash"
]);
/**
* Public-facing comment (no email/IP).
*
* `replies` is recursive in practice (each reply can have replies), but we
* model it as a single level here to avoid circular type inference issues
* with tsgo. OpenAPI consumers should treat replies as the same shape.
*/
var publicCommentSchema = object({
	id: string(),
	authorName: string(),
	isRegisteredUser: boolean(),
	body: string(),
	parentId: string().nullable(),
	createdAt: string(),
	replies: array(any()).optional()
}).meta({ id: "PublicComment" });
/** Admin comment with full details */
var commentSchema = object({
	id: string(),
	collection: string(),
	contentId: string(),
	authorName: string(),
	authorEmail: string(),
	body: string(),
	status: commentStatusValues,
	parentId: string().nullable(),
	ipHash: string().nullable(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "Comment" });
var publicCommentListResponseSchema = object({
	items: array(publicCommentSchema),
	nextCursor: string().optional(),
	total: number().int()
}).meta({ id: "PublicCommentListResponse" });
var adminCommentListResponseSchema = object({
	items: array(commentSchema),
	nextCursor: string().optional()
}).meta({ id: "AdminCommentListResponse" });
var commentCountsResponseSchema = object({
	pending: number().int(),
	approved: number().int(),
	spam: number().int(),
	trash: number().int()
}).meta({ id: "CommentCountsResponse" });
var commentBulkResponseSchema = object({ affected: number().int() }).meta({ id: "CommentBulkResponse" });
export { commentListQuery as a, createCommentBody as c, commentCountsResponseSchema as i, createReactionBody as l, commentBulkBody as n, commentSchema as o, commentBulkResponseSchema as r, commentStatusBody as s, adminCommentListResponseSchema as t, publicCommentListResponseSchema as u };
