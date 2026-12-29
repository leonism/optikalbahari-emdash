globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as getI18nConfig } from "./config_DV0ghPXI.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { p as handleImportAnalyze, t as analysisTargetContext } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
import { l as transferImportAnalyzeBody } from "./transfer-CnYlE7GS_Be40dIHs.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/analyze.mjs
var prerender = false;
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:analyze");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	const body = await parseOptionalBody(request, transferImportAnalyzeBody, {});
	if (isParseError(body)) return body;
	return unwrapResult(await handleImportAnalyze(emdash.db, emdash.storage, {
		operationId: params.id ?? "",
		decisions: body.decisions,
		target: analysisTargetContext({
			i18n: getI18nConfig(),
			maxUploadSize: emdash.config.maxUploadSize
		})
	}));
};
export { POST, prerender };
