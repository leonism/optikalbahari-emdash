globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { a as requireAnyPerm } from "./authorize_BQGU7YzA.mjs";
import { i as handleApprovalList } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
import { n as transferApprovalListQuery } from "./transfer-CnYlE7GS_Be40dIHs.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/approvals/index.mjs
var prerender = false;
var GET = async ({ url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireAnyPerm(user, ["transfer:export", "transfer:import"]);
	if (denied) return denied;
	if (locals.tokenScopes !== void 0) return apiError("FORBIDDEN", "Transfer approvals require a signed-in session", 403);
	const query = parseQuery(url, transferApprovalListQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleApprovalList(emdash.db, query));
};
export { GET, prerender };
