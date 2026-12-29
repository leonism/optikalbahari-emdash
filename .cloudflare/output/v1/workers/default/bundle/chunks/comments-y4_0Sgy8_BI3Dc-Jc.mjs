globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as isMissingTableError } from "./db-errors-DFMn-g6o_Dx4FaWCY.mjs";
import { T as validateIdentifier, w as IdentifierError } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { a as InvalidCursorError } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { t as CommentRepository } from "./comment-B11i2N1Z_B8h_ha_e.mjs";
import { n as clientNetwork } from "./rate-limit-C3O_T9Zv_hwKS10-j.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
// node_modules/emdash/dist/comments-y4_0Sgy8.mjs
/**
* Comment handlers — business logic for comment API routes.
*
* Standalone functions that return ApiResult<T>. Routes are thin wrappers.
*/
/** SQL condition on an `ec_*` row: the entry is published and not in the trash. */
var publicEntryCondition = sql`status = 'published' AND deleted_at IS NULL`;
/** `publicEntryCondition` for one entry, as an `EXISTS` to fold into a comment query. */
function publishedEntryExists(collection, contentId) {
	validateIdentifier(collection, "collection");
	return sql`EXISTS (
		SELECT 1 FROM ${sql.ref(`ec_${collection}`)}
		WHERE id = ${contentId} AND ${publicEntryCondition}
	)`;
}
/** True for errors raised because the collection name has no content table. */
function isUnknownCollectionError(error) {
	return error instanceof IdentifierError || isMissingTableError(error);
}
async function handleCommentList(db, collection, contentId, options = {}) {
	try {
		const { rows } = await sql`
			SELECT
				(SELECT COUNT(*) FROM _emdash_comments
					WHERE collection = ${collection} AND content_id = ${contentId} AND status = 'approved'
				) AS total,
				CASE WHEN ${publishedEntryExists(collection, contentId)} THEN 1 ELSE 0 END AS visible
		`.execute(db);
		if (Number(rows[0]?.visible ?? 0) !== 1) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: "Content not found"
			}
		};
		const total = Number(rows[0]?.total ?? 0);
		const repo = new CommentRepository(db);
		let publicItems;
		let nextCursor;
		if (options.threaded) {
			const result = await repo.findByContent(collection, contentId, {
				status: "approved",
				limit: 500
			});
			publicItems = CommentRepository.assembleThreads(result.items).map((c) => CommentRepository.toPublicComment(c));
		} else {
			const result = await repo.findByContent(collection, contentId, {
				status: "approved",
				limit: options.limit,
				cursor: options.cursor
			});
			publicItems = result.items.map((c) => CommentRepository.toPublicComment(c));
			nextCursor = result.nextCursor;
		}
		return {
			success: true,
			data: {
				items: publicItems,
				nextCursor,
				total
			}
		};
	} catch (error) {
		if (error instanceof InvalidCursorError) return {
			success: false,
			error: {
				code: "INVALID_CURSOR",
				message: error.message
			}
		};
		if (isUnknownCollectionError(error)) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: "Content not found"
			}
		};
		console.error("Comment list error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_LIST_ERROR",
				message: "Failed to list comments"
			}
		};
	}
}
async function handleCommentInbox(db, options = {}) {
	try {
		const repo = new CommentRepository(db);
		const status = options.status ?? "pending";
		const result = await repo.findByStatus(status, {
			collection: options.collection,
			search: options.search,
			limit: options.limit,
			cursor: options.cursor
		});
		return {
			success: true,
			data: {
				items: result.items,
				nextCursor: result.nextCursor
			}
		};
	} catch (error) {
		if (error instanceof InvalidCursorError) return {
			success: false,
			error: {
				code: "INVALID_CURSOR",
				message: error.message
			}
		};
		console.error("Comment inbox error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_INBOX_ERROR",
				message: "Failed to list comments"
			}
		};
	}
}
async function handleCommentCounts(db) {
	try {
		return {
			success: true,
			data: await new CommentRepository(db).countByStatus()
		};
	} catch (error) {
		console.error("Comment counts error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_COUNTS_ERROR",
				message: "Failed to get comment counts"
			}
		};
	}
}
async function handleCommentGet(db, id) {
	try {
		const comment = await new CommentRepository(db).findById(id);
		if (!comment) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Comment not found: ${id}`
			}
		};
		return {
			success: true,
			data: comment
		};
	} catch (error) {
		console.error("Comment get error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_GET_ERROR",
				message: "Failed to get comment"
			}
		};
	}
}
async function handleCommentDelete(db, id) {
	try {
		if (!await new CommentRepository(db).delete(id)) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Comment not found: ${id}`
			}
		};
		return {
			success: true,
			data: { deleted: true }
		};
	} catch (error) {
		console.error("Comment delete error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_DELETE_ERROR",
				message: "Failed to delete comment"
			}
		};
	}
}
async function handleCommentBulk(db, ids, action) {
	try {
		const repo = new CommentRepository(db);
		let affected;
		if (action === "delete") affected = await repo.bulkDelete(ids);
		else affected = await repo.bulkUpdateStatus(ids, {
			approve: "approved",
			spam: "spam",
			trash: "trash"
		}[action]);
		return {
			success: true,
			data: { affected }
		};
	} catch (error) {
		console.error("Comment bulk error:", error);
		return {
			success: false,
			error: {
				code: "COMMENT_BULK_ERROR",
				message: "Failed to perform bulk operation"
			}
		};
	}
}
/**
* Hash an IP address for storage (never store cleartext IPs).
*
* The hash keys the comment rate limit and reaction votes, so the address
* is reduced with `clientNetwork` first.
*
* Uses full SHA-256 with a site-specific salt to prevent rainbow-table
* recovery of IPs. The salt must be provided by the caller — typically
* via `resolveSecretsCached(db).ipSalt` from `#config/secrets.js`. The
* salt is generated and persisted on first need so it's stable across
* requests within a deployment but unique per install.
*/
async function hashIp(ip, salt) {
	const data = `ip:${salt}:${clientNetwork(ip)}`;
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data));
	return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}
export { handleCommentInbox as a, isUnknownCollectionError as c, handleCommentGet as i, publicEntryCondition as l, handleCommentCounts as n, handleCommentList as o, handleCommentDelete as r, hashIp as s, handleCommentBulk as t, publishedEntryExists as u };
