globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@atcute/lexicons/dist/syntax/did.js
var DID_RE = /^did:([a-z]+):([a-zA-Z0-9._:%-]*[a-zA-Z0-9._-])$/;
var isDid = /* @__NO_SIDE_EFFECTS__ */ (input) => {
	return typeof input === "string" && input.length >= 7 && input.length <= 2048 && DID_RE.test(input);
};
export { isDid as t };
