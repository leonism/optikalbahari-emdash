globalThis.process ??= {};
globalThis.process.env ??= {};
import { u as emdashLoader } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { O as LiveContentConfigError, t as AstroError } from "./errors_DY0qGWCG.mjs";
import { r as LIVE_CONTENT_TYPE } from "./consts_BwtND4dx.mjs";
// node_modules/astro/dist/content/config.js
function getImporterFilename() {
	const stackLine = (/* @__PURE__ */ new Error()).stack?.split("\n").find((line) => !line.includes("defineCollection") && !line.includes("defineLiveCollection") && !line.includes("getImporterFilename") && !line.startsWith("Error"));
	if (!stackLine) return;
	return /\/((?:src|chunks)\/.*?):\d+:\d+/.exec(stackLine)?.[1] ?? void 0;
}
function defineLiveCollection(config) {
	const importerFilename = getImporterFilename();
	if (importerFilename && !importerFilename.includes("live.config")) throw new AstroError({
		...LiveContentConfigError,
		message: LiveContentConfigError.message("Live collections must be defined in a `src/live.config.ts` file.", importerFilename ?? "your content config file")
	});
	config.type ??= LIVE_CONTENT_TYPE;
	if (config.type !== "live") throw new AstroError({
		...LiveContentConfigError,
		message: LiveContentConfigError.message("Collections in a live config file must have a type of `live`.", importerFilename)
	});
	if (!config.loader) throw new AstroError({
		...LiveContentConfigError,
		message: LiveContentConfigError.message("Live collections must have a `loader` defined.", importerFilename)
	});
	if (!config.loader.loadCollection || !config.loader.loadEntry) throw new AstroError({
		...LiveContentConfigError,
		message: LiveContentConfigError.message("Live collection loaders must have `loadCollection()` and `loadEntry()` methods. Please check that you are not using a loader intended for build-time collections", importerFilename)
	});
	if (typeof config.schema === "function") throw new AstroError({
		...LiveContentConfigError,
		message: LiveContentConfigError.message("The schema cannot be a function for live collections. Please use a schema object instead.", importerFilename)
	});
	return config;
}
// src/live.config.ts
/**
* EmDash Live Content Collections
*
* Defines the _emdash collection that handles all content types from the database.
* Query specific types using getEmDashCollection() and getEmDashEntry().
*/
var collections = { _emdash: defineLiveCollection({ loader: emdashLoader() }) };
export { collections };
