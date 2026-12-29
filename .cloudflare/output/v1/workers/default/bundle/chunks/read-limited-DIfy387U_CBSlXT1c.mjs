globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/read-limited-DIfy387U.mjs
var BodyTooLargeError = class extends Error {
	constructor(limit) {
		super(`Body exceeds the ${limit}-byte limit`);
		this.limit = limit;
		this.name = "BodyTooLargeError";
	}
};
async function refuseDeclaredLength(message, limit) {
	const declared = Number(message.headers.get("Content-Length"));
	if (Number.isFinite(declared) && declared > limit) {
		await message.body?.cancel().catch(() => void 0);
		throw new BodyTooLargeError(limit);
	}
}
/**
* Reads a request or response body into memory, throwing `BodyTooLargeError`
* and cancelling the stream as soon as more than `limit` bytes arrive. A
* declared `Content-Length` over the limit is refused before reading.
*/
async function readBodyWithLimit(message, limit) {
	await refuseDeclaredLength(message, limit);
	if (!message.body) return /* @__PURE__ */ new Uint8Array();
	const reader = message.body.getReader();
	const chunks = [];
	let total = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			total += value.byteLength;
			if (total > limit) {
				await reader.cancel().catch(() => void 0);
				throw new BodyTooLargeError(limit);
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
}
export { readBodyWithLimit as n, BodyTooLargeError as t };
