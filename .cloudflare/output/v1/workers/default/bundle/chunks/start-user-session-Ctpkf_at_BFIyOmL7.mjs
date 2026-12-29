globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/start-user-session-Ctpkf_at.mjs
/**
* Sign a user in on the request's Astro session, under a new session id.
*
* `session.set()` alone keeps the id named by the request's session cookie
* whenever that id is live in the store, so whoever already holds that id
* would share the signed-in session. `regenerate()` issues a new id and
* removes the old one from the store.
*/
async function startUserSession(db, session, userId) {
	await db.updateTable("users").set({ last_login_at: (/* @__PURE__ */ new Date()).toISOString() }).where("id", "=", userId).execute();
	await session.regenerate();
	session.set("user", { id: userId });
}
export { startUserSession as t };
