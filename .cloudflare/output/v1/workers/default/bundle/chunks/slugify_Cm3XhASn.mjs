globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@emdash-cms/internal-utils/dist/slugify.mjs
var SEPARATOR_PATTERN = /[\s_]+/gu;
var UNSAFE_CHARACTER_PATTERN = /[^\p{Letter}\p{Number}\p{Mark}-]+/gu;
var MULTIPLE_HYPHENS_PATTERN = /-+/g;
var USABLE_CHARACTER_PATTERN = /[\p{Letter}\p{Number}]/u;
var GRAPHEME_SEGMENTER = new Intl.Segmenter("en", { granularity: "grapheme" });
function trimHyphens(value, trimLeading) {
	let start = 0;
	let end = value.length;
	if (trimLeading) while (start < end && value.charCodeAt(start) === 45) start++;
	while (end > start && value.charCodeAt(end - 1) === 45) end--;
	return start === 0 && end === value.length ? value : value.slice(start, end);
}
function fallbackSlug(value) {
	let hash = 0x811c9dc5;
	for (let index = 0; index < value.length; index++) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return `untitled-${(hash >>> 0).toString(36).padStart(7, "0")}`;
}
function truncateByGrapheme(value, maxLength) {
	if (maxLength <= 0) return "";
	if (!Number.isFinite(maxLength)) return value;
	let result = "";
	let length = 0;
	for (const { segment } of GRAPHEME_SEGMENTER.segment(value)) {
		if (length >= Math.floor(maxLength)) break;
		result += segment;
		length++;
	}
	return trimHyphens(result, false);
}
/**
* Convert text to a browser-safe Unicode URL slug.
*
* Text is NFKC-normalized and lowercased; whitespace and underscores become
* hyphens while Unicode letters, numbers, and combining marks are preserved.
* The length limit counts grapheme clusters. Inputs without usable characters
* receive a stable `untitled-*` fallback.
*/
function slugify(text, maxLength = 80) {
	const normalized = text.normalize("NFKC").toLowerCase();
	const slug = trimHyphens(normalized.replace(SEPARATOR_PATTERN, "-").replace(UNSAFE_CHARACTER_PATTERN, "").replace(MULTIPLE_HYPHENS_PATTERN, "-"), true);
	return truncateByGrapheme(USABLE_CHARACTER_PATTERN.test(slug) ? slug : fallbackSlug(normalized), maxLength);
}
export { slugify as t };
