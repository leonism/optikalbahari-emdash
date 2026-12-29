globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/plugin-utils.mjs
/**
* Narrow `unknown` to a plain object record.
*
* Useful for safely inspecting untyped API responses before accessing properties.
*/
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
export { isRecord as t };
