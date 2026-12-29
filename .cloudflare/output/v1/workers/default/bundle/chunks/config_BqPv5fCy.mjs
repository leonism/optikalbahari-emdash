globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@emdash-cms/admin/dist/locales-B5dSSwi8.js
/**
* All locales that have (or should have) a PO catalog.
* First entry is the source/default locale.
*/
var LOCALES = [
	{
		code: "en",
		label: "English",
		enabled: true
	},
	{
		code: "ar",
		label: "العربية",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ar)
	},
	{
		code: "eu",
		label: "Euskara",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.eu)
	},
	{
		code: "bn",
		label: "বাংলা",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.bn)
	},
	{
		code: "ca",
		label: "Català",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ca)
	},
	{
		code: "zh-CN",
		label: "简体中文",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.zhCN)
	},
	{
		code: "zh-TW",
		label: "繁體中文",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.zhTW)
	},
	{
		code: "hr",
		label: "Hrvatski",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.hr)
	},
	{
		code: "cs",
		label: "Čeština",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.cs)
	},
	{
		code: "da",
		label: "Dansk",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.da)
	},
	{
		code: "nl",
		label: "Nederlands",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.nl)
	},
	{
		code: "en-GB",
		label: "English (UK)",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.enGB)
	},
	{
		code: "fa",
		label: "فارسی",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.faIR)
	},
	{
		code: "fi",
		label: "Suomi",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.fi)
	},
	{
		code: "fr",
		label: "Français",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.fr)
	},
	{
		code: "ka",
		label: "ქართული",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ka)
	},
	{
		code: "de",
		label: "Deutsch",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.de)
	},
	{
		code: "el",
		label: "Ελληνικά",
		enabled: false,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.el)
	},
	{
		code: "he",
		label: "עברית",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.he)
	},
	{
		code: "hi",
		label: "हिन्दी",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.hi)
	},
	{
		code: "hu",
		label: "Magyar",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.hu)
	},
	{
		code: "id",
		label: "Bahasa Indonesia",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.id)
	},
	{
		code: "it",
		label: "Italiano",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.it)
	},
	{
		code: "ja",
		label: "日本語",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ja)
	},
	{
		code: "ko",
		label: "한국어",
		enabled: false,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ko)
	},
	{
		code: "lt",
		label: "Lietuvių",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.lt)
	},
	{
		code: "nb",
		label: "Norsk bokmål",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.nb)
	},
	{
		code: "pl",
		label: "Polski",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.pl)
	},
	{
		code: "pt-BR",
		label: "Português (Brasil)",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ptBR)
	},
	{
		code: "pt-PT",
		label: "Português (Portugal)",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.pt)
	},
	{
		code: "ru",
		label: "Русский",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.ru)
	},
	{
		code: "sr-Latn",
		label: "Srpski",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.srLatn)
	},
	{
		code: "es-419",
		label: "Español (Latinoamérica)",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.es)
	},
	{
		code: "es-ES",
		label: "Español (España)",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.es)
	},
	{
		code: "sv",
		label: "Svenska",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.sv)
	},
	{
		code: "th",
		label: "ไทย",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.th)
	},
	{
		code: "tr",
		label: "Türkçe",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.tr)
	},
	{
		code: "uk",
		label: "Українська",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.uk)
	},
	{
		code: "vi",
		label: "Tiếng Việt",
		enabled: true,
		dateLocale: () => import("./_emdash-empty-date-locale_BFXR3Krq.mjs").then((m) => m.vi)
	},
	{
		code: "pseudo",
		label: "Pseudo",
		enabled: false
	}
];
/** The source locale (first entry). */
var SOURCE_LOCALE = LOCALES[0];
LOCALES.map((l) => l.code);
LOCALES.slice(1);
// node_modules/@emdash-cms/admin/dist/locales/config.js
/**
* Locale configuration for the admin UI runtime.
*
* Locale definitions are in `./locales.ts` -- the single source of truth
* shared by this file, lingui.config.ts and lunaria.config.ts.
*/
function isValidLocale(code) {
	try {
		return new Intl.Locale(code).baseName !== "";
	} catch {
		return false;
	}
}
function isAllowedLocale(code) {
	return true;
}
/** Available locales at runtime, validated against BCP 47. */
var SUPPORTED_LOCALES = [...LOCALES.filter((l) => l.enabled).filter((l) => isValidLocale(l.code) && isAllowedLocale(l.code)), ...[]];
var SUPPORTED_LOCALE_CODES = new Set(SUPPORTED_LOCALES.map((l) => l.code));
var DEFAULT_LOCALE = SOURCE_LOCALE.code;
/** Maps base language codes to supported locales (e.g. "pt" -> "pt-BR"). */
var BASE_LANGUAGE_MAP = /* @__PURE__ */ new Map();
/** Maps script codes to supported locales (e.g. "zh-Hant" -> "zh-TW", "zh-Hans" -> "zh-CN"). */
var SCRIPT_LANGUAGE_MAP = /* @__PURE__ */ new Map();
for (const l of SUPPORTED_LOCALES) {
	const base = l.code.split("-")[0].toLowerCase();
	if (!BASE_LANGUAGE_MAP.has(base)) BASE_LANGUAGE_MAP.set(base, l.code);
	const maximized = new Intl.Locale(l.code).maximize();
	if (maximized.script) {
		const scriptKey = `${maximized.language}-${maximized.script}`.toLowerCase();
		if (!SCRIPT_LANGUAGE_MAP.has(scriptKey)) SCRIPT_LANGUAGE_MAP.set(scriptKey, l.code);
	}
}
/**
* Find the best matching supported locale for a BCP 47 tag.
* Canonicalizes via Intl.Locale so case differences (e.g. "pt-br" vs "pt-BR")
* don't prevent matching. Supports script codes (zh-Hant -> zh-TW, zh-Hans -> zh-CN)
* and falls back to base language (pt-PT -> pt-BR).
*/
function matchLocale(tag) {
	const trimmed = tag.trim();
	if (!trimmed) return void 0;
	let canonical;
	try {
		canonical = new Intl.Locale(trimmed).baseName;
	} catch {
		return;
	}
	if (SUPPORTED_LOCALE_CODES.has(canonical)) return canonical;
	const locale = new Intl.Locale(trimmed);
	if (locale.script) {
		const scriptKey = `${locale.language}-${locale.script}`.toLowerCase();
		const scriptMatch = SCRIPT_LANGUAGE_MAP.get(scriptKey);
		if (scriptMatch) return scriptMatch;
	}
	const base = canonical.split("-")[0].toLowerCase();
	return BASE_LANGUAGE_MAP.get(base);
}
new Map(SUPPORTED_LOCALES.map((l) => [l.code.toLowerCase(), l.label]));
var LOCALE_DIRS = new Map(SUPPORTED_LOCALES.map((l) => [l.code, l.dir]));
/** Get the text direction for a locale code. Defaults to "ltr" if not specified. */
function getLocaleDir(code) {
	return LOCALE_DIRS.get(code) ?? "ltr";
}
var LOCALE_COOKIE_RE = /(?:^|;\s*)emdash-locale=([^;]+)/;
/**
* Resolve the admin locale from a Request.
* Priority: emdash-locale cookie -> Accept-Language -> DEFAULT_LOCALE.
*/
function resolveLocale(request) {
	const cookieLocale = (request.headers.get("cookie") ?? "").match(LOCALE_COOKIE_RE)?.[1]?.trim() ?? "";
	if (SUPPORTED_LOCALE_CODES.has(cookieLocale)) return cookieLocale;
	const acceptLang = request.headers.get("accept-language") ?? "";
	for (const entry of acceptLang.split(",")) {
		const matched = matchLocale(entry.split(";")[0].trim());
		if (matched) return matched;
	}
	return DEFAULT_LOCALE;
}
export { resolveLocale as i, getLocaleDir as n, matchLocale as r, DEFAULT_LOCALE as t };
