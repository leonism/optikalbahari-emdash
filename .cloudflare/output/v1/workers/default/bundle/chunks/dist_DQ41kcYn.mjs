globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@atcute/uint8array/dist/index.js
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder("utf-8", {
	fatal: true,
	ignoreBOM: true
});
var subtle = crypto.subtle;
/** creates an Uint8Array of the requested size, with the contents zeroed */
var alloc = (size) => {
	return new Uint8Array(size);
};
/**
* creates an Uint8Array of the requested size, where the contents may not be zeroed out. only use if you're
* certain that the contents will be overwritten
*/
var allocUnsafe = alloc;
/**
* compares two Uint8Array buffers bytewise
*
* @param a first buffer
* @param b second buffer
* @returns -1 if `a` sorts before `b`, 1 if it sorts after, 0 if they hold the same bytes
*/
var compare = (a, b) => {
	const alen = a.length;
	const blen = b.length;
	const len = alen < blen ? alen : blen;
	for (let i = 0; i < len; i++) {
		const ax = a[i];
		const bx = b[i];
		if (ax < bx) return -1;
		if (ax > bx) return 1;
	}
	if (alen < blen) return -1;
	if (alen > blen) return 1;
	return 0;
};
/**
* concatenates multiple Uint8Array buffers into one
*
* @param arrays buffers to concatenate
* @param size exact byte length of the result, defaulting to the combined length of `arrays`. contents
*   overflowing it are truncated, and any remainder past them is left zeroed
* @returns buffer holding the concatenated contents
*/
var concat = (arrays, size) => {
	let written = 0;
	const len = arrays.length;
	let idx;
	if (size === void 0) for (idx = size = 0; idx < len; idx++) {
		const chunk = arrays[idx];
		size += chunk.length;
	}
	const buffer = new Uint8Array(size);
	for (idx = 0; idx < len; idx++) {
		const chunk = arrays[idx];
		const remaining = size - written;
		if (chunk.length > remaining) {
			buffer.set(chunk.subarray(0, remaining), written);
			break;
		}
		buffer.set(chunk, written);
		written += chunk.length;
	}
	return buffer;
};
/** encodes a UTF-8 string */
var encodeUtf8 = (str) => {
	return textEncoder.encode(str);
};
/** encodes a UTF-8 string into a given buffer */
var encodeUtf8Into = (to, str, offset, length) => {
	let buffer;
	if (offset === void 0) buffer = to;
	else if (length === void 0) buffer = to.subarray(offset);
	else buffer = to.subarray(offset, offset + length);
	return textEncoder.encodeInto(str, buffer).written;
};
var _fromCharCode = String.fromCharCode;
var SHORT_STRING_MAX = 32;
var _shortString = (from, offset, length) => {
	const codes = new Array(length);
	for (let idx = 0; idx < length; idx++) {
		const code = from[offset + idx];
		if (code & 128) return null;
		codes[idx] = code;
	}
	return _fromCharCode.apply(null, codes);
};
/**
* decodes a UTF-8 string from a given buffer
*
* @param from source buffer
* @param offset byte offset to start reading from
* @param length number of bytes to read
* @returns decoded string
* @throws {TypeError} if the byte range is not well-formed UTF-8
*/
var decodeUtf8From = (from, offset = 0, length = from.length - offset) => {
	if (length <= SHORT_STRING_MAX) {
		const result = _shortString(from, offset, length);
		if (result !== null) return result;
	}
	if (offset === 0 && length === from.length) return textDecoder.decode(from);
	return textDecoder.decode(from.subarray(offset, offset + length));
};
var isLowSurrogate = (code) => {
	return code >= 56320 && code <= 57343;
};
/**
* calculates the UTF-8 byte length of a string
*
* @param str string to measure
* @returns byte length when encoded as UTF-8
*/
var getUtf8Length = (str) => {
	const len = str.length;
	let u16pos = 0;
	let u8pos = 0;
	while (u16pos + 3 < len) {
		const a = str.charCodeAt(u16pos);
		const b = str.charCodeAt(u16pos + 1);
		const c = str.charCodeAt(u16pos + 2);
		const d = str.charCodeAt(u16pos + 3);
		if ((a | b | c | d) >= 128) break;
		u16pos += 4;
		u8pos += 4;
	}
	while (u16pos < len) {
		const code = str.charCodeAt(u16pos);
		if (code < 128) {
			u16pos += 1;
			u8pos += 1;
		} else if (code < 2048) {
			u16pos += 1;
			u8pos += 2;
		} else if (code < 55296 || code > 56319) {
			u16pos += 1;
			u8pos += 3;
		} else if (isLowSurrogate(str.charCodeAt(u16pos + 1))) {
			u16pos += 2;
			u8pos += 4;
		} else {
			u16pos += 1;
			u8pos += 3;
		}
	}
	return u8pos;
};
/**
* checks if a string's UTF-8 byte length is within a given range. includes early-exit optimization when
* exceeding max length.
*
* @param str string to measure
* @param min minimum byte length (inclusive)
* @param max maximum byte length (inclusive)
* @returns true if byte length is within [min, max]
*/
var isUtf8LengthInRange = (str, min, max) => {
	const len = str.length;
	if (len * 3 < min) return false;
	if (len >= min && len * 3 <= max) return true;
	let u16pos = 0;
	let u8pos = 0;
	while (u16pos < len) {
		const code = str.charCodeAt(u16pos);
		if (code < 128) {
			u16pos += 1;
			u8pos += 1;
		} else if (code < 2048) {
			u16pos += 1;
			u8pos += 2;
		} else if (code < 55296 || code > 56319) {
			u16pos += 1;
			u8pos += 3;
		} else if (isLowSurrogate(str.charCodeAt(u16pos + 1))) {
			u16pos += 2;
			u8pos += 4;
		} else {
			u16pos += 1;
			u8pos += 3;
		}
		if (u8pos > max) return false;
	}
	return u8pos >= min && u8pos <= max;
};
/** get a SHA-256 digest of this buffer */
var toSha256 = async (buffer) => {
	return new Uint8Array(await subtle.digest("SHA-256", buffer));
};
// node_modules/@emdash-cms/registry-lexicons/dist/index.js
/**
* NSID constants for the lexicons defined by this package. Useful for consumers
* that need to reference a record collection by string (e.g. when issuing
* `listRecords` or `putRecord` calls against a PDS).
*/
var NSID = {
	packageProfile: "com.emdashcms.experimental.package.profile",
	packageProfileExtension: "com.emdashcms.experimental.package.profileExtension",
	packageRelease: "com.emdashcms.experimental.package.release",
	packageReleaseExtension: "com.emdashcms.experimental.package.releaseExtension",
	publisherProfile: "com.emdashcms.experimental.publisher.profile",
	publisherVerification: "com.emdashcms.experimental.publisher.verification",
	aggregatorDefs: "com.emdashcms.experimental.aggregator.defs",
	aggregatorGetLatestRelease: "com.emdashcms.experimental.aggregator.getLatestRelease",
	aggregatorGetPackage: "com.emdashcms.experimental.aggregator.getPackage",
	aggregatorListReleases: "com.emdashcms.experimental.aggregator.listReleases",
	aggregatorResolvePackage: "com.emdashcms.experimental.aggregator.resolvePackage",
	aggregatorSearchPackages: "com.emdashcms.experimental.aggregator.searchPackages",
	labelerDefs: "com.emdashcms.experimental.labeler.defs",
	labelerGetAssessment: "com.emdashcms.experimental.labeler.getAssessment",
	labelerGetCurrentAssessment: "com.emdashcms.experimental.labeler.getCurrentAssessment",
	labelerGetPolicy: "com.emdashcms.experimental.labeler.getPolicy",
	labelerListAssessments: "com.emdashcms.experimental.labeler.listAssessments"
};
var RECORD_SCOPED_BLOB_CACHE_TYPE = `${NSID.aggregatorDefs}#recordScopedBlobCache`;
Object.freeze({
	collection: NSID.packageRelease,
	scope: `atproto repo:${NSID.packageRelease}?action=create blob:application/gzip blob:image/*`
});
NSID.packageProfile, NSID.packageRelease, NSID.publisherProfile, NSID.publisherVerification;
NSID.aggregatorGetLatestRelease, NSID.aggregatorGetPackage, NSID.aggregatorListReleases, NSID.aggregatorResolvePackage, NSID.aggregatorSearchPackages, NSID.labelerGetAssessment, NSID.labelerGetCurrentAssessment, NSID.labelerGetPolicy, NSID.labelerListAssessments;
export { compare as a, encodeUtf8 as c, isUtf8LengthInRange as d, toSha256 as f, allocUnsafe as i, encodeUtf8Into as l, RECORD_SCOPED_BLOB_CACHE_TYPE as n, concat as o, alloc as r, decodeUtf8From as s, NSID as t, getUtf8Length as u };
