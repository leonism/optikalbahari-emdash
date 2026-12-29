globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as SqliteAdapter } from "./sqlite-adapter_B3KX6vUf.mjs";
// node_modules/emdash/dist/database/pg-migration-lock.mjs
/**
* Sentinel message thrown when another migrator holds the migration lock.
* `runMigrations` matches on it to route into the concurrent-migrator wait.
*/
var MIGRATION_LOCK_BUSY_MESSAGE = "EMDASH_MIGRATION_LOCK_BUSY";
// node_modules/emdash/dist/database/migration-lock.mjs
var MIGRATION_LOCK_TABLE = "_emdash_migrations_lock";
var RELEASE_ATTEMPTS = 3;
function migrationLockHeldMessage(heldSince) {
	return `The migration lock has been held since ${new Date(heldSince).toISOString()} (lock ${heldSince}). A migration may still be running; if none is, check the database and release the lock: https://docs.emdashcms.com/deployment/core-migrations/#release-a-stuck-migration-lock`;
}
/** When the lock was taken, as carried by the busy error of `LockingSqliteAdapter`. */
function busyLockHeldSince(error) {
	if (typeof error !== "object" || error === null) return void 0;
	const heldSince = Reflect.get(error, "heldSince");
	return typeof heldSince === "number" && heldSince > 0 ? heldSince : void 0;
}
/**
* SQLite adapter that takes the migration lock in a database row, for a
* database whose clients have no connection-level lock to share (D1).
*
* Kysely creates the lock table with a single row, but none of its adapters
* writes to it. The holder stores the time it took the lock in `is_locked`
* (0 means free) and clears the row only while it still holds that time. A
* lock whose holder never released it stays until `clearMigrationLock` runs or
* another run takes it over: the holder may still be migrating, or may have
* stopped partway through a migration.
*/
var LockingSqliteAdapter = class extends SqliteAdapter {
	#held = /* @__PURE__ */ new WeakMap();
	#takeOverFrom;
	/**
	* Make the next acquire take the lock from the holder that took it at
	* `heldSince` instead of waiting for a free lock. One conditional write
	* replaces the old holder's time with this run's, so the lock is never free
	* for another run to take. A lock freed in the meantime is taken as usual.
	*/
	takeOverMigrationLock(heldSince) {
		this.#takeOverFrom = heldSince;
	}
	async acquireMigrationLock(db, options) {
		const takeOverFrom = this.#takeOverFrom;
		this.#takeOverFrom = void 0;
		const heldSince = Date.now();
		const claim = db.updateTable(options.lockTable).set({ is_locked: heldSince }).where("id", "=", options.lockRowId);
		if ((await (takeOverFrom === void 0 ? claim.where("is_locked", "=", 0) : claim.where("is_locked", "in", [0, takeOverFrom])).executeTakeFirst()).numUpdatedRows !== 1n) {
			const row = await db.selectFrom(options.lockTable).select("is_locked").where("id", "=", options.lockRowId).executeTakeFirst().catch(() => void 0);
			throw Object.assign(new Error(MIGRATION_LOCK_BUSY_MESSAGE), { heldSince: Number(row?.is_locked ?? 0) });
		}
		this.#held.set(db, heldSince);
	}
	async releaseMigrationLock(db, options) {
		const heldSince = this.#held.get(db);
		if (heldSince === void 0) return;
		this.#held.delete(db);
		for (let attempt = 1;; attempt++) try {
			await db.updateTable(options.lockTable).set({ is_locked: 0 }).where("id", "=", options.lockRowId).where("is_locked", "=", heldSince).execute();
			return;
		} catch (error) {
			if (attempt === RELEASE_ATTEMPTS) throw error;
		}
	}
};
export { MIGRATION_LOCK_BUSY_MESSAGE as a, migrationLockHeldMessage as i, MIGRATION_LOCK_TABLE as n, busyLockHeldSince as r, LockingSqliteAdapter as t };
