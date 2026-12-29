globalThis.process ??= {};
globalThis.process.env ??= {};
import { T as validateIdentifier, c as executeAtomicBatchIfSupported, u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { l as decodeCursor, n as ContentMutationConflictError, u as encodeCursor } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { o as monotonicFactory } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/editorial-threads-BUV34fhI.mjs
/**
* Threads and comments are ordered by `(created_at, id)`. Monotonic IDs keep
* rows that one process writes in the same millisecond in the order it wrote
* them. Rows from different processes or isolates have no such order. The
* factory lives on `globalThis` because Vite can load this module more than
* once, and each copy would start its own sequence.
*/
var ULID_KEY = Symbol.for("emdash:editorial-thread-ulid");
function ulid$1() {
	const store = globalThis;
	store[ULID_KEY] ??= monotonicFactory();
	return store[ULID_KEY]();
}
function parseAnchor(raw) {
	return JSON.parse(raw);
}
function toHead(row) {
	return {
		id: row.id,
		collection: row.collection,
		entryId: row.entry_id,
		anchor: parseAnchor(row.anchor),
		anchorState: row.anchor_state === "orphaned" ? "orphaned" : "attached",
		status: row.status === "resolved" ? "resolved" : "open",
		createdBy: row.created_by,
		resolvedBy: row.resolved_by,
		resolvedAt: row.resolved_at,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function person(id, name, avatarUrl) {
	if (!id || name === void 0) return null;
	return {
		id,
		name: name ?? null,
		avatarUrl: avatarUrl ?? null
	};
}
/**
* Editorial threads and their comments. Threads belong to one per-locale entry
* row and never touch the entry itself.
*/
var EditorialThreadRepository = class {
	constructor(db) {
		this.db = db;
	}
	/**
	* One page of an entry's threads, oldest first, each with its comments in
	* order. Threads, comments and the people on them come from one query.
	*/
	async listForEntry(collection, entryId, options) {
		let page = this.db.selectFrom("_emdash_editorial_threads").selectAll().where("collection", "=", collection).where("entry_id", "=", entryId);
		if (options.status) page = page.where("status", "=", options.status);
		if (options.cursor) {
			const { orderValue, id } = decodeCursor(options.cursor);
			page = page.where((eb) => eb.or([eb("created_at", ">", orderValue), eb.and([eb("created_at", "=", orderValue), eb("id", ">", id)])]));
		}
		const pageQuery = page.orderBy("created_at", "asc").orderBy("id", "asc").limit(options.limit + 1);
		const items = await this.withComments(pageQuery);
		if (items.length <= options.limit) return { items };
		items.length = options.limit;
		const last = items.at(-1);
		return {
			items,
			nextCursor: encodeCursor(last.createdAt, last.id)
		};
	}
	/** Thread with comments, or `null` when it doesn't exist. */
	async getThread(id) {
		const [thread] = await this.withComments(this.db.selectFrom("_emdash_editorial_threads").selectAll().where("id", "=", id));
		return thread ?? null;
	}
	/**
	* Joins each thread from `threadQuery` to its comments and the people on
	* them in one query, keeping `threadQuery`'s order.
	*/
	async withComments(threadQuery) {
		const rows = await this.db.selectFrom(threadQuery.as("t")).leftJoin("_emdash_editorial_comments as c", "c.thread_id", "t.id").leftJoin("users as ca", "ca.id", "c.author_id").leftJoin("users as ru", "ru.id", "t.resolved_by").select([
			"t.id",
			"t.collection",
			"t.entry_id",
			"t.anchor",
			"t.anchor_state",
			"t.status",
			"t.created_by",
			"t.resolved_by",
			"t.resolved_at",
			"t.created_at",
			"t.updated_at",
			"c.id as comment_id",
			"c.author_id as comment_author_id",
			"c.body as comment_body",
			"c.created_at as comment_created_at",
			"c.edited_at as comment_edited_at",
			"c.deleted_at as comment_deleted_at",
			"ca.id as comment_author_found",
			"ca.name as comment_author_name",
			"ca.avatar_url as comment_author_avatar",
			"ru.id as resolver_found",
			"ru.name as resolver_name",
			"ru.avatar_url as resolver_avatar"
		]).orderBy("t.created_at", "asc").orderBy("t.id", "asc").orderBy("c.created_at", "asc").orderBy("c.id", "asc").execute();
		const threads = /* @__PURE__ */ new Map();
		for (const row of rows) {
			let thread = threads.get(row.id);
			if (!thread) {
				thread = {
					...toHead(row),
					resolvedBy: row.resolver_found ? person(row.resolver_found, row.resolver_name, row.resolver_avatar) : null,
					comments: []
				};
				threads.set(row.id, thread);
			}
			if (row.comment_id) thread.comments.push({
				id: row.comment_id,
				threadId: row.id,
				author: row.comment_author_found ? person(row.comment_author_found, row.comment_author_name, row.comment_author_avatar) : null,
				body: row.comment_body ?? "",
				createdAt: row.comment_created_at ?? row.created_at,
				editedAt: row.comment_edited_at ?? null,
				deletedAt: row.comment_deleted_at ?? null
			});
		}
		return [...threads.values()];
	}
	async findThread(id) {
		const row = await this.db.selectFrom("_emdash_editorial_threads").selectAll().where("id", "=", id).executeTakeFirst();
		return row ? toHead(row) : null;
	}
	async findComment(id) {
		const row = await this.db.selectFrom("_emdash_editorial_comments").select([
			"id",
			"thread_id",
			"author_id",
			"body",
			"deleted_at"
		]).where("id", "=", id).executeTakeFirst();
		if (!row) return null;
		return {
			id: row.id,
			threadId: row.thread_id,
			authorId: row.author_id,
			body: row.body,
			deletedAt: row.deleted_at
		};
	}
	/** IDs of everyone who has written a live comment on the thread. */
	async listCommentAuthors(threadId) {
		return (await this.db.selectFrom("_emdash_editorial_comments").select("author_id").distinct().where("thread_id", "=", threadId).where("deleted_at", "is", null).where("author_id", "is not", null).execute()).flatMap((row) => row.author_id ? [row.author_id] : []);
	}
	/**
	* Creates a thread together with its first comment. Call it inside
	* `withTransaction`, so both rows commit together where the database has
	* transactions. On D1 they go in one batch.
	*/
	async createThread(input) {
		const threadId = ulid$1();
		const commentId = ulid$1();
		const insertThread = this.db.insertInto("_emdash_editorial_threads").values({
			id: threadId,
			collection: input.collection,
			entry_id: input.entryId,
			anchor: JSON.stringify(input.anchor),
			anchor_state: "attached",
			status: "open",
			created_by: input.createdBy,
			resolved_by: null,
			resolved_at: null,
			created_at: input.now,
			updated_at: input.now
		});
		const insertComment = this.db.insertInto("_emdash_editorial_comments").values({
			id: commentId,
			thread_id: threadId,
			author_id: input.createdBy,
			body: input.body,
			created_at: input.now,
			edited_at: null,
			deleted_at: null
		});
		if (!await executeAtomicBatchIfSupported(this.db, [insertThread, insertComment])) {
			await insertThread.execute();
			await insertComment.execute();
		}
		return {
			threadId,
			commentId
		};
	}
	/**
	* Adds a reply, reopening the thread if it was resolved. Call it inside
	* `withTransaction`, so the reply and the reopening commit together where
	* the database has transactions. On D1 they go in one batch.
	* Returns the reply's ID, or `null` when the thread no longer exists.
	*/
	async addComment(input) {
		const id = ulid$1();
		const insert = this.db.insertInto("_emdash_editorial_comments").columns([
			"id",
			"thread_id",
			"author_id",
			"body",
			"created_at",
			"edited_at",
			"deleted_at"
		]).expression((eb) => eb.selectFrom("_emdash_editorial_threads").select([
			eb.val(id).as("id"),
			eb.val(input.threadId).as("thread_id"),
			eb.val(input.authorId).as("author_id"),
			eb.val(input.body).as("body"),
			eb.val(input.now).as("created_at"),
			sql`NULL`.as("edited_at"),
			sql`NULL`.as("deleted_at")
		]).where("id", "=", input.threadId)).returning("id");
		const reopen = this.db.updateTable("_emdash_editorial_threads").set({
			status: "open",
			resolved_by: null,
			resolved_at: null,
			updated_at: input.now
		}).where("id", "=", input.threadId).where(({ exists, selectFrom }) => exists(selectFrom("_emdash_editorial_comments").select("id").where("id", "=", id)));
		const batched = await executeAtomicBatchIfSupported(this.db, [insert, reopen]);
		if (batched) return batched[0]?.rows.length === 1 ? id : null;
		if (!await this.lockThread(input.threadId)) return null;
		if ((await insert.execute()).length === 0) return null;
		await reopen.execute();
		return id;
	}
	/** Returns whether a live comment on the thread was edited. */
	async editComment(input) {
		if (!await this.lockThread(input.threadId)) return false;
		const edited = await this.db.updateTable("_emdash_editorial_comments").set({
			body: input.body,
			edited_at: input.now
		}).where("id", "=", input.commentId).where("thread_id", "=", input.threadId).where("deleted_at", "is", null).executeTakeFirst();
		if (Number(edited.numUpdatedRows) === 0) return false;
		await this.touch(input.threadId, input.now);
		return true;
	}
	/**
	* Clears the comment's body and marks it deleted. When no live comment
	* remains, the thread goes too. Returns whether the thread was deleted.
	* Call it inside `withTransaction`. On D1 the writes go in one batch.
	*/
	async deleteComment(input) {
		const tombstone = this.db.updateTable("_emdash_editorial_comments").set({
			body: "",
			deleted_at: input.now
		}).where("id", "=", input.commentId).where("thread_id", "=", input.threadId).where("deleted_at", "is", null).returning("id");
		const deleteThread = this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", input.threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_comments").select("id").where("thread_id", "=", input.threadId).where("deleted_at", "is", null)))).returning("id");
		const deleteOrphans = this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", input.threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_threads").select("id").where("id", "=", input.threadId))));
		const touch = this.db.updateTable("_emdash_editorial_threads").set({ updated_at: input.now }).where("id", "=", input.threadId).where(({ exists, selectFrom }) => exists(selectFrom("_emdash_editorial_comments").select("id").where("id", "=", input.commentId).where("deleted_at", "=", input.now)));
		const batched = await executeAtomicBatchIfSupported(this.db, [
			tombstone,
			deleteThread,
			deleteOrphans,
			touch
		]);
		if (batched) return batched[0]?.rows.length === 1 && batched[1]?.rows.length === 1;
		await this.lockThread(input.threadId);
		if ((await tombstone.execute()).length === 0) return false;
		if ((await deleteThread.execute()).length > 0) {
			await deleteOrphans.execute();
			return true;
		}
		await touch.execute();
		return false;
	}
	async setStatus(input) {
		const resolved = input.status === "resolved";
		await this.db.updateTable("_emdash_editorial_threads").set({
			status: input.status,
			resolved_by: resolved ? input.userId : null,
			resolved_at: resolved ? input.now : null,
			updated_at: input.now
		}).where("id", "=", input.threadId).execute();
	}
	/** The stored anchors of those of `threadIds` that are on the entry. */
	async findAnchors(collection, entryId, threadIds) {
		const anchors = /* @__PURE__ */ new Map();
		for (const batch of chunks([...new Set(threadIds)], 50)) {
			const rows = await this.db.selectFrom("_emdash_editorial_threads").select(["id", "anchor"]).where("collection", "=", collection).where("entry_id", "=", entryId).where("id", "in", batch).execute();
			for (const row of rows) anchors.set(row.id, parseAnchor(row.anchor));
		}
		return anchors;
	}
	/**
	* Stores new anchors for threads on one entry, while the entry is out of
	* the trash and still has `expected`'s `version` and `updatedAt`. Updates
	* naming a thread on another entry are ignored. Returns how many threads
	* changed. Throws `ContentMutationConflictError` once the entry no longer
	* matches. On D1 the check and every write run as one atomic batch; call it
	* inside `withTransaction` so that elsewhere a conflict rolls back the
	* anchors already stored.
	*/
	async updateAnchors(input) {
		validateIdentifier(input.collection, "collection type");
		const currentEntry = sql`
			SELECT 1 AS current FROM ${sql.ref(`ec_${input.collection}`)}
			WHERE id = ${input.entryId}
			AND deleted_at IS NULL
			AND version = ${input.expected.version}
			AND updated_at = ${input.expected.updatedAt}
		`;
		const writes = input.updates.map((update) => this.db.updateTable("_emdash_editorial_threads").set({
			anchor: JSON.stringify(update.anchor),
			anchor_state: update.anchorState,
			updated_at: input.now
		}).where("id", "=", update.threadId).where("collection", "=", input.collection).where("entry_id", "=", input.entryId).where(sql`EXISTS (${currentEntry})`).returning("id"));
		const batched = await executeAtomicBatchIfSupported(this.db, [currentEntry, ...writes]);
		if (batched) {
			if (batched[0]?.rows.length !== 1) throw new ContentMutationConflictError();
			return batched.slice(1).reduce((total, result) => total + result.rows.length, 0);
		}
		if (isPostgres(this.db)) {
			if ((await sql`${currentEntry} FOR UPDATE`.execute(this.db)).rows.length === 0) throw new ContentMutationConflictError();
		}
		let updated = 0;
		for (const write of writes) {
			const changed = (await write.execute()).length;
			if (changed === 0) {
				if ((await currentEntry.execute(this.db)).rows.length === 0) throw new ContentMutationConflictError();
			}
			updated += changed;
		}
		return updated;
	}
	async deleteThread(threadId) {
		await this.lockThread(threadId);
		await this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", threadId).execute();
		await this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", threadId).execute();
	}
	/**
	* Deletes the thread only while every live comment on it is by `authorId`.
	* Checking in the delete itself keeps a reply that lands meanwhile.
	* Returns whether the thread was deleted. Call it inside `withTransaction`.
	*/
	async deleteThreadIfOnlyAuthor(threadId, authorId) {
		await this.lockThread(threadId);
		const deleted = await this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_comments").select("id").where("thread_id", "=", threadId).where("deleted_at", "is", null).where((inner) => inner.or([inner("author_id", "is", null), inner("author_id", "!=", authorId)]))))).executeTakeFirst();
		if (Number(deleted.numDeletedRows ?? 0) === 0) return false;
		await this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", threadId).execute();
		return true;
	}
	async deleteForEntry(collection, entryId) {
		await this.deleteWhere(collection, entryId);
	}
	async deleteForCollection(collection) {
		await this.deleteWhere(collection);
	}
	async deleteWhere(collection, entryId) {
		let locked = this.db.updateTable("_emdash_editorial_threads").set((eb) => ({ updated_at: eb.ref("updated_at") })).where("collection", "=", collection);
		if (entryId !== void 0) locked = locked.where("entry_id", "=", entryId);
		await locked.execute();
		await this.db.deleteFrom("_emdash_editorial_comments").where((eb) => {
			let threads = eb.selectFrom("_emdash_editorial_threads").select("id").where("collection", "=", collection);
			if (entryId !== void 0) threads = threads.where("entry_id", "=", entryId);
			return eb("thread_id", "in", threads);
		}).execute();
		let threads = this.db.deleteFrom("_emdash_editorial_threads").where("collection", "=", collection);
		if (entryId !== void 0) threads = threads.where("entry_id", "=", entryId);
		await threads.execute();
	}
	/**
	* Takes the thread row's write lock, so concurrent transactions changing
	* one thread's comments run one after another and each sees the comments
	* the last one committed. SQLite already allows one writer at a time.
	* Returns whether the thread exists.
	*/
	async lockThread(threadId) {
		const locked = await this.db.updateTable("_emdash_editorial_threads").set((eb) => ({ updated_at: eb.ref("updated_at") })).where("id", "=", threadId).executeTakeFirst();
		return Number(locked.numUpdatedRows) > 0;
	}
	async touch(threadId, now) {
		await this.db.updateTable("_emdash_editorial_threads").set({ updated_at: now }).where("id", "=", threadId).execute();
	}
};
export { EditorialThreadRepository as t };
