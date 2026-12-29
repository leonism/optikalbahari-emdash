globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { C as object, S as number, p as boolean } from "./schemas_BUx4pITq.mjs";
import { t as ErrorCode } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { a as getBackupSettings, s as listBackupArchives, u as updateBackupSettings } from "./backup-_v7yRRmL_BUg6Lmjc.mjs";
// node_modules/emdash/dist/astro/routes/api/settings/backups/index.mjs
var backups_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	PUT: () => PUT,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "backups:manage");
	if (denied) return denied;
	try {
		const settings = await getBackupSettings(emdash.db);
		let archives = [];
		const storageAvailable = !!emdash.storage;
		if (emdash.storage) {
			const listed = await listBackupArchives(emdash.storage);
			if (listed.success) archives = listed.data;
		}
		return apiSuccess({
			settings,
			archives,
			storageAvailable
		});
	} catch (error) {
		return handleError(error, "Failed to load backup settings", ErrorCode.BACKUP_SETTINGS_READ_ERROR);
	}
};
var settingsBody = object({
	enabled: boolean(),
	retention: number().int().min(1).max(30)
});
var PUT = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "backups:manage");
	if (denied) return denied;
	const body = await parseBody(request, settingsBody);
	if (isParseError(body)) return body;
	return unwrapResult(await updateBackupSettings(emdash.db, body));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/settings/backups/index@_@mjs
var page = () => backups_exports;
export { page };
