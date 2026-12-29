globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { T as validateIdentifier, u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { r as getI18nConfig } from "./config_DV0ghPXI.mjs";
import { t as ContentRepository } from "./content-CncwGA63_Cy75Sqf_.mjs";
import { h as invalidateTaxonomyAssignmentsObjectCache } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { t as withTransaction } from "./transaction-Bm2waBam_mAdFXkEJ.mjs";
import { t as TaxonomyRepository } from "./taxonomy-Bj65IkgO_Bi1mE0v8.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { r as taxonomyTag } from "./chrome-tags-DhJ6fKq-_Cp3m7Yuw.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { F as contentTermsBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { a as requireAnyPerm, i as entryEditAccess, l as requirePerm, s as requireEntryEditPerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/terms/_taxonomy_.mjs
var _taxonomy__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var MAX_CACHE_PURGE_TAGS = 100;
/**
* `includeUnresolved` must be false for a caller without `content:read_drafts`.
* Assignments span the content translation group, so one with no variant in
* this entry's locale chain was made while editing another translation, which
* may be unpublished. The site never renders those for this entry; only the
* editor's taxonomy sidebar needs them.
*/
function assignmentResponse(assignments, entryLocale, includeUnresolved) {
	const config = getI18nConfig();
	const defaultLocale = config?.defaultLocale ?? "en";
	return {
		terms: assignments.flatMap(({ term }) => term ? [{
			id: term.id,
			name: term.name,
			slug: term.slug,
			label: term.label,
			parentId: term.parentId,
			locale: term.locale,
			translationGroup: term.translationGroup
		}] : []),
		unresolved: includeUnresolved ? assignments.filter(({ term }) => term === null).map(({ translationGroup, availableLocales, translations }) => ({
			translationGroup,
			availableLocales,
			translations
		})) : [],
		entryLocale,
		defaultLocale,
		implicitDefaultLocale: config === null
	};
}
/**
* Get terms assigned to an entry
*/
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const { collection, id, taxonomy } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read");
	if (denied) return denied;
	if (!collection || !id || !taxonomy) return apiError("VALIDATION_ERROR", "Collection, id, and taxonomy required", 400);
	try {
		const entry = await new ContentRepository(emdash.db).findByIdOrSlug(collection, id);
		if (!entry || entry.status !== "published" && !hasPermission(user, "content:read_drafts")) return apiError("NOT_FOUND", "Content not found", 404);
		const locale = entry.locale || getI18nConfig()?.defaultLocale || "en";
		const defaultLocale = getI18nConfig()?.defaultLocale ?? "en";
		return apiSuccess(assignmentResponse(await new TaxonomyRepository(emdash.db).getTermAssignmentsForEntry(collection, entry.id, taxonomy, locale, defaultLocale), locale, hasPermission(user, "content:read_drafts")));
	} catch (error) {
		return handleError(error, "Failed to get entry terms", "TERMS_GET_ERROR");
	}
};
/**
* Set terms for an entry (replaces existing)
*/
var POST = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const { collection, id, taxonomy } = params;
	if (!collection || !id || !taxonomy) return apiError("VALIDATION_ERROR", "Collection, id, and taxonomy required", 400);
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireAnyPerm(user, ["content:edit_own", "content:edit_own_drafts"]);
	if (denied) return denied;
	if (!emdash.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const existing = await emdash.handleContentGetForWrite(collection, id);
	if (!existing.success) return apiError(existing.error?.code ?? "NOT_FOUND", existing.error?.message ?? "Content not found", mapErrorStatus(existing.error?.code));
	const existingItem = existing.data.item;
	const authorId = existingItem.authorId ?? "";
	const editDenied = requireEntryEditPerm(user, {
		authorId,
		status: existingItem.status
	});
	if (editDenied) return editDenied;
	const draftOnly = entryEditAccess(user, {
		authorId,
		status: existingItem.status
	}) === "draft";
	const canonicalId = existingItem.id;
	const entryLocale = typeof existingItem?.locale === "string" ? existingItem.locale : getI18nConfig()?.defaultLocale ?? "en";
	try {
		const body = await parseBody(request, contentTermsBody);
		if (isParseError(body)) return body;
		const { termIds, expected } = body;
		const repo = new TaxonomyRepository(emdash.db);
		for (const termId of termIds) {
			const term = await repo.findById(termId);
			if (!term) return apiError("NOT_FOUND", `Term ID '${termId}' not found`, 404);
			if (term.name !== taxonomy) return apiError("VALIDATION_ERROR", `Term ID '${termId}' does not belong to taxonomy '${taxonomy}'`, 400);
		}
		const written = await withTransaction(emdash.db, async (trx) => {
			if ((expected || draftOnly) && isPostgres(trx)) {
				validateIdentifier(collection, "collection slug");
				const table = sql.ref(`ec_${collection}`);
				await sql`SELECT id FROM ${table} WHERE id = ${canonicalId} OR translation_group = (SELECT translation_group FROM ${table} WHERE id = ${canonicalId}) ORDER BY id FOR UPDATE`.execute(trx);
			}
			const stillEditable = async () => {
				const current = await new ContentRepository(trx).findById(collection, canonicalId);
				return !!current && !!entryEditAccess(user, {
					authorId: current.authorId ?? "",
					status: current.status
				});
			};
			if (draftOnly && !await stillEditable()) return "entry-changed";
			if (expected) {
				const stored = (await new TaxonomyRepository(trx).getTermAssignmentsForEntry(collection, canonicalId, taxonomy, entryLocale, getI18nConfig()?.defaultLocale ?? "en")).flatMap(({ term, translations }) => {
					const termId = term?.id ?? translations[0]?.id;
					return termId ? [termId] : [];
				}).toSorted();
				const wanted = [...expected].toSorted();
				if (stored.length !== wanted.length || stored.some((termId, i) => termId !== wanted[i])) return "terms-changed";
			}
			await new TaxonomyRepository(trx).setTermsForEntry(collection, canonicalId, taxonomy, termIds, expected, { whileDraftBy: draftOnly ? user?.id : void 0 });
			if (draftOnly && !await stillEditable()) return "entry-changed";
			return "written";
		});
		if (written === "entry-changed") return apiError("CONFLICT", "Content has been modified since last read (version conflict)", 409);
		if (written === "terms-changed") return apiError("LIST_CONFLICT", "The entry's terms changed. Read them again and apply the change to them.", 409);
		invalidateTaxonomyAssignmentsObjectCache();
		if (cache?.enabled) {
			const translationGroup = existingItem?.translationGroup;
			const siblingIds = typeof translationGroup === "string" ? await new ContentRepository(emdash.db).findTranslationIds(collection, translationGroup) : [];
			const tags = [
				collection,
				.../* @__PURE__ */ new Set([canonicalId, ...siblingIds]),
				taxonomyTag(taxonomy)
			];
			for (const tagBatch of chunks(tags, MAX_CACHE_PURGE_TAGS)) await invalidateRouteCache(cache, tagBatch);
		}
		return apiSuccess(assignmentResponse(await repo.getTermAssignmentsForEntry(collection, canonicalId, taxonomy, entryLocale, getI18nConfig()?.defaultLocale ?? "en"), entryLocale, hasPermission(user, "content:read_drafts")));
	} catch (error) {
		return handleError(error, "Failed to set entry terms", "TERMS_SET_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/terms/_taxonomy_@_@mjs
var page = () => _taxonomy__exports;
export { page };
