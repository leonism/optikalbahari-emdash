globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getRegistryConfigInput } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { n as apiSuccess, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { c as handleMarketplaceUpdateCheck } from "./marketplace-N3JqXqm6_BYGveeDz.mjs";
import { i as handleRegistryUpdateCheck } from "./registry-DKd6JHle_DwyUpTad.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/updates.mjs
var updates_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:read");
	if (denied) return denied;
	const [marketplace, registry] = await Promise.all([handleMarketplaceUpdateCheck(emdash.db, emdash.config.marketplace).catch((err) => {
		console.warn("[plugins/updates] marketplace check threw:", err);
		return null;
	}), handleRegistryUpdateCheck(emdash.db, getRegistryConfigInput(emdash.config.registry)).catch((err) => {
		console.warn("[plugins/updates] registry check threw:", err);
		return null;
	})]);
	if (marketplace && !marketplace.success) console.warn(`[plugins/updates] marketplace check failed: ${marketplace.error.code} ${marketplace.error.message}`);
	if (registry && !registry.success) console.warn(`[plugins/updates] registry check failed: ${registry.error.code} ${registry.error.message}`);
	const items = [];
	if (marketplace?.success) items.push(...marketplace.data.items);
	if (registry?.success) items.push(...registry.data.items);
	return apiSuccess({ items });
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/updates@_@mjs
var page = () => updates_exports;
export { page };
