globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/setup-state-BMkNi6_m.mjs
/**
* Per-isolate knowledge that setup has finished.
*
* Set and cleared by checks that already read the setup flag and the user
* count, so knowing it costs no query. Once set, the setup-only routes stay
* closed until one of those checks finds setup incomplete again, for example
* after the users table is emptied.
*
* Stored on globalThis behind a Symbol key so it is shared when the bundler
* duplicates this module across SSR chunks.
*/
var SETUP_COMPLETE_KEY = Symbol.for("emdash:setup-complete");
var store = globalThis;
/**
* Setup routes that do nothing once setup has finished. `setup/status` is
* not listed: the admin's setup screen calls it to learn that setup is done.
*/
var SETUP_ONLY_ROUTES = /* @__PURE__ */ new Set([
	"/_emdash/api/setup",
	"/_emdash/api/setup/admin",
	"/_emdash/api/setup/admin/verify"
]);
function isSetupKnownComplete() {
	return store[SETUP_COMPLETE_KEY] === true;
}
function markSetupComplete() {
	store[SETUP_COMPLETE_KEY] = true;
}
function clearSetupComplete() {
	store[SETUP_COMPLETE_KEY] = false;
}
/** `pathname` has the base path removed. */
function isSetupOnlyRoute(pathname) {
	const normalized = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
	return SETUP_ONLY_ROUTES.has(normalized);
}
export { markSetupComplete as i, isSetupKnownComplete as n, isSetupOnlyRoute as r, clearSetupComplete as t };
