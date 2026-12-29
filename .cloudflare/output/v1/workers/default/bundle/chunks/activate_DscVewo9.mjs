globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { o as handleBlockTypeVersionActivate } from "./block-types-CWaLTTm2_DZDnf-Q3.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { r as activateBlockTypeVersionBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/schema/block-types/_slug_/versions/_version_/activate.mjs
var activate_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const version = Number(params.version);
	if (!Number.isInteger(version) || version < 1) return apiError("INVALID_INPUT", "Block type version must be a positive integer", 400);
	const body = await parseBody(request, activateBlockTypeVersionBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleBlockTypeVersionActivate(emdash.db, params.slug, version, body.expectedFingerprint));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/schema/block-types/_slug_/versions/_version_/activate@_@mjs
var page = () => activate_exports;
export { page };
