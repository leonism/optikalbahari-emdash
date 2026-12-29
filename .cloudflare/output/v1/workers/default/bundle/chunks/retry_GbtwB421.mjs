globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as handleMediaUsageCollectionDeletionRetry } from "./media-usage-work-BKtgcIxH_BozeGhxx.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { I as mediaUsageCollectionDeletionRetryBody } from "./media-DC4rZIC2_BP-R2Chx.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/media-usage/collection-deletions/retry.mjs
var retry_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	if (!locals.emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(locals.user, "schema:manage");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "admin");
	if (scopeDenied) return scopeDenied;
	const body = await parseBody(request, mediaUsageCollectionDeletionRetryBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleMediaUsageCollectionDeletionRetry(locals.emdash.db, body));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/media-usage/collection-deletions/retry@_@mjs
var page = () => retry_exports;
export { page };
