globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as __exportAll } from "./runner-BYp5a4HS_CdlrjXEt.mjs";
import { T as validateIdentifier } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { l as resolveConfiguredLocale } from "./config_DV0ghPXI.mjs";
import { r as localeMatches } from "./query-DROyz6hk_CR2pvXAq.mjs";
import { a as InvalidCursorError, l as decodeCursor, u as encodeCursor } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { o as resolveLocalizedContentRoutePath, t as getHostTrailingSlash } from "./resolve_B9dSocWH.mjs";
import { t as FTSManager } from "./fts-manager-CN8eY5XV_B675zAxf.mjs";
import { p as getDb } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
// node_modules/emdash/dist/search-DBez97OE.mjs
/**
* Marker stored in the `id` slot of a search pagination cursor.
*
* Search results are merged from per-collection FTS queries and re-sorted by
* score, so there is no single stable keyset column to encode (the way
* `getEmDashCollection` encodes `(orderValue, id)`). We page over the merged,
* score-sorted set by offset instead, carried as the cursor's `orderValue`.
* Reusing `encodeCursor`/`decodeCursor` keeps the opaque base64-JSON shape and
* the `InvalidCursorError` handling consistent with the rest of the API.
*/
var SEARCH_CURSOR_MARKER = "search";
/** Encode the next-page offset into an opaque search cursor. */
function encodeSearchCursor(offset) {
	return encodeCursor(String(offset), SEARCH_CURSOR_MARKER);
}
/**
* Decode a search cursor back to its offset. Throws `InvalidCursorError` for a
* malformed cursor or one that doesn't carry a non-negative integer offset, so
* a client pagination bug surfaces immediately rather than silently restarting
* from the first page.
*/
/** Upper bound on a decoded search offset, to cap the per-collection row fetch a forged cursor can trigger. */
var MAX_SEARCH_OFFSET = 1e4;
function decodeSearchOffset(cursor) {
	const { orderValue, id } = decodeCursor(cursor);
	if (id !== SEARCH_CURSOR_MARKER) throw new InvalidCursorError(cursor);
	const offset = Number(orderValue);
	if (!Number.isInteger(offset) || offset < 0 || offset > MAX_SEARCH_OFFSET) throw new InvalidCursorError(cursor);
	return offset;
}
/** Pattern to split on whitespace for query term extraction */
var WHITESPACE_SPLIT_PATTERN = /\s+/;
var FTS_OPERATORS_PATTERN = /\b(AND|OR|NOT|NEAR)\b/;
var DOUBLE_QUOTE_PATTERN = /"/g;
/**
* Detect FTS5 query syntax errors. Match specifically on the SQLite FTS5
* error fingerprints rather than a broad "fts5" / "syntax error" filter
* (which would also swallow internal table-corruption errors). The two
* fingerprints we care about are:
*
*  - "fts5: syntax error near …" — unbalanced quotes, stray operators,
*    other malformed user input
*  - "unknown special query: …" — bare special tokens like `^*` that
*    parse but don't resolve to a real FTS5 directive
*/
function isFts5SyntaxError(error) {
	if (!(error instanceof Error)) return false;
	const message = error.message.toLowerCase();
	return message.includes("fts5: syntax error") || message.includes("unknown special query");
}
async function inCollectionOrder(pending) {
	return (await Promise.allSettled(pending)).map((outcome) => {
		if (outcome.status === "rejected") throw outcome.reason;
		return outcome.value;
	});
}
/**
* Search across multiple collections
*
* Public API that auto-injects the database.
*
* @param query - Search query (FTS5 syntax supported)
* @param options - Search options
* @returns Search results with pagination
*
* @example
* ```typescript
* import { search } from "emdash";
*
* const results = await search("hello world", {
*   collections: ["posts", "pages"],
*   limit: 20
* });
* ```
*/
async function search(query, options = {}) {
	return searchWithDb(await getDb(), query, options);
}
/**
* Search across multiple collections (with explicit db)
*
* @internal Use `search()` in templates. This variant is for admin routes
* that already have a database handle.
*
* @param db - Kysely database instance
* @param query - Search query (FTS5 syntax supported)
* @param options - Search options
* @returns Search results with pagination
*/
async function searchWithDb(db, query, options = {}) {
	const ftsManager = new FTSManager(db);
	const limit = options.limit ?? 20;
	const status = options.status ?? "published";
	const offset = options.cursor ? decodeSearchOffset(options.cursor) : 0;
	if (!escapeQuery(query)) return { items: [] };
	const metadata = await ftsManager.getSearchMetadata(options.collections);
	const collections = options.collections?.length ? options.collections : [...metadata.keys()];
	const perCollectionLimit = offset + limit + 1;
	const trailingSlash = await getHostTrailingSlash();
	const allResults = (await inCollectionOrder(collections.map(async (collection) => {
		const collectionMetadata = metadata.get(collection);
		if (!collectionMetadata) return [];
		return searchSingleCollection(db, collection, query, {
			status,
			locale: options.locale,
			limit: perCollectionLimit,
			scope: options.scope
		}, collectionMetadata, true, trailingSlash);
	}))).flat();
	allResults.sort((a, b) => b.titleMatchTier - a.titleMatchTier || (a.titleMatchTier === 1 ? a.titleLength - b.titleLength : 0) || b.score - a.score || b.rawScore - a.rawScore || a.titleLength - b.titleLength || compareIds(a.id, b.id));
	return {
		items: allResults.slice(offset, offset + limit).map(toSearchResult),
		nextCursor: allResults.length > offset + limit ? encodeSearchCursor(offset + limit) : void 0
	};
}
function toSearchResult({ titleMatchTier: _titleMatchTier, rawScore: _rawScore, titleLength: _titleLength, ...result }) {
	return result;
}
function compareIds(a, b) {
	return a < b ? -1 : a > b ? 1 : 0;
}
/**
* Internal function to search a single collection
*/
async function searchSingleCollection(db, collection, query, options, metadata, rankAcrossCollections = false, trailingSlash) {
	validateIdentifier(collection, "collection slug");
	const ftsManager = new FTSManager(db);
	const ftsTable = ftsManager.getFtsTableName(collection);
	const contentTable = ftsManager.getContentTableName(collection);
	const limit = options.limit ?? 20;
	const status = options.status ?? "published";
	const locale = options.locale ? resolveConfiguredLocale(options.locale) : void 0;
	const escapedQuery = escapeQuery(query);
	if (!escapedQuery) return [];
	const { searchableFields, hasTitle, config } = metadata;
	const { weights, titleField } = config;
	let matchQuery = escapedQuery;
	if (options.scope === "title") {
		const titleColumn = titleField && searchableFields.includes(titleField) ? titleField : searchableFields.includes("title") ? "title" : void 0;
		if (!titleColumn) return [];
		validateIdentifier(titleColumn, "title field");
		matchQuery = `${titleColumn} : (${escapeQuery(query, false)})`;
	}
	let titleExpr;
	if (titleField) {
		validateIdentifier(titleField, "title field");
		titleExpr = sql`c.${sql.ref(titleField)}`;
	} else titleExpr = hasTitle ? sql`c.title` : sql`NULL`;
	let bm25Args = "";
	if (weights && searchableFields.length > 0) {
		const weightValues = ["0", "0"];
		for (const field of searchableFields) weightValues.push(String(weights[field] ?? 1));
		bm25Args = weightValues.join(", ");
	}
	const bm25Expr = bm25Args ? `bm25("${ftsTable}", ${bm25Args})` : `bm25("${ftsTable}")`;
	const titleColumn = titleField ?? "title";
	const titleMatchTier = rankAcrossCollections && searchableFields.includes(titleColumn) ? buildTitleMatchTier(ftsTable, titleColumn, searchableFields.indexOf(titleColumn) + 2, query) : sql`0`;
	const titleLengthExpr = searchableFields.includes(titleColumn) ? sql`coalesce(length(c.${sql.ref(titleColumn)}), 0)` : sql`0`;
	const fromMatches = sql`FROM "${sql.raw(ftsTable)}" f
		JOIN "${sql.raw(contentTable)}" c ON f.id = c.id
		WHERE "${sql.raw(ftsTable)}" MATCH ${matchQuery}
		AND c.status = ${status}
		AND c.deleted_at IS NULL
		${locale ? sql`AND ${localeMatches("c.locale", locale)}` : sql``}`;
	const displayFields = sql`c.id, c.slug, c.locale, c.published_at, ${titleExpr} AS title,
		snippet("${sql.raw(ftsTable)}", -1, '<mark>', '</mark>', '...', 32) AS snippet`;
	let results;
	try {
		results = await (rankAcrossCollections ? sql`SELECT * FROM (WITH matches AS MATERIALIZED (
				SELECT c.id, ${sql.raw(bm25Expr)} AS score, ${titleMatchTier} AS title_match_tier, ${titleLengthExpr} AS title_length
				${fromMatches}
			), best AS MATERIALIZED (
				SELECT nullif(max(abs(score)), 0) AS best_score FROM matches
			), ranked AS MATERIALIZED (
				SELECT m.id, m.title_match_tier, m.title_length,
					abs(m.score) AS raw_score,
					coalesce(abs(m.score) / nullif(best.best_score, 0), 0) AS score
				FROM matches m CROSS JOIN best
				ORDER BY m.title_match_tier DESC,
					CASE WHEN m.title_match_tier = 1 THEN m.title_length ELSE 0 END ASC,
					score DESC, raw_score DESC, m.title_length ASC, m.id COLLATE BINARY
				LIMIT ${limit}
			)
			SELECT ${displayFields}, r.score, r.title_match_tier, r.raw_score, r.title_length
			FROM ranked r
			JOIN "${sql.raw(contentTable)}" c ON c.id = r.id
			JOIN "${sql.raw(ftsTable)}" f ON f.id = c.id
			WHERE "${sql.raw(ftsTable)}" MATCH ${matchQuery})
			ORDER BY title_match_tier DESC,
				CASE WHEN title_match_tier = 1 THEN title_length ELSE 0 END ASC,
				score DESC, raw_score DESC, title_length ASC, id COLLATE BINARY` : sql`SELECT ${displayFields}, ${sql.raw(bm25Expr)} AS score, 0 AS title_match_tier, abs(${sql.raw(bm25Expr)}) AS raw_score, 0 AS title_length
				${fromMatches} ORDER BY score, c.id COLLATE BINARY LIMIT ${limit}`).execute(db);
	} catch (error) {
		if (isFts5SyntaxError(error)) return [];
		throw error;
	}
	return Promise.all(results.rows.map(async (row) => ({
		url: await resolveSearchResultUrl(collection, metadata, row, trailingSlash),
		collection,
		id: row.id,
		slug: row.slug,
		locale: row.locale,
		title: row.title ?? void 0,
		snippet: row.snippet === null ? void 0 : sanitizeSnippet(row.snippet),
		score: Math.abs(row.score),
		titleMatchTier: row.title_match_tier,
		rawScore: row.raw_score,
		titleLength: row.title_length
	})));
}
async function resolveSearchResultUrl(collection, metadata, row, trailingSlash) {
	return await resolveLocalizedContentRoutePath({
		pattern: metadata.urlPattern,
		collection,
		id: row.id,
		slug: row.slug ?? row.id,
		date: row.published_at,
		locale: row.locale,
		trailingSlash
	}) ?? void 0;
}
var SNIPPET_AMP_RE = /&/g;
var SNIPPET_LT_RE = /</g;
var SNIPPET_GT_RE = />/g;
var SNIPPET_QUOT_RE = /"/g;
var SNIPPET_APOS_RE = /'/g;
/**
* Make an FTS5 snippet safe to render with `set:html` / `innerHTML`.
*
* SQLite's `snippet()` function splices literal `<mark>` and `</mark>`
* markers around matched terms but does not escape the surrounding
* source text. Posts that legitimately contain `<`, `>`, `&`, `"` or
* `'` would render as broken markup, and a `<script>` literal in a
* title (or any other indexed field) would execute when displayed.
*
* The fix: HTML-escape the whole string, which turns the markers into
* `&lt;mark&gt;` / `&lt;/mark&gt;`. Then restore those two patterns to
* their original tag form. The result is "the indexed text with all
* HTML metacharacters escaped, plus a small set of literal `<mark>`
* highlight tags around matched terms" — which matches the API's
* documented contract.
*/
function sanitizeSnippet(snippet) {
	return snippet.replace(SNIPPET_AMP_RE, "&amp;").replace(SNIPPET_LT_RE, "&lt;").replace(SNIPPET_GT_RE, "&gt;").replace(SNIPPET_QUOT_RE, "&quot;").replace(SNIPPET_APOS_RE, "&#39;").replaceAll("&lt;mark&gt;", "<mark>").replaceAll("&lt;/mark&gt;", "</mark>");
}
var TITLE_OPERATOR_PATTERN = /^(AND|OR|NOT|NEAR)$/;
function buildTitleMatchTier(ftsTable, titleColumn, titleIndex, query) {
	validateIdentifier(titleColumn, "title field");
	const trimmed = query.trim();
	const phrase = trimmed.startsWith("\"") && trimmed.endsWith("\"");
	const exact = phrase ? trimmed.slice(1, -1).trim() : trimmed;
	const titleQuery = escapeQuery(phrase ? trimmed : trimmed.split(WHITESPACE_SPLIT_PATTERN).filter((term) => !TITLE_OPERATOR_PATTERN.test(term)).join(" "), false);
	if (!titleQuery) return sql`0`;
	const exactQuery = `${titleColumn} : "${exact.replace(DOUBLE_QUOTE_PATTERN, "\"\"")}"`;
	const containsQuery = `${titleColumn} : (${titleQuery})`;
	return sql`CASE
		WHEN c.id IN (
			SELECT id FROM "${sql.raw(ftsTable)}"
			WHERE "${sql.raw(ftsTable)}" MATCH ${exactQuery}
			AND trim(highlight("${sql.raw(ftsTable)}", ${titleIndex}, char(1), char(2))) =
				char(1) || trim(${sql.ref(titleColumn)}) || char(2)
			AND length(trim(${sql.ref(titleColumn)})) = length(${exact})
		) THEN 2
		WHEN c.id IN (
			SELECT id FROM "${sql.raw(ftsTable)}"
			WHERE "${sql.raw(ftsTable)}" MATCH ${containsQuery}
		) THEN 1
		ELSE 0
	END`;
}
/**
* Get search suggestions for autocomplete
*
* @param db - Kysely database instance
* @param query - Partial search query
* @param options - Suggestion options
* @returns Array of suggestions
*/
async function getSuggestions(db, query, options = {}) {
	const limit = options.limit ?? 5;
	const locale = options.locale ? resolveConfiguredLocale(options.locale) : void 0;
	const prefixQuery = escapeQuery(query);
	if (!prefixQuery) return [];
	const ftsManager = new FTSManager(db);
	const metadata = await ftsManager.getSearchMetadata(options.collections);
	const collections = options.collections?.length ? options.collections : [...metadata.keys()];
	const trailingSlash = await getHostTrailingSlash();
	return (await inCollectionOrder(collections.map(async (collection) => {
		const collectionMetadata = metadata.get(collection);
		if (!collectionMetadata) return [];
		const { config, hasTitle } = collectionMetadata;
		let titleExpr;
		if (config.titleField) {
			validateIdentifier(config.titleField, "title field");
			titleExpr = sql`c.${sql.ref(config.titleField)}`;
		} else if (hasTitle) titleExpr = sql`c.title`;
		else return [];
		validateIdentifier(collection, "collection slug");
		const ftsTable = ftsManager.getFtsTableName(collection);
		const contentTable = ftsManager.getContentTableName(collection);
		let results;
		try {
			results = await sql`
				SELECT
					c.id,
					c.slug,
					c.locale,
					c.published_at,
					${titleExpr} AS title
				FROM "${sql.raw(ftsTable)}" f
				JOIN "${sql.raw(contentTable)}" c ON f.id = c.id
				WHERE "${sql.raw(ftsTable)}" MATCH ${prefixQuery}
				AND c.status = 'published'
				AND c.deleted_at IS NULL
				AND ${titleExpr} IS NOT NULL
				${locale ? sql`AND ${localeMatches("c.locale", locale)}` : sql``}
				ORDER BY bm25("${sql.raw(ftsTable)}")
				LIMIT ${limit}
			`.execute(db);
		} catch (error) {
			if (isFts5SyntaxError(error)) return [];
			throw error;
		}
		return Promise.all(results.rows.map(async (row) => ({
			url: await resolveSearchResultUrl(collection, collectionMetadata, row, trailingSlash),
			collection,
			id: row.id,
			slug: row.slug,
			title: row.title
		})));
	}))).flat().slice(0, limit);
}
/**
* Get search statistics for all collections
*/
async function getSearchStats(db) {
	const ftsManager = new FTSManager(db);
	const collections = await getSearchableCollections(db);
	const stats = { collections: {} };
	for (const collection of collections) {
		const collectionStats = await ftsManager.getIndexStats(collection);
		if (collectionStats) stats.collections[collection] = collectionStats;
	}
	return stats;
}
/**
* Get list of collections with search enabled
*/
async function getSearchableCollections(db) {
	return (await db.selectFrom("_emdash_collections").select(["slug", "search_config"]).execute()).filter((r) => {
		if (!r.search_config) return false;
		try {
			return JSON.parse(r.search_config).enabled === true;
		} catch {
			return false;
		}
	}).map((r) => r.slug);
}
/**
* Escape a query string for FTS5
*
* Handles special characters and prevents injection.
*/
function escapeQuery(query, allowOperators = true) {
	if (!query || typeof query !== "string") return "";
	query = query.trim();
	if (query.length === 0) return "";
	if (query.startsWith("\"") && query.endsWith("\"") && query.length >= 2) return `"${query.slice(1, -1).replace(DOUBLE_QUOTE_PATTERN, "\"\"")}"`;
	const escaped = query.replace(DOUBLE_QUOTE_PATTERN, "\"\"");
	if (allowOperators && FTS_OPERATORS_PATTERN.test(query)) return escaped;
	const terms = escaped.split(WHITESPACE_SPLIT_PATTERN).filter((t) => t.length > 0);
	if (terms.length === 0) return "";
	return terms.map((t) => `"${t}"*`).join(" ");
}
var search_exports = /* @__PURE__ */ __exportAll({ searchWithDb: () => searchWithDb });
export { search_exports as a, searchWithDb as i, getSuggestions as n, search as r, getSearchStats as t };
