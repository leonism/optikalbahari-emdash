globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as manifest } from "./entrypoints_485vzqbV.mjs";
// node_modules/astro/dist/core/app/common.js
var PREFIX_DEFAULT_LOCALE = /* @__PURE__ */ new Set([
	"pathname-prefix-always",
	"domains-prefix-always",
	"pathname-prefix-always-no-redirect",
	"domains-prefix-always-no-redirect"
]);
var REDIRECT_TO_DEFAULT_LOCALE = /* @__PURE__ */ new Set(["pathname-prefix-always-no-redirect", "domains-prefix-always-no-redirect"]);
function fromRoutingStrategy(strategy, fallbackType) {
	let routing;
	if (strategy === "manual") routing = "manual";
	else routing = {
		prefixDefaultLocale: PREFIX_DEFAULT_LOCALE.has(strategy),
		redirectToDefaultLocale: !REDIRECT_TO_DEFAULT_LOCALE.has(strategy),
		fallbackType
	};
	return routing;
}
// \0astro:config/server
var i18n = void 0;
if (manifest.i18n) i18n = {
	defaultLocale: manifest.i18n.defaultLocale,
	locales: manifest.i18n.locales,
	routing: fromRoutingStrategy(manifest.i18n.strategy, manifest.i18n.fallbackType),
	fallback: manifest.i18n.fallback,
	domains: manifest.i18n.domains
};
if (manifest.image) manifest.image.objectFit, manifest.image.objectPosition, manifest.image.layout;
manifest.base;
new URL("file:///Volumes/DATA/emdash/optikalbahari/dist/server/"), new URL("file:///Volumes/DATA/emdash/optikalbahari/dist/client/");
manifest.cacheDir;
manifest.outDir;
manifest.publicDir;
manifest.srcDir;
manifest.rootDir;
manifest.trailingSlash;
manifest.site;
manifest.compressHTML;
export { i18n };
