globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { C as object, N as url, f as array, k as string } from "./schemas_BUx4pITq.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { i as handleOAuthClientList, t as handleOAuthClientCreate } from "./oauth-clients-CPiHR3eQ_3ZniHFNR.mjs";
import "./dist_D1hTyQAw.mjs";
import { t as Role } from "./types-ndj-bYfi_DbRI2GJl.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/oauth-clients/index.mjs
var oauth_clients_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var createClientSchema = object({
	id: string().min(1, "Client ID is required").max(255, "Client ID must be at most 255 characters"),
	name: string().min(1, "Name is required").max(255, "Name must be at most 255 characters"),
	redirectUris: array(url("Each redirect URI must be a valid URL")).min(1, "At least one redirect URI is required"),
	scopes: array(string()).optional()
});
/**
* List all registered OAuth clients.
*/
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!user || user.role < Role.ADMIN) return apiError("FORBIDDEN", "Admin privileges required", 403);
	return unwrapResult(await handleOAuthClientList(emdash.db));
};
/**
* Register a new OAuth client.
*/
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!user || user.role < Role.ADMIN) return apiError("FORBIDDEN", "Admin privileges required", 403);
	try {
		const body = await parseBody(request, createClientSchema);
		if (isParseError(body)) return body;
		return unwrapResult(await handleOAuthClientCreate(emdash.db, body), 201);
	} catch (error) {
		return handleError(error, "Failed to create OAuth client", "CLIENT_CREATE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/oauth-clients/index@_@mjs
var page = () => oauth_clients_exports;
export { page };
