globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
// node_modules/emdash/dist/api/request-body.mjs
/**
* The bounded reader for incoming request bodies.
*
* Server code reads a request body only through this module (or, for a body
* streamed straight to storage, through a path allow-listed by the
* `emdash/no-direct-request-body` lint rule). Every read counts actual bytes
* against a budget, so a body sent without `Content-Length` is capped too.
*/
/** Budget for a request body when the route sets none (10 MiB). */
var DEFAULT_REQUEST_BODY_BYTES = 0xa00000;
/** Room for multipart boundaries, part headers and small text fields. */
var MULTIPART_OVERHEAD_BYTES = 65536;
/**
* Wraps the request body in a stream that errors with `BodyTooLargeError`
* once more than `maxBytes` bytes pass through it. A declared
* `Content-Length` over the budget errors the stream before any byte is read.
*/
function boundBody(request, maxBytes) {
	if (!Number.isFinite(maxBytes) || maxBytes < 0) throw new RangeError(`Request body budget must be a finite byte count, got ${maxBytes}`);
	const source = request.body;
	const header = request.headers.get("Content-Length");
	const declared = header === null ? NaN : Number(header);
	if (Number.isFinite(declared) && declared > maxBytes) {
		source?.cancel().catch(() => void 0);
		const refused = new BodyTooLargeError(maxBytes);
		return {
			stream: new ReadableStream({ start: (controller) => controller.error(refused) }),
			declared: void 0,
			exceeded: () => refused
		};
	}
	let exceeded;
	let total = 0;
	return {
		stream: source?.pipeThrough(new TransformStream({ transform(chunk, controller) {
			total += chunk.byteLength;
			if (total > maxBytes) {
				exceeded = new BodyTooLargeError(maxBytes);
				controller.error(exceeded);
				return;
			}
			controller.enqueue(chunk);
		} })) ?? null,
		declared: Number.isFinite(declared) ? declared : void 0,
		exceeded: () => exceeded
	};
}
async function readChunks(stream, onChunk) {
	const reader = stream.getReader();
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) return;
			onChunk(value);
		}
	} finally {
		reader.releaseLock();
	}
}
/**
* Reads the whole request body into memory, throwing `BodyTooLargeError` as
* soon as it exceeds `maxBytes`. Errors from the underlying stream propagate.
*/
async function readRequestBytes(request, maxBytes = DEFAULT_REQUEST_BODY_BYTES) {
	const { stream, declared } = boundBody(request, maxBytes);
	if (!stream) return /* @__PURE__ */ new Uint8Array();
	let buffer = declared ? new Uint8Array(declared) : void 0;
	const chunks = [];
	let total = 0;
	await readChunks(stream, (chunk) => {
		if (buffer && total + chunk.byteLength <= buffer.byteLength) buffer.set(chunk, total);
		else {
			if (buffer) {
				chunks.push(buffer.subarray(0, total));
				buffer = void 0;
			}
			chunks.push(chunk);
		}
		total += chunk.byteLength;
	});
	if (buffer) return total === buffer.byteLength ? buffer : buffer.slice(0, total);
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
}
/**
* Reads the request body as UTF-8 text, as `Request.text()` would. Each chunk
* is decoded as it arrives, so the raw bytes are never held all at once.
*/
async function readRequestText(request, maxBytes = DEFAULT_REQUEST_BODY_BYTES) {
	const { stream } = boundBody(request, maxBytes);
	if (!stream) return "";
	const decoder = new TextDecoder();
	const parts = [];
	await readChunks(stream, (chunk) => parts.push(decoder.decode(chunk, { stream: true })));
	parts.push(decoder.decode());
	return parts.join("");
}
/**
* Reads and parses the request body as JSON, as `Request.json()` would. Throws
* `BodyTooLargeError` over budget and `SyntaxError` for malformed JSON.
*/
async function readRequestJson(request, maxBytes = DEFAULT_REQUEST_BODY_BYTES) {
	return JSON.parse(await readRequestText(request, maxBytes));
}
/**
* Parses a `multipart/form-data` or `application/x-www-form-urlencoded`
* request body, as `Request.formData()` would. The body is counted as it
* streams into the parser rather than buffered first.
*/
async function readRequestFormData(request, maxBytes = DEFAULT_REQUEST_BODY_BYTES) {
	const contentType = request.headers.get("Content-Type");
	const init = contentType ? { headers: { "Content-Type": contentType } } : {};
	const { stream, exceeded } = boundBody(request, maxBytes);
	try {
		return await new Response(stream, init).formData();
	} catch (error) {
		throw exceeded() ?? error;
	}
}
/**
* Returns a copy of `request` whose body streams through the budget, for code
* that hands the request to a library which reads the body itself. `exceeded`
* reports whether the library's read failed for going over budget.
*/
function boundedRequest(request, maxBytes) {
	const { stream, exceeded } = boundBody(request, maxBytes);
	const init = {
		method: request.method,
		headers: request.headers,
		body: stream,
		signal: request.signal,
		duplex: "half"
	};
	return {
		request: new Request(request.url, init),
		exceeded
	};
}
/** Budget for a multipart body carrying a file of at most `maxFileBytes`. */
function multipartBudget(maxFileBytes) {
	return maxFileBytes + MULTIPART_OVERHEAD_BYTES;
}
/** The API's response to a body over its budget. */
function bodyTooLargeResponse() {
	return apiError("PAYLOAD_TOO_LARGE", "Request body too large", 413);
}
export { readRequestBytes as a, readRequestText as c, multipartBudget as i, bodyTooLargeResponse as n, readRequestFormData as o, boundedRequest as r, readRequestJson as s, DEFAULT_REQUEST_BODY_BYTES as t };
