globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getRegistryConfigInput } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { n as VERSION } from "./version_DxCr1z_C.mjs";
import { n as apiSuccess } from "./error-Cg2g6bA0_MsZasuB-.mjs";
// node_modules/emdash/dist/astro/routes/api/health.mjs
var health_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = ({ locals }) => {
	const response = apiSuccess({
		product: "emdash",
		version: VERSION,
		registry: Boolean(getRegistryConfigInput(locals.emdash?.config.registry))
	});
	response.headers.set("Access-Control-Allow-Origin", "*");
	return response;
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/health@_@mjs
var page = () => health_exports;
export { page };
