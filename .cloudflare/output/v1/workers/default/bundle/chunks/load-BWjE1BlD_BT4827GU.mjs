globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as __exportAll } from "./runner-BYp5a4HS_CdlrjXEt.mjs";
// node_modules/emdash/dist/load-BWjE1BlD.mjs
var load_exports = /* @__PURE__ */ __exportAll({
	loadSeed: () => loadSeed,
	loadSeedMediaBasePath: () => loadSeedMediaBasePath,
	loadSeedMediaFiles: () => loadSeedMediaFiles,
	loadUserSeed: () => loadUserSeed
});
async function getSeedModule() {
	return import("./seed_DGVj3xYe.mjs");
}
/**
* Load the seed file (user seed or default).
*/
async function loadSeed() {
	const { seed } = await getSeedModule();
	return seed;
}
/**
* Load the user's seed file, or null if none exists.
*/
async function loadUserSeed() {
	const { userSeed } = await getSeedModule();
	return userSeed ?? null;
}
/**
* Load the directory containing the user's seed file, if one was found.
*/
async function loadSeedMediaBasePath() {
	const { mediaBasePath } = await getSeedModule();
	return mediaBasePath;
}
/** Load local media embedded on the build host for filesystem-free seed application. */
async function loadSeedMediaFiles() {
	const { mediaFiles } = await getSeedModule();
	return mediaFiles;
}
export { load_exports as a, loadUserSeed as i, loadSeedMediaBasePath as n, loadSeedMediaFiles as r, loadSeed as t };
