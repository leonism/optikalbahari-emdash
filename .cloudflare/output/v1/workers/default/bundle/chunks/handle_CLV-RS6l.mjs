globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@atcute/lexicons/dist/syntax/utils/ascii.js
var isAsciiAlpha = /* @__NO_SIDE_EFFECTS__ */ (c) => {
	return c >= 65 && c <= 90 || c >= 97 && c <= 122;
};
var isAsciiAlphaNum = /* @__NO_SIDE_EFFECTS__ */ (c) => {
	return /* @__PURE__ */ isAsciiAlpha(c) || c >= 48 && c <= 57;
};
// node_modules/@atcute/lexicons/dist/syntax/handle.js
var isValidLabel = (input, start, end) => {
	const len = end - start;
	if (len === 0 || len > 63) return false;
	if (!/* @__PURE__ */ isAsciiAlphaNum(input.charCodeAt(start))) return false;
	if (len > 1) {
		if (!/* @__PURE__ */ isAsciiAlphaNum(input.charCodeAt(end - 1))) return false;
		for (let j = start + 1; j < end - 1; j++) {
			const c = input.charCodeAt(j);
			if (!/* @__PURE__ */ isAsciiAlphaNum(c) && c !== 45) return false;
		}
	}
	return true;
};
var isHandle = /* @__NO_SIDE_EFFECTS__ */ (input) => {
	if (typeof input !== "string") return false;
	const len = input.length;
	if (len < 3 || len > 253) return false;
	let labelStart = 0;
	let labelCount = 0;
	let lastLabelStart = 0;
	for (let i = 0; i <= len; i++) if (i === len || input.charCodeAt(i) === 46) {
		if (!isValidLabel(input, labelStart, i)) return false;
		lastLabelStart = labelStart;
		labelStart = i + 1;
		labelCount++;
	}
	if (labelCount < 2) return false;
	return /* @__PURE__ */ isAsciiAlpha(input.charCodeAt(lastLabelStart));
};
export { isAsciiAlpha as n, isAsciiAlphaNum as r, isHandle as t };
