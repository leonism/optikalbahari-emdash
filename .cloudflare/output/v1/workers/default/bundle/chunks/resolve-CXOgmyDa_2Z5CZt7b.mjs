globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as getFallbackChain, s as isI18nEnabled } from "./config_DV0ghPXI.mjs";
import { n as RevisionRepository } from "./revision-CK-9ueq5_R3z8PH_O.mjs";
import { c as readStagedReferences, o as pageStagedGroups, t as RelationRepository } from "./staged-DkfFhTby_B3gq-njA.mjs";
import { g as loadEntriesByGroups, p as getDb } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { n as getReferenceFieldMap } from "./field-map-D2p7jVng_BKuK-MGl.mjs";
// node_modules/emdash/dist/resolve-CXOgmyDa.mjs
/**
* Resolve an entry's reference selections to loadable entries, for the public
* query path.
*
* The cost is bounded and predictable: one link read per selected field, then
* one entry read per *distinct* target collection — never one per link. A
* caller that selects no fields issues nothing at all, which is what keeps
* references off the logged-out hot path of every render that does not ask for
* them.
*/
function pageOptions(query) {
	if (query === true) return { limit: 50 };
	const requested = query.limit ?? 50;
	return {
		limit: Math.min(Math.max(requested, 1), 100),
		cursor: query.cursor
	};
}
function localeChainFor(locale) {
	if (locale === null) return [];
	return isI18nEnabled() ? getFallbackChain(locale) : [locale];
}
async function resolveReferencePages(options) {
	const fieldMap = await getReferenceFieldMap(options.collection);
	const requested = Object.entries(options.selection).filter((entry) => entry[1] !== void 0 && fieldMap.has(entry[0]));
	if (requested.length === 0) return {};
	const db = await getDb();
	const relations = new RelationRepository(db);
	const staged = options.serveDrafts && options.draftRevisionId ? readStagedReferences((await new RevisionRepository(db).findById(options.draftRevisionId))?.data) : void 0;
	const pages = new Map(await Promise.all(requested.map(async ([slug, query]) => {
		const binding = fieldMap.get(slug);
		const page = pageOptions(query);
		const stagedGroups = staged?.[slug];
		if (stagedGroups) return [slug, pageStagedGroups(stagedGroups, page)];
		const links = binding.side === "child" ? await relations.getParentsPageById(binding.relationId, options.entryGroup, page) : await relations.getChildrenPageById(binding.relationId, options.entryGroup, page);
		return [slug, {
			groups: links.items.map((link) => binding.side === "child" ? link.parentGroup : link.childGroup),
			nextCursor: links.nextCursor
		}];
	})));
	const groupsByCollection = /* @__PURE__ */ new Map();
	for (const [slug, page] of pages) {
		const target = fieldMap.get(slug).targetCollection;
		const groups = groupsByCollection.get(target) ?? /* @__PURE__ */ new Set();
		for (const group of page.groups) groups.add(group);
		groupsByCollection.set(target, groups);
	}
	const localeChain = localeChainFor(options.locale);
	const variantsByCollection = /* @__PURE__ */ new Map();
	await Promise.all(Array.from(groupsByCollection, async ([collection, groups]) => {
		const loaded = await loadEntriesByGroups(collection, [...groups], {
			publishedOnly: !options.serveDrafts,
			localeChain
		});
		const byGroup = /* @__PURE__ */ new Map();
		for (const entry of loaded) {
			const group = entry.data.translationGroup;
			if (typeof group === "string") byGroup.set(group, entry);
		}
		variantsByCollection.set(collection, byGroup);
	}));
	const resolved = {};
	for (const [slug, page] of pages) {
		const collection = fieldMap.get(slug).targetCollection;
		const byGroup = variantsByCollection.get(collection);
		const entries = [];
		for (const group of page.groups) {
			const variant = byGroup?.get(group);
			if (variant) entries.push(variant);
		}
		resolved[slug] = page.nextCursor ? {
			collection,
			entries,
			nextCursor: page.nextCursor
		} : {
			collection,
			entries
		};
	}
	return resolved;
}
export { resolveReferencePages };
