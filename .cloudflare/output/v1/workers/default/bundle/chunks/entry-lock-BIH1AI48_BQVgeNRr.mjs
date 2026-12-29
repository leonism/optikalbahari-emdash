globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, E as record, M as unknown, S as number, bt as NEVER, f as array, g as email, h as discriminatedUnion, j as union, k as string, l as _enum, p as boolean, u as _null, v as lazy, x as never, y as literal } from "./schemas_BUx4pITq.mjs";
import { n as datetime, t as date } from "./iso_hmlCiQ-q.mjs";
import { n as number$1, t as boolean$1 } from "./coerce_B3WW5mbA.mjs";
import { t as SEARCH_TOKENIZERS } from "./types-4GvfIdxm_C26xTixO.mjs";
import { t as compileUrlPattern } from "./url-pattern-CIEosCUp_LA7uewog.mjs";
import { a as localeCode, c as roleLevel, i as httpUrl, l as slugPattern$1, n as cursorPaginationQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
// node_modules/emdash/dist/entry-lock-BIH1AI48.mjs
/** Slug pattern: lowercase letters, digits, and hyphens; must start with a letter */
var bylineSlugPattern = /^[a-z][a-z0-9-]*$/;
var bylineSummarySchema = object({
	id: string(),
	slug: string(),
	displayName: string(),
	bio: string().nullable(),
	avatarMediaId: string().nullable(),
	avatarStorageKey: string().nullish(),
	avatarAlt: string().nullish(),
	avatarBlurhash: string().nullish(),
	avatarDominantColor: string().nullish(),
	websiteUrl: string().nullable(),
	userId: string().nullable(),
	isGuest: boolean(),
	createdAt: string(),
	updatedAt: string(),
	locale: string(),
	translationGroup: string().nullable(),
	customFields: record(string(), union([
		string(),
		boolean(),
		_null()
	])).optional()
}).meta({ id: "BylineSummary" });
var bylineCreditSchema = object({
	byline: bylineSummarySchema,
	sortOrder: number().int(),
	roleLabel: string().nullable(),
	source: _enum(["explicit", "inferred"]).optional().meta({ description: "Whether this credit was explicitly assigned or inferred from authorId" })
}).meta({ id: "BylineCredit" });
var contentBylineInputSchema = object({
	bylineId: string().min(1),
	roleLabel: string().nullish()
}).meta({ id: "ContentBylineInput" });
var bylinesListQuery = cursorPaginationQuery.extend({
	search: string().optional(),
	isGuest: boolean$1().optional(),
	userId: string().optional(),
	locale: localeCode.optional()
}).meta({ id: "BylinesListQuery" });
var bylineCreateBody = object({
	slug: string().min(1).regex(bylineSlugPattern, "Slug must contain only lowercase letters, digits, and hyphens"),
	displayName: string().min(1),
	bio: string().nullish(),
	avatarMediaId: string().nullish(),
	websiteUrl: httpUrl.nullish(),
	userId: string().nullish(),
	isGuest: boolean().optional(),
	locale: localeCode.optional(),
	translationOf: string().min(1).optional(),
	customFields: record(string(), unknown()).optional()
}).meta({ id: "BylineCreateBody" });
var bylineTranslationCreateBody = object({
	locale: localeCode,
	slug: string().min(1).regex(bylineSlugPattern, "Slug must contain only lowercase letters, digits, and hyphens").optional(),
	displayName: string().min(1).optional(),
	bio: string().nullish(),
	avatarMediaId: string().nullish(),
	websiteUrl: httpUrl.nullish()
}).meta({ id: "BylineTranslationCreateBody" });
object({ items: array(bylineSummarySchema) }).meta({ id: "BylineTranslationsResponse" });
var bylineUpdateBody = object({
	slug: string().min(1).regex(bylineSlugPattern, "Slug must contain only lowercase letters, digits, and hyphens").optional(),
	displayName: string().min(1).optional(),
	bio: string().nullish(),
	avatarMediaId: string().nullish(),
	websiteUrl: httpUrl.nullish(),
	userId: string().nullish(),
	isGuest: boolean().optional(),
	customFields: record(string(), unknown()).optional()
}).meta({ id: "BylineUpdateBody" });
object({
	items: array(bylineSummarySchema),
	nextCursor: string().optional()
}).meta({ id: "BylineListResponse" });
var slugPattern = /^[a-z][a-z0-9_]*$/;
var collectionSlug$1 = string().min(1).max(63).regex(slugPattern, "Invalid collection slug format");
/** NULL means unlimited on that side. */
var roleLimit = number().int().positive().nullable().optional();
var roleLabelSingular = string().min(1).max(200).nullable().optional();
var createRelationBody = object({
	slug: string().min(1).max(63).regex(slugPattern, "Slug must be lowercase alphanumeric with underscores"),
	parentCollection: collectionSlug$1,
	childCollection: collectionSlug$1,
	parentLabel: string().min(1).max(200),
	parentLabelSingular: roleLabelSingular,
	childLabel: string().min(1).max(200),
	childLabelSingular: roleLabelSingular,
	maxChildrenPerParent: roleLimit,
	maxParentsPerChild: roleLimit
}).meta({ id: "CreateRelationBody" });
var relationListQuery = object({ collection: collectionSlug$1.optional().meta({ description: "Only relations with this collection on one end" }) }).meta({ id: "RelationListQuery" });
var updateRelationBody = object({
	parentLabel: string().min(1).max(200).optional(),
	parentLabelSingular: roleLabelSingular,
	childLabel: string().min(1).max(200).optional(),
	childLabelSingular: roleLabelSingular,
	maxChildrenPerParent: roleLimit,
	maxParentsPerChild: roleLimit
}).refine((body) => Object.values(body).some((value) => value !== void 0), { message: "At least one field is required" }).meta({ id: "UpdateRelationBody" });
/** A relation plus what deleting it would take: the fields that view it and
* how many links it holds. */
var relationWithUsageSchema = object({
	id: string(),
	slug: string(),
	parentCollection: string(),
	childCollection: string(),
	parentLabel: string(),
	parentLabelSingular: string().nullable(),
	childLabel: string(),
	childLabelSingular: string().nullable(),
	maxChildrenPerParent: number().int().nullable(),
	maxParentsPerChild: number().int().nullable()
}).meta({ id: "RelationDef" }).extend({
	boundFields: array(object({
		collectionSlug: string(),
		fieldSlug: string(),
		side: _enum(["parent", "child"])
	})),
	linkCount: number().int()
}).meta({ id: "RelationWithUsage" });
object({ relations: array(relationWithUsageSchema) }).meta({ id: "RelationListResponse" });
object({ relation: relationWithUsageSchema }).meta({ id: "RelationResponse" });
var entryRefSchema = object({
	id: string(),
	slug: string().nullable(),
	collection: string(),
	title: string().nullable(),
	locale: string().nullable(),
	translationGroup: string().nullable(),
	sortOrder: number().int().optional()
}).meta({ id: "ReferenceEntryRef" });
var referenceChildrenResponseSchema = object({
	children: array(entryRefSchema),
	nextCursor: string().optional()
}).meta({ id: "ReferenceChildrenResponse" });
object({
	parents: array(entryRefSchema),
	nextCursor: string().optional()
}).meta({ id: "ReferenceParentsResponse" });
var contentDateTime = datetime({
	offset: true,
	message: "must be an ISO 8601 datetime"
}).or(datetime({
	offset: true,
	precision: -1,
	message: "must be an ISO 8601 datetime"
}));
/** SEO input — per-content meta fields */
var contentSeoInput = object({
	title: string().max(200).nullish(),
	description: string().max(500).nullish(),
	image: string().nullish().describe("Sharing image URL: an absolute URL or /_emdash/api/media/file/<storageKey>, not a media ID. Use null to clear."),
	canonical: httpUrl.nullish(),
	noIndex: boolean().optional()
}).meta({ id: "ContentSeoInput" });
/** ISO 8601 date or datetime bound for the content-list date range filter. */
var contentDateBound = union([contentDateTime, date({ message: "must be an ISO 8601 date" })]).optional();
/**
* Byline ids for the content-list filter: either the literal `none` or a
* comma-separated list, parsed into an array.
*
* The 25-id cap keeps the `IN (...)` clause clear of D1's bound-parameter
* ceiling once the rest of the list query's placeholders are counted
* (`SQL_BATCH_SIZE` is 50 for a query binding nothing else).
*/
var bylineFilterParam = string().trim().min(1).max(2e3).optional().transform((value) => value === void 0 ? void 0 : value === "none" ? "none" : [...new Set(value.split(",").map((id) => id.trim()))].filter((id) => id.length > 0)).refine((value) => value === void 0 || value === "none" || value.length <= 25, { message: "at most 25 bylines may be selected" }).refine((value) => value === void 0 || value === "none" || value.length > 0, { message: "must contain at least one byline id" });
/** Query-string boolean. Explicit values only — `z.coerce.boolean()` reads "false" as true. */
var booleanParam = _enum([
	"1",
	"0",
	"true",
	"false"
]).optional().transform((value) => value === "1" || value === "true");
var contentFieldComparable = union([string().max(2048), number()]);
var contentFieldFilterScalar = union([
	contentFieldComparable,
	boolean(),
	_null()
]);
var contentFieldFilterValue = union([
	contentFieldFilterScalar,
	object({ in: array(union([contentFieldComparable, boolean()])).min(1).max(50) }).strict(),
	object({
		gt: contentFieldComparable.optional(),
		gte: contentFieldComparable.optional(),
		lt: contentFieldComparable.optional(),
		lte: contentFieldComparable.optional()
	}).strict().refine((value) => Object.values(value).some((bound) => bound !== void 0), { message: "Range filter must include at least one bound" })
]);
function contentFieldFilterOperandCount(value) {
	if (value === null) return 0;
	if (!value || typeof value !== "object" || Array.isArray(value)) return 1;
	if ("in" in value && Array.isArray(value.in)) return value.in.length;
	return Object.values(value).filter((bound) => bound !== void 0).length;
}
/** AND-combined filters over custom fields explicitly marked as indexed. */
var contentFieldFiltersSchema = record(string().max(128).regex(/^[a-z][a-z0-9_]*$/, "must be a safe field identifier"), contentFieldFilterValue).refine((filters) => Object.keys(filters).length <= 20, { message: "At most 20 indexed field filters are allowed" }).refine((filters) => Object.values(filters).reduce((total, value) => total + contentFieldFilterOperandCount(value), 0) <= 50, { message: `Indexed field filters have a total operand budget of 50` });
var contentFieldFiltersQuery = string().max(8192).transform((value, ctx) => {
	try {
		return JSON.parse(value);
	} catch {
		ctx.addIssue({
			code: "custom",
			message: "must be valid JSON"
		});
		return NEVER;
	}
}).pipe(contentFieldFiltersSchema);
/** Statuses the content list can filter by. */
var CONTENT_STATUSES = [
	"draft",
	"published",
	"scheduled",
	"archived",
	"pending",
	"private",
	"future"
];
var pageParam = number$1().int().min(1).max(Number.MAX_SAFE_INTEGER).optional().meta({ description: "1-based page number, for numbered pages instead of a cursor" });
var contentListQuery = cursorPaginationQuery.extend({
	page: pageParam,
	status: _enum([...CONTENT_STATUSES, "all"]).optional().transform((status) => status === "all" ? void 0 : status),
	orderBy: string().optional(),
	order: _enum(["asc", "desc"]).optional(),
	locale: localeCode.optional(),
	q: string().trim().min(1).max(200).optional(),
	authorId: string().min(1).max(64).optional(),
	dateField: _enum([
		"createdAt",
		"updatedAt",
		"publishedAt"
	]).optional(),
	dateFrom: contentDateBound,
	dateTo: contentDateBound,
	bylines: bylineFilterParam,
	includeInferredBylines: booleanParam,
	fieldFilters: contentFieldFiltersQuery.optional()
}).refine(({ cursor, page }) => cursor === void 0 || page === void 0, {
	message: "cursor and page cannot be used together",
	path: ["page"]
}).transform(({ bylines, ...rest }) => ({
	...rest,
	bylinesNone: bylines === "none",
	bylines: bylines === "none" ? void 0 : bylines
})).meta({ id: "ContentListQuery" });
var MAX_CALENDAR_RANGE_MS = 53568e5;
/** Canonical UTC form, so bounds compare as text against stored timestamps. */
var calendarBound = datetime({
	offset: true,
	message: "must be an ISO 8601 datetime"
}).transform((value) => new Date(value).toISOString());
/** Calendar range: `from` inclusive, `to` exclusive, at most 62 days apart. */
var calendarQuery = cursorPaginationQuery.extend({
	from: calendarBound,
	to: calendarBound
}).refine((query) => query.from < query.to, {
	message: "to must be after from",
	path: ["to"]
}).refine((query) => Date.parse(query.to) - Date.parse(query.from) <= MAX_CALENDAR_RANGE_MS, {
	message: "the range can span at most 62 days",
	path: ["to"]
});
/** ISO 8601 datetime for `publishedAt` / `createdAt`. Routes gate writes behind `content:publish_any`. */
var contentDateOverride = contentDateTime.nullish();
var overrideLockFlag = boolean().optional().meta({ description: "Write even though another editor holds this entry's edit lock. Without it the write is refused with 409 ENTRY_LOCKED." });
var contentCreateBody = object({
	data: record(string(), unknown()),
	slug: string().nullish(),
	status: _enum(["draft"]).optional(),
	bylines: array(contentBylineInputSchema).optional(),
	locale: localeCode.optional(),
	translationOf: string().optional(),
	seo: contentSeoInput.optional(),
	taxonomies: record(string(), array(string())).optional().meta({ description: "Taxonomy term assignments as { taxonomyName: [termSlug, ...] }, resolved in the entry's locale." }),
	references: record(string(), array(string()).max(1e3)).optional().meta({ description: "Reference selections as { fieldSlug: [entryId, ...] }, in display order. Written as content-reference links in the same transaction as the entry. A field bound to the child end of its relation selects the entries pointing at this one, which carry no order." }),
	publishedAt: contentDateOverride,
	createdAt: contentDateOverride,
	migrateBlocks: boolean().optional(),
	replaceBlocks: boolean().optional()
}).meta({ id: "ContentCreateBody" });
var contentUpdateBody = object({
	data: record(string(), unknown()).optional(),
	slug: string().nullish(),
	status: _enum(["draft"]).optional(),
	authorId: string().nullish(),
	bylines: array(contentBylineInputSchema).optional(),
	_rev: string().optional().meta({ description: "Opaque revision token for optimistic concurrency" }),
	skipRevision: boolean().optional(),
	overrideLock: overrideLockFlag,
	seo: contentSeoInput.optional(),
	taxonomies: record(string(), array(string())).optional().meta({ description: "Replace taxonomy assignments as { taxonomyName: [termSlug, ...] }. Only named taxonomies are touched; pass an empty array to clear a taxonomy." }),
	references: record(string(), array(string()).max(1e3)).optional().meta({ description: "Reference selections as { fieldSlug: [entryId, ...] }, in display order. Written as content-reference links in the same transaction as the entry. A field bound to the child end of its relation selects the entries pointing at this one, which carry no order." }),
	expected: object({
		bylines: array(contentBylineInputSchema).optional(),
		references: record(string(), array(string()).max(1e3)).optional()
	}).optional().meta({ description: "The bylines and reference selections this save was based on, as a read of the entry returned them (every page of a reference field). When a stored list no longer matches, nothing is written and the save fails with 409 LIST_CONFLICT, so the client can read the entry again and rebase its change." }),
	publishedAt: contentDateOverride,
	migrateBlocks: boolean().optional(),
	replaceBlocks: boolean().optional()
}).meta({ id: "ContentUpdateBody" });
var contentScheduleBody = object({
	scheduledAt: contentDateTime.meta({
		description: "ISO 8601 datetime with Z or an explicit offset for scheduled publishing",
		examples: ["2025-06-15T09:00:00Z"]
	}),
	overrideLock: overrideLockFlag,
	_rev: string().optional().meta({ description: "Opaque revision token for optimistic concurrency" })
}).meta({ id: "ContentScheduleBody" });
var contentRevisionConditionBody = object({
	_rev: string().optional().meta({ description: "Opaque revision token for optimistic concurrency" }),
	overrideLock: overrideLockFlag
}).meta({ id: "ContentRevisionConditionBody" });
var revisionRestoreBody = object({ overrideLock: overrideLockFlag });
var contentPublishBody = contentRevisionConditionBody.extend({ publishedAt: contentDateTime.optional().meta({ description: "Optional ISO 8601 datetime to backdate the publish (e.g. when migrating content). Requires content:publish_any permission. Without this, existing published_at is preserved on re-publish." }) }).meta({ id: "ContentPublishBody" });
var contentPreviewUrlBody = object({
	expiresIn: union([string(), number()]).optional(),
	pathPattern: string().optional()
}).meta({ id: "ContentPreviewUrlBody" });
var contentTermsBody = object({
	termIds: array(string()),
	expected: array(string()).optional().meta({ description: "The term ids this change was based on, as a read of the entry's terms returned them. When the entry's terms no longer match, nothing is written and the request fails with 409 LIST_CONFLICT." })
}).meta({ id: "ContentTermsBody" });
/** A single term variant returned as part of an entry's term assignments. */
var contentEntryTermSchema = object({
	id: string(),
	name: string().meta({ description: "Taxonomy name" }),
	slug: string(),
	label: string(),
	parentId: string().nullable(),
	locale: localeCode,
	translationGroup: string().nullable()
}).meta({ id: "ContentEntryTerm" });
/** Term assignments response for the content terms endpoint. */
var contentTermsResponseSchema = object({
	terms: array(contentEntryTermSchema),
	unresolved: array(object({
		translationGroup: string(),
		availableLocales: array(localeCode),
		translations: array(object({
			id: string(),
			slug: string(),
			locale: localeCode
		}))
	})),
	entryLocale: localeCode,
	defaultLocale: localeCode,
	implicitDefaultLocale: boolean()
}).meta({ id: "ContentTermsResponse" });
var contentTrashQuery = cursorPaginationQuery.extend({
	page: pageParam,
	locale: localeCode.optional().meta({ description: "Restrict the trash listing to entries in this locale" })
}).refine(({ cursor, page }) => cursor === void 0 || page === void 0, {
	message: "cursor and page cannot be used together",
	path: ["page"]
}).meta({ id: "ContentTrashQuery" });
/** SEO metadata on a content item */
var contentSeoSchema = object({
	title: string().nullable(),
	description: string().nullable(),
	image: string().nullable(),
	canonical: string().nullable(),
	noIndex: boolean()
}).meta({ id: "ContentSeo" });
/** A single content item as returned by the API */
var contentItemSchema = object({
	id: string(),
	type: string().meta({ description: "Collection slug this item belongs to" }),
	slug: string().nullable(),
	status: string().meta({ description: "draft, published, or scheduled" }),
	data: record(string(), unknown()).meta({ description: "User-defined field values" }),
	authorId: string().nullable(),
	primaryBylineId: string().nullable(),
	byline: bylineSummarySchema.nullable().optional(),
	bylines: array(bylineCreditSchema).optional(),
	createdAt: string(),
	updatedAt: string(),
	publishedAt: string().nullable(),
	scheduledAt: string().nullable(),
	liveRevisionId: string().nullable(),
	draftRevisionId: string().nullable().optional().meta({ description: "Omitted for callers without content:read_drafts" }),
	version: number().int().optional().meta({ description: "Omitted for callers without content:read_drafts" }),
	locale: string().nullable(),
	translationGroup: string().nullable(),
	seo: contentSeoSchema.optional(),
	references: record(string(), referenceChildrenResponseSchema).optional()
}).meta({ id: "ContentItem" });
/** Response for single content item endpoints (get, create, update) */
var contentResponseSchema = object({
	item: contentItemSchema,
	_rev: string().optional().meta({ description: "Opaque revision token for optimistic concurrency" })
}).meta({ id: "ContentResponse" });
/** Response for restoring an item from trash */
var contentRestoreResponseSchema = object({
	restored: literal(true),
	item: contentItemSchema,
	_rev: string().meta({ description: "Opaque revision token for optimistic concurrency" })
}).meta({ id: "ContentRestoreResponse" });
/** Response for content list endpoints */
var contentListResponseSchema = object({
	items: array(contentItemSchema),
	nextCursor: string().optional(),
	total: number().int().nonnegative().optional()
}).meta({ id: "ContentListResponse" });
/** A distinct content author for the admin author filter */
var contentAuthorSchema = object({
	id: string(),
	name: string().nullable(),
	email: string().optional(),
	avatarUrl: string().nullable()
}).meta({ id: "ContentAuthor" });
/** Response for the content authors endpoint */
var contentAuthorsResponseSchema = object({ items: array(contentAuthorSchema) }).meta({ id: "ContentAuthorsResponse" });
/** Trashed content item */
var trashedContentItemSchema = object({
	id: string(),
	type: string(),
	slug: string().nullable(),
	status: string(),
	locale: string().nullable(),
	translationGroup: string().nullable(),
	data: record(string(), unknown()),
	authorId: string().nullable(),
	createdAt: string(),
	updatedAt: string(),
	publishedAt: string().nullable(),
	deletedAt: string()
}).meta({ id: "TrashedContentItem" });
/** Response for trashed content list */
var trashedContentListResponseSchema = object({
	items: array(trashedContentItemSchema),
	nextCursor: string().optional(),
	total: number().int().nonnegative().optional()
}).meta({ id: "TrashedContentListResponse" });
/** Response for content compare (live vs draft) */
var contentCompareResponseSchema = object({
	hasChanges: boolean(),
	live: record(string(), unknown()).nullable(),
	draft: record(string(), unknown()).nullable()
}).meta({ id: "ContentCompareResponse" });
/** Translation summary for a content item */
var contentTranslationSchema = object({
	id: string(),
	locale: string().nullable(),
	slug: string().nullable(),
	status: string(),
	updatedAt: string()
});
/** Response for content translations endpoint */
var contentTranslationsResponseSchema = object({
	translationGroup: string(),
	translations: array(contentTranslationSchema)
}).meta({ id: "ContentTranslationsResponse" });
var collectionSupportValues = _enum([
	"drafts",
	"revisions",
	"preview",
	"scheduling",
	"no-scheduling",
	"search",
	"seo"
]);
var collectionSourcePattern = /^(template:.+|import:.+|manual|discovered|seed)$/;
var collectionListColumns = array(string().min(1).max(63).regex(slugPattern$1, "Invalid field slug format"));
var systemDateField = _enum([
	"publishedAt",
	"createdAt",
	"updatedAt"
]);
var collectionDateField = union([systemDateField, string().min(1).max(63).regex(slugPattern$1, "Invalid field slug format")]);
var collectionAdminInputConfig = object({
	listColumns: collectionListColumns.max(4, `At most 4 list columns are allowed`).optional(),
	quickCreate: boolean().optional()
});
var collectionAdminResponseConfig = object({
	listColumns: collectionListColumns.optional(),
	quickCreate: boolean().optional()
});
var fieldTypeValues = _enum([
	"string",
	"text",
	"url",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect",
	"portableText",
	"image",
	"file",
	"reference",
	"json",
	"slug",
	"repeater",
	"blocks"
]);
var repeaterSubFieldValidation = object({ allowedMimeTypes: array(string().regex(/^[a-z0-9][a-z0-9!#$&^_+\-.]*\/[a-z0-9!#$&^_+\-.]*$/i, "Invalid MIME type")).min(1, "allowedMimeTypes must not be empty — omit the field to allow all types").max(64, "allowedMimeTypes may contain at most 64 entries").optional() });
var repeaterSubFieldSchema = object({
	slug: string().min(1).max(63).regex(slugPattern$1, "Invalid slug format"),
	type: _enum([
		"string",
		"text",
		"url",
		"number",
		"integer",
		"boolean",
		"datetime",
		"select",
		"image"
	]),
	label: string().min(1),
	required: boolean().optional(),
	options: array(string()).optional(),
	validation: repeaterSubFieldValidation.nullish().transform((value) => value ?? void 0).pipe(repeaterSubFieldValidation.optional()),
	darkVariant: boolean().optional()
}).superRefine((subField, ctx) => {
	if (subField.darkVariant !== void 0 && subField.type !== "image") ctx.addIssue({
		code: "custom",
		path: ["darkVariant"],
		message: `darkVariant is not supported for type "${subField.type}"`
	});
});
var urlPatternValue = string().superRefine((pattern, ctx) => {
	try {
		compileUrlPattern(pattern);
	} catch (error) {
		ctx.addIssue({
			code: "custom",
			message: error instanceof Error ? error.message : "Invalid URL pattern"
		});
	}
});
var fieldValidation = object({
	required: boolean().optional(),
	min: number().optional(),
	max: number().optional(),
	minLength: number().int().min(0).optional(),
	maxLength: number().int().min(0).optional(),
	pattern: string().optional(),
	options: array(string()).optional(),
	subFields: array(repeaterSubFieldSchema).min(1).optional(),
	minItems: number().int().min(0).optional(),
	maxItems: number().int().min(1).optional(),
	allowedMimeTypes: array(string().regex(/^[a-z0-9][a-z0-9!#$&^_+\-.]*\/[a-z0-9!#$&^_+\-.]*$/i, "Invalid MIME type")).min(1, "allowedMimeTypes must not be empty — omit the field to allow all types").max(64, "allowedMimeTypes may contain at most 64 entries").optional(),
	targetCollection: string().min(1).optional(),
	multiple: boolean().optional(),
	relation: string().min(1).max(63).regex(slugPattern$1, "Invalid relation slug format").optional(),
	relationSide: _enum(["parent", "child"]).optional(),
	allowedTypes: array(string().min(1).max(63).regex(slugPattern$1)).optional(),
	retiredTypes: array(string().min(1).max(63).regex(slugPattern$1)).optional()
}).superRefine((validation, ctx) => {
	for (const [minimum, maximum] of [
		["min", "max"],
		["minLength", "maxLength"],
		["minItems", "maxItems"]
	]) {
		const minimumValue = validation[minimum];
		const maximumValue = validation[maximum];
		if (minimumValue !== void 0 && maximumValue !== void 0 && minimumValue > maximumValue) ctx.addIssue({
			code: "custom",
			path: [maximum],
			message: `${maximum} must be greater than or equal to ${minimum}`
		});
	}
	if (validation.pattern !== void 0) try {
		RegExp(validation.pattern);
	} catch {
		ctx.addIssue({
			code: "custom",
			path: ["pattern"],
			message: "Invalid validation pattern"
		});
	}
}).optional();
var fieldWidgetOptions = record(string(), unknown()).optional();
/** Admin sidebar folder label; an empty string clears it like `null`. */
var navGroupValue = string().trim().max(100);
var createCollectionBody = object({
	slug: string().min(1).max(63).regex(slugPattern$1, "Invalid slug format"),
	label: string().min(1),
	labelSingular: string().optional(),
	description: string().optional(),
	icon: string().trim().max(64).optional(),
	admin: collectionAdminInputConfig.optional(),
	supports: array(collectionSupportValues).optional(),
	source: string().regex(collectionSourcePattern).optional(),
	urlPattern: urlPatternValue.optional(),
	routable: boolean().optional(),
	hasSeo: boolean().optional(),
	hidden: boolean().optional(),
	sortOrder: number().int().nullish(),
	editLocking: boolean().optional(),
	group: navGroupValue.nullish()
}).meta({ id: "CreateCollectionBody" });
var updateCollectionBody = object({
	label: string().min(1).optional(),
	labelSingular: string().optional(),
	description: string().optional(),
	icon: string().trim().max(64).optional(),
	admin: collectionAdminInputConfig.optional(),
	supports: array(collectionSupportValues).optional(),
	urlPattern: string().nullish(),
	routable: boolean().optional(),
	hasSeo: boolean().optional(),
	hidden: boolean().optional(),
	sortOrder: number().int().nullish(),
	group: navGroupValue.nullish(),
	commentsEnabled: boolean().optional(),
	commentsModeration: _enum([
		"all",
		"first_time",
		"none"
	]).optional(),
	commentsClosedAfterDays: number().int().min(0).optional(),
	commentsAutoApproveUsers: boolean().optional(),
	editLocking: boolean().optional(),
	titleField: string().min(1).max(63).regex(slugPattern$1, "Invalid field slug format").nullish(),
	dateField: collectionDateField.nullish()
}).meta({ id: "UpdateCollectionBody" });
var createFieldBody = object({
	slug: string().min(1).max(63).regex(slugPattern$1, "Invalid slug format"),
	label: string().min(1),
	type: fieldTypeValues,
	required: boolean().optional(),
	unique: boolean().optional(),
	defaultValue: unknown().optional(),
	validation: fieldValidation.nullable(),
	widget: string().optional(),
	options: fieldWidgetOptions,
	sortOrder: number().int().min(0).optional(),
	searchable: boolean().optional(),
	indexed: boolean().optional(),
	translatable: boolean().optional()
}).meta({ id: "CreateFieldBody" });
var updateFieldBody = object({
	label: string().min(1).optional(),
	type: fieldTypeValues.optional(),
	required: boolean().optional(),
	unique: boolean().optional(),
	defaultValue: unknown().optional(),
	validation: fieldValidation.nullable(),
	widget: string().optional(),
	options: fieldWidgetOptions,
	sortOrder: number().int().min(0).optional(),
	searchable: boolean().optional(),
	indexed: boolean().optional(),
	translatable: boolean().optional()
}).meta({ id: "UpdateFieldBody" });
var fieldReorderBody = object({ fieldSlugs: array(string().min(1)) }).meta({ id: "FieldReorderBody" });
var collectionReorderBody = object({ slugs: array(string().min(1)) }).meta({ id: "CollectionReorderBody" });
var orphanRegisterBody = object({
	label: string().optional(),
	labelSingular: string().optional(),
	description: string().optional()
}).meta({ id: "OrphanRegisterBody" });
object({ format: string().optional() });
var blockFieldTypeValues = _enum([
	"string",
	"text",
	"url",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect",
	"portableText",
	"image",
	"file",
	"repeater"
]);
var blockFieldValidation = object({
	min: number().optional(),
	max: number().optional(),
	minLength: number().int().min(0).optional(),
	maxLength: number().int().min(0).optional(),
	pattern: string().optional(),
	options: array(string()).optional(),
	subFields: array(repeaterSubFieldSchema).min(1).optional(),
	minItems: number().int().min(0).optional(),
	maxItems: number().int().min(1).optional(),
	allowedMimeTypes: array(string()).min(1).max(64).optional()
}).strict().optional();
var blockFieldDefinitionSchema = object({
	slug: string().min(1).max(63).regex(slugPattern$1, "Invalid field slug format"),
	label: string().min(1).max(200),
	type: blockFieldTypeValues,
	required: boolean().optional(),
	defaultValue: unknown().optional(),
	validation: blockFieldValidation,
	options: object({ darkVariant: boolean().optional() }).strict().optional()
}).strict();
var createBlockTypeBody = object({
	slug: string().min(1).max(63).regex(slugPattern$1, "Invalid block type slug format"),
	label: string().min(1).max(200),
	description: string().optional(),
	icon: string().optional(),
	category: string().optional(),
	fields: array(blockFieldDefinitionSchema)
}).strict().meta({ id: "CreateBlockTypeBody" });
var updateBlockTypeBody = object({
	expectedFingerprint: string().min(1),
	label: string().min(1).max(200).optional(),
	description: string().nullish(),
	icon: string().nullish(),
	category: string().nullish(),
	fields: array(blockFieldDefinitionSchema).optional(),
	breaking: boolean().optional()
}).strict().meta({ id: "UpdateBlockTypeBody" });
var activateBlockTypeVersionBody = object({ expectedFingerprint: string().min(1) }).strict().meta({ id: "ActivateBlockTypeVersionBody" });
var collectionGetQuery = object({ includeFields: string().transform((v) => v === "true").optional() });
var collectionSchema = object({
	id: string(),
	slug: string(),
	label: string(),
	labelSingular: string().nullable(),
	description: string().nullable(),
	icon: string().nullable(),
	admin: collectionAdminResponseConfig.optional(),
	supports: array(string()),
	source: string().nullable(),
	urlPattern: string().nullable(),
	routable: boolean(),
	hasSeo: boolean(),
	hidden: boolean(),
	sortOrder: number().int().nullable(),
	editLocking: boolean(),
	group: string().nullish(),
	createdAt: string(),
	updatedAt: string(),
	titleField: string().nullish(),
	dateField: string().nullish()
}).meta({ id: "Collection" });
var fieldSchema = object({
	id: string(),
	collectionId: string(),
	slug: string(),
	label: string(),
	type: fieldTypeValues,
	required: boolean(),
	unique: boolean(),
	defaultValue: unknown().nullable(),
	validation: record(string(), unknown()).nullable(),
	widget: string().nullable(),
	options: record(string(), unknown()).nullable(),
	blockTypes: array(lazy(() => blockTypeSchema)).optional(),
	blockTypeFingerprint: string().optional(),
	sortOrder: number().int(),
	searchable: boolean(),
	indexed: boolean(),
	translatable: boolean(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "Field" });
var collectionResponseSchema = object({ item: collectionSchema }).meta({ id: "CollectionResponse" });
var collectionWithFieldsResponseSchema = object({ item: collectionSchema.extend({ fields: array(fieldSchema) }) }).meta({ id: "CollectionWithFieldsResponse" });
var collectionListResponseSchema = object({ items: array(collectionSchema) }).meta({ id: "CollectionListResponse" });
var fieldResponseSchema = object({ item: fieldSchema }).meta({ id: "FieldResponse" });
var fieldListResponseSchema = object({ items: array(fieldSchema) }).meta({ id: "FieldListResponse" });
var blockTypeVersionSchema = object({
	id: string(),
	blockTypeId: string(),
	version: number().int().positive(),
	fields: array(blockFieldDefinitionSchema),
	fingerprint: string(),
	active: boolean(),
	unsupportedTypes: array(object({
		type: string(),
		path: string()
	}).strict()).optional(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "BlockTypeVersion" });
var blockTypeSchema = object({
	id: string(),
	slug: string(),
	label: string(),
	description: string().optional(),
	icon: string().optional(),
	category: string().optional(),
	currentVersion: number().int().positive(),
	source: _enum(["user", "seed"]),
	versions: array(blockTypeVersionSchema),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "BlockType" });
var blockTypeResponseSchema = object({ item: blockTypeSchema }).meta({ id: "BlockTypeResponse" });
var blockTypeListResponseSchema = object({ items: array(blockTypeSchema) }).meta({ id: "BlockTypeListResponse" });
var orphanedTableSchema = object({
	slug: string(),
	tableName: string(),
	rowCount: number().int()
}).meta({ id: "OrphanedTable" });
var orphanedTableListResponseSchema = object({ items: array(orphanedTableSchema) }).meta({ id: "OrphanedTableListResponse" });
var collectionSlug = string().min(1).max(63).regex(/^[a-z][a-z0-9_]*$/, "Invalid collection slug format");
var createTaxonomyDefBody = object({
	name: string().min(1).max(63).regex(/^[a-z][a-z0-9_]*$/, "Name must be lowercase alphanumeric with underscores"),
	label: string().min(1).max(200),
	labelSingular: string().min(1).max(200).optional(),
	hierarchical: boolean().optional(),
	collections: array(collectionSlug).max(100).optional(),
	locale: localeCode.optional(),
	translationOf: string().min(1).optional()
}).meta({ id: "CreateTaxonomyDefBody" });
/**
* `name` and `locale` are absent on purpose: both identify the definition row
* being written, and `.strict()` turns an attempt to change either into a 400
* rather than a silently ignored field.
*/
var updateTaxonomyDefBody = object({
	label: string().min(1).max(200).optional(),
	labelSingular: string().min(1).max(200).nullish(),
	hierarchical: boolean().optional(),
	collections: array(collectionSlug).max(100).optional()
}).strict().meta({ id: "UpdateTaxonomyDefBody" });
var createTermBody = object({
	slug: string().min(1).optional().meta({ description: "Term slug. Omit to derive a unique slug from the label." }),
	label: string().min(1),
	parentId: string().nullish(),
	description: string().optional(),
	locale: localeCode.optional(),
	translationOf: string().min(1).optional()
}).meta({ id: "CreateTermBody" });
var bulkTagBody = object({
	termId: string().min(1),
	apply: boolean().default(false),
	refreshOnly: boolean().optional(),
	items: array(union([object({
		collection: collectionSlug,
		id: string().min(1)
	}).strict(), object({ url: string().min(1).max(2048) }).strict()])).min(1).max(50)
}).strict().meta({ id: "BulkTagBody" });
var updateTermBody = object({
	slug: string().min(1).optional(),
	label: string().min(1).optional(),
	parentId: string().nullish(),
	description: string().optional()
}).meta({ id: "UpdateTermBody" });
var reorderTermsBody = object({
	parentId: string().min(1).nullish().meta({ description: "Parent term whose children are being ordered (translation_group or row id). Omit or null for the top level, which for a flat taxonomy is every term." }),
	ids: array(string().min(1)).max(100).meta({ description: "Terms to move, in the desired order — each a row id or translation_group. May be a subset of the group: the listed terms are permuted within the positions they already occupy and every other member keeps its place. An id outside the group is rejected with REORDER_MISMATCH." })
}).strict().meta({ id: "ReorderTermsBody" });
var termListQuery = object({
	locale: localeCode.optional(),
	includeCounts: _enum(["true", "false"]).transform((v) => v === "true").optional().default(true).meta({ description: "Include each term's visible-usage count. Pass false to skip the aggregate; `count` is then absent from every term." }),
	resolveFallback: _enum(["true", "false"]).transform((value) => value === "true").optional().default(false).meta({ description: "Resolve one term per translation group, preferring the requested locale and then the configured default locale." })
}).meta({ id: "TermListQuery" });
var taxonomyDefSchema = object({
	id: string(),
	name: string(),
	label: string(),
	labelSingular: string().optional(),
	hierarchical: boolean(),
	collections: array(string()),
	locale: string(),
	translationGroup: string().nullable()
}).meta({ id: "TaxonomyDef" });
var taxonomyDefTranslationsSchema = object({
	translationGroup: string().nullable(),
	translations: array(object({
		id: string(),
		name: string(),
		label: string(),
		locale: string()
	}))
}).meta({ id: "TaxonomyDefTranslations" });
var taxonomyListResponseSchema = object({ taxonomies: array(taxonomyDefSchema) }).meta({ id: "TaxonomyListResponse" });
var taxonomyResponseSchema = object({ taxonomy: taxonomyDefSchema }).meta({ id: "TaxonomyResponse" });
var termSchema = object({
	id: string(),
	name: string(),
	slug: string(),
	label: string(),
	parentId: string().nullable(),
	description: string().optional(),
	locale: string(),
	translationGroup: string().nullable()
}).meta({ id: "Term" });
object({
	translationGroup: string().nullable(),
	translations: array(object({
		id: string(),
		slug: string(),
		label: string(),
		locale: string()
	}))
}).meta({ id: "TermTranslations" });
var termWithCountSchema = object({
	id: string(),
	name: string(),
	slug: string(),
	label: string(),
	parentId: string().nullable(),
	description: string().optional(),
	count: number().int().optional(),
	children: array(lazy(() => termWithCountSchema)),
	locale: string(),
	translationGroup: string().nullable()
}).meta({ id: "TermWithCount" });
var termListResponseSchema = object({ terms: array(termWithCountSchema) }).meta({ id: "TermListResponse" });
var termResponseSchema = object({ term: termSchema }).meta({ id: "TermResponse" });
var termReorderResponseSchema = object({ reordered: literal(true) }).meta({ id: "TermReorderResponse" });
var termGetResponseSchema = object({ term: termSchema.extend({
	count: number().int(),
	children: array(object({
		id: string(),
		slug: string(),
		label: string()
	}))
}) }).meta({ id: "TermGetResponse" });
var sectionSource = _enum([
	"theme",
	"user",
	"import"
]);
var sectionsListQuery = object({
	source: sectionSource.optional(),
	search: string().optional(),
	limit: number$1().int().min(1).max(100).optional().default(50),
	cursor: string().max(2048).optional()
}).meta({ id: "SectionsListQuery" });
var createSectionBody = object({
	slug: string().min(1),
	title: string().min(1),
	description: string().optional(),
	keywords: array(string()).optional(),
	content: array(record(string(), unknown())),
	previewMediaId: string().optional(),
	source: _enum(["user", "import"]).optional(),
	themeId: string().optional()
}).meta({ id: "CreateSectionBody" });
var updateSectionBody = object({
	slug: string().min(1).optional(),
	title: string().min(1).optional(),
	description: string().optional(),
	keywords: array(string()).optional(),
	content: array(record(string(), unknown())).optional(),
	previewMediaId: string().nullish()
}).meta({ id: "UpdateSectionBody" });
var sectionSchema = object({
	id: string(),
	slug: string(),
	title: string(),
	description: string().nullable(),
	keywords: array(string()).nullable(),
	content: array(record(string(), unknown())),
	previewMediaId: string().nullable(),
	source: string(),
	themeId: string().nullable(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "Section" });
var sectionListResponseSchema = object({
	items: array(sectionSchema),
	nextCursor: string().optional()
}).meta({ id: "SectionListResponse" });
var mediaReferenceInput = object({
	mediaId: string(),
	alt: string().optional()
});
var socialSettings = object({
	twitter: string().optional(),
	github: string().optional(),
	facebook: string().optional(),
	instagram: string().optional(),
	linkedin: string().optional(),
	youtube: string().optional()
});
var seoSettingsInput = object({
	titleSeparator: string().max(10).optional(),
	defaultOgImage: mediaReferenceInput.nullable().optional(),
	robotsTxt: string().max(5e3).optional(),
	disallowAiTraining: boolean().optional(),
	googleVerification: string().max(100).optional(),
	bingVerification: string().max(100).optional()
});
var settingsUpdateBody = object({
	title: string().optional(),
	tagline: string().optional(),
	logo: mediaReferenceInput.nullable().optional(),
	favicon: mediaReferenceInput.nullable().optional(),
	url: union([httpUrl, literal("")]).optional(),
	staging: boolean().optional(),
	postsPerPage: number().int().min(1).max(100).optional(),
	dateFormat: string().optional(),
	timezone: string().optional(),
	social: socialSettings.optional(),
	seo: seoSettingsInput.optional()
}).meta({ id: "SettingsUpdateBody" });
var mediaReferenceResponse = object({
	mediaId: string(),
	alt: string().optional(),
	url: string().optional(),
	contentType: string().optional(),
	width: number().int().optional(),
	height: number().int().optional()
});
var seoSettingsResponse = object({
	titleSeparator: string().max(10).optional(),
	defaultOgImage: mediaReferenceResponse.optional(),
	robotsTxt: string().max(5e3).optional(),
	disallowAiTraining: boolean().optional(),
	googleVerification: string().max(100).optional(),
	bingVerification: string().max(100).optional()
});
var siteSettingsSchema = object({
	title: string().optional(),
	tagline: string().optional(),
	logo: mediaReferenceResponse.optional(),
	favicon: mediaReferenceResponse.optional(),
	url: string().optional(),
	staging: boolean().optional(),
	postsPerPage: number().int().optional(),
	dateFormat: string().optional(),
	timezone: string().optional(),
	social: socialSettings.optional(),
	seo: seoSettingsResponse.optional()
}).meta({ id: "SiteSettings" });
var MAX_CACHE_TAG_LENGTH = 1024;
var cacheInvalidateEntryInput = object({
	collection: string().min(1),
	id: string().min(1),
	locale: string().min(1).optional()
});
var cacheInvalidatePath = string().min(1).regex(/^\/(?!\/)[^?#]*$/, { message: "Path must start with '/', must not start with '//', and must not contain '?' or '#'" });
var cacheInvalidateTag = string().min(1).max(MAX_CACHE_TAG_LENGTH).regex(/^[^,]+$/, { message: "Tag must not contain commas" });
var cacheInvalidateAllBody = object({
	all: literal(true),
	entries: never().optional(),
	paths: never().optional(),
	tags: never().optional()
}).strict();
var cacheInvalidateTargetsBase = object({
	all: literal(false).optional(),
	entries: array(cacheInvalidateEntryInput).max(100).optional(),
	paths: array(cacheInvalidatePath).max(100).optional(),
	tags: array(cacheInvalidateTag).max(100).optional()
});
var cacheInvalidateTargetsWithEntries = cacheInvalidateTargetsBase.extend({ entries: array(cacheInvalidateEntryInput).min(1).max(100) });
var cacheInvalidateTargetsWithPaths = cacheInvalidateTargetsBase.extend({ paths: array(cacheInvalidatePath).min(1).max(100) });
var cacheInvalidateTargetsWithTags = cacheInvalidateTargetsBase.extend({ tags: array(cacheInvalidateTag).min(1).max(100) });
var cacheInvalidateBody = union([
	cacheInvalidateAllBody,
	cacheInvalidateTargetsWithEntries,
	cacheInvalidateTargetsWithPaths,
	cacheInvalidateTargetsWithTags
]).superRefine((data, ctx) => {
	if (data.all === true) return;
	if ((data.entries?.length ?? 0) + (data.paths?.length ?? 0) + (data.tags?.length ?? 0) > 100) ctx.addIssue({
		code: "custom",
		message: `A request can contain at most 100 targets`
	});
}).meta({
	id: "CacheInvalidateBody",
	description: "Invalidate either all EmDash content and chrome caches (`all: true` on its own) or up to 100 combined entries, paths, and tags. When route caching is enabled, requests are also capped at 10 route-cache purge requests."
});
var cacheRouteLayerStatus = _enum(["invalidated", "not_configured"]);
var cacheObjectLayerStatus = _enum([
	"invalidated",
	"not_configured",
	"not_requested"
]);
var cacheInvalidateResponseSchema = object({
	routeCache: cacheRouteLayerStatus,
	objectCache: cacheObjectLayerStatus,
	tags: array(string()),
	paths: array(string())
}).meta({ id: "CacheInvalidateResponse" });
var searchQuery = object({
	q: string().min(1),
	collections: string().optional(),
	status: string().optional(),
	locale: localeCode.optional(),
	limit: number$1().int().min(1).max(100).optional(),
	cursor: string().optional(),
	scope: _enum(["all", "title"]).optional().meta({ description: "Which indexed fields to match against. 'title' matches only the collection's title field; collections without an indexed title field return no results. Defaults to 'all'." })
}).meta({ id: "SearchQuery" });
var searchSuggestQuery = object({
	q: string().min(1),
	collections: string().optional(),
	locale: localeCode.optional(),
	limit: number$1().int().min(1).max(20).optional()
}).meta({ id: "SearchSuggestQuery" });
var searchRebuildBody = object({ collection: string().min(1) }).meta({ id: "SearchRebuildBody" });
var searchEnableBody = object({
	collection: string().min(1),
	enabled: boolean(),
	weights: record(string(), number()).optional(),
	tokenize: _enum(SEARCH_TOKENIZERS).optional()
}).meta({ id: "SearchEnableBody" });
var searchResultSchema = object({
	collection: string(),
	id: string(),
	slug: string().nullable(),
	locale: string(),
	url: string().optional(),
	title: string().optional(),
	snippet: string().optional(),
	score: number()
}).meta({ id: "SearchResult" });
var searchResponseSchema = object({
	items: array(searchResultSchema),
	nextCursor: string().optional()
}).meta({ id: "SearchResponse" });
var usersListQuery = object({
	search: string().optional(),
	role: string().optional(),
	cursor: string().max(2048).optional(),
	limit: number$1().int().min(1).max(100).optional().default(50)
}).meta({ id: "UsersListQuery" });
var userUpdateBody = object({
	name: string().optional(),
	email: email().optional(),
	role: roleLevel.optional()
}).meta({ id: "UserUpdateBody" });
var allowedDomainCreateBody = object({
	domain: string().min(1),
	defaultRole: roleLevel
}).meta({ id: "AllowedDomainCreateBody" });
var allowedDomainUpdateBody = object({
	enabled: boolean().optional(),
	defaultRole: roleLevel.optional()
}).meta({ id: "AllowedDomainUpdateBody" });
var userSchema = object({
	id: string(),
	email: string(),
	name: string().nullable(),
	avatarUrl: string().nullable(),
	role: number().int(),
	emailVerified: boolean(),
	disabled: boolean(),
	createdAt: string(),
	updatedAt: string(),
	lastLogin: string().nullable(),
	credentialCount: number().int().optional(),
	oauthProviders: array(string()).optional()
}).meta({ id: "User" });
var userListResponseSchema = object({
	items: array(userSchema),
	nextCursor: string().optional()
}).meta({ id: "UserListResponse" });
var userDetailSchema = object({
	id: string(),
	email: string(),
	name: string().nullable(),
	avatarUrl: string().nullable(),
	role: number().int(),
	emailVerified: boolean(),
	disabled: boolean(),
	createdAt: string(),
	updatedAt: string(),
	lastLogin: string().nullable(),
	credentials: array(object({
		id: string(),
		name: string().nullable(),
		deviceType: string().nullable(),
		createdAt: string(),
		lastUsedAt: string()
	})),
	oauthAccounts: array(object({
		provider: string(),
		createdAt: string()
	}))
}).meta({ id: "UserDetail" });
var widgetType = _enum([
	"content",
	"menu",
	"component"
]);
var createWidgetAreaBody = object({
	name: string().min(1),
	label: string().min(1),
	description: string().optional()
}).meta({ id: "CreateWidgetAreaBody" });
var createWidgetBody = object({
	type: widgetType,
	title: string().optional(),
	content: array(record(string(), unknown())).optional(),
	menuName: string().optional(),
	componentId: string().optional(),
	componentProps: record(string(), unknown()).optional()
}).meta({ id: "CreateWidgetBody" });
var updateWidgetBody = object({
	type: widgetType.optional(),
	title: string().optional(),
	content: array(record(string(), unknown())).optional(),
	menuName: string().optional(),
	componentId: string().optional(),
	componentProps: record(string(), unknown()).optional()
}).meta({ id: "UpdateWidgetBody" });
var reorderWidgetsBody = object({ widgetIds: array(string().min(1)) }).meta({ id: "ReorderWidgetsBody" });
var widgetAreaSchema = object({
	id: string(),
	name: string(),
	label: string(),
	description: string().nullable(),
	created_at: string(),
	updated_at: string()
}).meta({ id: "WidgetArea" });
var widgetSchema = object({
	id: string(),
	type: widgetType,
	title: string().optional(),
	content: array(record(string(), unknown())).optional(),
	menuName: string().optional(),
	componentId: string().optional(),
	componentProps: record(string(), unknown()).optional()
}).meta({ id: "Widget" });
var widgetAreaWithWidgetsSchema = widgetAreaSchema.extend({ widgets: array(widgetSchema) }).meta({ id: "WidgetAreaWithWidgets" });
var widgetAreaWithWidgetsAndCountSchema = widgetAreaWithWidgetsSchema.extend({ widgetCount: number().int() }).meta({ id: "WidgetAreaWithWidgetsAndCount" });
var FIELD_SLUG = /^[a-z][a-z0-9_]*$/;
var EDITORIAL_COMMENT_MAX_LENGTH = 1e4;
var EDITORIAL_QUOTE_MAX_LENGTH = 2e3;
var fieldSlug = string().max(63).regex(FIELD_SLUG).meta({ description: "A top-level field slug of the entry's collection" });
var blockKey = string().min(1).max(128).meta({ description: "The Portable Text `_key` of the block" });
/**
* Where a thread points. Offsets count UTF-16 code units in the concatenated
* text of the block's spans.
*/
var editorialAnchorSchema = discriminatedUnion("type", [
	object({ type: literal("entry") }),
	object({
		type: literal("field"),
		field: fieldSlug
	}),
	object({
		type: literal("block"),
		field: fieldSlug,
		blockKey
	}),
	object({
		type: literal("text"),
		field: fieldSlug,
		blockKey,
		start: number().int().min(0),
		end: number().int().min(1),
		quote: string().min(1).max(EDITORIAL_QUOTE_MAX_LENGTH),
		prefix: string().max(64),
		suffix: string().max(64)
	}).refine((anchor) => anchor.end - anchor.start === anchor.quote.length, {
		message: "end - start must equal the length of quote",
		path: ["end"]
	})
]).meta({ id: "EditorialAnchor" });
var commentBody = string().trim().min(1).max(EDITORIAL_COMMENT_MAX_LENGTH).meta({ description: "Plain text. Mention a user with `<@USER_ID>`." });
var optionalRev = string().max(512).optional().meta({ description: "The entry's `_rev` the client worked from. When sent and no longer current, the request fails with 409 CONFLICT." });
var requiredRev = string().min(1).max(512).meta({ description: "The entry's `_rev` the anchors were computed against. When it is no longer current, the request fails with 409 CONFLICT and no anchor changes." });
var editorialThreadListQuery = cursorPaginationQuery.extend({ status: _enum([
	"open",
	"resolved",
	"all"
]).optional().default("open") });
var editorialThreadCreateBody = object({
	_rev: optionalRev,
	anchor: editorialAnchorSchema,
	body: commentBody
}).meta({ id: "EditorialThreadCreateBody" });
var editorialThreadUpdateBody = object({ status: _enum(["open", "resolved"]) }).meta({ id: "EditorialThreadUpdateBody" });
var editorialCommentBody = object({ body: commentBody }).meta({ id: "EditorialCommentBody" });
var editorialAnchorsUpdateBody = object({
	_rev: requiredRev,
	anchors: array(object({
		threadId: string().min(1).max(64),
		anchor: editorialAnchorSchema,
		anchorState: _enum(["attached", "orphaned"])
	})).min(1).max(100)
}).meta({ id: "EditorialAnchorsUpdateBody" });
var editorialPersonSchema = object({
	id: string(),
	name: string().nullable(),
	avatarUrl: string().nullable()
}).meta({ id: "EditorialPerson" });
var editorialCommentSchema = object({
	id: string(),
	threadId: string(),
	author: editorialPersonSchema.nullable().meta({ description: "`null` when the author's account was deleted" }),
	body: string().meta({ description: "Empty when the comment was deleted" }),
	createdAt: string(),
	editedAt: string().nullable(),
	deletedAt: string().nullable(),
	can: object({
		edit: boolean(),
		delete: boolean()
	}).meta({ description: "What the caller may do with this comment" })
}).meta({ id: "EditorialComment" });
var editorialMentionableQuery = object({ q: string().max(100).optional().default("").meta({ description: "Text to match against display names. Empty lists the first users by name." }) });
var editorialMentionableResponseSchema = object({ items: array(editorialPersonSchema).max(10) }).meta({ id: "EditorialMentionableResponse" });
var editorialThreadSchema = object({
	id: string(),
	collection: string(),
	entryId: string(),
	anchor: editorialAnchorSchema,
	anchorState: _enum(["attached", "orphaned"]),
	status: _enum(["open", "resolved"]),
	createdBy: string().nullable(),
	resolvedBy: editorialPersonSchema.nullable(),
	resolvedAt: string().nullable(),
	createdAt: string(),
	updatedAt: string(),
	comments: array(editorialCommentSchema),
	mentions: array(editorialPersonSchema).meta({ description: "Users the comments mention, with their current names. Render each `<@USER_ID>` token with these; deleted users are left out." }),
	can: object({
		resolve: boolean(),
		delete: boolean()
	}).meta({ description: "What the caller may do with this thread" })
}).meta({ id: "EditorialThread" });
var editorialThreadListResponseSchema = object({
	items: array(editorialThreadSchema),
	nextCursor: string().optional()
}).meta({ id: "EditorialThreadListResponse" });
var editorialThreadDeleteResponseSchema = object({
	deleted: literal(true),
	threadId: string()
}).meta({ id: "EditorialThreadDeleteResponse" });
var editorialCommentDeleteResponseSchema = object({
	threadDeleted: boolean(),
	thread: editorialThreadSchema.nullable().meta({ description: "The thread after the deletion, or `null` when it went with its last comment" })
}).meta({ id: "EditorialCommentDeleteResponse" });
var editorialAnchorsUpdateResponseSchema = object({ updated: number().int() }).meta({ id: "EditorialAnchorsUpdateResponse" });
var entryLockAcquireBody = object({
	takeover: boolean().optional().meta({ description: "Take the lock from whoever holds it. Their next heartbeat or save reports the new holder." }),
	token: string().min(1).max(128).optional().meta({ description: "Identifies the caller's editing session. Send the same value on DELETE so a release from one tab does not drop a lock another tab of the same account still relies on." })
}).meta({ id: "EntryLockAcquireBody" });
var entryLockHolderSchema = object({
	userId: string(),
	userName: string().nullable(),
	acquiredAt: string(),
	expiresAt: string()
}).meta({ id: "EntryLockHolder" });
var entryLockStatusSchema = object({
	enabled: boolean().meta({ description: "Whether the collection takes edit locks at all. Always true while a room is open" }),
	holder: entryLockHolderSchema.nullable(),
	heldByCaller: boolean(),
	room: boolean().meta({ description: "Whether a co-editing room holds the entry. The room then stands as the holder, and taking the lock deletes every user lock on the entry instead of granting one." })
}).meta({ id: "EntryLockStatus" });
var entryLockReleaseResponseSchema = object({ released: boolean() }).meta({ id: "EntryLockReleaseResponse" });
object({
	success: literal(false),
	error: object({
		code: literal("ENTRY_LOCKED"),
		message: string(),
		details: entryLockHolderSchema
	})
});
var entryMutationConflictSchema = object({
	success: literal(false),
	error: object({
		code: string().meta({ examples: ["CONFLICT", "ENTRY_LOCKED"] }),
		message: string(),
		details: entryLockHolderSchema.optional()
	})
});
export { editorialCommentDeleteResponseSchema as $, widgetAreaSchema as $t, contentResponseSchema as A, siteSettingsSchema as At, createBlockTypeBody as B, updateBlockTypeBody as Bt, contentCompareResponseSchema as C, searchRebuildBody as Ct, contentListResponseSchema as D, sectionSchema as Dt, contentListQuery as E, sectionListResponseSchema as Et, contentTermsBody as F, termListQuery as Ft, createTaxonomyDefBody as G, updateTaxonomyDefBody as Gt, createFieldBody as H, updateFieldBody as Ht, contentTermsResponseSchema as I, termListResponseSchema as It, createWidgetBody as J, userDetailSchema as Jt, createTermBody as K, updateTermBody as Kt, contentTranslationsResponseSchema as L, termReorderResponseSchema as Lt, contentRevisionConditionBody as M, taxonomyListResponseSchema as Mt, contentScheduleBody as N, taxonomyResponseSchema as Nt, contentPreviewUrlBody as O, sectionsListQuery as Ot, contentSeoInput as P, termGetResponseSchema as Pt, editorialCommentBody as Q, usersListQuery as Qt, contentTrashQuery as R, termResponseSchema as Rt, contentBylineInputSchema as S, searchQuery as St, contentItemSchema as T, searchSuggestQuery as Tt, createRelationBody as U, updateRelationBody as Ut, createCollectionBody as V, updateCollectionBody as Vt, createSectionBody as W, updateSectionBody as Wt, editorialAnchorsUpdateBody as X, userSchema as Xt, editorialAnchorSchema as Y, userListResponseSchema as Yt, editorialAnchorsUpdateResponseSchema as Z, userUpdateBody as Zt, collectionListResponseSchema as _, relationListQuery as _t, allowedDomainUpdateBody as a, editorialThreadListResponseSchema as at, collectionWithFieldsResponseSchema as b, revisionRestoreBody as bt, bulkTagBody as c, entryLockAcquireBody as ct, bylineUpdateBody as d, entryMutationConflictSchema as dt, widgetAreaWithWidgetsAndCountSchema as en, editorialMentionableQuery as et, bylinesListQuery as f, fieldListResponseSchema as ft, collectionGetQuery as g, orphanedTableListResponseSchema as gt, calendarQuery as h, orphanRegisterBody as ht, allowedDomainCreateBody as i, editorialThreadListQuery as it, contentRestoreResponseSchema as j, taxonomyDefTranslationsSchema as jt, contentPublishBody as k, settingsUpdateBody as kt, bylineCreateBody as l, entryLockReleaseResponseSchema as lt, cacheInvalidateResponseSchema as m, fieldResponseSchema as mt, EDITORIAL_QUOTE_MAX_LENGTH as n, widgetSchema as nn, editorialThreadCreateBody as nt, blockTypeListResponseSchema as o, editorialThreadSchema as ot, cacheInvalidateBody as p, fieldReorderBody as pt, createWidgetAreaBody as q, updateWidgetBody as qt, activateBlockTypeVersionBody as r, editorialThreadDeleteResponseSchema as rt, blockTypeResponseSchema as s, editorialThreadUpdateBody as st, EDITORIAL_COMMENT_MAX_LENGTH as t, widgetAreaWithWidgetsSchema as tn, editorialMentionableResponseSchema as tt, bylineTranslationCreateBody as u, entryLockStatusSchema as ut, collectionReorderBody as v, reorderTermsBody as vt, contentCreateBody as w, searchResponseSchema as wt, contentAuthorsResponseSchema as x, searchEnableBody as xt, collectionResponseSchema as y, reorderWidgetsBody as yt, contentUpdateBody as z, trashedContentListResponseSchema as zt };
