globalThis.process ??= {};
globalThis.process.env ??= {};
import { u as resolveContentCreateLocale } from "./config_DV0ghPXI.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { C as object, M as unknown, bt as NEVER, k as string, m as custom } from "./schemas_BUx4pITq.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { C as readPluginMediaBytes, E as pluginHttpResponseToWire, S as parsePluginMediaMetadataPatch, T as PLUGIN_HTTP_MAX_REQUEST_BYTES, _ as createUnrestrictedHttpAccess, a as StorageSerializationError, c as createCommentAccess, d as createKVAccess, f as createMediaAccess, l as createContentAccess, m as createSchemaAccess, n as PluginStorageRepository, o as assertPluginHttpHostAllowed, p as createRedirectAccess, r as RedirectAccessError, s as createBylineAccess, u as createHttpAccess, w as updatePluginMediaMetadata } from "./context-CCdOquOm_C5adncam.mjs";
import { i as resolvePluginEncryptionKeys } from "./secrets-DD0Q8LdL_mgIcdn5C.mjs";
import { n as createSettingsAccess } from "./settings-CFlOpH-t_sBTMouiE.mjs";
import { t as CronAccessImpl } from "./cron-DnEdz512_Ecx9jpLh.mjs";
import { n as assertSiteWriteAllowed } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { t as isDevServer } from "./dev-server-h0zZKU8S_DV1X4AOD.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { n as createSandboxRouteError, r as getSandboxRouteErrorDetails } from "./types-CdwhxinM_GsxLOjnM.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/input-BX2kfjGa.mjs
var COLLECTION_NAME_RE = /^[a-z][a-z0-9_]*$/;
var LOG_LEVELS = /* @__PURE__ */ new Set([
	"debug",
	"info",
	"warn",
	"error"
]);
var COMMENT_STATUSES = /* @__PURE__ */ new Set([
	"approved",
	"pending",
	"spam"
]);
var REDIRECT_STATUSES = /* @__PURE__ */ new Set([
	301,
	302,
	307,
	308,
	410,
	451
]);
function codedError(code, message) {
	return Object.assign(new Error(message), {
		name: code,
		code
	});
}
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isStringArray(value) {
	return Array.isArray(value) && value.every((v) => typeof v === "string");
}
function validateStorageCollection(plugin, collection) {
	if (!plugin.storageCollections.includes(collection)) throw new Error(`Storage collection not declared: ${collection}`);
}
/** The invocation an operation belongs to: the transport's, else the argument's. */
function invocationIdOf(input, plugin) {
	return plugin.invocationId ?? input.invocationId;
}
/** A page size clamped to 1–100, defaulting to 50 when absent or not a number. */
function clampedLimit(value) {
	return Math.max(1, Math.min(Number(value) || 50, 100));
}
function str(key) {
	return string({ error: `Missing required string parameter: ${key}` });
}
function optStr(key) {
	return string({ error: `Parameter ${key} must be a string when provided` }).optional();
}
function collectionName(key = "collection") {
	return str(key).refine((value) => COLLECTION_NAME_RE.test(value), { error: (issue) => `Invalid collection name: ${String(issue.input)}` });
}
/** An object whose keys the operation does not decide, passed on unchanged. */
function openRecord(key) {
	return custom(isRecord, { error: `Missing required object parameter: ${key}` });
}
/** Attribution the host owns; a plugin that supplies it in content data is ignored. */
var HOST_ATTRIBUTION_KEYS = ["author_id", "primary_byline_id"];
/**
* A content write's field values. Other keys that are not fields of the
* collection are refused by the save path.
*/
function contentData() {
	return openRecord("data").transform((data) => {
		if (!HOST_ATTRIBUTION_KEYS.some((key) => Object.hasOwn(data, key))) return data;
		const fields = { ...data };
		for (const key of HOST_ATTRIBUTION_KEYS) delete fields[key];
		return fields;
	});
}
/**
* An optional object whose keys the operation does not decide. `T` is the
* shape the receiving access checks the object against.
*/
function optOpenRecord(key) {
	return custom(isRecord, { error: `Parameter ${key} must be an object when provided` }).optional();
}
function stringArray(key, message = `Parameter ${key} must be an array of strings`) {
	return custom(isStringArray, { error: message });
}
function expectedRevision() {
	return custom((value) => value === null || typeof value === "string", { error: "expectedRevision must be a string or null" });
}
function orderBy(key = "orderBy") {
	return custom((value) => isRecord(value) && Object.values(value).every((dir) => dir === "asc" || dir === "desc"), { error: `Parameter ${key} must be an object mapping field to "asc"|"desc"` }).optional();
}
/** A page size the operation refuses outside 1–100. */
function boundedLimit() {
	return custom((value) => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 100, { error: "Parameter limit must be an integer between 1 and 100" }).optional();
}
/** Any value; the operation coerces it, so no value is refused. */
function lenient(coerce) {
	return unknown().optional().transform(coerce);
}
function anyValue() {
	return unknown().optional();
}
/** A value passed on unchecked, which the receiving access normalizes. */
function unchecked() {
	return custom(() => true).optional();
}
function isCommentStatus(value) {
	return typeof value === "string" && COMMENT_STATUSES.has(value);
}
function commentStatus(key) {
	return custom(isCommentStatus, {
		error: `${key} must be one of: approved, pending, spam`,
		params: { code: "COMMENT_STATUS_INVALID" }
	});
}
function optCommentStatus(key) {
	return string({ error: `Parameter ${key} must be a string when provided` }).refine(isCommentStatus, {
		error: `${key} must be one of: approved, pending, spam`,
		params: { code: "COMMENT_STATUS_INVALID" }
	}).optional();
}
function logLevel(key) {
	return custom((value) => typeof value === "string" && LOG_LEVELS.has(value), { error: `Parameter ${key} must be one of: debug, info, warn, error` });
}
function storageItems(key) {
	return custom((value) => Array.isArray(value) && value.every((item) => isRecord(item) && typeof item.id === "string"), { error: `Parameter ${key} must be an array of { id: string, data } items` });
}
function bytes(message) {
	return custom((value) => value instanceof ArrayBuffer || ArrayBuffer.isView(value), { error: message }).transform((value) => {
		if (value instanceof Uint8Array) return value;
		if (value instanceof ArrayBuffer) return new Uint8Array(value);
		return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
	});
}
/** The named keys `value` has; a key it does not have stays absent. */
function pick(value, keys) {
	const picked = {};
	for (const key of keys) if (Object.hasOwn(value, key)) picked[key] = value[key];
	return picked;
}
var OPTIONAL_EMAIL_MESSAGE_KEYS = [
	"cc",
	"replyTo",
	"html"
];
function isEmailMessage(value) {
	if (!isRecord(value)) return false;
	if (typeof value.to !== "string") return false;
	if (typeof value.subject !== "string") return false;
	if (typeof value.text !== "string") return false;
	if (value.html !== void 0 && typeof value.html !== "string") return false;
	if (value.cc !== void 0 && !isStringArray(value.cc)) return false;
	if (value.replyTo !== void 0 && typeof value.replyTo !== "string") return false;
	return true;
}
function emailMessage() {
	return custom(isEmailMessage, { error: "email/send requires message with to, subject, and text; cc must be an array of strings and replyTo a string" }).transform(({ to, subject, text, ...rest }) => ({
		to,
		subject,
		text,
		...pick(rest, OPTIONAL_EMAIL_MESSAGE_KEYS)
	}));
}
function hasOptional(value, key, type) {
	return value[key] === void 0 || typeof value[key] === type;
}
function hasOptionalNullableString(value, key) {
	return value[key] === void 0 || value[key] === null || typeof value[key] === "string";
}
function hasOptionalRedirectStatus(value) {
	return value.type === void 0 || typeof value.type === "number" && REDIRECT_STATUSES.has(value.type);
}
function hasRedirectFields(value) {
	return hasOptional(value, "destination", "string") && hasOptionalRedirectStatus(value) && hasOptional(value, "enabled", "boolean") && hasOptionalNullableString(value, "groupName");
}
var OPTIONAL_REDIRECT_INPUT_KEYS = [
	"destination",
	"type",
	"enabled",
	"groupName",
	"auto"
];
function redirectCreateInput() {
	return custom((value) => isRecord(value) && typeof value.source === "string" && hasRedirectFields(value), { error: "Invalid redirect create input" }).transform(({ source, ...rest }) => ({
		source,
		...pick(rest, OPTIONAL_REDIRECT_INPUT_KEYS)
	}));
}
function redirectUpdateInput() {
	return custom((value) => isRecord(value) && typeof value._rev === "string" && hasOptional(value, "source", "string") && hasRedirectFields(value), { error: "Invalid redirect update input" }).transform(({ _rev, ...rest }) => ({
		...pick(rest, ["source", ...OPTIONAL_REDIRECT_INPUT_KEYS]),
		_rev
	}));
}
/** An optional argument of the redirect list options, which share one message. */
function redirectListOption(check) {
	return custom((value) => value === void 0 || check(value), { error: "Invalid redirect list options" });
}
/**
* A value parsed by an existing parser. What the parser throws becomes an
* issue, so it is reported in the argument's declared order.
*/
function parsedBy(parse) {
	return unknown().optional().transform((value, ctx) => {
		try {
			return parse(value);
		} catch (error) {
			ctx.addIssue({
				code: "custom",
				message: error instanceof Error ? error.message : String(error),
				params: error instanceof TypeError ? { errorType: "TypeError" } : void 0
			});
			return NEVER;
		}
	});
}
function optionalStringAt(value, key, ctx) {
	if (value === void 0 || typeof value === "string") return value;
	ctx.addIssue({
		code: "custom",
		message: `Parameter ${key} must be a string when provided`
	});
}
/**
* `content/list` options. `where.status` and `where.locale` are checked last, so
* an invalid one is reported only when every other argument is valid.
*/
function contentListInput() {
	return object({
		collection: collectionName(),
		where: object({
			fieldFilters: optOpenRecord("where.fieldFilters"),
			status: anyValue(),
			locale: anyValue()
		}, { error: "Parameter where must be an object when provided" }).optional(),
		limit: lenient(clampedLimit),
		cursor: optStr("cursor"),
		orderBy: orderBy()
	}).transform(({ where, ...input }, ctx) => {
		if (!where) return {
			...input,
			where: void 0
		};
		const status = optionalStringAt(where.status, "status", ctx);
		const locale = optionalStringAt(where.locale, "locale", ctx);
		return {
			...input,
			where: {
				fieldFilters: where.fieldFilters,
				status,
				locale
			}
		};
	});
}
// node_modules/emdash/dist/plugins/sandbox/operations.mjs
var key = object({ key: str("key") });
var keyPrefix = object({ prefix: optStr("prefix") });
var keyValue = object({
	key: str("key"),
	value: anyValue()
});
var keyCompareAndSet = object({
	key: str("key"),
	expectedRevision: expectedRevision(),
	value: anyValue()
});
var keyCompareAndDelete = object({
	key: str("key"),
	expectedRevision: str("expectedRevision")
});
function declaredStorageCollection(args, plugin) {
	if (typeof args.collection === "string") validateStorageCollection(plugin, args.collection);
}
var storageItem = object({
	collection: str("collection"),
	id: str("id")
});
var storageIds = object({
	collection: str("collection"),
	ids: stringArray("ids")
});
var entry = object({
	collection: collectionName(),
	id: str("id")
});
var entryRead = entry.extend({ invocationId: optStr("invocationId") });
var entryTransition = entryRead.extend({ revision: str("revision") });
var entryTerms = entry.omit({ id: true }).extend({
	entryId: str("entryId"),
	taxonomy: str("taxonomy"),
	termIds: stringArray("termIds")
});
var id = object({ id: str("id") });
/**
* Every host operation a sandboxed plugin can call, keyed by its name on the
* HTTP bridge.
*
* Arguments that a schema declares with {@link anyValue}, {@link contentData} or
* {@link optOpenRecord} are open: the host does not decide their keys. They
* are KV and storage values, content field values (less the attribution the
* host owns), custom-field filters, storage `where` clauses and `updateIf`
* changes (which the storage repository validates), cron job data, log data,
* and the HTTP request options, which the handler reads only after the host
* allowlist check (the workerd adapter decodes their wire encoding first).
*/
var PLUGIN_OPERATIONS = {
	"kv/get": {
		capability: null,
		rpcMethod: "kvGet",
		input: key
	},
	"kv/set": {
		capability: null,
		rpcMethod: "kvSet",
		input: keyValue
	},
	"kv/getVersioned": {
		capability: null,
		rpcMethod: "kvGetVersioned",
		input: key
	},
	"kv/compareAndSet": {
		capability: null,
		rpcMethod: "kvCompareAndSet",
		input: keyCompareAndSet
	},
	"kv/compareAndDelete": {
		capability: null,
		rpcMethod: "kvCompareAndDelete",
		input: keyCompareAndDelete
	},
	"kv/delete": {
		capability: null,
		rpcMethod: "kvDelete",
		input: key
	},
	"kv/list": {
		capability: null,
		rpcMethod: "kvList",
		input: keyPrefix
	},
	"settings/get": {
		capability: null,
		rpcMethod: "settingsGet",
		input: key
	},
	"settings/set": {
		capability: null,
		rpcMethod: "settingsSet",
		input: keyValue
	},
	"settings/getVersioned": {
		capability: null,
		rpcMethod: "settingsGetVersioned",
		input: key
	},
	"settings/compareAndSet": {
		capability: null,
		rpcMethod: "settingsCompareAndSet",
		input: keyCompareAndSet
	},
	"settings/compareAndDelete": {
		capability: null,
		rpcMethod: "settingsCompareAndDelete",
		input: keyCompareAndDelete
	},
	"settings/delete": {
		capability: null,
		rpcMethod: "settingsDelete",
		input: key
	},
	"settings/list": {
		capability: null,
		rpcMethod: "settingsList",
		input: keyPrefix
	},
	"storage/get": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageGet",
		input: storageItem
	},
	"storage/getVersioned": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageGetVersioned",
		input: storageItem
	},
	"storage/compareAndSet": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageCompareAndSet",
		input: storageItem.extend({
			expectedRevision: expectedRevision(),
			data: anyValue()
		})
	},
	"storage/compareAndDelete": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageCompareAndDelete",
		input: storageItem.extend({ expectedRevision: str("expectedRevision") })
	},
	"storage/updateIf": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageUpdateIf",
		input: storageItem.extend({ args: anyValue() })
	},
	"storage/put": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storagePut",
		input: storageItem.extend({ data: anyValue() })
	},
	"storage/delete": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageDelete",
		input: storageItem
	},
	"storage/query": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageQuery",
		input: object({
			collection: str("collection"),
			where: optOpenRecord("where"),
			orderBy: orderBy(),
			limit: lenient((value) => typeof value === "number" ? Math.max(1, Math.min(value, 100)) : void 0),
			cursor: lenient((value) => typeof value === "string" ? value : void 0)
		})
	},
	"storage/count": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageCount",
		input: object({
			collection: str("collection"),
			where: optOpenRecord("where")
		})
	},
	"storage/getMany": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageGetMany",
		input: storageIds
	},
	"storage/putMany": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storagePutMany",
		input: object({
			collection: str("collection"),
			items: storageItems("items")
		})
	},
	"storage/deleteMany": {
		capability: null,
		checkCaller: declaredStorageCollection,
		rpcMethod: "storageDeleteMany",
		input: storageIds
	},
	"content/get": {
		capability: "content:read",
		rpcMethod: "contentGet",
		input: entry
	},
	"content/list": {
		capability: "content:read",
		rpcMethod: "contentList",
		input: contentListInput()
	},
	"content/translations": {
		capability: "content:read",
		rpcMethod: "contentTranslations",
		input: entry
	},
	"content/publicUrl": {
		capability: "content:read",
		rpcMethod: "contentPublicUrl",
		input: entry
	},
	"content/listRevisions": {
		capability: "content:revisions:read",
		rpcMethod: "contentListRevisions",
		input: entry.extend({ options: object({ limit: unchecked() }, { error: "Parameter options must be an object when provided" }).optional() })
	},
	"content/getRevision": {
		capability: "content:revisions:read",
		rpcMethod: "contentGetRevision",
		input: entry.extend({ revisionId: str("revisionId") })
	},
	"content/create": {
		capability: "content:write",
		rpcMethod: "contentCreate",
		input: object({
			collection: collectionName(),
			data: contentData(),
			options: object({
				locale: optStr("locale"),
				translationOf: optStr("translationOf")
			}, { error: "Parameter options must be an object when provided" }).optional(),
			invocationId: optStr("invocationId")
		})
	},
	"content/update": {
		capability: "content:write",
		rpcMethod: "contentUpdate",
		input: entry.extend({ data: contentData() })
	},
	"content/delete": {
		capability: "content:write",
		rpcMethod: "contentDelete",
		input: entryRead
	},
	"content/getVersioned": {
		capability: "content:publish",
		rpcMethod: "contentGetVersioned",
		input: entryRead
	},
	"content/publish": {
		capability: "content:publish",
		rpcMethod: "contentPublish",
		input: entryTransition
	},
	"content/unpublish": {
		capability: "content:publish",
		rpcMethod: "contentUnpublish",
		input: entryTransition
	},
	"content/schedule": {
		capability: "content:publish",
		rpcMethod: "contentSchedule",
		input: entryRead.extend({
			scheduledAt: str("scheduledAt"),
			revision: str("revision")
		})
	},
	"content/unschedule": {
		capability: "content:publish",
		rpcMethod: "contentUnschedule",
		input: entryTransition
	},
	"content/getTrashedVersioned": {
		capability: "content:restore",
		rpcMethod: "contentGetTrashedVersioned",
		input: entryRead
	},
	"content/restore": {
		capability: "content:restore",
		rpcMethod: "contentRestore",
		input: entryTransition
	},
	"schema/listCollections": {
		capability: "schema:read",
		rpcMethod: "schemaListCollections",
		input: object({})
	},
	"schema/getCollection": {
		capability: "schema:read",
		rpcMethod: "schemaGetCollection",
		input: object({ slug: collectionName("slug") })
	},
	"comments/get": {
		capability: "comments:read",
		rpcMethod: "commentGet",
		input: id
	},
	"comments/list": {
		capability: "comments:read",
		rpcMethod: "commentList",
		input: object({
			status: optCommentStatus("status"),
			collection: optStr("collection"),
			contentId: optStr("contentId"),
			limit: boundedLimit(),
			cursor: optStr("cursor")
		})
	},
	"comments/count": {
		capability: "comments:read",
		rpcMethod: "commentCount",
		input: object({
			status: optCommentStatus("status"),
			collection: optStr("collection"),
			contentId: optStr("contentId")
		})
	},
	"comments/setStatus": {
		capability: "comments:moderate",
		rpcMethod: "commentSetStatus",
		input: object({
			id: str("id"),
			status: commentStatus("status"),
			expectedStatus: commentStatus("expectedStatus")
		})
	},
	"taxonomy/list": {
		capability: "taxonomies:read",
		rpcMethod: "taxonomyList",
		input: object({ locale: optStr("locale") })
	},
	"taxonomy/terms": {
		capability: "taxonomies:read",
		rpcMethod: "taxonomyTerms",
		input: object({
			taxonomy: str("taxonomy"),
			locale: optStr("locale")
		})
	},
	"taxonomy/entryTerms": {
		capability: "taxonomies:read",
		rpcMethod: "taxonomyEntryTerms",
		input: object({
			collection: str("collection"),
			entryId: str("entryId"),
			taxonomy: optStr("taxonomy"),
			locale: optStr("locale")
		})
	},
	"taxonomy/createTerm": {
		capability: "taxonomies:write",
		rpcMethod: "taxonomyCreateTerm",
		input: object({
			taxonomy: str("taxonomy"),
			input: object({
				parentId: custom((value) => value === null || typeof value === "string", { error: "Parameter input.parentId must be a string or null" }).optional(),
				slug: optStr("slug"),
				description: optStr("description"),
				locale: optStr("locale"),
				translationOf: optStr("translationOf"),
				label: str("label")
			}, { error: "Missing required object parameter: input" })
		})
	},
	"taxonomy/addEntryTerms": {
		capability: "taxonomies:write",
		rpcMethod: "taxonomyAddEntryTerms",
		input: entryTerms
	},
	"taxonomy/removeEntryTerms": {
		capability: "taxonomies:write",
		rpcMethod: "taxonomyRemoveEntryTerms",
		input: entryTerms
	},
	"bylines/get": {
		capability: "bylines:read",
		rpcMethod: "bylineGet",
		input: id
	},
	"bylines/list": {
		capability: "bylines:read",
		rpcMethod: "bylineList",
		input: object({
			locale: optStr("locale"),
			limit: boundedLimit(),
			cursor: optStr("cursor")
		})
	},
	"bylines/entriesBylines": {
		capability: "bylines:read",
		rpcMethod: "bylineEntriesBylines",
		input: object({
			collection: collectionName(),
			entryIds: stringArray("entryIds", "entryIds must be an array of strings")
		})
	},
	"redirect/list": {
		capability: "redirects:read",
		rpcMethod: "redirectList",
		input: object({
			limit: redirectListOption((value) => typeof value === "number").optional(),
			cursor: redirectListOption((value) => typeof value === "string").optional(),
			search: redirectListOption((value) => typeof value === "string").optional(),
			group: redirectListOption((value) => typeof value === "string").optional(),
			enabled: redirectListOption((value) => typeof value === "boolean").optional(),
			auto: redirectListOption((value) => typeof value === "boolean").optional()
		}, { error: "Invalid redirect list options" })
	},
	"redirect/get": {
		capability: "redirects:read",
		rpcMethod: "redirectGet",
		input: id
	},
	"redirect/create": {
		capability: "redirects:write",
		rpcMethod: "redirectCreate",
		input: object({ input: redirectCreateInput() })
	},
	"redirect/update": {
		capability: "redirects:write",
		rpcMethod: "redirectUpdate",
		input: object({
			id: str("id"),
			input: redirectUpdateInput()
		})
	},
	"redirect/delete": {
		capability: "redirects:write",
		rpcMethod: "redirectDelete",
		input: object({
			id: str("id"),
			revision: str("revision")
		})
	},
	"media/get": {
		capability: "media:read",
		rpcMethod: "mediaGet",
		input: id
	},
	"media/list": {
		capability: "media:read",
		rpcMethod: "mediaList",
		input: object({
			limit: lenient((value) => typeof value === "number" ? value : void 0),
			cursor: optStr("cursor"),
			mimeType: optStr("mimeType")
		})
	},
	"media/readBytes": {
		capability: "media:bytes:read",
		rpcMethod: "mediaReadBytes",
		input: object({
			maxBytes: custom((value) => typeof value === "number", {
				error: "media/readBytes: maxBytes must be a number",
				params: { errorType: "TypeError" }
			}).optional(),
			id: str("id")
		})
	},
	"media/updateMetadata": {
		capability: "media:metadata:write",
		rpcMethod: "mediaUpdateMetadata",
		input: object({
			id: str("id"),
			patch: parsedBy(parsePluginMediaMetadataPatch)
		})
	},
	"media/upload": {
		capability: "media:write",
		rpcMethod: "mediaUpload",
		input: object({
			filename: str("filename"),
			contentType: str("contentType"),
			bytes: bytes("media/upload: bytes must be a base64-encoded string or an array of bytes")
		})
	},
	"media/delete": {
		capability: "media:write",
		rpcMethod: "mediaDelete",
		input: object({
			id: str("id"),
			invocationId: optStr("invocationId")
		})
	},
	"http/fetch": {
		capability: "network:request",
		rpcMethod: "httpFetch",
		input: object({
			url: str("url"),
			init: anyValue()
		})
	},
	"email/send": {
		capability: "email:send",
		rpcMethod: "emailSend",
		input: object({ message: emailMessage() })
	},
	"users/get": {
		capability: "users:read",
		rpcMethod: "userGet",
		input: id
	},
	"users/getByEmail": {
		capability: "users:read",
		rpcMethod: "userGetByEmail",
		input: object({ email: str("email") })
	},
	"users/list": {
		capability: "users:read",
		rpcMethod: "userList",
		input: object({
			role: lenient((value) => value === void 0 ? void 0 : Number(value)),
			limit: lenient(clampedLimit),
			cursor: lenient((value) => typeof value === "string" && value ? value : void 0)
		})
	},
	"cron/schedule": {
		capability: null,
		rpcMethod: "cronSchedule",
		input: object({
			name: str("name"),
			schedule: str("schedule"),
			data: optOpenRecord("data")
		})
	},
	"cron/cancel": {
		capability: null,
		rpcMethod: "cronCancel",
		input: object({ name: str("name") })
	},
	"cron/list": {
		capability: null,
		rpcMethod: "cronList",
		input: object({})
	},
	log: {
		capability: null,
		rpcMethod: "log",
		input: object({
			level: logLevel("level"),
			msg: str("msg"),
			data: anyValue()
		})
	}
};
function isPluginOperation(name) {
	return Object.hasOwn(PLUGIN_OPERATIONS, name);
}
/** @throws Error when the plugin does not hold the capability the operation declares. */
function requirePluginOperationCapability(name, capabilities) {
	const { capability } = PLUGIN_OPERATIONS[name];
	if (capability === null || capabilities.includes(capability)) return;
	if (capability === "network:request" && capabilities.includes("network:request:unrestricted")) return;
	throw new Error(`Missing capability: ${capability}`);
}
// node_modules/emdash/dist/plugins/host.mjs
var SYSTEM_COLUMNS = /* @__PURE__ */ new Set([
	"id",
	"slug",
	"status",
	"author_id",
	"primary_byline_id",
	"created_at",
	"updated_at",
	"published_at",
	"scheduled_at",
	"deleted_at",
	"version",
	"live_revision_id",
	"draft_revision_id",
	"locale",
	"translation_group"
]);
function nullableString(value) {
	return typeof value === "string" ? value : null;
}
/** A content table row in the shape the bridges return for it. */
function rowToContentItem(collection, row) {
	const data = {};
	for (const [key, value] of Object.entries(row)) {
		if (SYSTEM_COLUMNS.has(key)) continue;
		if (typeof value === "string" && (value.startsWith("{") || value.startsWith("["))) try {
			data[key] = JSON.parse(value);
		} catch {
			data[key] = value;
		}
		else if (value !== null) data[key] = value;
	}
	return {
		id: typeof row.id === "string" ? row.id : String(row.id),
		type: collection,
		slug: nullableString(row.slug),
		status: typeof row.status === "string" ? row.status : "draft",
		data,
		createdAt: typeof row.created_at === "string" ? row.created_at : (/* @__PURE__ */ new Date()).toISOString(),
		updatedAt: typeof row.updated_at === "string" ? row.updated_at : (/* @__PURE__ */ new Date()).toISOString(),
		locale: typeof row.locale === "string" ? row.locale : "en",
		publishedAt: nullableString(row.published_at),
		scheduledAt: nullableString(row.scheduled_at),
		authorId: nullableString(row.author_id),
		translationGroup: nullableString(row.translation_group),
		liveRevisionId: nullableString(row.live_revision_id),
		draftRevisionId: nullableString(row.draft_revision_id),
		version: typeof row.version === "number" ? row.version : Number(row.version) || 1
	};
}
/** An updated entry in the shape content updates return. */
function updatedItemReply(collection, item) {
	const fields = item;
	return {
		id: item.id,
		type: collection,
		slug: item.slug ?? null,
		status: item.status,
		data: item.data,
		createdAt: item.createdAt,
		updatedAt: item.updatedAt,
		locale: item.locale ?? "en",
		publishedAt: item.publishedAt ?? null,
		scheduledAt: item.scheduledAt ?? null,
		authorId: fields.authorId ?? null,
		translationGroup: fields.translationGroup ?? null,
		liveRevisionId: fields.liveRevisionId ?? null,
		draftRevisionId: fields.draftRevisionId ?? null,
		version: fields.version ?? 1
	};
}
function contentAccess({ plugin, host }) {
	return createContentAccess(host.db, {
		site: plugin.siteInfo,
		basePath: plugin.basePath,
		revisions: plugin.capabilities.includes("content:revisions:read")
	});
}
async function guardedContentWrite({ host }, write) {
	const recordWrite = await host.beforeContentWrite?.();
	const result = await write();
	if (typeof recordWrite === "function") await recordWrite();
	return result;
}
function requireContentActions({ host }) {
	const actions = host.contentActions();
	if (!actions) throw new Error("Content actions are not configured");
	return actions;
}
function requireContentCreate(context) {
	const create = context.host.contentCreate();
	if (!create) throw new Error("Content creation is not configured");
	return create;
}
function requireContentUpdate(context) {
	const update = requireContentActions(context).update;
	if (!update) throw new Error("Content actions are not configured");
	return update;
}
function requireContentDelete(context) {
	const remove = requireContentActions(context).delete;
	if (!remove) throw new Error("Content actions are not configured");
	return remove;
}
function resolveLocale(locale, context) {
	try {
		return resolveContentCreateLocale(locale, context.plugin.i18nConfig ?? null);
	} catch (error) {
		throw codedError("VALIDATION_ERROR", error instanceof Error ? error.message : "Invalid locale");
	}
}
function contentAction({ collection, id, invocationId }, context, run) {
	return run(requireContentActions(context), collection, id, invocationIdOf({ invocationId }, context.plugin));
}
function transition(action) {
	return (input, context) => contentAction(input, context, (actions, collection, id, invocationId) => actions[action](context.plugin.pluginId, collection, id, { _rev: input.revision }, invocationId));
}
var contentHandlers = {
	"content/get": async ({ collection, id }, context) => {
		try {
			return await contentAccess(context).get(collection, id);
		} catch {
			const { rows } = await sql`
				SELECT * FROM ${sql.ref(`ec_${collection}`)}
				WHERE id = ${id} AND deleted_at IS NULL
				LIMIT 1
			`.execute(context.host.db);
			const row = rows[0];
			return row ? rowToContentItem(collection, row) : null;
		}
	},
	"content/list": ({ collection, where, limit, cursor, orderBy }, context) => {
		const options = {
			limit,
			cursor,
			orderBy,
			where: where ? {
				status: where.status,
				locale: where.locale,
				fieldFilters: where.fieldFilters
			} : void 0
		};
		return contentAccess(context).list(collection, options);
	},
	"content/translations": ({ collection, id }, context) => contentAccess(context).getTranslations(collection, id),
	"content/publicUrl": ({ collection, id }, context) => contentAccess(context).getPublicUrl(collection, id),
	"content/listRevisions": ({ collection, id, options }, context) => contentAccess(context).listRevisions(collection, id, options),
	"content/getRevision": ({ collection, id, revisionId }, context) => contentAccess(context).getRevision(collection, id, revisionId),
	"content/create": ({ collection, data, options, invocationId }, context) => {
		const locale = resolveLocale(options?.locale, context);
		return guardedContentWrite(context, () => requireContentCreate(context)(context.plugin.pluginId, collection, data, {
			locale,
			translationOf: options?.translationOf,
			invocationId: invocationIdOf({ invocationId }, context.plugin),
			sandboxOrigin: true
		}));
	},
	"content/update": async ({ collection, id, data }, context) => {
		return updatedItemReply(collection, await guardedContentWrite(context, () => requireContentUpdate(context)(context.plugin.pluginId, collection, id, data)));
	},
	"content/delete": ({ collection, id, invocationId }, context) => guardedContentWrite(context, () => requireContentDelete(context)(context.plugin.pluginId, collection, id, invocationIdOf({ invocationId }, context.plugin))),
	"content/getVersioned": (input, context) => contentAction(input, context, (actions, collection, id) => actions.getVersioned(context.plugin.pluginId, collection, id)),
	"content/publish": transition("publish"),
	"content/unpublish": transition("unpublish"),
	"content/schedule": (input, context) => contentAction(input, context, (actions, collection, id, invocationId) => actions.schedule(context.plugin.pluginId, collection, id, {
		scheduledAt: input.scheduledAt,
		_rev: input.revision
	}, invocationId)),
	"content/unschedule": transition("unschedule"),
	"content/getTrashedVersioned": (input, context) => contentAction(input, context, (actions, collection, id) => actions.getTrashedVersioned(context.plugin.pluginId, collection, id)),
	"content/restore": transition("restore")
};
var SETTINGS_KEY_PREFIX = "settings:";
function isSettingsKey(key) {
	return key.startsWith(SETTINGS_KEY_PREFIX);
}
function settingName(key) {
	return key.slice(9);
}
function kvAccess({ plugin, host }) {
	return createKVAccess(new OptionsRepository(host.db), plugin.pluginId);
}
async function settingsAccess({ plugin, host }) {
	const keys = await host.settingsEncryptionKeys?.();
	return createSettingsAccess(new OptionsRepository(host.db), plugin.pluginId, plugin.settingsSchema ?? {}, keys, plugin.secretRedactor.add);
}
function observeSecretSetting(context, key, value) {
	const name = settingName(key);
	if (context.plugin.settingsSchema?.[name]?.type === "secret" && typeof value === "string") context.plugin.secretRedactor.add(name, value);
}
async function deleteLegacySetting({ plugin, host }, key) {
	const result = await host.db.deleteFrom("_plugin_storage").where("plugin_id", "=", plugin.pluginId).where("collection", "=", "__kv").where("id", "=", key).executeTakeFirst();
	return BigInt(result.numDeletedRows) > 0n;
}
async function kvGet(context, key) {
	if (!isSettingsKey(key)) return kvAccess(context).get(key);
	const settingValue = await (await settingsAccess(context)).get(settingName(key));
	if (settingValue !== null) return settingValue;
	const row = await context.host.db.selectFrom("_plugin_storage").where("plugin_id", "=", context.plugin.pluginId).where("collection", "=", "__kv").where("id", "=", key).select("data").executeTakeFirst();
	if (!row) return null;
	try {
		const value = JSON.parse(row.data);
		observeSecretSetting(context, key, value);
		return value;
	} catch {
		observeSecretSetting(context, key, row.data);
		return row.data;
	}
}
async function kvSet(context, key, value) {
	if (isSettingsKey(key)) {
		await (await settingsAccess(context)).set(settingName(key), value);
		await deleteLegacySetting(context, key);
		return;
	}
	await kvAccess(context).set(key, value);
}
async function kvGetVersioned(context, key) {
	if (!isSettingsKey(key)) return kvAccess(context).getVersioned(key);
	const value = await (await settingsAccess(context)).getVersioned(settingName(key));
	if (value !== null) return value;
	const legacy = await new PluginStorageRepository(context.host.db, context.plugin.pluginId, "__kv", []).getVersioned(key);
	if (legacy) observeSecretSetting(context, key, legacy.value);
	return legacy;
}
async function kvCompareAndSet(context, key, expectedRevision, value) {
	if (!isSettingsKey(key)) return kvAccess(context).compareAndSet(key, expectedRevision, value);
	const result = await (await settingsAccess(context)).compareAndSet(settingName(key), expectedRevision, value);
	if (result.applied) await deleteLegacySetting(context, key);
	return result;
}
async function kvCompareAndDelete(context, key, expectedRevision) {
	if (!isSettingsKey(key)) return kvAccess(context).compareAndDelete(key, expectedRevision);
	const result = await (await settingsAccess(context)).compareAndDelete(settingName(key), expectedRevision);
	if (result.applied) await deleteLegacySetting(context, key);
	return result;
}
async function kvDelete(context, key) {
	if (!isSettingsKey(key)) return kvAccess(context).delete(key);
	const optionDeleted = await (await settingsAccess(context)).delete(settingName(key));
	const legacyDeleted = await deleteLegacySetting(context, key);
	return optionDeleted || legacyDeleted;
}
async function kvList(context, prefix) {
	if (!(SETTINGS_KEY_PREFIX.startsWith(prefix) || prefix.startsWith(SETTINGS_KEY_PREFIX))) return kvAccess(context).list(prefix);
	const rows = await context.host.db.selectFrom("_plugin_storage").where("plugin_id", "=", context.plugin.pluginId).where("collection", "=", "__kv").where("id", "like", "settings:%").select(["id", "data"]).execute();
	const entries = new Map(rows.filter((row) => isSettingsKey(row.id) && row.id.startsWith(prefix)).map((row) => [row.id, JSON.parse(row.data)]));
	const kv = createKVAccess(new OptionsRepository(context.host.db), context.plugin.pluginId, await settingsAccess(context));
	for (const { key, value } of await kv.list(prefix)) entries.set(key, value);
	for (const [key, value] of entries) if (isSettingsKey(key)) observeSecretSetting(context, key, value);
	return Array.from(entries, ([key, value]) => ({
		key,
		value
	}));
}
function settingsKey(key) {
	return `${SETTINGS_KEY_PREFIX}${key}`;
}
var kvHandlers = {
	"kv/get": ({ key }, context) => kvGet(context, key),
	"kv/set": ({ key, value }, context) => kvSet(context, key, value),
	"kv/getVersioned": ({ key }, context) => kvGetVersioned(context, key),
	"kv/compareAndSet": ({ key, expectedRevision, value }, context) => kvCompareAndSet(context, key, expectedRevision, value),
	"kv/compareAndDelete": ({ key, expectedRevision }, context) => kvCompareAndDelete(context, key, expectedRevision),
	"kv/delete": ({ key }, context) => kvDelete(context, key),
	"kv/list": ({ prefix }, context) => kvList(context, prefix ?? ""),
	"settings/get": ({ key }, context) => kvGet(context, settingsKey(key)),
	"settings/set": ({ key, value }, context) => kvSet(context, settingsKey(key), value),
	"settings/getVersioned": ({ key }, context) => kvGetVersioned(context, settingsKey(key)),
	"settings/compareAndSet": ({ key, expectedRevision, value }, context) => kvCompareAndSet(context, settingsKey(key), expectedRevision, value),
	"settings/compareAndDelete": ({ key, expectedRevision }, context) => kvCompareAndDelete(context, settingsKey(key), expectedRevision),
	"settings/delete": ({ key }, context) => kvDelete(context, settingsKey(key)),
	"settings/list": async ({ prefix }, context) => {
		return (await kvList(context, settingsKey(prefix ?? ""))).map(({ key, value }) => ({
			key: settingName(key),
			value
		}));
	}
};
var ALLOWED_MIME_PREFIXES = [
	"image/",
	"video/",
	"audio/",
	"application/pdf"
];
var FILE_EXT_RE = /^\.[a-z0-9]{1,10}$/i;
function isHeaderPairs(value) {
	return Array.isArray(value) && value.every((entry) => Array.isArray(entry) && entry.length === 2 && typeof entry[0] === "string" && typeof entry[1] === "string");
}
/** The request options a plugin sent, as a `RequestInit` with a buffered body. */
function requestInit(value) {
	if (value === void 0 || value === null) return void 0;
	if (!isRecord(value)) throw new Error("http/fetch: init must be an object");
	const init = {};
	if (value.method !== void 0) {
		if (typeof value.method !== "string") throw new Error("http/fetch: init.method must be a string");
		init.method = value.method;
	}
	if (value.redirect !== void 0) {
		const redirect = value.redirect;
		if (redirect !== "follow" && redirect !== "error" && redirect !== "manual") throw new Error("http/fetch: init.redirect must be \"follow\", \"error\", or \"manual\"");
		init.redirect = redirect;
	}
	if (value.headers !== void 0) {
		if (!isHeaderPairs(value.headers)) throw new Error("http/fetch: init.headers must be an array of [name, value] pairs");
		if (value.headers.length > 0) {
			const headers = new Headers();
			for (const [name, headerValue] of value.headers) headers.append(name, headerValue);
			init.headers = headers;
		}
	}
	if (value.body !== void 0) {
		const body = value.body;
		const bytes = body instanceof Uint8Array ? body : body instanceof ArrayBuffer ? new Uint8Array(body) : ArrayBuffer.isView(body) ? new Uint8Array(body.buffer, body.byteOffset, body.byteLength) : null;
		if (!bytes) throw new Error("http/fetch: init.body must be bytes");
		if (bytes.byteLength > 8388608) throw new Error(`Plugin HTTP request body exceeds the ${PLUGIN_HTTP_MAX_REQUEST_BYTES} byte limit`);
		init.body = new Uint8Array(bytes);
	}
	return init;
}
var platformHandlers = {
	"media/get": ({ id }, { host }) => createMediaAccess(host.db).get(id),
	"media/list": (options, { host }) => createMediaAccess(host.db).list(options),
	"media/readBytes": ({ id, maxBytes }, { host }) => readPluginMediaBytes(host.db, host.mediaStorage ?? void 0, id, { maxBytes }),
	"media/updateMetadata": ({ id, patch }, { host }) => updatePluginMediaMetadata(host.db, id, patch),
	"media/upload": async ({ filename, contentType, bytes }, { host }) => {
		const storage = host.mediaStorage;
		if (!storage?.upload) throw new Error(host.missingMediaStorageMessage);
		if (!ALLOWED_MIME_PREFIXES.some((prefix) => contentType.startsWith(prefix))) throw new Error(`Unsupported content type: ${contentType}. Allowed: image/*, video/*, audio/*, application/pdf`);
		const mediaId = ulid();
		const basename = filename.includes("/") ? filename.slice(filename.lastIndexOf("/") + 1) : filename;
		const rawExt = basename.includes(".") ? basename.slice(basename.lastIndexOf(".")) : "";
		const storageKey = `${mediaId}${FILE_EXT_RE.test(rawExt) ? rawExt : ""}`;
		await storage.upload({
			key: storageKey,
			body: bytes,
			contentType
		});
		try {
			await host.db.insertInto("media").values({
				id: mediaId,
				filename,
				mime_type: contentType,
				size: bytes.byteLength,
				storage_key: storageKey,
				status: "ready",
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			}).execute();
		} catch (error) {
			try {
				await storage.delete?.(storageKey);
			} catch (cleanupError) {
				console.warn(`[plugin-bridge] media/upload: failed to remove ${storageKey} after the insert failed`, cleanupError);
			}
			throw error;
		}
		return {
			mediaId,
			storageKey,
			url: `/_emdash/api/media/file/${storageKey}`
		};
	},
	"media/delete": async (input, { plugin, host }) => {
		const { id } = input;
		const row = await host.db.selectFrom("media").where("id", "=", id).select(["storage_key", "mime_type"]).executeTakeFirst();
		if (!row) return false;
		const media = {
			storageKey: row.storage_key,
			mimeType: row.mime_type
		};
		const result = await host.db.deleteFrom("media").where("id", "=", id).executeTakeFirst();
		const storage = host.mediaStorage;
		if (storage?.delete && media.storageKey) {
			let storageDeleted = false;
			try {
				await storage.delete(media.storageKey);
				storageDeleted = true;
			} catch (error) {
				console.warn(`[plugin-bridge] Failed to delete storage object ${media.storageKey}:`, error);
			}
			if (storageDeleted) {
				const { isRouteCachedMedia } = await import("./image-endpoint_DUOjBxSV.mjs");
				if (isRouteCachedMedia(media.storageKey, media.mimeType)) await host.contentActions()?.invalidateMedia?.(plugin.pluginId, media.storageKey, invocationIdOf(input, plugin));
			}
		}
		return BigInt(result.numDeletedRows) > 0n;
	},
	"http/fetch": async ({ url, init: rawInit }, { plugin, host }) => {
		const unrestricted = plugin.capabilities.includes("network:request:unrestricted");
		if (!unrestricted) assertPluginHttpHostAllowed(plugin.pluginId, plugin.allowedHosts, url);
		const init = requestInit(rawInit);
		const fetchImpl = host.httpFetch?.();
		const response = await (unrestricted ? createUnrestrictedHttpAccess(plugin.pluginId, fetchImpl) : createHttpAccess(plugin.pluginId, [...plugin.allowedHosts], fetchImpl)).fetch(url, init);
		return pluginHttpResponseToWire(response, url, response.redirected);
	},
	"email/send": async ({ message }, { plugin, host }) => {
		if (!await host.sendEmail(message, plugin.pluginId)) throw new Error("Email is not configured. No email provider is available.");
	},
	"cron/schedule": ({ name, schedule, data }, { plugin, host }) => new CronAccessImpl(host.db, plugin.pluginId, host.cronReschedule ?? (() => void 0), host.now).schedule(name, {
		schedule,
		data
	}),
	"cron/cancel": ({ name }, { plugin, host }) => new CronAccessImpl(host.db, plugin.pluginId, host.cronReschedule ?? (() => void 0)).cancel(name),
	"cron/list": (_input, { plugin, host }) => new CronAccessImpl(host.db, plugin.pluginId, host.cronReschedule ?? (() => void 0)).list(),
	log: ({ level, msg, data }, { plugin }) => {
		console[level](`[plugin:${plugin.pluginId}]`, plugin.secretRedactor.redact(msg), plugin.secretRedactor.redact(data ?? ""));
	}
};
async function redirectResult(action) {
	try {
		return {
			ok: true,
			value: await action()
		};
	} catch (error) {
		if (error instanceof RedirectAccessError) return {
			ok: false,
			error: {
				code: error.code,
				message: error.message
			}
		};
		throw error;
	}
}
function parseJsonObject(value) {
	if (!value) return null;
	try {
		const parsed = JSON.parse(value);
		return isRecord(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
function parseStringArray(value) {
	if (!value) return [];
	try {
		const parsed = JSON.parse(value);
		return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
	} catch {
		return [];
	}
}
function rowToTaxonomyTerm(row) {
	return {
		id: row.id,
		taxonomy: row.name,
		slug: row.slug,
		label: row.label,
		parentId: row.parent_id,
		data: parseJsonObject(row.data),
		locale: row.locale,
		translationGroup: row.translation_group
	};
}
function requireTaxonomyWrite({ host }) {
	const access = host.taxonomyWrite();
	if (!access) throw new Error("Taxonomy mutations are not available");
	return access;
}
function rowToUser(row) {
	return {
		id: row.id,
		email: row.email,
		name: row.name,
		role: row.role,
		createdAt: row.created_at
	};
}
var siteHandlers = {
	"schema/listCollections": (_input, { host }) => createSchemaAccess(host.db).listCollections(),
	"schema/getCollection": ({ slug }, { host }) => createSchemaAccess(host.db).getCollection(slug),
	"comments/get": ({ id }, { host }) => createCommentAccess(host.db).get(id),
	"comments/list": (input, { host }) => createCommentAccess(host.db).list(input),
	"comments/count": (input, { host }) => createCommentAccess(host.db).count(input),
	"comments/setStatus": ({ id, status, expectedStatus }, { plugin, host }) => {
		const moderate = host.commentModerate();
		if (!moderate) throw new Error("Comment moderation is unavailable");
		return moderate(plugin.pluginId, id, status, expectedStatus);
	},
	"taxonomy/list": async ({ locale }, { host }) => {
		let query = host.db.selectFrom("_emdash_taxonomy_defs").selectAll();
		if (locale !== void 0) query = query.where("locale", "=", locale);
		return (await query.orderBy("name", "asc").execute()).map((row) => ({
			name: row.name,
			label: row.label,
			labelSingular: row.label_singular,
			hierarchical: row.hierarchical === 1,
			collections: parseStringArray(row.collections),
			locale: row.locale
		}));
	},
	"taxonomy/terms": async ({ taxonomy, locale }, { host }) => {
		let query = host.db.selectFrom("taxonomies").selectAll().where("name", "=", taxonomy).orderBy("sort_order", "asc").orderBy("label", "asc").orderBy("id", "asc");
		if (locale !== void 0) query = query.where("locale", "=", locale);
		return (await query.execute()).map(rowToTaxonomyTerm);
	},
	"taxonomy/entryTerms": async ({ collection, entryId, taxonomy, locale }, { host }) => {
		let query = host.db.selectFrom("content_taxonomies").innerJoin("taxonomies", "taxonomies.translation_group", "content_taxonomies.taxonomy_id").selectAll("taxonomies").where("content_taxonomies.collection", "=", collection).where("content_taxonomies.entry_id", "=", entryId).orderBy("taxonomies.locale", "asc");
		if (taxonomy !== void 0) query = query.where("taxonomies.name", "=", taxonomy);
		if (locale !== void 0) query = query.where("taxonomies.locale", "=", locale);
		return (await query.execute()).map(rowToTaxonomyTerm);
	},
	"taxonomy/createTerm": ({ taxonomy, input }, context) => requireTaxonomyWrite(context).createTerm(taxonomy, input),
	"taxonomy/addEntryTerms": ({ collection, entryId, taxonomy, termIds }, context) => requireTaxonomyWrite(context).addEntryTerms(collection, entryId, taxonomy, termIds),
	"taxonomy/removeEntryTerms": ({ collection, entryId, taxonomy, termIds }, context) => requireTaxonomyWrite(context).removeEntryTerms(collection, entryId, taxonomy, termIds),
	"bylines/get": ({ id }, { host }) => createBylineAccess(host.db).get(id),
	"bylines/list": (input, { host }) => createBylineAccess(host.db).list(input),
	"bylines/entriesBylines": ({ collection, entryIds }, { host }) => createBylineAccess(host.db).getEntriesBylines(collection, entryIds),
	"redirect/list": (options, { host }) => redirectResult(() => createRedirectAccess(host.db).list(options)),
	"redirect/get": ({ id }, { host }) => redirectResult(() => createRedirectAccess(host.db).get(id)),
	"redirect/create": ({ input }, { host }) => redirectResult(() => createRedirectAccess(host.db, true).create(input)),
	"redirect/update": ({ id, input }, { host }) => redirectResult(() => createRedirectAccess(host.db, true).update(id, input)),
	"redirect/delete": ({ id, revision }, { host }) => redirectResult(() => createRedirectAccess(host.db, true).delete(id, { _rev: revision })),
	"users/get": async ({ id }, { host }) => {
		const row = await host.db.selectFrom("users").where("id", "=", id).select([
			"id",
			"email",
			"name",
			"role",
			"created_at"
		]).executeTakeFirst();
		return row ? rowToUser(row) : null;
	},
	"users/getByEmail": async ({ email }, { host }) => {
		const row = await host.db.selectFrom("users").where("email", "=", email.toLowerCase()).select([
			"id",
			"email",
			"name",
			"role",
			"created_at"
		]).executeTakeFirst();
		return row ? rowToUser(row) : null;
	},
	"users/list": async ({ role, limit, cursor }, { host }) => {
		let query = host.db.selectFrom("users").select([
			"id",
			"email",
			"name",
			"role",
			"created_at"
		]).orderBy("id", "desc");
		if (role !== void 0) query = query.where("role", "=", role);
		if (cursor) query = query.where("id", "<", cursor);
		const rows = await query.limit(limit + 1).execute();
		const items = rows.slice(0, limit).map(rowToUser);
		return {
			items,
			nextCursor: rows.length > limit && items.length > 0 ? items.at(-1).id : void 0
		};
	}
};
/** Items per database batch, where the host batches writes. */
var PUT_MANY_BATCH_SIZE = 100;
function storageRepo(collection, { plugin, host }) {
	const config = plugin.storageConfig?.[collection];
	return new PluginStorageRepository(host.db, plugin.pluginId, collection, [...config?.indexes ?? [], ...config?.uniqueIndexes ?? []]);
}
var storageHandlers = {
	"storage/get": ({ collection, id }, context) => storageRepo(collection, context).get(id),
	"storage/getVersioned": ({ collection, id }, context) => storageRepo(collection, context).getVersioned(id),
	"storage/compareAndSet": ({ collection, id, expectedRevision, data }, context) => storageRepo(collection, context).compareAndSet(id, expectedRevision, data),
	"storage/compareAndDelete": ({ collection, id, expectedRevision }, context) => storageRepo(collection, context).compareAndDelete(id, expectedRevision),
	"storage/updateIf": ({ collection, id, args }, context) => storageRepo(collection, context).updateIf(id, args),
	"storage/put": async ({ collection, id, data }, context) => {
		await storageRepo(collection, context).put(id, data);
	},
	"storage/delete": ({ collection, id }, context) => storageRepo(collection, context).delete(id),
	"storage/query": async ({ collection, where, orderBy, limit, cursor }, context) => {
		const result = await storageRepo(collection, context).query({
			where,
			orderBy,
			limit,
			cursor
		});
		return {
			items: result.items,
			hasMore: result.hasMore,
			cursor: result.cursor
		};
	},
	"storage/count": ({ collection, where }, context) => storageRepo(collection, context).count(where),
	"storage/getMany": async ({ collection, ids }, context) => {
		const repo = storageRepo(collection, context);
		if (ids.length === 0) return /* @__PURE__ */ new Map();
		return repo.getMany(ids);
	},
	"storage/putMany": async ({ collection, items }, context) => {
		const repo = storageRepo(collection, context);
		if (items.length === 0) return;
		const { batch } = context.host;
		if (!batch) {
			await repo.putMany(items);
			return;
		}
		for (const chunk of chunks(items, PUT_MANY_BATCH_SIZE)) await batch(repo.compilePutMany(chunk));
	},
	"storage/deleteMany": async ({ collection, ids }, context) => {
		const repo = storageRepo(collection, context);
		if (ids.length === 0) return 0;
		return repo.deleteMany(ids);
	}
};
/** The one implementation of every operation in {@link PLUGIN_OPERATIONS}. */
var PLUGIN_OPERATION_HANDLERS = {
	...kvHandlers,
	...storageHandlers,
	...contentHandlers,
	...siteHandlers,
	...platformHandlers
};
function isPlainObject(value) {
	if (value === null || typeof value !== "object") return false;
	const proto = Object.getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
}
/** The paths of the arguments present in `raw` that parsing removed. */
function droppedPaths(raw, parsed, prefix = "") {
	if (!isPlainObject(raw) || !isPlainObject(parsed) || raw === parsed) return [];
	return Object.keys(raw).flatMap((key) => {
		const path = prefix ? `${prefix}.${key}` : key;
		if (!Object.hasOwn(parsed, key)) return raw[key] === void 0 ? [] : [path];
		return droppedPaths(raw[key], parsed[key], path);
	});
}
/** Each operation's input schema, typed by the operation it belongs to. */
var INPUT_SCHEMAS = PLUGIN_OPERATIONS;
/**
* Parse an operation's arguments with its declared input schema.
*
* @returns the input its handler receives, and the paths of the arguments
*   the schema does not declare, which the input leaves out.
* @throws Error with the first invalid argument's message.
*/
function parsePluginOperationInput(name, args) {
	const result = INPUT_SCHEMAS[name].input.safeParse(args, { error: () => `Invalid arguments for ${name}` });
	if (!result.success) {
		const issue = result.error.issues[0];
		const message = issue?.message ?? `Invalid arguments for ${name}`;
		const params = issue?.code === "custom" ? issue.params : void 0;
		if (typeof params?.code === "string") throw codedError(params.code, message);
		throw params?.errorType === "TypeError" ? new TypeError(message) : new Error(message);
	}
	const input = result.data;
	return {
		input,
		dropped: droppedPaths(args, input)
	};
}
var WARNED_KEY = Symbol.for("emdash:plugin-operation-dropped-arguments");
var MAX_WARNINGS = 1e3;
var MAX_SHOWN_PATH = 100;
function warnDroppedArguments(pluginId, name, dropped) {
	const globals = globalThis;
	const warned = globals[WARNED_KEY] ??= /* @__PURE__ */ new Set();
	for (const path of dropped) {
		const shown = path.length > MAX_SHOWN_PATH ? `${path.slice(0, MAX_SHOWN_PATH)}…` : path;
		const key = `${pluginId}\0${name}\0${shown}`;
		if (warned.has(key) || warned.size >= MAX_WARNINGS) continue;
		warned.add(key);
		console.warn(`[plugin:${pluginId}] ${name} ignored the argument "${shown}", which the operation does not declare. A future major version will reject it.`);
	}
}
/**
* Run a plugin operation: look it up, check the calling plugin holds its
* capability, parse its arguments, and call its handler with the parsed input.
*
* @throws Error for an unknown operation, a missing capability or an invalid
*   argument, and whatever the operation's handler throws.
*/
async function dispatchPluginOperation(name, args, context) {
	if (!isPluginOperation(name)) throw new Error(`Unknown bridge method: ${name}`);
	requirePluginOperationCapability(name, context.plugin.capabilities);
	return runOperation(name, args, context);
}
function runOperation(name, args, context) {
	PLUGIN_OPERATIONS[name].checkCaller?.(args, context.plugin);
	const { input, dropped } = parsePluginOperationInput(name, args);
	if (dropped.length > 0 && isDevServer()) warnDroppedArguments(context.plugin.pluginId, name, dropped);
	return (0, PLUGIN_OPERATION_HANDLERS[name])(input, context);
}
// node_modules/@emdash-cms/cloudflare/dist/bridge-host-B6vbrwzB.mjs
var CONTENT_WRITE_OPERATIONS = /* @__PURE__ */ new Set([
	"content/create",
	"content/update",
	"content/delete"
]);
var CONTENT_WRITE_ERROR_CODES = /* @__PURE__ */ new Set([
	"CONFLICT",
	"DELETE_BLOCKED",
	"NOT_FOUND",
	"SAVE_REJECTED",
	"VALIDATION_ERROR"
]);
var CONTENT_ACTION_OPERATIONS = /* @__PURE__ */ new Set([
	"content/getVersioned",
	"content/publish",
	"content/unpublish",
	"content/schedule",
	"content/unschedule",
	"content/getTrashedVersioned",
	"content/restore"
]);
var CONTENT_ACTION_ERROR_CODE_REGEX = /^[A-Z][A-Z0-9_]*$/;
function r2MediaStorage(bucket) {
	return {
		download: async (key) => {
			const object = await bucket.get(key);
			if (!object || !object.body) throw new Error(`File not found: ${key}`);
			return {
				body: object.body,
				contentType: object.httpMetadata?.contentType || "application/octet-stream",
				size: object.size ?? 0
			};
		},
		upload: async ({ key, body, contentType }) => {
			await bucket.put(key, body, { httpMetadata: { contentType } });
		},
		delete: async (key) => {
			await bucket.delete(key);
		}
	};
}
async function sendEmail(emailSend, message, pluginId) {
	const send = emailSend?.();
	if (send) {
		await send(message, pluginId);
		return true;
	}
	const { withEmDashRuntime } = await import("./middleware_D1IC0qkG.mjs");
	let sent = false;
	await withEmDashRuntime(async () => {
		const started = emailSend?.();
		if (!started) return;
		await started(message, pluginId);
		sent = true;
	});
	return sent;
}
function batchDatabase(env, database) {
	if (!database) return env.DB;
	if (database.entrypoint !== "@emdash-cms/cloudflare/db/d1") return void 0;
	const config = database.config;
	if (!config || typeof config !== "object" || !("binding" in config) || typeof config.binding !== "string") return void 0;
	const binding = Reflect.get(env, config.binding);
	if (!binding || typeof binding !== "object" || !("prepare" in binding) || typeof binding.prepare !== "function" || !("batch" in binding) || typeof binding.batch !== "function") return void 0;
	return binding;
}
/** The operation host for a Worker with the configured database and an optional R2 media bucket. */
function createCloudflareOperationContext(env, plugin, callbacks, db, database) {
	const batchDb = batchDatabase(env, database);
	const siteStorage = env.MEDIA ? null : callbacks.mediaStorage?.();
	const mediaStorage = env.MEDIA ? r2MediaStorage(env.MEDIA) : siteStorage ? { download: (key) => siteStorage.download(key) } : null;
	return {
		plugin,
		host: {
			db,
			batch: batchDb ? async (queries) => {
				await batchDb.batch(queries.map((query) => batchDb.prepare(query.sql).bind(...query.parameters)));
			} : void 0,
			settingsEncryptionKeys: async () => env.EMDASH_ENCRYPTION_KEY === void 0 ? void 0 : resolvePluginEncryptionKeys({ EMDASH_ENCRYPTION_KEY: env.EMDASH_ENCRYPTION_KEY }),
			mediaStorage,
			missingMediaStorageMessage: "Media storage (R2) not configured. Add MEDIA binding to wrangler config.",
			httpFetch: callbacks.httpFetch,
			sendEmail: (message, pluginId) => sendEmail(callbacks.emailSend, message, pluginId),
			cronReschedule: () => callbacks.cronReschedule?.(),
			now: callbacks.now,
			beforeContentWrite: callbacks.beforeContentWrite ?? (() => assertSiteWriteAllowed(db)),
			contentCreate: callbacks.contentCreate,
			contentActions: callbacks.contentActions,
			taxonomyWrite: callbacks.taxonomyWrite,
			commentModerate: callbacks.commentModerate
		}
	};
}
function errorCode(error) {
	return typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
}
/**
* Run an operation and encode its failures the way Workers RPC callers
* expect: errors that carry a code the plugin can act on come back as tagged
* replies, because RPC keeps only an error's message.
*/
async function runCloudflareOperation(name, args, context) {
	try {
		return await dispatchPluginOperation(name, args, context);
	} catch (error) {
		const fenceError = getSandboxRouteErrorDetails(error);
		if (fenceError) throw createSandboxRouteError(fenceError.code);
		const code = errorCode(error);
		const message = error instanceof Error ? error.message : void 0;
		if (CONTENT_WRITE_OPERATIONS.has(name) && typeof code === "string" && CONTENT_WRITE_ERROR_CODES.has(code)) return {
			__emdashContentCreateError: true,
			error: {
				code,
				message: message ?? "Content write failed"
			}
		};
		if (CONTENT_ACTION_OPERATIONS.has(name) && error instanceof Error && typeof code === "string" && CONTENT_ACTION_ERROR_CODE_REGEX.test(code)) return {
			__emdashContentActionError: true,
			error: {
				code,
				message: error.message
			}
		};
		if (name === "comments/setStatus") {
			const currentStatus = typeof error === "object" && error !== null && "currentStatus" in error ? error.currentStatus : void 0;
			if (code === "COMMENT_STATUS_CONFLICT" && typeof currentStatus === "string" || code === "COMMENT_MODERATION_IN_PROGRESS" || code === "COMMENT_STATUS_INVALID") return { __emdashCommentError: {
				code,
				message: message ?? "Comment moderation failed",
				...typeof currentStatus === "string" ? { currentStatus } : {}
			} };
		}
		if (name === "storage/updateIf" && error instanceof StorageSerializationError) return { __emdashStorageError: {
			name: "StorageSerializationError",
			code: "STORAGE_SERIALIZATION_FAILURE",
			retryable: true,
			...error.sqlState === "40001" || error.sqlState === "40P01" ? { sqlState: error.sqlState } : {},
			message: "Storage write must be retried. Restart the transaction before retrying when using an explicit transaction."
		} };
		throw error;
	}
}
export { createCloudflareOperationContext, runCloudflareOperation };
