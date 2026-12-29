globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { c as readRequestText, n as bodyTooLargeResponse, s as readRequestJson } from "./request-body_CqAyRk9V.mjs";
// node_modules/emdash/dist/parse-dslzyhn9.mjs
/**
* Parse and validate a JSON request body against a Zod schema.
*
* Returns the validated data on success, a 413 Response when the body is over
* budget, or a 400 Response on failure.
* Replaces all `(await request.json()) as T` casts.
*/
async function parseBody(request, schema, options = {}) {
	const maxBytes = options.maxBytes ?? 0xa00000;
	let raw;
	if (options.emptyBodyMessage !== void 0) {
		let text;
		try {
			text = await readRequestText(request, maxBytes);
		} catch (error) {
			if (error instanceof BodyTooLargeError) return bodyTooLargeResponse();
			return apiError("INVALID_JSON", "Request body must be valid JSON", 400);
		}
		if (!text.trim()) return apiError("VALIDATION_ERROR", options.emptyBodyMessage, 400);
		try {
			raw = JSON.parse(text);
		} catch {
			return apiError("INVALID_JSON", "Request body must be valid JSON", 400);
		}
	} else try {
		raw = await readRequestJson(request, maxBytes);
	} catch (error) {
		if (error instanceof BodyTooLargeError) return bodyTooLargeResponse();
		return apiError("INVALID_JSON", "Request body must be valid JSON", 400);
	}
	return validate(schema, raw);
}
/**
* Parse and validate an optional JSON request body.
*
* Returns `defaultValue` if the body is empty, or the validated data if present.
* For endpoints where the body is optional (e.g., preview-url, confirm).
*/
async function parseOptionalBody(request, schema, defaultValue, options = {}) {
	let text;
	try {
		text = await readRequestText(request, options.maxBytes ?? 0xa00000);
	} catch (error) {
		if (error instanceof BodyTooLargeError) return bodyTooLargeResponse();
		return defaultValue;
	}
	if (!text.trim()) return defaultValue;
	let raw;
	try {
		raw = JSON.parse(text);
	} catch {
		return apiError("INVALID_JSON", "Request body must be valid JSON", 400);
	}
	return validate(schema, raw);
}
/**
* Parse and validate URL search params against a Zod schema.
*
* Converts searchParams to a plain object before validation.
* Zod coercion handles string -> number/boolean conversion.
* Replaces manual `url.searchParams.get()` + `parseInt()` patterns.
*/
function parseQuery(url, schema) {
	const raw = {};
	for (const [key, value] of url.searchParams) raw[key] = value;
	return validate(schema, raw);
}
/**
* Validate already-parsed data against a schema. Returns data or a 400
* `VALIDATION_ERROR` Response.
*/
function validate(schema, data) {
	const result = schema.safeParse(data);
	if (result.success) return result.data;
	return apiError("VALIDATION_ERROR", "Invalid request data", 400, { issues: result.error.issues.map((issue) => ({
		path: issue.path.join("."),
		message: issue.message
	})) });
}
/**
* Type guard to check if a ParseResult is an error Response.
* Usage: `if (isParseError(result)) return result;`
*/
function isParseError(result) {
	return result instanceof Response;
}
export { validate as a, parseQuery as i, parseBody as n, parseOptionalBody as r, isParseError as t };
