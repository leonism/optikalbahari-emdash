globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as LOCALE_CODE_PATTERN } from "./config_DV0ghPXI.mjs";
import { C as object, N as url, S as number, k as string, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { n as number$1 } from "./coerce_B3WW5mbA.mjs";
// node_modules/emdash/dist/common-a70HOPj8.mjs
/** Valid role level values */
var VALID_ROLE_LEVELS = /* @__PURE__ */ new Set([
	10,
	20,
	30,
	40,
	50
]);
/** Role level — coerces string/number to valid RoleLevel (10|20|30|40|50) */
var roleLevel = number$1().int().refine((n) => VALID_ROLE_LEVELS.has(n), { message: "Invalid role level. Must be 10, 20, 30, 40, or 50" });
/** Pagination query params — cursor-based */
var cursorPaginationQuery = object({
	cursor: string().max(2048).optional().meta({ description: "Opaque cursor for pagination" }),
	limit: number$1().int().min(1).max(100).optional().default(50).meta({ description: "Maximum number of items to return (1-100, default 50)" })
}).meta({ id: "CursorPaginationQuery" });
object({
	limit: number$1().int().min(1).max(100).optional().default(50),
	offset: number$1().int().min(0).optional().default(0)
}).meta({ id: "OffsetPaginationQuery" });
/** Slug pattern: lowercase letters, digits, underscores; starts with letter */
var slugPattern = /^[a-z][a-z0-9_]*$/;
/** Matches http(s) scheme at start of URL */
var HTTP_SCHEME_RE = /^https?:\/\//i;
/** Validates that a URL string uses http or https scheme. Rejects javascript:/data: URI XSS vectors. */
var httpUrl = url().refine((url) => HTTP_SCHEME_RE.test(url), "URL must use http or https");
/**
* BCP 47 locale code — language with optional script/region subtags (e.g. en, en-US, pt-BR, es-419, zh-Hant).
* Validation is case-insensitive, but the value is preserved verbatim because the site config, stored
* `locale` columns, and public query path all keep the raw BCP-47 casing.
*/
var localeCode = string().regex(LOCALE_CODE_PATTERN, "Invalid locale code");
/** Shared `?locale=xx` query shape for endpoints that filter by locale. */
var localeFilterQuery = object({ locale: localeCode.optional() }).meta({ id: "LocaleFilterQuery" });
/** Standard API error response */
var apiErrorSchema = object({
	success: literal(false).meta({ description: "Discriminant: always false for errors" }),
	error: object({
		code: string().meta({
			description: "Machine-readable error code",
			examples: ["NOT_FOUND"]
		}),
		message: string().meta({ description: "Human-readable error message" })
	})
}).meta({ id: "ApiError" });
/** Wrap a data schema in the standard success envelope: { success: true, data: T } */
function successEnvelope(dataSchema) {
	return object({
		success: literal(true).meta({ description: "Discriminant: always true for success" }),
		data: dataSchema
	});
}
/** Standard delete response */
var deleteResponseSchema = object({ deleted: literal(true) }).meta({ id: "DeleteResponse" });
/** Media delete response: `storageDeleted` is false when the stored file survived and is retried by cleanup */
var mediaDeleteResponseSchema = deleteResponseSchema.extend({ storageDeleted: boolean() }).meta({ id: "MediaDeleteResponse" });
object({ count: number().int().min(0) }).meta({ id: "CountResponse" });
export { localeCode as a, roleLevel as c, httpUrl as i, slugPattern as l, cursorPaginationQuery as n, localeFilterQuery as o, deleteResponseSchema as r, mediaDeleteResponseSchema as s, apiErrorSchema as t, successEnvelope as u };
