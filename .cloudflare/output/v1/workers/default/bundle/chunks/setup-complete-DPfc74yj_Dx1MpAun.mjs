globalThis.process ??= {};
globalThis.process.env ??= {};
import { u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as UserRepository } from "./user-BEIx2Q0Y_DyqYlW5i.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
import "./dist_D1hTyQAw.mjs";
import { t as Role } from "./types-ndj-bYfi_DbRI2GJl.mjs";
// node_modules/emdash/dist/setup-complete-DPfc74yj.mjs
/**
* Shared setup completion logic.
*
* Called by OAuth callbacks and the passkey verify step when the first user
* is created during setup. Persists site title/tagline from setup state
* and marks setup as complete.
*/
var FIRST_ADMIN_LOCK_KEY = 0x45a7cc7c;
var FIRST_ADMIN_CLAIM_KEY = "firstAdminClaim";
/**
* Create the first admin only while the users table is empty.
*
* Returns null when a user already exists, including one created by a
* concurrent call after the caller's own zero-users check. On Postgres the
* insert runs under an advisory lock, because `NOT EXISTS` alone doesn't see
* another transaction's uncommitted row under READ COMMITTED.
*
* A `claim` is stored on the new row in the same statement, so a sign-in
* whose account link fails afterwards can still resume with
* `findClaimedFirstAdmin`.
*/
async function createFirstAdmin(db, input) {
	const admin = {
		id: ulid(),
		email: input.email.toLowerCase(),
		name: input.name,
		role: Role.ADMIN
	};
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const data = input.claim ? JSON.stringify({ [FIRST_ADMIN_CLAIM_KEY]: {
		provider: input.claim.provider,
		providerAccountId: input.claim.providerAccountId
	} }) : null;
	const insert = async (executor) => sql`
			INSERT INTO users (id, email, name, avatar_url, role, email_verified, data, created_at, updated_at)
			SELECT ${admin.id}, ${admin.email}, ${admin.name}, ${input.avatarUrl ?? null},
				CAST(${admin.role} AS integer), CAST(${input.emailVerified ? 1 : 0} AS integer), ${data},
				${now}, ${now}
			WHERE NOT EXISTS (SELECT 1 FROM users)
			RETURNING id
		`.execute(executor);
	return (isPostgres(db) ? await db.transaction().execute(async (trx) => {
		await sql`SELECT pg_advisory_xact_lock(${FIRST_ADMIN_LOCK_KEY})`.execute(trx);
		return insert(trx);
	}) : await insert(db)).rows.length > 0 ? admin : null;
}
function readClaimData(data) {
	if (!data) return null;
	try {
		const parsed = JSON.parse(data);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
/**
* Return the id of the first admin when it is the only user and still
* carries an unlinked claim for this sign-in account, otherwise null.
*/
async function findClaimedFirstAdmin(db, claim) {
	const users = await db.selectFrom("users").select(["id", "data"]).limit(2).execute();
	if (users.length !== 1) return null;
	const [user] = users;
	const stored = readClaimData(user.data)?.[FIRST_ADMIN_CLAIM_KEY];
	if (!stored || typeof stored !== "object") return null;
	const { provider, providerAccountId } = stored;
	return provider === claim.provider && providerAccountId === claim.providerAccountId ? user.id : null;
}
/** Remove the first-admin claim once its sign-in account is linked. */
async function clearFirstAdminClaim(db, userId) {
	await new UserRepository(db).removeDataKey(userId, FIRST_ADMIN_CLAIM_KEY);
}
/**
* Finalize setup after the first admin user is created.
*
* Reads the setup_state option (written by the setup wizard's step 1),
* persists site_title and site_tagline, then marks setup complete.
*
* Safe to call multiple times — checks setup_complete first and no-ops
* if already done.
*/
async function finalizeSetup(db) {
	const options = new OptionsRepository(db);
	const setupComplete = await options.get("emdash:setup_complete");
	if (setupComplete === true || setupComplete === "true") return;
	const setupState = await options.get("emdash:setup_state");
	if (setupState?.title && typeof setupState.title === "string") await options.set("emdash:site_title", setupState.title);
	if (setupState?.tagline && typeof setupState.tagline === "string") await options.set("emdash:site_tagline", setupState.tagline);
	await options.set("emdash:setup_complete", true);
	await options.delete("emdash:setup_state");
}
export { findClaimedFirstAdmin as i, createFirstAdmin as n, finalizeSetup as r, clearFirstAdminClaim as t };
