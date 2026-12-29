globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/_...path_.mjs
var ____path__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	HEAD: () => HEAD,
	POST: () => POST,
	PUT: () => PUT,
	prerender: () => false
});
var TRANSFER_ROUTES = [
	{
		pattern: /^capabilities$/,
		params: [],
		load: () => import("./capabilities_DmUJY-I7.mjs")
	},
	{
		pattern: /^approvals$/,
		params: [],
		load: () => import("./approvals_D-n3gUzz.mjs")
	},
	{
		pattern: /^approvals\/([^/]+)\/approve$/,
		params: ["id"],
		load: () => import("./approve_CuGMzjOK.mjs")
	},
	{
		pattern: /^approvals\/([^/]+)\/deny$/,
		params: ["id"],
		load: () => import("./deny_COx4J9gi.mjs")
	},
	{
		pattern: /^exports$/,
		params: [],
		load: () => import("./exports_DOYipxvQ.mjs")
	},
	{
		pattern: /^exports\/([^/]+)$/,
		params: ["id"],
		load: () => import("./_id__CTuP15P-.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/advance$/,
		params: ["id"],
		load: () => import("./advance_nwAGMV_u.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/manifest$/,
		params: ["id"],
		load: () => import("./manifest_DjLtOsMU.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/archive$/,
		params: ["id"],
		load: () => import("./archive_DZqeT__S.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/files\/(.+)$/,
		params: ["id", "path"],
		load: () => import("./_...path__CACig85C.mjs")
	},
	{
		pattern: /^imports$/,
		params: [],
		load: () => import("./imports_DLfzHABq.mjs")
	},
	{
		pattern: /^imports\/([^/]+)$/,
		params: ["id"],
		load: () => import("./_id__DUHl7gqn.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/missing$/,
		params: ["id"],
		load: () => import("./missing_BE2pYyMd.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/files\/(.+)$/,
		params: ["id", "path"],
		load: () => import("./_...path__C8DlLcC5.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/analyze$/,
		params: ["id"],
		load: () => import("./analyze_vIQOXO2g.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/plan$/,
		params: ["id"],
		load: () => import("./plan_DId83XNM.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/cancel$/,
		params: ["id"],
		load: () => import("./cancel_h3SijF-g.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/abandon$/,
		params: ["id"],
		load: () => import("./abandon_DB_QdQ7O.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/execute$/,
		params: ["id"],
		load: () => import("./execute_LcBdIhrO.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/advance$/,
		params: ["id"],
		load: () => import("./advance_CWr3bhOx.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/receipt$/,
		params: ["id"],
		load: () => import("./receipt_DJKvNBBo.mjs")
	}
];
function isRouteMethod(method) {
	return method === "GET" || method === "HEAD" || method === "POST" || method === "PUT" || method === "DELETE";
}
var handleRequest = async (context) => {
	const path = context.params.path ?? "";
	for (const route of TRANSFER_ROUTES) {
		const match = route.pattern.exec(path);
		if (!match) continue;
		const params = {};
		route.params.forEach((name, index) => {
			params[name] = match[index + 1] ?? "";
		});
		const module = await route.load();
		const method = context.request.method.toUpperCase();
		const handler = isRouteMethod(method) ? module[method] : void 0;
		if (!handler) return apiError("METHOD_NOT_ALLOWED", "Method not allowed", 405);
		return handler(new Proxy(context, { get: (target, property) => property === "params" ? params : Reflect.get(target, property, target) }));
	}
	return apiError("NOT_FOUND", "Not found", 404);
};
var GET = handleRequest;
var HEAD = handleRequest;
var POST = handleRequest;
var PUT = handleRequest;
var DELETE = handleRequest;
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/transfer/_...path_@_@mjs
var page = () => ____path__exports;
export { page };
