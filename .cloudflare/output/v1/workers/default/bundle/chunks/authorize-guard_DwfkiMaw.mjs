globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as APPROVE_GUARD_SCRIPT } from "./oauth-approve-guard-U_Pd29cr_SRjV2NHZ.mjs";
// node_modules/emdash/dist/astro/routes/api/oauth/authorize-guard.mjs
var authorize_guard_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = () => new Response(APPROVE_GUARD_SCRIPT, { headers: {
	"Content-Type": "text/javascript; charset=utf-8",
	"X-Content-Type-Options": "nosniff",
	"Cache-Control": "public, max-age=31536000, immutable"
} });
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/oauth/authorize-guard@_@mjs
var page = () => authorize_guard_exports;
export { page };
