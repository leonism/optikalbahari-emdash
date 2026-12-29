globalThis.process ??= {};
globalThis.process.env ??= {};
import { d as isSqlite, g as listTablesLike, h as listTableColumns } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
// node_modules/emdash/dist/snapshot-DSZK38JL.mjs
/**
* Verify HMAC-SHA256 preview signature using crypto.subtle.
* Returns true if the signature is valid and not expired.
*/
async function verifyPreviewSignature(source, exp, sig, secret) {
	if (exp < Date.now() / 1e3) return false;
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey("raw", encoder.encode(secret), {
		name: "HMAC",
		hash: "SHA-256"
	}, false, ["verify"]);
	const sigBytes = new Uint8Array(sig.length / 2);
	for (let i = 0; i < sig.length; i += 2) sigBytes[i / 2] = parseInt(sig.substring(i, i + 2), 16);
	return crypto.subtle.verify("HMAC", key, sigBytes, encoder.encode(`${source}:${exp}`));
}
/**
* Parse an X-Preview-Signature header value into its components.
*
* Format: "source:exp:sig" where source is a URL (contains colons),
* exp is a unix timestamp, and sig is 64 hex chars.
*
* Parses from the right since source URLs contain colons.
*
* @returns Parsed components, or null if the format is invalid
*/
function parsePreviewSignatureHeader(header) {
	const lastColon = header.lastIndexOf(":");
	if (lastColon <= 0) return null;
	const sig = header.substring(lastColon + 1);
	if (sig.length !== 64) return null;
	const rest = header.substring(0, lastColon);
	const secondLastColon = rest.lastIndexOf(":");
	if (secondLastColon <= 0) return null;
	const source = rest.substring(0, secondLastColon);
	const exp = parseInt(rest.substring(secondLastColon + 1), 10);
	if (isNaN(exp) || source.length === 0) return null;
	return {
		source,
		exp,
		sig
	};
}
var MEDIA_FILE_PREFIX = "/_emdash/api/media/file/";
var MEDIA_FILE_SUFFIX = /[?#]/;
var EXTERNAL_OR_ROOT_URL = /^(?:[a-z][a-z0-9+.-]*:|\/)/i;
/**
* Parse a JSON string value and inject `src` for local media objects.
* Returns the original string if it's not a local media value.
*/
function injectMediaSrc(jsonStr, origin) {
	try {
		const obj = JSON.parse(jsonStr);
		if (typeof obj !== "object" || obj === null || Array.isArray(obj)) return jsonStr;
		if (injectMediaSrcInto(obj, origin)) return JSON.stringify(obj);
		return jsonStr;
	} catch {
		return jsonStr;
	}
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/**
* Recursively walk an object and inject `src` into local media values.
* Returns true if any modifications were made.
*/
function injectMediaSrcInto(obj, origin) {
	let modified = false;
	if ((obj.provider === "local" || !obj.provider && obj.id && obj.meta) && !obj.src) {
		const storageKey = (isRecord(obj.meta) ? obj.meta : void 0)?.storageKey ?? obj.id;
		if (typeof storageKey === "string" && storageKey) {
			obj.src = `${origin}${MEDIA_FILE_PREFIX}${storageKey}`;
			modified = true;
		}
	}
	for (const value of Object.values(obj)) if (Array.isArray(value)) {
		for (const item of value) if (isRecord(item)) {
			if (injectMediaSrcInto(item, origin)) modified = true;
		}
	} else if (isRecord(value)) {
		if (injectMediaSrcInto(value, origin)) modified = true;
	}
	return modified;
}
/**
* Safe identifier pattern for snapshot table names.
* More permissive than validateIdentifier() — allows leading underscores
* (needed for system tables like _emdash_collections).
*/
var SAFE_TABLE_NAME = /^[a-z_][a-z0-9_]*$/;
/**
* System tables included in snapshots.
* Content tables (ec_*) are discovered dynamically.
*/
var SYSTEM_TABLES = [
	"_emdash_block_types",
	"_emdash_block_type_versions",
	"_emdash_collections",
	"_emdash_fields",
	"_emdash_taxonomy_defs",
	"_emdash_taxonomy_def_groups",
	"_emdash_menus",
	"_emdash_menu_items",
	"_emdash_sections",
	"_emdash_widget_areas",
	"_emdash_widgets",
	"_emdash_seo",
	"_emdash_migrations",
	"content_taxonomies",
	"taxonomies",
	"options",
	"media",
	"revisions"
];
/**
* Published snapshots are available to preview-signature callers, so every
* system table must be classified explicitly. Adding a snapshot table without
* choosing a policy is a type error rather than an accidental data export.
*/
var PUBLISHED_TABLE_POLICIES = {
	_emdash_block_types: "full",
	_emdash_block_type_versions: "full",
	_emdash_collections: "full",
	_emdash_fields: "full",
	_emdash_taxonomy_defs: "full",
	_emdash_taxonomy_def_groups: "full",
	_emdash_menus: "full",
	_emdash_menu_items: "content-linked",
	_emdash_sections: "full",
	_emdash_widget_areas: "full",
	_emdash_widgets: "full",
	_emdash_seo: "content-linked",
	_emdash_migrations: "full",
	content_taxonomies: "content-linked",
	taxonomies: "content-linked",
	options: "content-linked",
	media: "content-linked",
	revisions: "omit"
};
var SYSTEM_TABLE_SET = new Set(SYSTEM_TABLES);
function isSystemTable(tableName) {
	return SYSTEM_TABLE_SET.has(tableName);
}
/**
* Table name prefixes excluded from snapshots (auth/security data).
*/
var EXCLUDED_PREFIXES = [
	"_emdash_api_tokens",
	"_emdash_oauth_tokens",
	"_emdash_authorization_codes",
	"_emdash_device_codes",
	"_emdash_migrations_lock",
	"_emdash_transfer_",
	"_plugin_",
	"users",
	"sessions",
	"credentials",
	"challenges"
];
/**
* Options key prefixes safe for inclusion in snapshots.
*
* The options table contains plugin secrets (plugin:*), passkey challenges
* (emdash:passkey_pending:*), and setup state that must not leak to
* preview databases. Only site-level rendering settings are needed.
*/
var SAFE_OPTIONS_PREFIXES = ["site:"];
function isExcluded(tableName) {
	return EXCLUDED_PREFIXES.some((prefix) => tableName.startsWith(prefix));
}
function normalizeColumnType(type) {
	switch (type.toLowerCase()) {
		case "smallint":
		case "integer":
		case "bigint":
		case "boolean": return "INTEGER";
		case "real":
		case "double precision":
		case "numeric":
		case "decimal": return "REAL";
		case "blob":
		case "bytea": return "BLOB";
		case "json":
		case "jsonb": return "JSON";
		default: return "TEXT";
	}
}
function normalizeRows(rows, types) {
	for (const row of rows) for (const [column, type] of Object.entries(types)) {
		const value = row[column];
		if (type === "JSON" && value !== null && value !== void 0 && typeof value !== "string") row[column] = JSON.stringify(value);
	}
	return rows;
}
/**
* Content-table columns that describe an entry's staged edit rather than its
* published state. A published-only snapshot keeps them in `schema` and
* exports them as NULL, since the revisions they point at are left out.
*/
var UNPUBLISHED_STATE_COLUMNS = ["draft_revision_id", "scheduled_at"];
function clearUnpublishedState(rows) {
	for (const row of rows) for (const column of UNPUBLISHED_STATE_COLUMNS) if (column in row) row[column] = null;
}
function createPublishedProjection() {
	return {
		content: /* @__PURE__ */ new Map(),
		taxonomyGroups: /* @__PURE__ */ new Set(),
		mediaIds: /* @__PURE__ */ new Set(),
		mediaStorageKeys: /* @__PURE__ */ new Set()
	};
}
function readString(value) {
	return typeof value === "string" && value.length > 0 ? value : null;
}
function recordPublishedContent(projection, tableName, rows) {
	const references = {
		ids: /* @__PURE__ */ new Set(),
		translationGroups: /* @__PURE__ */ new Set()
	};
	for (const row of rows) {
		const id = readString(row.id);
		const translationGroup = readString(row.translation_group);
		if (id) references.ids.add(id);
		if (translationGroup) references.translationGroups.add(translationGroup);
	}
	projection.content.set(tableName.slice(3), references);
}
/**
* For columns that hold a translation group or a row id
* (`content_taxonomies.entry_id`, `_emdash_menu_items.reference_id`).
*/
function isPublishedContentReference(projection, collection, reference) {
	const collectionName = readString(collection);
	const id = readString(reference);
	if (!collectionName || !id) return false;
	const references = projection.content.get(collectionName);
	return references?.ids.has(id) === true || references?.translationGroups.has(id) === true;
}
/**
* For columns that hold one content row's own id (`_emdash_seo.content_id`).
* A translation group is named after its first row, so matching published
* groups here would also match an unpublished original of a live translation.
*/
function isPublishedContentRow(projection, collection, rowId) {
	const collectionName = readString(collection);
	const id = readString(rowId);
	if (!collectionName || !id) return false;
	return projection.content.get(collectionName)?.ids.has(id) === true;
}
function collectMediaReferences(value, projection) {
	if (typeof value === "string") {
		if (value.startsWith(MEDIA_FILE_PREFIX)) {
			const storageKey = value.slice(24).split(MEDIA_FILE_SUFFIX, 1)[0];
			if (storageKey) projection.mediaStorageKeys.add(storageKey);
			return;
		}
		const trimmed = value.trimStart();
		if (trimmed.startsWith("{") || trimmed.startsWith("[")) try {
			collectMediaReferences(JSON.parse(value), projection);
		} catch {}
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) collectMediaReferences(item, projection);
		return;
	}
	if (!isRecord(value)) return;
	const mediaId = readString(value.mediaId);
	if (mediaId) projection.mediaIds.add(mediaId);
	const provider = readString(value.provider);
	const meta = isRecord(value.meta) ? value.meta : null;
	const localMediaId = readString(value.id);
	if ((provider === "local" || !provider && meta) && localMediaId) projection.mediaIds.add(localMediaId);
	const storageKey = readString(value.storageKey) ?? readString(meta?.storageKey);
	if (storageKey) projection.mediaStorageKeys.add(storageKey);
	const assetRef = readString((isRecord(value.asset) ? value.asset : null)?._ref);
	if (assetRef) {
		projection.mediaIds.add(assetRef);
		projection.mediaStorageKeys.add(assetRef);
	}
	for (const child of Object.values(value)) collectMediaReferences(child, projection);
}
function projectTaxonomyRows(rows, projection) {
	const includedGroups = new Set(projection.taxonomyGroups);
	const includedIds = new Set(projection.taxonomyGroups);
	let changed = true;
	while (changed) {
		changed = false;
		for (const row of rows) {
			const id = readString(row.id);
			const group = readString(row.translation_group);
			if (!id) continue;
			if (includedIds.has(id) || group && includedGroups.has(group)) {
				if (!includedIds.has(id)) {
					includedIds.add(id);
					changed = true;
				}
				if (group && !includedGroups.has(group)) {
					includedGroups.add(group);
					changed = true;
				}
				const parentId = readString(row.parent_id);
				if (parentId && !includedIds.has(parentId)) {
					includedIds.add(parentId);
					changed = true;
				}
			}
		}
	}
	return rows.filter((row) => {
		const id = readString(row.id);
		const group = readString(row.translation_group);
		return id && includedIds.has(id) || group && includedGroups.has(group);
	});
}
function projectPublishedRows(tableName, rows, projection) {
	switch (tableName) {
		case "_emdash_seo": return rows.filter((row) => {
			if (!isPublishedContentRow(projection, row.collection, row.content_id)) return false;
			const image = readString(row.seo_image);
			if (image) {
				collectMediaReferences(image, projection);
				if (!EXTERNAL_OR_ROOT_URL.test(image)) {
					projection.mediaIds.add(image);
					projection.mediaStorageKeys.add(image);
				}
			}
			return true;
		});
		case "content_taxonomies": return rows.filter((row) => {
			const published = isPublishedContentReference(projection, row.collection, row.entry_id);
			const taxonomyGroup = readString(row.taxonomy_id);
			if (published && taxonomyGroup) projection.taxonomyGroups.add(taxonomyGroup);
			return published;
		});
		case "taxonomies": return projectTaxonomyRows(rows, projection);
		case "_emdash_menu_items": return rows.filter((row) => {
			const type = readString(row.type);
			const referenceId = readString(row.reference_id);
			if (!referenceId || type === "custom") return true;
			if (type === "taxonomy") {
				projection.taxonomyGroups.add(referenceId);
				return true;
			}
			if (type === "collection" && !row.reference_id) return true;
			return isPublishedContentReference(projection, readString(row.reference_collection) ?? (type === "post" || type === "page" ? `${type}s` : null), referenceId);
		});
		case "media": return rows.filter((row) => {
			const id = readString(row.id);
			const storageKey = readString(row.storage_key);
			return id !== null && projection.mediaIds.has(id) || storageKey !== null && projection.mediaStorageKeys.has(storageKey);
		});
		case "options": return rows;
		default: return [];
	}
}
/**
* D1 rejects a query whose result exceeds 50 MB. A page that hits the limit is
* retried at half the size, and later pages are sized from the largest row
* read so far to aim at a third of the limit.
*/
var FIRST_PAGE_ROWS = 500;
var MAX_PAGE_ROWS = 1e4;
var PAGE_TARGET_CHARS = 16777216;
var ROWID_ALIAS = "__emdash_snapshot_rowid";
var ROWID_NAMES = [
	"rowid",
	"_rowid_",
	"oid"
];
function isResultTooLargeError(error) {
	return error instanceof Error && error.message.includes("maximum response size");
}
function approximateRowChars(row) {
	let chars = 0;
	for (const value of Object.values(row)) if (typeof value === "string") chars += value.length;
	else if (value instanceof Uint8Array) chars += value.byteLength * 2;
	else if (Array.isArray(value)) chars += value.length * 4;
	else chars += 8;
	return chars;
}
/**
* Read every row of a table that matches `where`. On SQLite (including D1)
* rows are read in rowid-ordered pages so no single result grows past D1's
* result size limit. A column named like the rowid shadows it, so the first
* rowid name that no column uses is the one paged on.
*/
async function readTableRows(db, tableName, columns, where = sql`1 = 1`) {
	const rowid = ROWID_NAMES.find((name) => !columns.includes(name));
	if (!isSqlite(db) || !rowid) return (await sql`
				SELECT * FROM ${sql.ref(tableName)} WHERE ${where}
			`.execute(db)).rows;
	const rows = [];
	let after = null;
	let limit = FIRST_PAGE_ROWS;
	let largestRowChars = 1;
	for (;;) {
		const afterClause = after === null ? sql`1 = 1` : sql`${sql.ref(rowid)} > ${after}`;
		let page;
		try {
			page = await sql`
				SELECT ${sql.ref(rowid)} AS ${sql.ref(ROWID_ALIAS)}, * FROM ${sql.ref(tableName)}
				WHERE (${where}) AND ${afterClause}
				ORDER BY ${sql.ref(rowid)}
				LIMIT ${limit}
			`.execute(db);
		} catch (error) {
			if (limit === 1 || !isResultTooLargeError(error)) throw error;
			limit = Math.ceil(limit / 2);
			continue;
		}
		for (const row of page.rows) {
			after = row[ROWID_ALIAS];
			delete row[ROWID_ALIAS];
			largestRowChars = Math.max(largestRowChars, approximateRowChars(row));
			rows.push(row);
		}
		if (page.rows.length < limit) return rows;
		limit = Math.min(MAX_PAGE_ROWS, Math.max(1, Math.floor(PAGE_TARGET_CHARS / largestRowChars)));
	}
}
/**
* Generate a portable database snapshot.
*
* Discovers ec_* content tables dynamically, exports system tables
* needed for rendering, and includes schema info for table recreation.
*/
async function generateSnapshot(db, options) {
	const includeDrafts = options?.includeDrafts ?? false;
	const includeTrashed = options?.includeTrashed ?? false;
	const optionPrefixes = options?.optionPrefixes ?? SAFE_OPTIONS_PREFIXES;
	const optionKeys = new Set(options?.optionKeys);
	const publishedOnly = !includeDrafts && !includeTrashed;
	const publishedProjection = createPublishedProjection();
	const allTables = [...await listTablesLike(db, "ec_%"), ...SYSTEM_TABLES];
	const tables = {};
	const schema = {};
	for (const tableName of allTables) {
		if (isExcluded(tableName)) continue;
		if (!SAFE_TABLE_NAME.test(tableName)) continue;
		const columnInfo = await listTableColumns(db, tableName);
		if (columnInfo.length === 0) continue;
		const columns = columnInfo.map((column) => column.name);
		const types = {};
		for (const column of columnInfo) types[column.name] = normalizeColumnType(column.type);
		schema[tableName] = {
			columns,
			types
		};
		let rows;
		if (tableName.startsWith("ec_")) if (includeTrashed) rows = await readTableRows(db, tableName, columns);
		else if (includeDrafts) rows = await readTableRows(db, tableName, columns, sql`deleted_at IS NULL`);
		else rows = await readTableRows(db, tableName, columns, sql`deleted_at IS NULL AND status = 'published'`);
		else if (publishedOnly && isSystemTable(tableName) && PUBLISHED_TABLE_POLICIES[tableName] === "omit") rows = [];
		else if (tableName === "options") rows = (await readTableRows(db, tableName, columns)).filter((row) => {
			const name = typeof row.name === "string" ? row.name : "";
			return optionKeys.has(name) || optionPrefixes.some((prefix) => name.startsWith(prefix));
		});
		else rows = await readTableRows(db, tableName, columns);
		if (publishedOnly) {
			if (tableName.startsWith("ec_")) {
				clearUnpublishedState(rows);
				recordPublishedContent(publishedProjection, tableName, rows);
			} else if (isSystemTable(tableName) && PUBLISHED_TABLE_POLICIES[tableName] === "content-linked") rows = projectPublishedRows(tableName, rows, publishedProjection);
			for (const row of rows) collectMediaReferences(row, publishedProjection);
		}
		if (rows.length > 0) tables[tableName] = normalizeRows(rows, types);
	}
	if (options?.origin) {
		const origin = options.origin;
		for (const [tableName, rows] of Object.entries(tables)) {
			if (!tableName.startsWith("ec_")) continue;
			for (const row of rows) for (const [col, value] of Object.entries(row)) {
				if (typeof value !== "string" || !value.startsWith("{")) continue;
				row[col] = injectMediaSrc(value, origin);
			}
		}
	}
	return {
		tables,
		schema,
		generatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
export { parsePreviewSignatureHeader as n, verifyPreviewSignature as r, generateSnapshot as t };
