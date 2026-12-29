globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as isMissingTableError } from "./db-errors-DFMn-g6o_Dx4FaWCY.mjs";
import { T as validateIdentifier } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { u as SchemaRegistry } from "./registry-Dg5xaqhx_BsJjXlnZ.mjs";
import { t as validateContentFields } from "./content-validation-DCab6Ar5_Dnm7StMS.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
// node_modules/emdash/dist/validation-DTstp9NX.mjs
/**
* Field-level validation for content create / update.
*
* Wires the existing `generateZodSchema()` pipeline (`schema/zod-generator.ts`)
* into the handler boundary so REST and MCP both get the same enforcement:
*
*  - required fields must be present and non-empty
*  - select / multiSelect values must match the configured options
*  - reference fields must resolve to a real, non-trashed target
*
* Errors surface as `{ code: "VALIDATION_ERROR", message, details: { issues } }`.
* The message lists every offending field so callers can fix everything in a
* single round trip; `issues` carries the same failures one by one, with a
* code and any bound that failed, so the admin can word them for editors.
*/
/** Treat `undefined`, `null`, and `""` as "not set". */
function isMissing(value) {
	return value === void 0 || value === null || value === "";
}
/**
* Resolve the target collection slug for a reference field.
*
* Schema-defined reference fields (the static `reference()` factory in
* `fields/reference.ts`) put the target in `options.collection`. The MCP
* `schema_create_field` tool also puts it there. Tests and some admin paths
* stash it inside `validation.collection` directly; we accept both.
*/
function getReferenceTargetCollection(field) {
	const fromOptions = field.options?.collection;
	if (typeof fromOptions === "string" && fromOptions.length > 0) return fromOptions;
	const validation = field.validation;
	if (validation && "collection" in validation) {
		const fromValidation = validation.collection;
		if (typeof fromValidation === "string" && fromValidation.length > 0) return fromValidation;
	}
}
/**
* Validate `data` against the collection's field definitions.
*
* `partial: true` switches Zod into partial mode so updates can include
* only the fields being changed without tripping required-field errors on
* fields the caller didn't touch. Required fields that ARE present in
* partial-mode data still get the empty-string check below.
*/
async function validateContentData(db, collection, data, options = {}) {
	const collectionWithFields = options.collectionWithFields ?? await new SchemaRegistry(db).getCollectionWithFields(collection);
	if (!collectionWithFields) return {
		ok: false,
		error: {
			code: "COLLECTION_NOT_FOUND",
			message: `Collection '${collection}' not found`
		}
	};
	const fieldResult = validateContentFields(collection, collectionWithFields.fields, data, options);
	const issues = [];
	if (!fieldResult.ok) {
		if (fieldResult.error.code === "UNSUPPORTED_FIELD_TYPE") return fieldResult;
		issues.push(...fieldResult.error.details.issues);
	}
	const refsByTarget = /* @__PURE__ */ new Map();
	for (const field of collectionWithFields.fields) {
		if (field.type !== "reference") continue;
		if (options.partial && !Object.hasOwn(data, field.slug)) continue;
		const value = data[field.slug];
		if (isMissing(value)) continue;
		if (typeof value !== "string") continue;
		const target = getReferenceTargetCollection(field);
		if (!target) continue;
		const list = refsByTarget.get(target) ?? [];
		list.push({
			field: field.slug,
			id: value
		});
		refsByTarget.set(target, list);
	}
	for (const [target, refs] of refsByTarget) {
		try {
			validateIdentifier(target, "reference target collection");
		} catch {
			for (const ref of refs) issues.push({
				path: ref.field,
				code: "invalid_reference_target",
				message: `invalid reference target collection '${target}'`
			});
			continue;
		}
		const ids = [...new Set(refs.map((r) => r.id))];
		const tableName = `ec_${target}`;
		const found = /* @__PURE__ */ new Set();
		let targetTableMissing = false;
		for (const idChunk of chunks(ids, 50)) try {
			const rows = await sql`
					SELECT id FROM ${sql.ref(tableName)}
					WHERE id IN (${sql.join(idChunk)})
					AND deleted_at IS NULL
				`.execute(db);
			for (const row of rows.rows) found.add(row.id);
		} catch (error) {
			if (isMissingTableError(error)) {
				targetTableMissing = true;
				break;
			}
			throw error;
		}
		for (const ref of refs) if (targetTableMissing || !found.has(ref.id)) issues.push({
			path: ref.field,
			code: "reference_not_found",
			message: `target '${ref.id}' not found in collection '${target}'`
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
export { validateContentData };
