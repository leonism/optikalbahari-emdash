globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/staged-slug-qoftep2q.mjs
/** Undefined preserves the live slug; null stages its removal. */
function readStagedSlug(data) {
	const stagedSlug = data?._slug;
	return typeof stagedSlug === "string" || stagedSlug === null ? stagedSlug : void 0;
}
export { readStagedSlug as t };
