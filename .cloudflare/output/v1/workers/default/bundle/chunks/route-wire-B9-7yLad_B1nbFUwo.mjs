globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { a as readRequestBytes } from "./request-body_CqAyRk9V.mjs";
import { a as PLUGIN_ROUTE_MAX_MULTIPART_PART_BYTES, i as PLUGIN_ROUTE_MAX_BODY_BYTES } from "./dist_B5FOJ6ui.mjs";
// node_modules/emdash/dist/route-wire-B9-7yLad.mjs
var UTF8 = new TextEncoder();
var FILENAME_PATH_SEPARATOR_PATTERN = /[/\\]/;
var SCRIPT_MEDIA_TYPE_PATTERN = /(?:java|ecma)script/;
var ALLOWED_RESPONSE_HEADERS = /* @__PURE__ */ new Set([
	"accept-ranges",
	"content-disposition",
	"content-encoding",
	"content-language",
	"content-range",
	"content-type",
	"etag",
	"last-modified",
	"retry-after"
]);
var ACTIVE_RESPONSE_TYPES = /* @__PURE__ */ new Set([
	"application/ecmascript",
	"application/javascript",
	"application/wasm",
	"application/xhtml+xml",
	"application/xml",
	"image/svg+xml",
	"multipart/related",
	"multipart/x-mixed-replace",
	"text/css",
	"text/ecmascript",
	"text/html",
	"text/javascript",
	"text/jscript",
	"text/livescript",
	"text/xml"
]);
/**
* Whether a browser following this redirect repeats the request's method and body.
* The repeated request carries the visitor's cookies and custom headers, so it can
* act with their session on another route.
*/
function redirectRepeatsRequest(status, requestMethod) {
	const method = requestMethod?.toUpperCase();
	if (method === "GET" || method === "HEAD") return false;
	if (status === 307 || status === 308) return true;
	return (status === 301 || status === 302) && method !== "POST";
}
var PluginRouteRequestError = class extends Error {
	constructor(message, status) {
		super(message);
		this.status = status;
		this.name = "PluginRouteRequestError";
	}
};
function parseQuery(request) {
	const input = {};
	const params = new URL(request.url).searchParams;
	for (const key of new Set(params.keys())) {
		const values = params.getAll(key);
		input[key] = values.length > 1 ? values : values[0];
	}
	return input;
}
async function readRouteBody(request, limit) {
	try {
		return await readRequestBytes(request, limit);
	} catch (error) {
		if (error instanceof BodyTooLargeError) throw new PluginRouteRequestError(`Plugin route request body exceeds ${limit} bytes`, 413);
		throw new PluginRouteRequestError("Plugin route request body could not be read", 400);
	}
}
function decodeText(bytes) {
	try {
		return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
	} catch {
		throw new PluginRouteRequestError("Plugin route request body is not valid UTF-8", 400);
	}
}
async function parseFormData(request, bytes) {
	const contentType = request.headers.get("content-type") ?? "";
	if (!contentType.toLowerCase().startsWith("multipart/form-data;") && !contentType.toLowerCase().startsWith("application/x-www-form-urlencoded")) throw new PluginRouteRequestError("Plugin route form-data requests require multipart/form-data or application/x-www-form-urlencoded", 415);
	let parsed;
	try {
		parsed = await new Request(request.url, {
			method: "POST",
			headers: { "content-type": contentType },
			body: new Uint8Array(bytes).buffer
		}).formData();
	} catch {
		throw new PluginRouteRequestError("Plugin route form-data body is malformed", 400);
	}
	const entries = [];
	for (const [name, value] of parsed.entries()) {
		if (entries.length >= 100) throw new PluginRouteRequestError(`Plugin route form-data exceeds 100 parts`, 413);
		if (typeof value === "string") {
			if (UTF8.encode(value).byteLength > 1048576) throw new PluginRouteRequestError(`Plugin route form-data part exceeds ${PLUGIN_ROUTE_MAX_MULTIPART_PART_BYTES} bytes`, 413);
			entries.push({
				name,
				kind: "text",
				value
			});
			continue;
		}
		const filename = value.name;
		let hasControlCharacter = false;
		for (const character of filename) {
			const codePoint = character.codePointAt(0);
			if (codePoint !== void 0 && (codePoint < 32 || codePoint === 127)) {
				hasControlCharacter = true;
				break;
			}
		}
		if (UTF8.encode(filename).byteLength > 255 || hasControlCharacter || FILENAME_PATH_SEPARATOR_PATTERN.test(filename)) throw new PluginRouteRequestError("Plugin route form-data filename is invalid", 400);
		if (value.size > 1048576) throw new PluginRouteRequestError(`Plugin route form-data part exceeds ${PLUGIN_ROUTE_MAX_MULTIPART_PART_BYTES} bytes`, 413);
		entries.push({
			name,
			kind: "file",
			filename,
			contentType: value.type || "application/octet-stream",
			bytes: new Uint8Array(await value.arrayBuffer())
		});
	}
	return { entries };
}
async function parseDeclaredPluginRouteInput(request, declaration) {
	if (declaration.body === "none") {
		await readRouteBody(request, 0);
		return parseQuery(request);
	}
	const limit = declaration.maxBytes ?? 1048576;
	const bytes = await readRouteBody(request, Math.min(limit, PLUGIN_ROUTE_MAX_BODY_BYTES));
	switch (declaration.body) {
		case "bytes": return bytes;
		case "text": return decodeText(bytes);
		case "json": try {
			return JSON.parse(decodeText(bytes));
		} catch (error) {
			if (error instanceof PluginRouteRequestError) throw error;
			throw new PluginRouteRequestError("Plugin route request body is not valid JSON", 400);
		}
		case "form-data": return parseFormData(request, bytes);
	}
}
function isPluginResponse(value) {
	return typeof value === "object" && value !== null && value.__emdashPluginResponse === true;
}
async function pluginRouteResponseToWire(value, options = {}) {
	if (!isPluginResponse(value)) throw new TypeError("Raw plugin routes must return pluginResponse()");
	if (!Number.isInteger(value.status) || value.status < 200 || value.status > 599) throw new TypeError("Raw plugin route status must be an integer from 200 to 599");
	if (!Array.isArray(value.headers)) throw new TypeError("Raw plugin route headers are invalid");
	const sourceHeaders = new Headers();
	for (const entry of value.headers) {
		if (!Array.isArray(entry) || entry.length !== 2 || typeof entry[0] !== "string" || typeof entry[1] !== "string") throw new TypeError("Raw plugin route headers are invalid");
		sourceHeaders.append(entry[0], entry[1]);
	}
	const headers = new Headers();
	sourceHeaders.forEach((headerValue, name) => {
		if (ALLOWED_RESPONSE_HEADERS.has(name)) {
			headers.set(name, headerValue);
			return;
		}
		if (name !== "location") return;
		if (redirectRepeatsRequest(value.status, options.requestMethod)) throw new TypeError("Raw plugin route redirects must not repeat a request other than GET or HEAD");
		if (options.allowExternalLocation) {
			headers.set(name, headerValue);
			return;
		}
		if (options.publicRequestUrl) try {
			const requestUrl = new URL(options.publicRequestUrl);
			if ((URL.canParse(headerValue) ? new URL(headerValue) : new URL(headerValue, requestUrl)).origin === requestUrl.origin) {
				headers.set(name, headerValue);
				return;
			}
		} catch {}
		throw new TypeError("Public raw plugin route redirects must stay on the site origin");
	});
	if (!headers.has("content-type")) headers.set("content-type", "application/octet-stream");
	const mediaType = (headers.get("content-type") ?? "application/octet-stream").split(";", 1)[0].trim().toLowerCase();
	if (ACTIVE_RESPONSE_TYPES.has(mediaType) || SCRIPT_MEDIA_TYPE_PATTERN.test(mediaType)) throw new TypeError(`Raw plugin route content type "${mediaType}" is not allowed`);
	headers.set("x-content-type-options", "nosniff");
	headers.set("content-security-policy", "sandbox; default-src 'none'");
	headers.set("referrer-policy", "no-referrer");
	let body = /* @__PURE__ */ new Uint8Array();
	if (value.body !== null) if (value.body.kind === "text" && typeof value.body.value === "string") body = UTF8.encode(value.body.value);
	else if (value.body.kind === "bytes" && value.body.value instanceof Uint8Array) body = new Uint8Array(value.body.value);
	else throw new TypeError("Raw plugin route body is invalid");
	if (body.byteLength > 8388608) throw new TypeError(`Raw plugin route response body exceeds ${PLUGIN_ROUTE_MAX_BODY_BYTES} bytes`);
	return {
		status: value.status,
		headers: [...headers.entries()],
		body
	};
}
function pluginRouteResponseFromWire(wire, method) {
	const nullBodyStatus = wire.status === 204 || wire.status === 205 || wire.status === 304;
	const body = method === "HEAD" || nullBodyStatus ? null : new Uint8Array(wire.body).buffer;
	return new Response(body, {
		status: wire.status,
		headers: wire.headers
	});
}
export { pluginRouteResponseToWire as i, parseDeclaredPluginRouteInput as n, pluginRouteResponseFromWire as r, PluginRouteRequestError as t };
