globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { a as siteUrlSettingOrigin, i as resolveSiteOrigin, n as getConfiguredOrigin, r as getSiteOrigin } from "./site-origin_bUPFBCB4.mjs";
// node_modules/emdash/dist/site-url-enes-MbI.mjs
/** The stored `site:url` and setup origin. Skips the read when an origin is configured. */
async function loadStoredSiteOrigins(db, config) {
	if (getConfiguredOrigin(config)) return {};
	const stored = await new OptionsRepository(db).getMany(["site:url", "emdash:site_url"]);
	return {
		siteUrlSetting: stored.get("site:url"),
		setupUrl: stored.get("emdash:site_url")
	};
}
/** The known site origin including the origin recorded during setup, read from the database. */
async function loadSiteOrigin(db, config) {
	return resolveSiteOrigin({
		config,
		...await loadStoredSiteOrigins(db, config)
	});
}
/**
* The origin chosen for the site: the configured origin, then the **Site URL**.
* Never the origin recorded during setup, which may be an address the site
* has since moved away from.
*/
async function getChosenSiteOrigin(db, config) {
	return getConfiguredOrigin(config) ?? siteUrlSettingOrigin(await new OptionsRepository(db).get("site:url"));
}
/** The admin base URL (`<origin>/_emdash`) for outbound links such as emails. */
async function getSiteBaseUrl(db, request, config) {
	const stored = await loadStoredSiteOrigins(db, config);
	return `${getSiteOrigin(new URL(request.url), config, stored)}/_emdash`;
}
export { getSiteBaseUrl as n, loadSiteOrigin as r, getChosenSiteOrigin as t };
