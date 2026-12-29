globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as sql } from "./dist_B-Est-AP.mjs";
import { t as LockingSqliteAdapter } from "./migration-lock_NDggtINf.mjs";
import { t as D1Dialect } from "./dist_CWNg6MMH.mjs";
import { env } from "cloudflare:workers";
import { i as kyselyLogOption } from "./instrumentation_Cn9mKGOq.mjs";
import { a as Kysely } from "./kysely_obM_DQ66.mjs";
// node_modules/emdash/dist/errors-BJaCti1e.mjs
/** A configuration failure whose message is safe to return from the API. */
var EmDashConfigurationError = class extends Error {
	constructor(message, code, cause) {
		super(message);
		this.code = code;
		this.cause = cause;
		this.name = "EmDashConfigurationError";
	}
};
// node_modules/@emdash-cms/cloudflare/dist/d1-introspector-DodJMbYx.mjs
var DEFAULT_MIGRATION_TABLE = "kysely_migration";
var DEFAULT_MIGRATION_LOCK_TABLE = "kysely_migration_lock";
var SPLIT_PARENS_PATTERN = /[(),]/;
var WHITESPACE_PATTERN = /\s+/;
var QUOTES_PATTERN = /["`]/g;
var D1Introspector = class {
	#db;
	constructor(db) {
		this.#db = db;
	}
	async getSchemas() {
		return [];
	}
	async getTables(options = {}) {
		let query = this.#db.selectFrom("sqlite_master").where("type", "in", ["table", "view"]).where("name", "not like", "sqlite_%").where("name", "not like", "_cf_%").select([
			"name",
			"sql",
			"type"
		]).orderBy("name");
		if (!options.withInternalKyselyTables) query = query.where("name", "!=", DEFAULT_MIGRATION_TABLE).where("name", "!=", DEFAULT_MIGRATION_LOCK_TABLE);
		const tables = await query.execute();
		const result = [];
		for (const table of tables) {
			const tableName = table.name;
			const tableType = table.type;
			const tableSql = table.sql;
			const columns = await sql`SELECT * FROM pragma_table_info('${sql.raw(tableName)}')`.execute(this.#db);
			let autoIncrementCol = tableSql?.split(SPLIT_PARENS_PATTERN)?.find((it) => it.toLowerCase().includes("autoincrement"))?.trimStart()?.split(WHITESPACE_PATTERN)?.[0]?.replace(QUOTES_PATTERN, "");
			if (!autoIncrementCol) {
				const pkCols = columns.rows.filter((r) => r.pk > 0);
				if (pkCols.length === 1 && pkCols[0].type.toLowerCase() === "integer") autoIncrementCol = pkCols[0].name;
			}
			result.push({
				name: tableName,
				isView: tableType === "view",
				isForeign: false,
				columns: columns.rows.map((col) => ({
					name: col.name,
					dataType: col.type,
					isNullable: !col.notnull,
					isAutoIncrementing: col.name === autoIncrementCol,
					hasDefaultValue: col.dflt_value != null,
					comment: void 0
				}))
			});
		}
		return result;
	}
};
// node_modules/@emdash-cms/cloudflare/dist/d1-dialect-Dv9Levv1.mjs
/**
* Terms D1 allows in one compound SELECT (`UNION ALL`, `INTERSECT`, `EXCEPT`).
* D1 sets SQLITE_LIMIT_COMPOUND_SELECT to 5 where SQLite's upstream default is
* 500; a sixth branch is rejected with "too many terms in compound SELECT".
* Measured against a live D1.
*/
var D1_COMPOUND_SELECT_LIMIT = 5;
/**
* Base adapter for every D1-backed dialect. Declares the compound-SELECT
* ceiling, which core reads off the adapter to split statements that would
* exceed it, and takes the migration lock in a database row, since D1 has no
* lock that separate Workers and CLI processes share. A dialect that overrides
* `createAdapter()` without extending this silently sends D1 compound SELECTs
* it rejects and lets concurrent migrations run into each other.
*/
var D1BaseAdapter = class extends LockingSqliteAdapter {
	compoundSelectLimit = D1_COMPOUND_SELECT_LIMIT;
	maxQueriesPerRequest = 1e3;
};
var D1Adapter = class extends D1BaseAdapter {
	constructor(database) {
		super();
		this.database = database;
	}
	async executeAtomicBatch(queries) {
		const statements = queries.map((query) => this.database.prepare(query.sql).bind(...query.parameters));
		return (await this.database.batch(statements)).map(mapD1Result$1);
	}
};
function mapD1Result$1(result) {
	if (result.error) throw new Error(result.error);
	return {
		rows: result.results ?? [],
		numAffectedRows: result.meta.changes > 0 ? BigInt(result.meta.changes) : void 0,
		insertId: result.meta.last_row_id === void 0 || result.meta.last_row_id === null ? void 0 : BigInt(result.meta.last_row_id)
	};
}
/**
* Adapter for the raw-binding (non-session) D1 dialect only.
*
* The stock SqliteAdapter reports `supportsMultipleConnections: false`, which
* makes Kysely's RuntimeDriver serialize every query behind a ConnectionMutex
* (acquire → execute → release). On Workers a request canceled mid-query
* leaves the pending I/O promise unsettled, so `releaseLock()` never runs and
* every later `obtainLock()` waits forever — a single canceled request then
* deadlocks the whole isolate (#2040).
*
* The mutex protects nothing on the raw binding: kysely-d1's D1Connection
* rejects transactions outright, releaseConnection is a no-op, and concurrent
* `prepare().all()` calls are independent subrequests. Reporting `true`
* removes the deadlock class with no read-your-writes implications — there is
* no session bookmark to protect on this path.
*
* This is deliberately a SEPARATE dialect (RawBindingD1Dialect) rather than a
* change to EmDashD1Dialect: the session-backed non-coalesce path in
* createRequestScopedDb also builds an EmDashD1Dialect, and there the mutex
* IS load-bearing. A D1DatabaseSession advances its bookmark per executed
* query; concurrent physical calls on one session could interleave the
* bookmark and persist a stale one at commit(), breaking read-your-writes.
* (The coalescing session path removes the mutex safely by adding its own
* single-in-flight op chain — see CoalescingD1Connection — but the plain
* session path has no such replacement, so it must keep the mutex.)
*/
var RawBindingD1Adapter = class extends D1Adapter {
	get supportsMultipleConnections() {
		return true;
	}
};
/**
* Custom D1 Dialect that uses our D1-compatible introspector
*
* The default kysely-d1 dialect uses SqliteIntrospector which does a
* cross-join with pragma_table_info() that D1 doesn't allow.
*/
var EmDashD1Dialect = class extends D1Dialect {
	database;
	constructor(config) {
		super(config);
		this.database = config.database;
	}
	createAdapter() {
		return new D1Adapter(this.database);
	}
	createIntrospector(db) {
		return new D1Introspector(db);
	}
};
/**
* Dialect for the raw-binding singleton (no D1 session). Identical to
* EmDashD1Dialect except it reports `supportsMultipleConnections: true` so
* Kysely skips the ConnectionMutex that turns one canceled request into an
* isolate-wide deadlock (#2040). Use ONLY for the raw binding — never for a
* session-backed Kysely (see RawBindingD1Adapter above).
*/
var RawBindingD1Dialect = class extends EmDashD1Dialect {
	createAdapter() {
		return new RawBindingD1Adapter(this.database);
	}
};
// node_modules/@emdash-cms/cloudflare/dist/db/d1.mjs
/**
* Statements safe to coalesce: plain SELECTs. Deliberately conservative —
* `WITH` is excluded because SQLite allows CTEs on writes
* (`WITH ... INSERT/UPDATE/DELETE`), and everything else (insert, update,
* delete, pragma, explain, ...) takes the direct path.
*/
var SELECT_PATTERN$1 = /^select\b/i;
/**
* Map a D1 result to a Kysely QueryResult. Mirrors kysely-d1's mapping
* exactly: rows from `results`, numAffectedRows from `meta.changes` as
* BigInt when > 0, insertId from `meta.last_row_id`.
*
* No `success` check: the D1Result type declares `success: true`, i.e. a
* returned result is always a success — D1 rejects the `.all()`/`.batch()`
* promise on failure, which the callers handle (the batch catch-fallback,
* and Kysely's own error path on the direct path).
*/
function mapD1Result(result) {
	if (result.error) throw new Error(result.error);
	const numAffectedRows = result.meta.changes > 0 ? BigInt(result.meta.changes) : void 0;
	return {
		insertId: result.meta.last_row_id === void 0 || result.meta.last_row_id === null ? void 0 : BigInt(result.meta.last_row_id),
		rows: result.results ?? [],
		numAffectedRows
	};
}
var CoalescingD1Connection = class CoalescingD1Connection {
	#database;
	#buffer = [];
	#flushScheduled = false;
	/**
	* Time by which the currently-scheduled flush must have run. If it hasn't
	* (its timer was dropped by a cancelled owner), the next caller reclaims
	* the flag and reschedules. See #scheduleFlush.
	*/
	#flushDeadline = 0;
	/**
	* How long a scheduled flush may go unfired before a later caller treats
	* it as stranded. Generous — a live setTimeout(0) fires within a turn —
	* so reclaim only ever trips on a genuinely dropped timer, never a slow one.
	*/
	static #FLUSH_RECLAIM_MS = 1e3;
	/**
	* Tail of a promise chain that serializes every physical call against the
	* shared D1DatabaseSession (direct-path statements and batch flushes
	* alike). See #enqueue.
	*/
	#opChain = Promise.resolve();
	constructor(database) {
		this.#database = database;
	}
	/**
	* Run `op` after all previously-enqueued session calls have settled, so
	* only one physical call is ever in flight against the shared
	* D1DatabaseSession at a time.
	*
	* The plain SqliteAdapter reports `supportsMultipleConnections: false`,
	* which makes Kysely serialize every query behind a connection mutex. We
	* override that to `true` so same-turn SELECTs can reach the buffer
	* together — but that also removes the mutex for writes and direct-path
	* statements. D1 sessions are sequentially consistent and advance a
	* bookmark per executed query; overlapping calls on one session could
	* interleave that bookmark and persist a stale one at commit(), breaking
	* read-your-writes. This chain restores the single-in-flight invariant
	* for physical calls while still letting SELECTs coalesce into one batch.
	*
	* A failed op must not break the chain, so the stored tail swallows the
	* outcome; the returned promise still rejects for the caller.
	*/
	#enqueue(op) {
		const run = this.#opChain.then(op, op);
		this.#opChain = run.then(() => void 0, () => void 0);
		return run;
	}
	async executeQuery(compiledQuery) {
		if (!SELECT_PATTERN$1.test(compiledQuery.sql.trim())) {
			const statement = this.#database.prepare(compiledQuery.sql).bind(...compiledQuery.parameters);
			return mapD1Result(await this.#enqueue(() => statement.all()));
		}
		const statement = this.#database.prepare(compiledQuery.sql).bind(...compiledQuery.parameters);
		return new Promise((resolve, reject) => {
			this.#buffer.push({
				statement,
				resolve,
				reject,
				sql: compiledQuery.sql
			});
			this.#scheduleFlush();
		});
	}
	/**
	* Schedule a flush of buffered SELECTs unless one is already pending.
	*
	* Cancellation-safe on workerd (#1927). A request cancelled after queueing
	* a query drops its pending timers, so if that request owned the scheduled
	* flush the timer would never fire — leaving `#flushScheduled` stuck `true`
	* and every later query awaiting a flush that never runs. Two defences:
	*
	* 1. The scheduled timer runs `setTimeout(0)` (macrotask — a microtask
	*    window would close before sibling queries issued in the same turn
	*    reach the connection, since Kysely awaits internally between
	*    acquiring the connection and executing each query).
	* 2. The flush flag is **reclaimable**: each schedule stamps a deadline,
	*    and if that deadline lapses with the flag still set (the timer was
	*    dropped by a cancelled owner), the next caller clears the stale flag
	*    and reschedules instead of queueing behind a dead timer. A live flush
	*    fires within a turn, well under the deadline, so reclaim only ever
	*    trips on a genuinely stranded flush.
	*/
	#scheduleFlush() {
		if (this.#flushScheduled) {
			this.#reclaimStrandedFlush();
			if (this.#flushScheduled) return;
		}
		this.#flushScheduled = true;
		this.#flushDeadline = Date.now() + CoalescingD1Connection.#FLUSH_RECLAIM_MS;
		setTimeout(() => {
			this.#flush();
		}, 0);
	}
	/**
	* If the pending flush is older than its deadline, its timer was dropped
	* by a cancelled owner — clear the flag so this caller reschedules rather
	* than queueing behind a flush that will never run.
	*/
	#reclaimStrandedFlush() {
		if (this.#flushScheduled && Date.now() > this.#flushDeadline) this.#flushScheduled = false;
	}
	async #flush() {
		this.#flushScheduled = false;
		const pending = this.#buffer.splice(0, this.#buffer.length);
		if (pending.length === 0) return;
		await this.#enqueue(async () => {
			const first = pending[0];
			if (pending.length === 1 && first) {
				try {
					first.resolve(mapD1Result(await first.statement.all()));
				} catch (error) {
					first.reject(error);
				}
				return;
			}
			let results;
			try {
				results = await this.#database.batch(pending.map((p) => p.statement));
			} catch {
				for (const p of pending) try {
					p.resolve(mapD1Result(await p.statement.all()));
				} catch (error) {
					p.reject(error);
				}
				return;
			}
			for (let i = 0; i < pending.length; i++) {
				const entry = pending[i];
				if (!entry) continue;
				const result = results[i];
				if (result) try {
					entry.resolve(mapD1Result(result));
				} catch (error) {
					entry.reject(error);
				}
				else entry.reject(/* @__PURE__ */ new Error(`D1 batch() returned no result for statement ${i}: ${entry.sql}`));
			}
		});
	}
	async *streamQuery() {
		throw new Error("D1 Driver does not support streaming");
	}
};
var CoalescingD1Driver = class {
	#connection;
	constructor(database) {
		this.#connection = new CoalescingD1Connection(database);
	}
	async init() {}
	async acquireConnection() {
		return this.#connection;
	}
	async beginTransaction() {
		throw new Error("Transactions are not supported");
	}
	async commitTransaction() {
		throw new Error("Transactions are not supported");
	}
	async rollbackTransaction() {
		throw new Error("Transactions are not supported");
	}
	async releaseConnection() {}
	async destroy() {}
};
/**
* SqliteAdapter reports `supportsMultipleConnections: false`, which makes
* Kysely's RuntimeDriver serialize every query behind a connection mutex
* (acquire → execute → release). Under that mutex a second query never
* reaches the connection until the first resolves, so nothing would ever
* coalesce. Our shared connection is explicitly safe for concurrent
* `executeQuery` calls — that is the whole point — so report `true`.
* Transactions are rejected by the driver regardless.
*/
var CoalescingD1Adapter = class extends D1Adapter {
	get supportsMultipleConnections() {
		return true;
	}
};
/**
* D1 dialect that coalesces same-turn SELECTs into a single `batch()` round
* trip. Keeps EmDash's D1-compatible introspector.
*/
var CoalescingD1Dialect = class extends EmDashD1Dialect {
	#database;
	constructor(config) {
		super(config);
		this.#database = config.database;
	}
	createAdapter() {
		return new CoalescingD1Adapter(this.#database);
	}
	createDriver() {
		return new CoalescingD1Driver(this.#database);
	}
};
/**
* Hang guard for D1 Sessions API databases.
*
* With the `global_fetch_strictly_public` compatibility flag set, the
* internal request the D1 Sessions API makes to route queries to read
* replicas is silently blocked by the runtime's fetch-isolation policy:
* every query issued through `withSession()` hangs until the Worker is
* killed, with no error logged (`outcome: "canceled"`, empty exceptions).
* See https://github.com/emdash-cms/emdash/issues/1273.
*
* The guard races session queries against a timeout while the session
* transport's health is unknown (i.e. until the first query settles in this
* isolate). On a hang it:
*
* - latches the isolate as "broken" and logs one descriptive error,
* - transparently re-executes plain SELECTs on the direct (non-session)
*   binding — reads are idempotent, so a late completion of the hung call
*   is harmless,
* - rejects anything else with a descriptive error rather than silently
*   re-running a write that might still complete.
*
* Once latched, `createRequestScopedDb` skips sessions entirely for the
* rest of the isolate's life, so only requests already holding a session
* db pay the timeout. Once a query settles (success or SQL error — either
* proves the transport round-trips), the guard steps aside and queries
* pass through with zero overhead.
*/
/**
* How long a session query may stay unsettled before the guard declares the
* session transport broken. D1 queries normally settle in tens of
* milliseconds; five seconds is far beyond any healthy p99 while still an
* order of magnitude quicker than waiting for the Worker to be killed.
* Only queries issued while health is still "unknown" are raced at all.
*/
var SESSION_HANG_TIMEOUT_MS = 5e3;
/**
* Statements safe to re-execute after a timeout: plain SELECTs. Same
* conservative pattern as the coalescing driver — `WITH` is excluded
* because SQLite allows CTEs on writes.
*/
var SELECT_PATTERN = /^select\b/i;
/**
* Race a promise against a timeout. Rejections propagate to the caller;
* the timer is always cleared so it can't keep the isolate alive.
*/
async function raceTimeout(promise, ms) {
	let timer;
	try {
		return await Promise.race([promise.then((value) => ({
			timedOut: false,
			value
		})), new Promise((resolve) => {
			timer = setTimeout(resolve, ms, { timedOut: true });
		})]);
	} finally {
		clearTimeout(timer);
	}
}
/**
* Create a guard. One instance per isolate (stored on globalThis behind
* a Symbol.for key in d1.ts, since Vite may duplicate this module across
* SSR chunks); tests create their own with a short timeout.
*/
function createD1SessionGuard(timeoutMs = SESSION_HANG_TIMEOUT_MS) {
	let health = "unknown";
	const statementMeta = /* @__PURE__ */ new WeakMap();
	function markBroken() {
		if (health === "broken") return;
		health = "broken";
		console.error(`[emdash] A D1 session query hung for ${timeoutMs}ms without settling. D1 read replica sessions appear to be broken in this environment — falling back to the direct D1 binding and disabling sessions for the rest of this isolate's life. Likely cause: the \`global_fetch_strictly_public\` compatibility flag blocks the D1 Sessions API (https://github.com/emdash-cms/emdash/issues/1273). Remove the flag or set \`d1({ session: "disabled" })\` to silence this.`);
	}
	function markHealthy() {
		if (health === "unknown") health = "healthy";
	}
	function rejectAbandonedWrite() {
		throw new Error(`D1 session query hung for ${timeoutMs}ms and was abandoned. Refusing to re-run a non-SELECT statement on the direct binding (the hung call might still complete, which would execute the write twice). Retry the request — D1 sessions are now disabled for this isolate.`);
	}
	/**
	* Execute `run` against the session statement, hang-guarded. On timeout,
	* SELECTs are re-executed on the fallback binding; anything else rejects.
	*/
	async function guardedExec(meta, fallback, run) {
		if (health === "healthy") return run(meta.statement);
		if (health === "broken") {
			if (!SELECT_PATTERN.test(meta.sql.trim())) rejectAbandonedWrite();
			return run(fallback.prepare(meta.sql).bind(...meta.params));
		}
		const sessionCall = run(meta.statement);
		let outcome;
		try {
			outcome = await raceTimeout(sessionCall, timeoutMs);
		} catch (error) {
			markHealthy();
			throw error;
		}
		if (!outcome.timedOut) {
			markHealthy();
			return outcome.value;
		}
		markBroken();
		sessionCall.catch(() => void 0);
		if (!SELECT_PATTERN.test(meta.sql.trim())) rejectAbandonedWrite();
		return run(fallback.prepare(meta.sql).bind(...meta.params));
	}
	function wrapStatement(meta, fallback) {
		const statement = {
			bind(...params) {
				return wrapStatement({
					statement: meta.statement.bind(...params),
					sql: meta.sql,
					params
				}, fallback);
			},
			all() {
				return guardedExec(meta, fallback, (statement) => statement.all());
			},
			raw(options) {
				return guardedExec(meta, fallback, (statement) => statement.raw(options));
			},
			first(colName) {
				return guardedExec(meta, fallback, (statement) => colName === void 0 ? statement.first() : statement.first(colName));
			},
			run() {
				return guardedExec(meta, fallback, (statement) => statement.run());
			}
		};
		statementMeta.set(statement, meta);
		return statement;
	}
	function wrap(session, fallback) {
		return {
			prepare(sql) {
				return wrapStatement({
					statement: session.prepare(sql),
					sql,
					params: []
				}, fallback);
			},
			async batch(statements) {
				const metas = statements.map((statement) => statementMeta.get(statement) ?? {
					statement,
					sql: "",
					params: []
				});
				function fallbackBatch() {
					if (!metas.every((meta) => SELECT_PATTERN.test(meta.sql.trim()))) throw new Error(`D1 session batch hung for ${timeoutMs}ms and was abandoned. Refusing to re-run it on the direct binding because it contains non-SELECT statements. Retry the request — D1 sessions are now disabled for this isolate.`);
					return fallback.batch(metas.map((meta) => fallback.prepare(meta.sql).bind(...meta.params)));
				}
				const sessionStatements = metas.map((meta) => meta.statement);
				if (health === "healthy") return session.batch(sessionStatements);
				if (health === "broken") return fallbackBatch();
				const sessionCall = session.batch(sessionStatements);
				let outcome;
				try {
					outcome = await raceTimeout(sessionCall, timeoutMs);
				} catch (error) {
					markHealthy();
					throw error;
				}
				if (!outcome.timedOut) {
					markHealthy();
					return outcome.value;
				}
				markBroken();
				sessionCall.catch(() => void 0);
				return fallbackBatch();
			}
		};
	}
	return {
		isBroken: () => health === "broken",
		wrap
	};
}
/**
* Cloudflare D1 runtime adapter - RUNTIME ENTRY
*
* Creates a Kysely dialect for D1 and, when read replication is enabled,
* a per-request Kysely bound to a D1 Sessions-API session.
*
* This module imports directly from cloudflare:workers to access the D1 binding.
* Do NOT import this at config time - use { d1 } from "@emdash-cms/cloudflare" instead.
*/
var DEFAULT_BOOKMARK_COOKIE = "__em_d1_bookmark";
var COLLECTION_SLUG_PATTERN = /^[a-z][a-z0-9_]*$/;
var STALE_DELETION_GUARD_PATTERN = /not null constraint failed:\s*_emdash_media_usage_collection_deletions\.collection_id/i;
/**
* One-shot guard so the "coalesce opted in but the binding can't do sessions
* at runtime" warning fires once per worker, not on every request.
*/
var warnedCoalesceNoRuntimeSession = false;
/**
* Isolate-wide hang guard for the D1 Sessions API. In environments where
* session queries silently never settle (e.g. the
* `global_fetch_strictly_public` compatibility flag blocking the Sessions
* API's internal routing request — see
* https://github.com/emdash-cms/emdash/issues/1273), this detects the hang
* on the first session query, falls back to the direct binding for that
* request, and disables sessions for the rest of the isolate's life instead
* of letting every request hang until the Worker is killed.
*
* Lives on globalThis behind a Symbol.for key (not module scope) because
* Vite can duplicate this module across SSR chunks — every duplicate must
* resolve the SAME guard, or one copy could keep racing broken sessions
* after another has latched (same pattern as the DO bookmark sinks in
* do-sql.ts and core's request-cache.ts).
*/
var SESSION_GUARD_KEY = Symbol.for("emdash:d1-session-guard");
function getSessionGuard() {
	const g = globalThis;
	let guard = g[SESSION_GUARD_KEY];
	if (!guard) {
		guard = createD1SessionGuard();
		g[SESSION_GUARD_KEY] = guard;
	}
	return guard;
}
/**
* D1 bookmarks are opaque, minted by Cloudflare. We don't validate the shape
* (a tighter regex risks rejecting a format change and silently degrading
* read-your-writes), but we do cap length and reject control characters so a
* malicious or corrupt cookie can't smuggle anything weird into `withSession`.
*/
var MAX_BOOKMARK_LENGTH = 1024;
function hasControlChars(value) {
	for (let i = 0; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (code < 32 || code === 127) return true;
	}
	return false;
}
/**
* Create a D1 dialect from config. Used for the singleton Kysely instance
* (no session — queries go through the raw binding).
*/
function createDialect$1(config) {
	const db = getBinding(config);
	if (!db) {
		const example = JSON.stringify({ d1_databases: [{
			binding: config.binding,
			database_name: "your-database-name",
			database_id: "your-database-id"
		}] }, null, 2);
		throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment. Check your wrangler.jsonc configuration:\n\n${example}`, "BINDING_NOT_FOUND");
	}
	if (config.coalesce && !isSessionEnabled(config)) console.warn("[emdash] d1({ coalesce: true }) has no effect without sessions — set session: \"auto\" (or \"primary-first\") to enable query coalescing.");
	return new RawBindingD1Dialect({ database: db });
}
/**
* Coalescing D1 dialect for the runtime's cold-start read phase, where the
* core runtime batches its init reads into one `batch()` round trip. When D1
* sessions are enabled, opens a bookmark-free session (`first-unconstrained`
* for `auto`, `first-primary` for `primary-first`) so cold-start reads can hit
* the nearest read replica instead of always routing to the primary via the
* raw binding. Under `auto`, a cold isolate can load init state (plugin status,
* hook selections, setup flags) from a lagging replica for the lifetime of the
* isolate; use `primary-first` when init state must come from the primary. Each
* call returns a fresh dialect; this must never back the long-lived singleton,
* whose coalescing buffer would be shared across requests.
*/
function createCoalescingDialect$1(config) {
	const db = getBinding(config);
	if (!db) throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment.`, "BINDING_NOT_FOUND");
	if (isSessionEnabled(config) && typeof db.withSession === "function") {
		const sessionGuard = getSessionGuard();
		if (!sessionGuard.isBroken()) {
			const constraint = config.session === "primary-first" ? "first-primary" : "first-unconstrained";
			const session = db.withSession(constraint);
			return new CoalescingD1Dialect({ database: sessionGuard.wrap(session, db) });
		}
	}
	return new CoalescingD1Dialect({ database: db });
}
async function executeCollectionDeletionGuard(config, input) {
	assertCollectionDeletionInput(input);
	const binding = getBinding(config);
	if (!binding) throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment.`, "BINDING_NOT_FOUND");
	return input.action === "fence" ? executeFenceBatch(binding, input) : executeDropBatch(binding, input);
}
async function executeFenceBatch(binding, input) {
	const tableName = `ec_${input.collectionSlug}`;
	const contentPredicate = input.forceDelete ? "" : `AND NOT EXISTS (SELECT 1 FROM "${tableName}" WHERE deleted_at IS NULL LIMIT 1)`;
	const update = binding.prepare(`
			UPDATE _emdash_media_usage_index_status
			SET capture_state = 'deleting',
				updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
			WHERE adapter_id = 'content-media'
				AND scope_type = 'collection'
				AND scope_key = ?
				AND collection_id = ?
				AND capture_state = 'active'
				AND EXISTS (
					SELECT 1 FROM _emdash_collections
					WHERE id = ? AND slug = ?
				)
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions
					WHERE collection_id = ?
						AND collection_slug = ?
						AND state = 'leased'
						AND phase = 'fence'
						AND lease_token = ?
						AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
				)
				${contentPredicate}
			RETURNING collection_id
		`).bind(input.collectionSlug, input.collectionId, input.collectionId, input.collectionSlug, input.collectionId, input.collectionSlug, input.leaseToken);
	const diagnostic = binding.prepare(`
			SELECT CASE
				WHEN EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions
					WHERE collection_id = ?
						AND collection_slug = ?
						AND state = 'leased'
						AND phase = 'fence'
						AND lease_token = ?
						AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
				)
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_index_status
					WHERE adapter_id = 'content-media'
						AND scope_type = 'collection'
						AND scope_key = ?
						AND collection_id = ?
						AND capture_state = 'active'
				)
				AND EXISTS (SELECT 1 FROM "${tableName}" WHERE deleted_at IS NULL LIMIT 1)
				THEN 'has_content'
				ELSE 'stale'
			END AS outcome
		`).bind(input.collectionId, input.collectionSlug, input.leaseToken, input.collectionSlug, input.collectionId);
	if (input.forceDelete) return (await update.all()).results.length > 0 ? { outcome: "fenced" } : { outcome: "stale" };
	const [updated, observed] = await binding.batch([update, diagnostic]);
	if (updated?.results.length) return { outcome: "fenced" };
	const diagnosticRow = observed?.results[0];
	return diagnosticRow && "outcome" in diagnosticRow && diagnosticRow.outcome === "has_content" ? { outcome: "has_content" } : { outcome: "stale" };
}
async function executeDropBatch(binding, input) {
	const contentTable = `ec_${input.collectionSlug}`;
	const ftsTable = `_emdash_fts_${input.collectionSlug}`;
	const guardId = `__emdash_guard:${input.collectionId}:${input.leaseToken}`;
	const guardSlug = `__emdash_guard_slug:${input.collectionId}:${input.leaseToken}`;
	try {
		await binding.batch([
			binding.prepare(`
					INSERT INTO _emdash_media_usage_collection_deletions (
						collection_id, collection_slug, force_delete, state, phase,
						next_attempt_at, lease_token, lease_expires_at
					)
					VALUES (
						(
							SELECT ?
							FROM _emdash_media_usage_collection_deletions
							WHERE collection_id = ?
								AND collection_slug = ?
								AND state = 'leased'
								AND phase = 'table'
								AND lease_token = ?
								AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
						),
						?, 0, 'leased', 'table',
						strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), ?,
						strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '+1 minute')
					)
				`).bind(guardId, input.collectionId, input.collectionSlug, input.leaseToken, guardSlug, input.leaseToken),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_insert"`),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_update"`),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_delete"`),
			binding.prepare(`DROP TABLE IF EXISTS "${ftsTable}"`),
			binding.prepare(`DROP TABLE IF EXISTS "${contentTable}"`),
			binding.prepare("DELETE FROM _emdash_media_usage_collection_deletions WHERE collection_id = ? AND collection_slug = ?").bind(guardId, guardSlug)
		]);
	} catch (error) {
		if (STALE_DELETION_GUARD_PATTERN.test(deepErrorMessage(error))) return { outcome: "stale" };
		throw error;
	}
	return { outcome: "dropped" };
}
function assertCollectionDeletionInput(input) {
	if (!input.collectionId || !input.leaseToken) throw new Error("Collection deletion guard requires a collection ID and lease token");
	if (!COLLECTION_SLUG_PATTERN.test(input.collectionSlug) || input.collectionSlug.length > 63) throw new Error("Collection deletion guard requires a valid collection slug");
}
function deepErrorMessage(error) {
	if (error instanceof Error) return error.cause ? `${error.message}: ${deepErrorMessage(error.cause)}` : error.message;
	return String(error);
}
/**
* Create a per-request session-backed Kysely, or null when D1 sessions are
* disabled or the binding is missing. Core middleware calls this once per
* request, stashes `db` in ALS for the duration of next(), then invokes
* `commit()` on the response path.
*/
function createRequestScopedDb(opts) {
	if (!isSessionEnabled(opts.config)) return null;
	const sessionGuard = getSessionGuard();
	if (sessionGuard.isBroken()) return null;
	const binding = getBinding(opts.config);
	if (!binding || typeof binding.withSession !== "function") {
		if (opts.config.coalesce && binding && !warnedCoalesceNoRuntimeSession) {
			warnedCoalesceNoRuntimeSession = true;
			console.warn("[emdash] d1({ coalesce: true }) has no effect: the D1 binding does not support sessions (withSession() is unavailable at runtime). Query coalescing requires D1 sessions.");
		}
		return null;
	}
	const cookieName = opts.config.bookmarkCookie ?? DEFAULT_BOOKMARK_COOKIE;
	let constraint = opts.config.session === "primary-first" ? "first-primary" : "first-unconstrained";
	if (opts.isWrite) constraint = "first-primary";
	else if (opts.isAuthenticated) {
		const bookmark = opts.cookies.get(cookieName)?.value;
		if (bookmark && bookmark.length > 0 && bookmark.length <= MAX_BOOKMARK_LENGTH && !hasControlChars(bookmark)) constraint = bookmark;
	}
	const session = binding.withSession(constraint);
	const sessionAsDatabase = sessionGuard.wrap(session, binding);
	return {
		db: new Kysely({
			dialect: opts.config.coalesce ? new CoalescingD1Dialect({ database: sessionAsDatabase }) : new EmDashD1Dialect({ database: sessionAsDatabase }),
			log: kyselyLogOption()
		}),
		commit() {
			if (!(opts.endedAuthenticated?.() ?? opts.isAuthenticated)) return;
			const newBookmark = session.getBookmark?.();
			if (!newBookmark) return;
			opts.cookies.set(cookieName, newBookmark, {
				path: "/",
				httpOnly: true,
				sameSite: "lax",
				secure: opts.url.protocol === "https:"
			});
		}
	};
}
function isSessionEnabled(config) {
	return !!config.session && config.session !== "disabled";
}
function getBinding(config) {
	return env[config.binding] ?? null;
}
// \0virtual:emdash/dialect
var createCoalescingDialect = createCoalescingDialect$1;
var createDialect = createDialect$1;
var dialectType = "sqlite";
export { executeCollectionDeletionGuard as a, createRequestScopedDb as i, createDialect as n, EmDashConfigurationError as o, dialectType as r, createCoalescingDialect as t };
