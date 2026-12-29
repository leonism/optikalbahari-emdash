globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as ErrorCode } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { i as generateBackupJson, n as archiveNameForDate } from "./backup-_v7yRRmL_BUg6Lmjc.mjs";
// node_modules/emdash/dist/astro/routes/api/settings/backups/export.mjs
var export_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "backups:manage");
	if (denied) return denied;
	try {
		const json = await generateBackupJson(emdash.db);
		return new Response(json, {
			status: 200,
			headers: {
				"Content-Type": "application/json",
				"Content-Disposition": `attachment; filename="${archiveNameForDate(/* @__PURE__ */ new Date())}"`,
				"Cache-Control": "private, no-store",
				"X-Content-Type-Options": "nosniff"
			}
		});
	} catch (error) {
		return handleError(error, "Failed to generate backup", ErrorCode.BACKUP_EXPORT_ERROR);
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/settings/backups/export@_@mjs
var page = () => export_exports;
export { page };
