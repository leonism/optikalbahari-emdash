globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as getI18nConfig } from "./config_DV0ghPXI.mjs";
// src/utils/locale.ts
/**
* The default locale from the site's Astro `i18n` config, if it names a
* language this runtime can format. Callers fall back to English when it's
* undefined.
*/
function getSiteLocale() {
	const locale = getI18nConfig()?.defaultLocale;
	if (!locale) return void 0;
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale)[0];
	} catch {
		return;
	}
}
var DATE_FORMATS_KEY = Symbol.for("emdash:template-blog:date-formats");
var g = globalThis;
var dateFormats = g[DATE_FORMATS_KEY] ??= /* @__PURE__ */ new Map();
/** Formats a date in the site's locale, or in US English without one. */
function formatDate(date, month) {
	if (Number.isNaN(date.getTime())) return "Invalid Date";
	const locale = getSiteLocale() ?? "en-US";
	const key = `${locale}:${month}`;
	let format = dateFormats.get(key);
	if (!format) {
		format = new Intl.DateTimeFormat(locale, {
			year: "numeric",
			month,
			day: "numeric"
		});
		dateFormats.set(key, format);
	}
	return format.format(date);
}
export { getSiteLocale as n, formatDate as t };
