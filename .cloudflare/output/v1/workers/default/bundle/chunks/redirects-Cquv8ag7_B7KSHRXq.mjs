globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, S as number, f as array, j as union, k as string, l as _enum, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { n as datetime } from "./iso_hmlCiQ-q.mjs";
import { n as number$1 } from "./coerce_B3WW5mbA.mjs";
import { r as isTerminalStatus, t as REDIRECT_RULE_STATUSES } from "./status-YNeMN6hW_C4-UDcCB.mjs";
import { n as cursorPaginationQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
// node_modules/emdash/dist/redirects-Cquv8ag7.mjs
var redirectType = number$1().int().refine((n) => REDIRECT_RULE_STATUSES.includes(n), { message: "Redirect type must be 301, 302, 307, 308, 410, or 451" });
/** Matches CR or LF characters */
var CRLF = /[\r\n]/;
/** Path must start with / and not be protocol-relative, contain no CRLF, and no path traversal */
var urlPath = string().min(1).refine((s) => s.startsWith("/") && !s.startsWith("//"), { message: "Must be a path starting with / (no protocol-relative URLs)" }).refine((s) => !CRLF.test(s), { message: "URL must not contain newline characters" }).refine((s) => {
	try {
		return !decodeURIComponent(s).split("/").includes("..");
	} catch {
		return false;
	}
}, { message: "URL must not contain path traversal segments" });
var createRedirectBody = object({
	source: urlPath,
	destination: union([urlPath, literal("")]).optional(),
	type: redirectType.optional().default(301),
	enabled: boolean().optional().default(true),
	groupName: string().nullish()
}).refine((o) => isTerminalStatus(o.type ?? 301) || !!o.destination, {
	message: "destination is required for redirect types (301, 302, 307, 308)",
	path: ["destination"]
}).meta({ id: "CreateRedirectBody" });
var updateRedirectBody = object({
	source: urlPath.optional(),
	destination: union([urlPath, literal("")]).optional(),
	type: redirectType.optional(),
	enabled: boolean().optional(),
	groupName: string().nullish()
}).refine((o) => Object.values(o).some((v) => v !== void 0), { message: "At least one field must be provided" }).meta({ id: "UpdateRedirectBody" });
var redirectsListQuery = cursorPaginationQuery.extend({
	search: string().optional(),
	group: string().optional(),
	enabled: _enum(["true", "false"]).transform((v) => v === "true").optional(),
	auto: _enum(["true", "false"]).transform((v) => v === "true").optional()
}).meta({ id: "RedirectsListQuery" });
var notFoundListQuery = cursorPaginationQuery.extend({ search: string().optional() }).meta({ id: "NotFoundListQuery" });
var notFoundSummaryQuery = object({ limit: number$1().int().min(1).max(100).optional().default(50) });
var notFoundPruneBody = object({ olderThan: datetime({ message: "olderThan must be an ISO 8601 datetime" }).or(datetime({
	precision: -1,
	message: "olderThan must be an ISO 8601 datetime"
})) }).meta({ id: "NotFoundPruneBody" });
var redirectSchema = object({
	id: string(),
	source: string(),
	destination: string(),
	type: number().int(),
	isPattern: boolean(),
	enabled: boolean(),
	hits: number().int(),
	lastHitAt: string().nullable(),
	groupName: string().nullable(),
	auto: boolean(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "Redirect" });
var redirectListResponseSchema = object({
	items: array(redirectSchema),
	nextCursor: string().optional(),
	loopRedirectIds: array(string()).optional()
}).meta({ id: "RedirectListResponse" });
var notFoundEntrySchema = object({
	id: string(),
	path: string(),
	referrer: string().nullable(),
	userAgent: string().nullable(),
	ip: string().nullable(),
	createdAt: string()
}).meta({ id: "NotFoundEntry" });
var notFoundListResponseSchema = object({
	items: array(notFoundEntrySchema),
	nextCursor: string().optional()
}).meta({ id: "NotFoundListResponse" });
var notFoundSummarySchema = object({
	path: string(),
	count: number().int(),
	lastSeen: string(),
	topReferrer: string().nullable()
}).meta({ id: "NotFoundSummary" });
var notFoundSummaryResponseSchema = object({ items: array(notFoundSummarySchema) }).meta({ id: "NotFoundSummaryResponse" });
export { notFoundSummaryQuery as a, redirectSchema as c, notFoundPruneBody as i, redirectsListQuery as l, notFoundListQuery as n, notFoundSummaryResponseSchema as o, notFoundListResponseSchema as r, redirectListResponseSchema as s, createRedirectBody as t, updateRedirectBody as u };
