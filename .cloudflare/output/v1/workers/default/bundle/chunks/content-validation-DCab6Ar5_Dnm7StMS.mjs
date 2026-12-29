globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as generateZodSchema } from "./zod-generator-CHQYAK9Q_DjCgbvNh.mjs";
// node_modules/emdash/dist/content-validation-DCab6Ar5.mjs
/**
* Format a Zod issue path into a human-readable field reference, e.g.
* `tags`, `tags.1`, `image.alt`.
*/
function formatIssuePath(path) {
	if (path.length === 0) return "(root)";
	return path.map((seg) => String(seg)).join(".");
}
function isSubFieldPath(path, fieldTypes) {
	return path.length === 3 && fieldTypes.get(String(path[0])) === "repeater";
}
function isFieldOrSubFieldPath(path, fieldTypes) {
	return path.length === 1 || isSubFieldPath(path, fieldTypes);
}
function fromZodIssue(issue, fieldTypes) {
	const result = {
		path: formatIssuePath(issue.path),
		code: issue.code,
		message: issue.message
	};
	switch (issue.code) {
		case "invalid_type":
		case "invalid_union":
		case "invalid_value":
			if (issue.input == null && isFieldOrSubFieldPath(issue.path, fieldTypes)) result.code = "required";
			break;
		case "too_small":
			result.origin = issue.origin;
			if (typeof issue.minimum === "number") result.minimum = issue.minimum;
			if (issue.input === "" && isSubFieldPath(issue.path, fieldTypes)) result.code = "required";
			break;
		case "too_big":
			result.origin = issue.origin;
			if (typeof issue.maximum === "number") result.maximum = issue.maximum;
			break;
		case "invalid_format": result.format = issue.format;
	}
	return result;
}
/** Validate field values without querying reference targets. */
function validateContentFields(collection, fields, data, options = {}) {
	const issues = [];
	const unsupportedField = fields.find((field) => field.unsupportedType);
	if (unsupportedField?.unsupportedType) {
		const { type, path } = unsupportedField.unsupportedType;
		return {
			ok: false,
			error: {
				code: "UNSUPPORTED_FIELD_TYPE",
				message: `Collection '${collection}' field '${unsupportedField.slug}' uses unsupported field type '${type}' at '${path}'`
			}
		};
	}
	const knownFields = new Set(fields.map((f) => f.slug));
	for (const key of Object.keys(data)) {
		if (key.startsWith("_")) continue;
		if (!knownFields.has(key)) issues.push({
			path: key,
			code: "unknown_field",
			message: `unknown field on collection '${collection}'`
		});
	}
	const baseSchema = generateZodSchema({ fields });
	const parsed = (options.partial ? baseSchema.partial() : baseSchema).safeParse(data, { reportInput: true });
	if (!parsed.success) {
		const fieldTypes = new Map(fields.map((f) => [f.slug, f.type]));
		for (const issue of parsed.error.issues) issues.push(fromZodIssue(issue, fieldTypes));
	}
	for (const field of fields) {
		if (!field.required) continue;
		const present = Object.hasOwn(data, field.slug);
		if (options.partial && !present) continue;
		if (data[field.slug] === "") issues.push({
			path: field.slug,
			code: "required",
			message: "required (empty value not allowed)"
		});
	}
	if (issues.length === 0) return { ok: true };
	return {
		ok: false,
		error: {
			code: "VALIDATION_ERROR",
			message: issues.map((issue) => `${issue.path}: ${issue.message}`).join("; "),
			details: { issues }
		}
	};
}
export { validateContentFields as t };
