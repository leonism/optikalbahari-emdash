globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as localeOrder, r as localeMatches } from "./query-DROyz6hk_CR2pvXAq.mjs";
import { f as invalidateMenuObjectCache } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { t as TaxonomyRepository } from "./taxonomy-Bj65IkgO_Bi1mE0v8.mjs";
import { r as MenuRepository } from "./menu-orf1xwZM_DRIqe7Zf.mjs";
import { T as selectTaxonomyDefs, f as findTaxonomyStructure } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { c as invalidateTermCache } from "./taxonomies_DyJ0FTeZ.mjs";
import { g as parsePolylangTranslations, p as mapPostTypeToCollection } from "./utils-bKsYDZq1_fhUH_U2Z.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/wxr-taxonomies-DgdvONFu.mjs
/**
* The address of the language switcher that Polylang adds to menus as a custom
* link. Polylang replaces the item with the language links when it renders the
* menu, so on its own the address leads nowhere.
*/
var POLYLANG_SWITCHER_URL = "#pll_switcher";
/**
* Import navigation menus from WXR export
*
* Items link to the imported entries by translation group, as menus made in the
* admin do. A menu takes the locale of the entries it links to when they share
* one, since Polylang and WPML keep a menu per language; otherwise it takes
* `defaultLocale`. A menu that already exists under its name in that locale is
* left as it is.
*
* @param menus - Parsed navigation menus from WXR
* @param db - Database connection
* @param targets - Imported entries by WordPress post ID
* @param defaultLocale - Locale for a menu whose entries don't share one
* @param archives - Collections that post type archive items link to, by WordPress post type
* @returns Import result with counts and ID mapping
*/
async function importMenusFromWxr(menus, db, targets, defaultLocale, archives = /* @__PURE__ */ new Map()) {
	const result = {
		menusCreated: 0,
		menusSkipped: 0,
		itemsCreated: 0,
		menuIdMap: /* @__PURE__ */ new Map(),
		errors: [],
		itemsSkipped: 0
	};
	const repo = new MenuRepository(db);
	for (const menu of menus) try {
		const { items, locales, skipped } = wxrMenuItems(menu.items, targets, archives);
		const [onlyLocale] = locales;
		const locale = locales.size === 1 && onlyLocale ? onlyLocale : defaultLocale;
		if (await repo.existsByNameAndLocale(menu.name, locale)) {
			result.menusSkipped++;
			continue;
		}
		const created = await repo.create({
			name: menu.name,
			label: menu.label,
			locale
		});
		try {
			await repo.setItems(created.id, created.locale, items);
		} catch (error) {
			await repo.delete(created.id);
			throw error;
		}
		result.menusCreated++;
		result.itemsCreated += items.length;
		result.itemsSkipped += skipped;
		result.menuIdMap.set(menu.name, created.id);
	} catch (error) {
		result.errors.push({
			menu: menu.name,
			error: error instanceof Error ? error.message : String(error)
		});
	}
	return result;
}
/**
* Import navigation menus from Plugin API
*
* @param menus - Menus from plugin API
* @param db - Database connection
* @param contentIdMap - Map from WP post ID to EmDash content ID
* @param collectionMap - Map from WP post ID to the EmDash collection it was imported into
* @returns Import result with counts and ID mapping
*/
async function importMenusFromPlugin(menus, db, contentIdMap, collectionMap) {
	const result = {
		menusCreated: 0,
		menusSkipped: 0,
		itemsCreated: 0,
		menuIdMap: /* @__PURE__ */ new Map(),
		errors: []
	};
	for (const menu of menus) try {
		const existing = await db.selectFrom("_emdash_menus").select("id").where("name", "=", menu.name).executeTakeFirst();
		if (existing) {
			result.menuIdMap.set(menu.name, existing.id);
			result.menusSkipped++;
			continue;
		}
		const menuId = ulid();
		await db.insertInto("_emdash_menus").values({
			id: menuId,
			name: menu.name,
			label: menu.label
		}).execute();
		result.menusCreated++;
		result.menuIdMap.set(menu.name, menuId);
		const itemsCreated = await importPluginMenuItems(menu.items, menuId, db, contentIdMap, collectionMap);
		result.itemsCreated += itemsCreated;
	} catch (error) {
		result.errors.push({
			menu: menu.name,
			error: error instanceof Error ? error.message : String(error)
		});
	}
	if (result.menusCreated > 0) invalidateMenuObjectCache();
	return result;
}
/**
* Turn a WXR menu's items into `setItems` input, each item after its parent and
* siblings in WordPress's order. An item whose link is lost is left out, and its
* children take its place under its parent.
*/
function wxrMenuItems(items, targets, archives) {
	const sorted = items.toSorted((a, b) => a.sortOrder - b.sortOrder);
	const indexById = /* @__PURE__ */ new Map();
	for (const [index, item] of sorted.entries()) if (!indexById.has(item.id)) indexById.set(item.id, index);
	const children = /* @__PURE__ */ new Map();
	const roots = [];
	for (const [index, item] of sorted.entries()) {
		const parent = item.parentId === void 0 ? void 0 : indexById.get(item.parentId);
		if (parent === void 0 || parent === index) {
			roots.push(index);
			continue;
		}
		const siblings = children.get(parent) ?? [];
		siblings.push(index);
		children.set(parent, siblings);
	}
	const result = [];
	const locales = /* @__PURE__ */ new Set();
	const placed = /* @__PURE__ */ new Set();
	let skipped = 0;
	const place = (index, parentIndex) => {
		const item = sorted[index];
		if (!item || placed.has(index)) return;
		placed.add(index);
		const mapped = mapWxrMenuItem(item, targets, archives);
		let childParent = parentIndex;
		if (mapped) {
			if (mapped.locale) locales.add(mapped.locale);
			childParent = result.push(parentIndex === void 0 ? mapped.item : {
				...mapped.item,
				parentIndex
			}) - 1;
		} else skipped++;
		for (const child of children.get(index) ?? []) place(child, childParent);
	};
	for (const index of roots) place(index, void 0);
	for (const index of sorted.keys()) place(index, void 0);
	return {
		items: result,
		locales,
		skipped
	};
}
/**
* Import menu items from Plugin API format
*/
async function importPluginMenuItems(items, menuId, db, contentIdMap, collectionMap) {
	const itemIdMap = /* @__PURE__ */ new Map();
	let count = 0;
	const sortedItems = items.toSorted((a, b) => a.sort_order - b.sort_order);
	for (const item of sortedItems) {
		const itemId = ulid();
		itemIdMap.set(item.id, itemId);
		const { type, collection, referenceId, customUrl } = mapPluginMenuItem(item, contentIdMap, collectionMap);
		await db.insertInto("_emdash_menu_items").values({
			id: itemId,
			menu_id: menuId,
			parent_id: null,
			sort_order: item.sort_order,
			type,
			reference_collection: collection,
			reference_id: referenceId,
			custom_url: customUrl,
			label: item.title,
			title_attr: null,
			target: item.target || null,
			css_classes: item.classes || null
		}).execute();
		count++;
	}
	for (const item of sortedItems) if (item.parent_id) {
		const itemId = itemIdMap.get(item.id);
		const parentId = itemIdMap.get(item.parent_id);
		if (itemId && parentId) await db.updateTable("_emdash_menu_items").set({ parent_id: parentId }).where("id", "=", itemId).execute();
	}
	return count;
}
/**
* Map a WXR menu item to `setItems` input. A post type archive links to the
* archive of the collection its post type was imported into. Returns `null` when
* the item's link is lost: what it links to wasn't imported, and the export has
* no address for it. That includes taxonomy archives, which WordPress links to
* without storing an address, and Polylang's language switcher, whose address is
* a placeholder that only Polylang turns into language links.
*/
function mapWxrMenuItem(item, targets, archives) {
	const shared = {
		target: item.target || void 0,
		cssClasses: item.classes || void 0
	};
	const archive = item.type === "post_type_archive" && item.objectType ? archives.get(item.objectType) : void 0;
	if (archive) return { item: {
		...shared,
		type: "collection",
		referenceCollection: archive.collection,
		label: item.title || archive.label
	} };
	const entry = item.type === "post_type" && item.objectId ? targets.get(item.objectId) : void 0;
	if (entry) return {
		item: {
			...shared,
			type: entry.collection === "pages" ? "page" : entry.collection === "posts" ? "post" : "collection",
			referenceCollection: entry.collection,
			referenceId: entry.translationGroup,
			label: item.title || entry.title
		},
		locale: entry.locale
	};
	if (item.type === "custom" && item.url === POLYLANG_SWITCHER_URL) return null;
	if (item.type === "custom" || item.url) return { item: {
		...shared,
		type: "custom",
		customUrl: item.url || "#",
		label: item.title || item.url || ""
	} };
	return null;
}
/**
* Map Plugin menu item to EmDash format
*/
function mapPluginMenuItem(item, contentIdMap, collectionMap) {
	switch (item.type) {
		case "custom": return {
			type: "custom",
			collection: null,
			referenceId: null,
			customUrl: item.url || "#"
		};
		case "post_type": {
			const collection = (item.object_id ? collectionMap.get(item.object_id) : void 0) ?? mapObjectToCollection(item.object);
			const referenceId = item.object_id ? contentIdMap.get(item.object_id) || null : null;
			if (!referenceId && item.url) return {
				type: "custom",
				collection: null,
				referenceId: null,
				customUrl: item.url
			};
			return {
				type: collection === "pages" ? "page" : "post",
				collection,
				referenceId,
				customUrl: null
			};
		}
		case "taxonomy": return {
			type: "custom",
			collection: null,
			referenceId: null,
			customUrl: item.url || "#"
		};
		default: return {
			type: "custom",
			collection: null,
			referenceId: null,
			customUrl: item.url || "#"
		};
	}
}
/**
* Map WordPress object type to EmDash collection name
*/
function mapObjectToCollection(objectType) {
	if (!objectType) return "posts";
	return mapPostTypeToCollection(objectType);
}
/**
* Thrown by `mirrorTermsToLocales` when a pre-existing locale row at the
* same `(taxonomy, slug)` belongs to a different `translation_group` than
* the canonical term. Callers in the route layer surface
* `publicMessage` to the operator (no internal data) while logging
* `cause` server-side.
*
* Marker class so the route layer can distinguish "operator-actionable
* taxonomy conflict" from any other DB / repository error that might
* escape the helper.
*/
var WxrTaxonomyConflictError = class extends Error {
	publicMessage;
	constructor(publicMessage, options) {
		super(publicMessage, options);
		this.name = "WxrTaxonomyConflictError";
		this.publicMessage = publicMessage;
	}
};
function isWxrTaxonomyConflictError(error) {
	return error instanceof WxrTaxonomyConflictError;
}
function makeState() {
	return { plan: {
		termsCreated: {},
		termsReused: {},
		missingTaxonomies: [],
		termIdByNameAndSlug: /* @__PURE__ */ new Map(),
		collectionsByTaxonomy: /* @__PURE__ */ new Map(),
		translationGroupByTermId: /* @__PURE__ */ new Map(),
		termIdByNameSlugAndLocale: /* @__PURE__ */ new Map(),
		localizedTermIds: /* @__PURE__ */ new Set()
	} };
}
/**
* Record-keeping helpers — keep mutations centralised so the result object
* stays consistent.
*/
function bump(record, key) {
	record[key] = (record[key] ?? 0) + 1;
}
function rememberTerm(state, taxonomyName, slug, termId) {
	let bySlug = state.plan.termIdByNameAndSlug.get(taxonomyName);
	if (!bySlug) {
		bySlug = /* @__PURE__ */ new Map();
		state.plan.termIdByNameAndSlug.set(taxonomyName, bySlug);
	}
	bySlug.set(slug, termId);
}
function localizedTermKey(taxonomyName, slug, locale) {
	return `${taxonomyName}\u0000${slug}\u0000${locale}`;
}
/**
* Taxonomies that WordPress plugins use for their own bookkeeping rather than
* for content: menus, and Polylang's languages and translation groups.
*/
var INTERNAL_TAXONOMIES = /* @__PURE__ */ new Set([
	"nav_menu",
	"language",
	"term_language",
	"post_translations",
	"term_translations"
]);
/**
* Read the locale and translation group of every term that Polylang's
* `term_translations` terms list, keyed by WordPress term id. Each of those
* terms' descriptions holds a serialized `{ lang_code => term_id }` map.
*/
function polylangTermLocales(terms) {
	const result = /* @__PURE__ */ new Map();
	for (const term of terms) {
		if (term.taxonomy !== "term_translations" || !term.description) continue;
		for (const [locale, id] of parsePolylangTranslations(term.description)) result.set(id, {
			locale,
			group: term.slug
		});
	}
	return result;
}
function parseDefCollections(raw) {
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed)) return parsed.filter((c) => typeof c === "string");
	} catch {}
	return [];
}
/**
* Rebuild the taxonomy lookup maps from the database without creating
* anything. The chunked WP import runs term creation once (first content
* chunk); every later chunk only needs the maps to attach per-post
* assignments, and two SELECTs are far cheaper than re-walking every term
* through the ensure path.
*
* ponytail: first row wins per (name, slug), ordered by locale asc — the
* same row `findBySlug` without a locale resolves to. Per-locale term
* variants beyond that are the mirror pass's job, not the importer's.
*/
async function loadTaxonomyPlanFromDb(db) {
	const state = makeState();
	const defs = await selectTaxonomyDefs(db).orderBy("d.locale", "asc").execute();
	for (const def of defs) if (!state.plan.collectionsByTaxonomy.has(def.name)) state.plan.collectionsByTaxonomy.set(def.name, new Set(parseDefCollections(def.collections)));
	const terms = await db.selectFrom("taxonomies").select([
		"name",
		"slug",
		"id",
		"locale"
	]).orderBy("locale", "asc").execute();
	for (const term of terms) {
		if (!state.plan.termIdByNameAndSlug.get(term.name)?.has(term.slug)) rememberTerm(state, term.name, term.slug, term.id);
		state.plan.termIdByNameSlugAndLocale.set(localizedTermKey(term.name, term.slug, term.locale), term.id);
	}
	return state.plan;
}
function termKey(taxonomyName, slug) {
	return `${taxonomyName}\u0000${slug}`;
}
/**
* Order descriptors so a parent is created before its children. The exporter
* lists terms by name, so a child can come first. A parent cycle is cut where
* the walk meets a descriptor it has already placed.
*/
function parentsFirst(descriptors) {
	const keyOf = (d, slug = d.slug) => d.locale ? localizedTermKey(d.taxonomyName, slug, d.locale) : termKey(d.taxonomyName, slug);
	const byKey = new Map(descriptors.map((d) => [keyOf(d), d]));
	const placed = /* @__PURE__ */ new Set();
	const ordered = [];
	for (const descriptor of descriptors) {
		const chain = [];
		let current = descriptor;
		while (current && !placed.has(keyOf(current))) {
			placed.add(keyOf(current));
			chain.push(current);
			current = current.parentSlug ? byKey.get(keyOf(current, current.parentSlug)) : void 0;
		}
		ordered.push(...chain.toReversed());
	}
	return ordered;
}
/**
* Find or create many terms in a small number of batched SELECTs instead of
* one SELECT per term. This is the dominant fixed cost for WXR imports with
* large category/tag vocabularies: a site with 100+ categories would otherwise
* spend one D1 round-trip per category before writing any posts.
*
* Batching rules:
*   - Descriptors already resolved in `state.plan.termIdByNameAndSlug` are
*     skipped (same idempotency as the old per-term loop).
*   - Remaining descriptors are deduplicated by `(taxonomy, slug)`; the first
*     label/description seen wins, matching the old behaviour where the first
*     `ensureTerm` call cached the id.
*   - One batched SELECT resolves existing rows at the requested locale.
*   - One batched SELECT resolves any-locale rows for use as `translationOf`.
*   - Missing rows are still created one at a time because each insert needs
*     its own ULID/translation_group/sort_order bookkeeping, but the reads are
*     where the round-trip bottleneck lives.
*/
async function ensureTermsBatch(db, state, descriptors, locale) {
	if (descriptors.length === 0) return;
	const repo = new TaxonomyRepository(db);
	const needed = [];
	const seenKeys = /* @__PURE__ */ new Set();
	for (const d of descriptors) {
		if (state.plan.termIdByNameAndSlug.get(d.taxonomyName)?.has(d.slug)) continue;
		const key = termKey(d.taxonomyName, d.slug);
		if (seenKeys.has(key)) continue;
		seenKeys.add(key);
		needed.push(d);
	}
	if (needed.length === 0) return;
	const existingAtLocale = await findExistingTerms(db, needed, locale);
	for (const row of existingAtLocale) {
		bump(state.plan.termsReused, row.name);
		rememberTerm(state, row.name, row.slug, row.id);
	}
	const stillNeeded = [];
	for (const d of needed) if (!state.plan.termIdByNameAndSlug.get(d.taxonomyName)?.has(d.slug)) stillNeeded.push(d);
	if (stillNeeded.length === 0) return;
	const anyLocaleRows = await findExistingTerms(db, stillNeeded, void 0);
	const translationOfByKey = /* @__PURE__ */ new Map();
	for (const row of anyLocaleRows) {
		const key = termKey(row.name, row.slug);
		if (!translationOfByKey.has(key)) translationOfByKey.set(key, row.id);
	}
	for (const d of parentsFirst(stillNeeded)) {
		const translationOf = translationOfByKey.get(termKey(d.taxonomyName, d.slug));
		const parentId = translationOf || !d.parentSlug ? void 0 : state.plan.termIdByNameAndSlug.get(d.taxonomyName)?.get(d.parentSlug);
		const created = await repo.create({
			name: d.taxonomyName,
			slug: d.slug,
			label: d.label,
			parentId,
			data: d.description ? { description: d.description } : void 0,
			locale,
			translationOf
		});
		bump(state.plan.termsCreated, d.taxonomyName);
		rememberTerm(state, d.taxonomyName, d.slug, created.id);
	}
}
/** A term as the import's conflict messages name it */
var describeTerm = (d) => `"${d.taxonomyName}/${d.slug}" (${d.locale})`;
/**
* Entries go too: the admin imports with `skipExisting`, so the entries an
* earlier import created would be skipped, left with no terms once theirs are
* deleted. Trashed entries still hold their slugs, so the import can't create
* them again until they are deleted permanently. Menus go too: an existing
* menu is skipped, and its items keep pointing at the deleted entries.
*/
var REIMPORT_ADVICE = "If an earlier import created these terms, delete the entries, terms, and menus it created, empty those entries from the trash, then import again. Otherwise, delete one of the terms named here and import again.";
/**
* Find or create terms whose locale the export records, each in that locale.
* The members of one translation group are linked through `translationOf`.
* Rows that already exist decide the group: missing members join it, anchored
* on the existing member in the import's locale when there is one. The import
* stops with a conflict when existing members sit in different groups, or
* when a missing member would give its group a second row in one locale,
* which the term API refuses too. Existing rows are looked up in one batched
* SELECT per locale, and the rows of their groups in batched SELECTs too.
*/
async function ensureLocalizedTerms(db, state, descriptors, importLocale) {
	if (descriptors.length === 0) return;
	const repo = new TaxonomyRepository(db);
	const byLocale = /* @__PURE__ */ new Map();
	const groups = /* @__PURE__ */ new Map();
	for (const d of parentsFirst(descriptors)) {
		const locale = d.locale;
		const sameLocale = byLocale.get(locale);
		if (sameLocale) sameLocale.push(d);
		else byLocale.set(locale, [d]);
		const groupKey = termKey(d.taxonomyName, d.translationKey ?? d.slug);
		const members = groups.get(groupKey);
		if (members) members.push(d);
		else groups.set(groupKey, [d]);
	}
	const existing = /* @__PURE__ */ new Map();
	for (const [locale, localeDescriptors] of byLocale) for (const row of await findExistingTerms(db, localeDescriptors, locale)) existing.set(localizedTermKey(row.name, row.slug, locale), {
		id: row.id,
		group: row.translation_group ?? row.id
	});
	const resolved = Array.from(groups.values(), (members) => {
		const seen = /* @__PURE__ */ new Set();
		const ordered = [];
		const sorted = members.toSorted((a, b) => Number(b.locale === importLocale) - Number(a.locale === importLocale));
		for (const d of sorted) {
			const key = localizedTermKey(d.taxonomyName, d.slug, d.locale);
			if (seen.has(key)) continue;
			seen.add(key);
			ordered.push({
				d,
				key,
				row: existing.get(key)
			});
		}
		const found = ordered.filter((member) => member.row !== void 0);
		const existingGroups = new Set(found.map((member) => member.row.group));
		if (existingGroups.size > 1) throw new WxrTaxonomyConflictError(`Cannot import: the translations ${found.map((member) => describeTerm(member.d)).join(" and ")} already exist in different translation groups, and existing terms can't be linked. ${REIMPORT_ADVICE}`);
		const [group] = existingGroups;
		return {
			ordered,
			found,
			group
		};
	});
	const occupied = await findGroupLocales(db, resolved.flatMap(({ group }) => group === void 0 ? [] : [group]));
	for (const { ordered, found, group } of resolved) {
		const groupLocales = group === void 0 ? void 0 : occupied.get(group);
		for (const { d, row } of ordered) {
			const taken = row ? void 0 : groupLocales?.get(d.locale);
			if (taken !== void 0) throw new WxrTaxonomyConflictError(`Cannot import: term ${describeTerm(d)} would join the translation group of ${describeTerm(found[0].d)}, which already has "${d.taxonomyName}/${taken}" at locale "${d.locale}". ${REIMPORT_ADVICE}`);
		}
	}
	for (const { ordered, found } of resolved) {
		let anchorId = found[0]?.row?.id;
		for (const { d, key, row } of ordered) {
			let termId = row?.id ?? state.plan.termIdByNameSlugAndLocale.get(key);
			if (termId) bump(state.plan.termsReused, d.taxonomyName);
			else {
				const parentId = anchorId || !d.parentSlug ? void 0 : state.plan.termIdByNameSlugAndLocale.get(localizedTermKey(d.taxonomyName, d.parentSlug, d.locale)) ?? state.plan.termIdByNameAndSlug.get(d.taxonomyName)?.get(d.parentSlug);
				const created = await repo.create({
					name: d.taxonomyName,
					slug: d.slug,
					label: d.label,
					parentId,
					data: d.description ? { description: d.description } : void 0,
					locale: d.locale,
					translationOf: anchorId
				});
				bump(state.plan.termsCreated, d.taxonomyName);
				termId = created.id;
			}
			anchorId ??= termId;
			rememberTerm(state, d.taxonomyName, d.slug, termId);
			state.plan.termIdByNameSlugAndLocale.set(key, termId);
			state.plan.localizedTermIds.add(termId);
		}
	}
}
/**
* Batched lookup of term rows for a list of `(taxonomy, slug)` pairs.
* Chunks at `SQL_BATCH_SIZE / 2` because each pair consumes two bind
* parameters (`name` and `slug`). When `locale` is omitted, returns rows
* for all locales ordered by locale ascending so callers can pick the first
* row per pair (mirroring `TaxonomyRepository.findBySlug` without a locale
* argument).
*/
async function findExistingTerms(db, descriptors, locale) {
	const { chunks, SQL_BATCH_SIZE } = await import("./chunks-BkJrKZ3w_DtOZ-1B6.mjs").then((n) => n.r);
	const rows = [];
	const seenKeys = /* @__PURE__ */ new Set();
	for (const batch of chunks(descriptors, Math.floor(SQL_BATCH_SIZE / 2))) {
		const batchRows = await db.selectFrom("taxonomies").select([
			"id",
			"name",
			"slug",
			"translation_group"
		]).where((eb) => eb.or(batch.map((d) => eb.and([eb("name", "=", d.taxonomyName), eb("slug", "=", d.slug)])))).$if(locale !== void 0, (qb) => qb.where(localeMatches("locale", locale))).orderBy(locale !== void 0 ? localeOrder("locale", locale) : "locale", "asc").execute();
		for (const row of batchRows) {
			const key = termKey(row.name, row.slug);
			if (seenKeys.has(key)) continue;
			seenKeys.add(key);
			rows.push(row);
		}
	}
	return rows;
}
/**
* Batched lookup of the rows in the given translation groups: for each group,
* the slug of its row in each locale.
*/
async function findGroupLocales(db, groups) {
	const { chunks, SQL_BATCH_SIZE } = await import("./chunks-BkJrKZ3w_DtOZ-1B6.mjs").then((n) => n.r);
	const result = /* @__PURE__ */ new Map();
	for (const batch of chunks([...new Set(groups)], SQL_BATCH_SIZE)) {
		const rows = await db.selectFrom("taxonomies").select([
			"translation_group",
			"locale",
			"slug"
		]).where("translation_group", "in", batch).execute();
		for (const row of rows) {
			if (!row.translation_group) continue;
			const locales = result.get(row.translation_group) ?? /* @__PURE__ */ new Map();
			locales.set(row.locale, row.slug);
			result.set(row.translation_group, locales);
		}
	}
	return result;
}
/**
* Retrieve the human label captured by the parser for a per-item
* `<category>` text body, falling back to the slug when the parser didn't
* see a label (e.g. self-closing tags or whitespace-only bodies).
*/
function labelFor(post, taxonomy, slug) {
	const key = `${taxonomy}\u0000${slug}`;
	return post.taxonomyLabels?.get(key) ?? slug;
}
/**
* Pre-import every term referenced by the WXR file.
*
* Pass 1: `wp:category` blocks. Each becomes a term in EmDash's seeded
*         `category` taxonomy.
* Pass 2: `wp:tag` blocks. Each becomes a term in `tag`.
* Pass 3: `wp:term` blocks (custom taxonomies). Skipped when no matching
*         EmDash def exists.
* Pass 4: per-item `<category domain="…" nicename="…">` assignments. WXR
*         exports sometimes reference taxonomies/terms that weren't declared
*         at the top level (older exports especially), so we backfill terms
*         from per-item assignments. Categories and tags use the seeded defs
*         and pick up the assignment text as the label; custom domains fall
*         back to the same "def must exist" rule.
*/
async function preImportWxrTaxonomies(db, posts, categories, tags, terms, locale) {
	const state = makeState();
	const defCache = /* @__PURE__ */ new Map();
	const lookupDef = async (name) => {
		if (defCache.has(name)) return defCache.get(name) ?? null;
		const def = await findTaxonomyStructure(db, name);
		defCache.set(name, def);
		if (def) state.plan.collectionsByTaxonomy.set(name, new Set(def.collections));
		return def;
	};
	const categoryDef = await lookupDef("category");
	const tagDef = await lookupDef("tag");
	const topLevel = [];
	const polylang = polylangTermLocales(terms);
	const localeFields = (id) => {
		const recorded = id === void 0 ? void 0 : polylang.get(id);
		return recorded ? {
			locale: recorded.locale,
			translationKey: recorded.group
		} : {};
	};
	if (categoryDef) for (const cat of categories) {
		if (!cat.nicename || !cat.name) continue;
		topLevel.push({
			taxonomyName: "category",
			slug: cat.nicename,
			label: cat.name,
			description: cat.description,
			parentSlug: categoryDef.hierarchical ? cat.parent : void 0,
			...localeFields(cat.id)
		});
	}
	else if (categories.length > 0) state.plan.missingTaxonomies.push("category");
	if (tagDef) for (const tag of tags) {
		if (!tag.slug || !tag.name) continue;
		topLevel.push({
			taxonomyName: "tag",
			slug: tag.slug,
			label: tag.name,
			description: tag.description,
			...localeFields(tag.id)
		});
	}
	else if (tags.length > 0) state.plan.missingTaxonomies.push("tag");
	for (const term of terms) {
		if (INTERNAL_TAXONOMIES.has(term.taxonomy)) continue;
		const taxonomyName = term.taxonomy === "post_tag" ? "tag" : term.taxonomy;
		const def = await lookupDef(taxonomyName);
		if (!def) {
			if (!state.plan.missingTaxonomies.includes(taxonomyName)) state.plan.missingTaxonomies.push(taxonomyName);
			continue;
		}
		topLevel.push({
			taxonomyName,
			slug: term.slug,
			label: term.name,
			description: term.description,
			parentSlug: def.hierarchical ? term.parent : void 0,
			...localeFields(term.id)
		});
	}
	await ensureLocalizedTerms(db, state, topLevel.filter((d) => d.locale), locale);
	await ensureTermsBatch(db, state, topLevel.filter((d) => !d.locale), locale);
	const fromPosts = [];
	let recordedMissingCategoryFromPosts = false;
	let recordedMissingTagFromPosts = false;
	for (const post of posts) {
		for (const slug of post.categories) {
			if (!categoryDef) {
				if (!recordedMissingCategoryFromPosts && !state.plan.missingTaxonomies.includes("category")) {
					state.plan.missingTaxonomies.push("category");
					recordedMissingCategoryFromPosts = true;
				}
				break;
			}
			if (state.plan.termIdByNameAndSlug.get("category")?.has(slug)) continue;
			fromPosts.push({
				taxonomyName: "category",
				slug,
				label: labelFor(post, "category", slug)
			});
		}
		for (const slug of post.tags) {
			if (!tagDef) {
				if (!recordedMissingTagFromPosts && !state.plan.missingTaxonomies.includes("tag")) {
					state.plan.missingTaxonomies.push("tag");
					recordedMissingTagFromPosts = true;
				}
				break;
			}
			if (state.plan.termIdByNameAndSlug.get("tag")?.has(slug)) continue;
			fromPosts.push({
				taxonomyName: "tag",
				slug,
				label: labelFor(post, "tag", slug)
			});
		}
		if (post.customTaxonomies) for (const [rawName, slugs] of post.customTaxonomies) {
			if (INTERNAL_TAXONOMIES.has(rawName)) continue;
			const taxonomyName = rawName === "post_tag" ? "tag" : rawName;
			if (!await lookupDef(taxonomyName)) {
				if (!state.plan.missingTaxonomies.includes(taxonomyName)) state.plan.missingTaxonomies.push(taxonomyName);
				continue;
			}
			for (const slug of slugs) {
				if (state.plan.termIdByNameAndSlug.get(taxonomyName)?.has(slug)) continue;
				fromPosts.push({
					taxonomyName,
					slug,
					label: labelFor(post, taxonomyName, slug)
				});
			}
		}
	}
	await ensureTermsBatch(db, state, fromPosts, locale);
	invalidateTermCache();
	return state.plan;
}
/**
* Walk a parsed WXR post's per-item taxonomy assignments and return only
* the ones that resolve to a real EmDash term AND aren't filtered out by
* the taxonomy def's `collections` allowlist. Grouped by EmDash taxonomy
* name (so `post_tag` is already folded into `tag`). Deduplicated.
*
* This is the single source of truth for "what will the importer try to
* write for this post". Both the anchor (additive `attachToEntry`) and
* translation (per-taxonomy `setTermsForEntry`) paths drive from this map
* so they agree on which taxonomies need touching. In particular, the
* translation path uses the keys here -- not `postAssignedTaxonomies` --
* to decide which inherited pivot rows to clear, so a translation whose
* only assignment is filtered out by `collections` doesn't lose its
* inherited terms (see #1087 review feedback).
*
* Skipped taxonomies: `nav_menu` (handled by the menu importer) and
* Polylang's own bookkeeping (`language`, already promoted to `post.locale`
* by the parser, and its translation groups).
*/
function resolvePostTermAssignments(collection, post, plan) {
	const result = /* @__PURE__ */ new Map();
	const seen = /* @__PURE__ */ new Set();
	const tryResolve = (taxonomyName, slug) => {
		const termId = (post.locale ? plan.termIdByNameSlugAndLocale.get(localizedTermKey(taxonomyName, slug, post.locale)) : void 0) ?? plan.termIdByNameAndSlug.get(taxonomyName)?.get(slug);
		if (!termId) return;
		const collectionFilter = plan.collectionsByTaxonomy.get(taxonomyName);
		if (collectionFilter && collectionFilter.size > 0 && !collectionFilter.has(collection)) return;
		const dedupeKey = `${taxonomyName}\u0000${termId}`;
		if (seen.has(dedupeKey)) return;
		seen.add(dedupeKey);
		const existing = result.get(taxonomyName);
		if (existing) existing.push(termId);
		else result.set(taxonomyName, [termId]);
	};
	for (const slug of post.categories) tryResolve("category", slug);
	for (const slug of post.tags) tryResolve("tag", slug);
	if (post.customTaxonomies) for (const [rawName, slugs] of post.customTaxonomies) {
		if (INTERNAL_TAXONOMIES.has(rawName)) continue;
		const taxonomyName = rawName === "post_tag" ? "tag" : rawName;
		for (const slug of slugs) tryResolve(taxonomyName, slug);
	}
	return result;
}
/**
* Attach the taxonomy assignments parsed for a single WXR post to a freshly-
* created EmDash content row. Additive (`attachToEntry` + `ON CONFLICT DO
* NOTHING`). Used for anchors -- translations need replace-semantics per
* taxonomy and should use `setPostTermAssignmentsReplacing` instead.
*
* Returns the number of pivot rows actually inserted (excludes rows that
* already existed via the `ON CONFLICT DO NOTHING` path), so the caller can
* roll them up into the import summary without over-counting on re-imports.
*/
async function attachPostTaxonomies(db, collection, entryId, post, plan) {
	const repo = new TaxonomyRepository(db);
	const resolved = resolvePostTermAssignments(collection, post, plan);
	const groups = /* @__PURE__ */ new Set();
	for (const [, termIds] of resolved) for (const termId of termIds) {
		const group = await termTranslationGroup(repo, plan, termId);
		if (group) groups.add(group);
	}
	return repo.attachGroupsToEntry(collection, entryId, [...groups]);
}
/**
* Replace assignments per-taxonomy from a parsed WXR post. Used for
* translations. Assignments belong to the content translation_group, so a
* translated item's explicit taxonomy replaces that taxonomy for every
* locale. Taxonomies with no resolvable permitted terms are left unchanged.
*
* Returns the number of pivot rows after replacement (sum of `termIds`
* lists across taxonomies actually touched). Note this counts logical
* assignments, not the delta from the prior state; the import summary
* treats this as an additive count for compatibility with `attachPost-
* Taxonomies`.
*/
async function setPostTermAssignmentsReplacing(db, collection, entryId, post, plan) {
	const repo = new TaxonomyRepository(db);
	const resolved = resolvePostTermAssignments(collection, post, plan);
	let attached = 0;
	for (const [taxonomyName, termIds] of resolved) {
		await repo.setTermsForEntry(collection, entryId, taxonomyName, termIds);
		attached += termIds.length;
	}
	return attached;
}
/**
* Resolve a term id to its `translation_group` (the value
* `content_taxonomies` stores). Caches the result on the plan so
* repeated attaches of the same term don't repeat the lookup.
*/
async function termTranslationGroup(repo, plan, termId) {
	const cached = plan.translationGroupByTermId.get(termId);
	if (cached !== void 0) return cached;
	const group = (await repo.findById(termId))?.translationGroup ?? null;
	plan.translationGroupByTermId.set(termId, group);
	return group;
}
/**
* Mirror every term in the plan into each additional locale used by the
* incoming posts. New rows share the canonical term's `translation_group`
* so per-locale lookups (`getTermsForEntry(..., locale)`) resolve correctly
* for translations whose locale differs from the import-wide one.
*
* Without this pass, multilingual WXR imports (#1080) write all term rows
* at the upload-wide locale; the `content_taxonomies` pivot is correct (it
* stores `translation_group`, not `term id`), but
* `getTermsForEntry(collection, arabicPostId, "category", "ar")` filters on
* `taxonomies.locale = "ar"` and returns zero rows. Users see "no tags" on
* every non-canonical translation.
*
* Idempotent: skips a locale when a row already exists at `(name, slug,
* locale)`. Safe to call after `preImportWxrTaxonomies` on subsequent
* imports. Terms whose locale the export recorded are left as they are:
* they exist in exactly the locales their translations cover.
*/
async function mirrorTermsToLocales(db, plan, postLocales, canonicalLocale) {
	const localeSet = /* @__PURE__ */ new Set();
	for (const locale of postLocales) {
		if (!locale || locale === canonicalLocale) continue;
		localeSet.add(locale);
	}
	if (localeSet.size === 0) return;
	const repo = new TaxonomyRepository(db);
	for (const [taxonomyName, bySlug] of plan.termIdByNameAndSlug) for (const [slug, canonicalTermId] of bySlug) {
		if (plan.localizedTermIds.has(canonicalTermId)) continue;
		const cachedGroup = await termTranslationGroup(repo, plan, canonicalTermId);
		if (!cachedGroup) continue;
		const canonicalGroup = cachedGroup;
		for (const locale of localeSet) {
			const existing = await repo.findBySlug(taxonomyName, slug, locale);
			if (existing) {
				if (existing.translationGroup !== canonicalGroup) throw new WxrTaxonomyConflictError(`Cannot import: term "${taxonomyName}/${slug}" already exists at locale "${locale}" in a different translation group than the canonical row at this import's locale. Reconcile the rows in the admin (re-link via translationOf, or delete one) and retry.`);
				continue;
			}
			try {
				await repo.create({
					name: taxonomyName,
					slug,
					label: slug,
					locale,
					translationOf: canonicalTermId
				});
			} catch (error) {
				const message = error instanceof Error ? error.message.toLowerCase() : "";
				if (!(message.includes("unique constraint failed") || message.includes("duplicate key"))) throw error;
				const winner = await repo.findBySlug(taxonomyName, slug, locale);
				if (!winner) throw new WxrTaxonomyConflictError(`Cannot import: term "${taxonomyName}/${slug}" raced UNIQUE at locale "${locale}" but no row is visible afterwards. The concurrent transaction may have rolled back; retry the import.`, { cause: error });
				if (winner.translationGroup !== canonicalGroup) throw new WxrTaxonomyConflictError(`Cannot import: term "${taxonomyName}/${slug}" raced UNIQUE at locale "${locale}" with a different translation group. Reconcile the rows in the admin and retry.`, { cause: error });
				console.warn(`[WXR import] concurrent writer beat us to term "${taxonomyName}/${slug}" at locale "${locale}"; using existing row (same group).`);
			}
		}
	}
}
export { loadTaxonomyPlanFromDb as a, setPostTermAssignmentsReplacing as c, isWxrTaxonomyConflictError as i, importMenusFromPlugin as n, mirrorTermsToLocales as o, importMenusFromWxr as r, preImportWxrTaxonomies as s, attachPostTaxonomies as t };
