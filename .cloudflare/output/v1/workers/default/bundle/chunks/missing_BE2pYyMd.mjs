globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { b as handleImportMissing } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
import { y as transferPaginationQuery } from "./transfer-CnYlE7GS_Be40dIHs.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/missing.mjs
var prerender = false;
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:analyze");
	if (scopeDenied) return scopeDenied;
	const query = parseQuery(url, transferPaginationQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleImportMissing(emdash.db, params.id ?? "", query));
};
export { GET, prerender };
