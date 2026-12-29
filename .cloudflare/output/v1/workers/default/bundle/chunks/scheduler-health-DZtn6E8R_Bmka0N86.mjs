globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
// node_modules/emdash/dist/scheduler-health-DZtn6E8R.mjs
var SCHEDULER_HEARTBEAT_OPTION = "system:scheduler:last_completed_at";
var SCHEDULER_HEARTBEAT_MIN_INTERVAL_MS = 12e4;
var SCHEDULER_STALE_AFTER_MS = 3e5;
async function recordSchedulerHeartbeat(db, completedAt = /* @__PURE__ */ new Date()) {
	const value = completedAt.toISOString();
	const minimumPreviousValue = (/* @__PURE__ */ new Date(completedAt.getTime() - SCHEDULER_HEARTBEAT_MIN_INTERVAL_MS)).toISOString();
	const serializedValue = JSON.stringify(value);
	const serializedMinimumPreviousValue = JSON.stringify(minimumPreviousValue);
	const revision = crypto.randomUUID();
	await db.insertInto("options").values({
		name: SCHEDULER_HEARTBEAT_OPTION,
		value: serializedValue,
		revision
	}).onConflict((oc) => oc.column("name").doUpdateSet({
		value: serializedValue,
		revision
	}).where("options.value", "<=", serializedMinimumPreviousValue)).execute();
}
async function recordSchedulerHeartbeatSafely(db, completedAt = /* @__PURE__ */ new Date()) {
	try {
		await recordSchedulerHeartbeat(db, completedAt);
	} catch (error) {
		console.error("[scheduler] Failed to record heartbeat:", error);
	}
}
async function getSchedulerHealth(db, now = /* @__PURE__ */ new Date()) {
	const lastCompletedAt = await new OptionsRepository(db).get(SCHEDULER_HEARTBEAT_OPTION);
	const lastCompletedAtMs = lastCompletedAt ? Date.parse(lastCompletedAt) : NaN;
	if (!lastCompletedAt || Number.isNaN(lastCompletedAtMs)) return {
		status: "unknown",
		lastCompletedAt: null
	};
	return {
		status: now.getTime() - lastCompletedAtMs > SCHEDULER_STALE_AFTER_MS ? "stale" : "healthy",
		lastCompletedAt
	};
}
export { recordSchedulerHeartbeatSafely as n, getSchedulerHealth as t };
