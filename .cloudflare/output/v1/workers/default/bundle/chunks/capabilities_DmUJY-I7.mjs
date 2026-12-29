globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as getI18nConfig } from "./config_DV0ghPXI.mjs";
import { i as unwrapResult, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { a as requireAnyPerm } from "./authorize_BQGU7YzA.mjs";
import { t as requireAnyScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
import { r as TRANSFER_SCOPES } from "./passkey_DgeaDMq_.mjs";
import { C as handleTransferCapabilities, t as analysisTargetContext } from "./transfer-BiKgqd7z_DkG8g3lB.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/capabilities.mjs
var prerender = false;
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireAnyPerm(user, ["transfer:export", "transfer:import"]);
	if (denied) return denied;
	const scopeDenied = requireAnyScope(locals, TRANSFER_SCOPES);
	if (scopeDenied) return scopeDenied;
	const target = analysisTargetContext({
		i18n: getI18nConfig(),
		maxUploadSize: emdash.config.maxUploadSize
	});
	return unwrapResult(await handleTransferCapabilities(emdash.db, target));
};
export { GET, prerender };
