globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as SsrfError } from "./validate-DcBphqcV_BdOplGqV.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { o as importProbeBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { l as probeUrl } from "./registry-es6HvFjK_CMmVC6H4.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/import/probe.mjs
var probe_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { user } = locals;
	const denied = requirePerm(user, "import:execute");
	if (denied) return denied;
	try {
		const body = await parseBody(request, importProbeBody);
		if (isParseError(body)) return body;
		return apiSuccess({
			success: true,
			result: await probeUrl(body.url)
		});
	} catch (error) {
		if (error instanceof SsrfError) return apiError("SSRF_BLOCKED", error.message, 400);
		return handleError(error, "Failed to probe URL", "PROBE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/import/probe@_@mjs
var page = () => probe_exports;
export { page };
