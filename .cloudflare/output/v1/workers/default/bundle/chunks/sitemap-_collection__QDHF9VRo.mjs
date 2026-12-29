globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getI18nConfig, s as isI18nEnabled } from "./config_DV0ghPXI.mjs";
import { r as getPublicSiteUrl } from "./public-url-CSExTYxe_C0VpJ1xJ.mjs";
import { o as resolveLocalizedContentRoutePath } from "./resolve_B9dSocWH.mjs";
import { T as validateIdentifier } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { i as getSiteSettingsWithDb } from "./settings_DgZQMRUJ.mjs";
import { t as buildSeoImageUrl } from "./media-url-c2UxLlKH_DRnvLZGU.mjs";
import { t as parseCollectionSitemapName } from "./sitemap-name-EK7PYZAW_tuOv6yZ6.mjs";
import { t as config_default } from "./config_Ddj08dox.mjs";
// node_modules/emdash/dist/seo-BIOaSi0w.mjs
/**
* SEO Handlers
*
* Business logic for sitemap generation and robots.txt.
*/
/**
* Entries per child sitemap. Collections with more indexable entries continue
* at `/sitemap-{collection}-2.xml`, `-3.xml`, and so on.
*/
var SITEMAP_PAGE_SIZE = 2e3;
/** Matches a trailing timezone designator (`Z` or `±HH`, `±HHMM`, `±HH:MM`). */
var TZ_SUFFIX_RE = /([zZ]|[+-]\d{2}(:?\d{2})?)$/;
/**
* Normalize a stored timestamp to W3C Datetime (ISO 8601) for sitemaps.
*
* `updated_at` is not guaranteed to be ISO: the column default is
* `datetime('now')` on SQLite and `CURRENT_TIMESTAMP` on Postgres, both of
* which store a space-separated `YYYY-MM-DD HH:MM:SS` string (and imported
* content can carry other shapes). The sitemap `<lastmod>` field requires
* W3C Datetime, and Google Search Console rejects the space-separated form
* as "Invalid date". Normalize defensively, assuming UTC when no offset is
* present (matches SQLite's `datetime('now')`). Valid date strings are
* normalized to UTC ISO 8601; unparseable values are returned as-is.
*/
function toW3CDate(value) {
	if (!value) return value;
	let normalized = value.trim();
	if (normalized.includes(" ") && !normalized.includes("T")) normalized = normalized.replace(" ", "T");
	if (!TZ_SUFFIX_RE.test(normalized)) normalized += "Z";
	const parsed = Date.parse(normalized);
	return Number.isNaN(parsed) ? value : new Date(parsed).toISOString();
}
function latestModification(contentUpdatedAt, seoUpdatedAt) {
	const content = toW3CDate(contentUpdatedAt);
	const seo = seoUpdatedAt ? toW3CDate(seoUpdatedAt) : null;
	return seo && Date.parse(seo) > Date.parse(content) ? seo : content;
}
/** Routable, SEO-enabled collections with a valid slug (optionally one collection). */
async function getSitemapCollections(db, collectionSlug) {
	let query = db.selectFrom("_emdash_collections").select(["slug", "url_pattern"]).where("has_seo", "=", 1).where("routable", "=", 1);
	if (collectionSlug) query = query.where("slug", "=", collectionSlug);
	return (await query.execute()).filter((col) => {
		try {
			validateIdentifier(col.slug, "collection slug");
			return true;
		} catch {
			console.warn(`[SITEMAP] Skipping collection with invalid slug: ${col.slug}`);
			return false;
		}
	});
}
/**
* Published, non-deleted rows with a slug that are not marked noindex.
* Content without an SEO row is indexable by default.
*/
function indexableRows(collection) {
	return sql`
		FROM ${sql.ref(`ec_${collection}`)} c
		LEFT JOIN _emdash_seo s
			ON s.collection = ${collection}
			AND s.content_id = c.id
		WHERE c.status = 'published'
		AND c.deleted_at IS NULL
		AND c.slug IS NOT NULL
		AND TRIM(c.slug) <> ''
		AND (s.seo_no_index IS NULL OR s.seo_no_index = 0)
	`;
}
/**
* Collect one page of published, indexable content per SEO-enabled
* collection for sitemap generation, ordered by ID so editing an entry does
* not move it to another page.
*
* Returns raw data grouped per collection. The caller (route) is
* responsible for building absolute URLs — this handler does NOT
* assume a URL structure.
*/
async function handleSitemapData(db, collectionSlug, options = {}) {
	const page = options.page ?? 1;
	const pageSize = options.pageSize ?? SITEMAP_PAGE_SIZE;
	try {
		const collections = await getSitemapCollections(db, collectionSlug);
		const result = [];
		for (const col of collections) try {
			const from = indexableRows(col.slug);
			const rows = await sql`
					WITH page AS (
						SELECT c.id, c.translation_group
						${from}
						ORDER BY c.id
						LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}
					)
					SELECT c.slug, c.id, c.updated_at, c.published_at, c.locale, c.translation_group,
						s.seo_image, s.updated_at AS seo_updated_at,
						CASE WHEN c.id IN (SELECT id FROM page) THEN 1 ELSE 0 END AS on_page
					${from}
					AND (
						c.id IN (SELECT id FROM page)
						OR c.translation_group IN (SELECT translation_group FROM page)
					)
					ORDER BY c.id
				`.execute(db);
			const entries = [];
			const translations = [];
			for (const row of rows.rows) {
				const entry = {
					id: row.id,
					slug: row.slug,
					updatedAt: latestModification(row.updated_at, row.seo_updated_at),
					publishedAt: row.published_at ?? null,
					locale: row.locale,
					translationGroup: row.translation_group,
					image: row.seo_image ?? null
				};
				(Number(row.on_page) === 1 ? entries : translations).push(entry);
			}
			if (entries.length === 0) continue;
			result.push({
				collection: col.slug,
				urlPattern: col.url_pattern,
				entries,
				translations
			});
		} catch (err) {
			console.warn(`[SITEMAP] Failed to query collection "${col.slug}":`, err);
			continue;
		}
		return {
			success: true,
			data: { collections: result }
		};
	} catch (error) {
		console.error("[SITEMAP_ERROR]", error);
		return {
			success: false,
			error: {
				code: "SITEMAP_ERROR",
				message: "Failed to generate sitemap data"
			}
		};
	}
}
// node_modules/emdash/dist/astro/routes/sitemap-_collection_.xml.mjs
var sitemap__collection__xml_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var TRAILING_SLASH_RE = /\/$/;
var AMP_RE = /&/g;
var LT_RE = /</g;
var GT_RE = />/g;
var QUOT_RE = /"/g;
var APOS_RE = /'/g;
var GET = async ({ params, locals, url }) => {
	const { emdash } = locals;
	const parsed = params.collection ? parseCollectionSitemapName(params.collection) : null;
	if (!parsed) return new Response("<!-- Sitemap not found -->", {
		status: 404,
		headers: { "Content-Type": "application/xml" }
	});
	const { collection: collectionSlug, page } = parsed;
	if (!emdash?.db) return new Response("<!-- EmDash not configured -->", {
		status: 500,
		headers: { "Content-Type": "application/xml" }
	});
	try {
		const settings = await getSiteSettingsWithDb(emdash.db);
		const siteUrl = getPublicSiteUrl(url, emdash.config, settings.url, "/");
		const basePath = "/".replace(TRAILING_SLASH_RE, "");
		const mediaRoot = basePath ? siteUrl.slice(0, -basePath.length) : siteUrl;
		const result = await handleSitemapData(emdash.db, collectionSlug, { page });
		if (!result.success || !result.data) return new Response("<!-- Failed to generate sitemap -->", {
			status: 500,
			headers: { "Content-Type": "application/xml" }
		});
		const col = result.data.collections[0];
		if (!col) return new Response("<!-- Collection not found or empty -->", {
			status: 404,
			headers: { "Content-Type": "application/xml" }
		});
		const i18nEnabled = isI18nEnabled();
		const i18nConfig = getI18nConfig();
		const groups = /* @__PURE__ */ new Map();
		const ungrouped = [];
		for (const entry of col.entries) if (i18nEnabled && entry.translationGroup) {
			const list = groups.get(entry.translationGroup);
			if (list) list.push(entry);
			else groups.set(entry.translationGroup, [entry]);
		} else ungrouped.push(entry);
		const alternatesByGroup = /* @__PURE__ */ new Map();
		const all = [...col.entries, ...col.translations].toSorted((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
		for (const entry of all) {
			if (!i18nEnabled || !entry.translationGroup) continue;
			const list = alternatesByGroup.get(entry.translationGroup);
			if (list) list.push(entry);
			else alternatesByGroup.set(entry.translationGroup, [entry]);
		}
		const urlByEntry = /* @__PURE__ */ new Map();
		const resolveEntryUrl = async (entry) => {
			if (urlByEntry.has(entry.id)) return urlByEntry.get(entry.id) ?? null;
			const absolutePath = await resolveLocalizedContentRoutePath({
				pattern: col.urlPattern,
				collection: col.collection,
				slug: entry.slug || entry.id,
				id: entry.id,
				date: entry.publishedAt,
				locale: entry.locale,
				trailingSlash: config_default?.trailingSlash
			});
			const absolute = absolutePath === null ? null : `${siteUrl}${absolutePath}`;
			urlByEntry.set(entry.id, absolute);
			return absolute;
		};
		const useXhtml = i18nEnabled;
		const lines = ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>"];
		lines.push(useXhtml ? "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">" : "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">");
		const writeUrl = async (entry, siblings) => {
			const loc = await resolveEntryUrl(entry);
			if (loc === null) return;
			lines.push("  <url>");
			lines.push(`    <loc>${escapeXml(loc)}</loc>`);
			lines.push(`    <lastmod>${escapeXml(entry.updatedAt)}</lastmod>`);
			if (entry.image) {
				const imageLoc = buildSeoImageUrl(entry.image, mediaRoot);
				lines.push("    <image:image>");
				lines.push(`      <image:loc>${escapeXml(imageLoc)}</image:loc>`);
				lines.push("    </image:image>");
			}
			const alternateEntries = siblings ?? (useXhtml ? [entry] : null);
			if (useXhtml && alternateEntries) {
				for (const sib of alternateEntries) {
					const sibLoc = await resolveEntryUrl(sib);
					if (sibLoc === null) continue;
					lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(sib.locale)}" href="${escapeXml(sibLoc)}" />`);
				}
				const defaultSibling = i18nConfig && alternateEntries.find((s) => s.locale === i18nConfig.defaultLocale);
				let xDefaultLoc = null;
				if (defaultSibling) xDefaultLoc = await resolveEntryUrl(defaultSibling);
				if (xDefaultLoc === null) for (const sib of alternateEntries) {
					const sibLoc = await resolveEntryUrl(sib);
					if (sibLoc !== null) {
						xDefaultLoc = sibLoc;
						break;
					}
				}
				if (xDefaultLoc !== null) lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefaultLoc)}" />`);
			}
			lines.push("  </url>");
		};
		for (const [group, siblings] of groups) {
			const alternates = alternatesByGroup.get(group) ?? siblings;
			for (const entry of siblings) await writeUrl(entry, alternates);
		}
		for (const entry of ungrouped) await writeUrl(entry, null);
		lines.push("</urlset>");
		return new Response(lines.join("\n"), {
			status: 200,
			headers: {
				"Content-Type": "application/xml; charset=utf-8",
				"Cache-Control": "public, max-age=3600"
			}
		});
	} catch {
		return new Response("<!-- Internal error generating sitemap -->", {
			status: 500,
			headers: { "Content-Type": "application/xml" }
		});
	}
};
/** Escape special XML characters in a string */
function escapeXml(str) {
	return str.replace(AMP_RE, "&amp;").replace(LT_RE, "&lt;").replace(GT_RE, "&gt;").replace(QUOT_RE, "&quot;").replace(APOS_RE, "&apos;");
}
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/sitemap-_collection_.xml@_@mjs
var page = () => sitemap__collection__xml_exports;
export { page };
