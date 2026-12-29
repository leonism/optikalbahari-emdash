globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/limits-p0G_EfGa.mjs
/** Co-editing timings and limits. */
var MB = 1048576;
var MINUTE = 6e4;
/** Largest update a client can send, encoded. */
var MAX_UPDATE_BYTES = MB;
/** Largest recovery revision, as stored data. Under D1's 2,000,000-byte row limit. */
var MAX_RECOVERY_BYTES = 19e5;
/** Appended updates past this are compacted. Also the size of each stored part. */
var COMPACTION_BYTES = MB;
/** Stored room state lasts this long after the last store or closed connection. */
var ROOM_STATE_LIFETIME_MS = 60 * MINUTE;
export { ROOM_STATE_LIFETIME_MS as i, MAX_RECOVERY_BYTES as n, MAX_UPDATE_BYTES as r, COMPACTION_BYTES as t };
