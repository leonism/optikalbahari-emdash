globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/setup-nonce-DQEHklmt.mjs
/** Cookie carrying the setup-admin session nonce. */
var SETUP_NONCE_COOKIE = {
	name: "emdash_setup_nonce",
	sameSite: "strict",
	unprefixedPath: "/_emdash/"
};
/**
* Cookie max-age in seconds. One hour is plenty of time to complete
* a passkey registration; if the user lingers longer the admin step
* can simply be retried.
*/
var SETUP_NONCE_MAX_AGE_SECONDS = 3600;
export { SETUP_NONCE_MAX_AGE_SECONDS as n, SETUP_NONCE_COOKIE as t };
