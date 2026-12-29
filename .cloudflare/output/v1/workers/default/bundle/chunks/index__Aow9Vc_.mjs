globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { n as getConfiguredOrigin } from "./site-origin_bUPFBCB4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { a as invalidateSiteSettingsCache, c as setSiteSettings } from "./settings_DgZQMRUJ.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { S as setupBody } from "./rooms-C29MERC6_izmjOvlx.mjs";
import { r as validateSeed } from "./validate-bwo3Tu4o_2ybCyMNs.mjs";
import { i as applySeedWithinBudget, t as SeedValidationError } from "./apply-DzOFdINY_uRhEWjKx.mjs";
import { n as loadSeedMediaBasePath, r as loadSeedMediaFiles, t as loadSeed } from "./load-BWjE1BlD_BT4827GU.mjs";
import { t as getAuthMode } from "./mode-BBBazBDw_DqWsH15S.mjs";
// node_modules/emdash/dist/astro/routes/api/setup/index.mjs
var setup_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
/**
* What one setup request may spend on the seed before the rest continues in
* the next request. Cloudflare Workers Free allows 1,000 calls to D1, KV and R2
* and 50 external fetches per request. A `$media` download takes at least three
* fetches (two DNS-over-HTTPS lookups in `ssrfSafeFetch`, then the file) and
* three more per redirect. The margin covers a redirect per download, the entry
* that crosses the budget with its images, the phases after content and the
* object-cache writes at the end.
*/
var SEED_BUDGET_PER_REQUEST = {
	queries: 500,
	mediaDownloads: 5
};
var POST = async ({ request, url, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		try {
			const setupComplete = await new OptionsRepository(emdash.db).get("emdash:setup_complete");
			if (setupComplete === true || setupComplete === "true") return apiError("ALREADY_CONFIGURED", "Setup has already been completed", 409);
		} catch {}
		const configuredSiteUrl = getConfiguredOrigin(emdash.config);
		url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname;
		const onCloudflareWorkers = typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent.includes("Cloudflare-Workers");
		let requestOrigin;
		if (onCloudflareWorkers) requestOrigin = `https://${url.hostname}`;
		const siteUrl = configuredSiteUrl ?? requestOrigin;
		if (!siteUrl) return apiError("SITE_URL_REQUIRED", "Set siteUrl or EMDASH_SITE_URL before running production setup", 500);
		const body = await parseBody(request, setupBody);
		if (isParseError(body)) return body;
		const seed = await loadSeed();
		const mediaBasePath = await loadSeedMediaBasePath();
		const mediaFiles = await loadSeedMediaFiles();
		seed.settings = {
			...seed.settings,
			title: body.title,
			tagline: body.tagline
		};
		const validation = validateSeed(seed, { validateContent: false });
		if (!validation.valid) return apiError("INVALID_SEED", `Invalid seed file: ${validation.errors.join(", ")}`, 400);
		let seeded;
		try {
			seeded = await applySeedWithinBudget(emdash.db, seed, {
				includeContent: body.includeContent,
				onConflict: "skip",
				mediaBasePath,
				mediaFiles,
				storage: emdash.storage ?? void 0
			}, SEED_BUDGET_PER_REQUEST);
		} catch (error) {
			if (error instanceof SeedValidationError) return apiError("INVALID_SEED", error.message, 400);
			return handleError(error, "Failed to apply seed", "SEED_ERROR");
		}
		const { result, complete: seedComplete, progress: seedProgress } = seeded;
		if (seedComplete) await setSiteSettings({
			title: body.title,
			tagline: body.tagline
		}, emdash.db);
		const useExternalAuth = getAuthMode(emdash.config).type === "external";
		try {
			const options = new OptionsRepository(emdash.db);
			await options.setIfAbsent("emdash:site_url", siteUrl);
			if (await options.setIfAbsent("site:staging", true)) invalidateSiteSettingsCache();
			if (seedComplete) if (useExternalAuth) {
				await options.set("emdash:setup_complete", true);
				await options.set("emdash:site_title", body.title);
				if (body.tagline) await options.set("emdash:site_tagline", body.tagline);
			} else await options.set("emdash:setup_state", {
				step: "site_complete",
				title: body.title,
				tagline: body.tagline
			});
		} catch (error) {
			console.error("Failed to save setup state:", error);
		}
		if (!seedComplete) return apiSuccess({
			success: true,
			setupComplete: false,
			seedComplete: false,
			seedProgress,
			result
		});
		return apiSuccess({
			success: true,
			setupComplete: useExternalAuth,
			seedComplete: true,
			result
		});
	} catch (error) {
		return handleError(error, "Setup failed", "SETUP_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/setup/index@_@mjs
var page = () => setup_exports;
export { page };
