globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as isMissingColumnError, r as isMissingTableError } from "./db-errors-DFMn-g6o_Dx4FaWCY.mjs";
import { a as getLocaleChainRank, d as setI18nConfig, l as resolveConfiguredLocale, o as getLocaleRank, r as getI18nConfig, s as isI18nEnabled, u as resolveContentCreateLocale } from "./config_DV0ghPXI.mjs";
import { i as createRequestScopedDb, n as createDialect, o as EmDashConfigurationError, t as createCoalescingDialect } from "./dialect_CdUkJJiO.mjs";
import { a as record, c as unknown, i as object, o as string, r as number } from "./schemas_Dt2dBhLK.mjs";
import { r as createDeferredTaskTracker, t as after } from "./after-C3fg9Hyh_DqZAfp96.mjs";
import { n as getRequestContext, r as runWithContext, t as createRequestMetrics } from "./request-context_C2ticOgw.mjs";
import { n as markRequestScopedDb, o as validateEncryptionKeyAtStartup } from "./secrets-DD0Q8LdL_mgIcdn5C.mjs";
import { n as initWithLock, t as createInitLock } from "./init-lock-BGmew3r1_8j8mKKpz.mjs";
import { a as contentCacheNamespaces, c as getLastContentWriteAt, h as invalidateTaxonomyAssignmentsObjectCache, n as cachedQuery, r as cachedQueryWithEpochs, t as CacheNamespace, v as isObjectCacheActive } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { C as object$1, E as record$1, M as unknown$1, P as toJSONSchema, S as number$1, f as array, h as discriminatedUnion, j as union, k as string$1, l as _enum, m as custom, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { a as withBase, i as stripBasePath, t as getBasePath } from "./public-url-CSExTYxe_C0VpJ1xJ.mjs";
import { i as storageKeyFromLocalMediaFileUrl, n as createPublicMediaUrlResolver } from "./url_DZlz3mXk.mjs";
import { i as kyselyLogOption, n as flushRecorder, r as isInstrumentationEnabled, t as createRecorder } from "./instrumentation_Cn9mKGOq.mjs";
import { t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { t as EmDashStorageError } from "./types-BSTW1Un3_BkYjFiCZ.mjs";
import { a as invalidateUrlPatternCache } from "./query_10-vWKdV.mjs";
import { c as runMigrations, i as MigrationRowLimitError, n as MigrationFailedError, o as getExactMigrationStatus, r as MigrationLockHeldError, s as isLatestMigrationApplied, t as MIGRATION_RACE_WAIT_MS } from "./runner-BYp5a4HS_CdlrjXEt.mjs";
import { T as validateIdentifier, d as isSqlite, g as listTablesLike } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { a as InvalidCursorError, c as ScheduledNotDueError, f as decodeBase64Bytes, i as EmDashValidationError, n as ContentMutationConflictError, r as ContentSlugConflictError, t as ContentCollectionNotFoundError } from "./types-dUyDBmqS_BadxAPt8.mjs";
import { r as singleFlightCached, t as createSingleFlightCache } from "./single-flight-cache-D0EaGbN1_CCymQ5wX.mjs";
import { a as keepKnownFields, i as isSystemOrderField, n as findNextScheduledAt, o as staleStoredKeys, r as findTypesWithDueContent, t as ContentRepository } from "./content-CncwGA63_Cy75Sqf_.mjs";
import { t as readStagedSlug } from "./staged-slug-qoftep2q_cTHcfK3j.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { i as roomId, t as RoomSaveError } from "./types-Do1gYEap_Br7BjRxk.mjs";
import { i as notifyRoom, t as withTransaction } from "./transaction-Bm2waBam_mAdFXkEJ.mjs";
import { l as isStoragelessField, u as isStoragelessFieldRow } from "./types-BmBK2cqf_YT9lei7X.mjs";
import { i as setRequestCacheEntry, r as requestCached } from "./request-cache-BYMs-BGX_gcExNyCq.mjs";
import { n as RevisionRepository } from "./revision-CK-9ueq5_R3z8PH_O.mjs";
import { r as normalizeFocalPoint } from "./focal-point_Dv3CEP67.mjs";
import { n as activateMediaUsageCapture } from "./activation-CJQzRRxT_aSWTyPsl.mjs";
import { r as MediaUsageRepository, t as MediaRepository } from "./media-s6XVC1aI_CVVwOyfW.mjs";
import { t as CommentRepository } from "./comment-B11i2N1Z_B8h_ha_e.mjs";
import { t as AuditRepository } from "./audit-DzfE2Ivo_DaRKaU0W.mjs";
import { b as toBylineInfo, c as createCommentAccess, g as createTaxonomyAccessWithWrite, h as createSiteInfo, i as SeoRepository, t as PluginContextFactory, w as updatePluginMediaMetadata, x as mediaAssetUrl, y as normalizeHostPattern } from "./context-CCdOquOm_C5adncam.mjs";
import { i as resolveSiteOrigin } from "./site-origin_bUPFBCB4.mjs";
import { r as redirectPathVariants, t as RedirectRepository } from "./redirect-B8EFXtwZ_C_WHDdht.mjs";
import { t as BylineRepository } from "./byline-Dq0eRCqm_DFwfTsAU.mjs";
import { a as mergeStagedReferences, c as readStagedReferences, i as mergeStagedReferenceBaselines, n as STAGED_REFERENCES_BASELINE_KEY, o as pageStagedGroups, r as STAGED_REFERENCES_KEY, s as readStagedReferenceBaselines, t as RelationRepository } from "./staged-DkfFhTby_B3gq-njA.mjs";
import { n as normalizeMediaValue } from "./normalize_nVL6taSS.mjs";
import { a as resolveUploadMimeType, i as parseAllowedMimeTypes, n as matchesMimeAllowlist, r as normalizeMime } from "./mime-bAmSwTpo_B4jsLwaR.mjs";
import { t as enrichImageMetadata } from "./enrich-BCpwvqyA_DBGMeyHJ.mjs";
import { a as toScheduledRejectionReason, i as scheduledPolicyRejectionKey, n as inspectContentPolicyDecision } from "./content-policy-BalX7UcX_DJFxpKjB.mjs";
import { t as FTSManager } from "./fts-manager-CN8eY5XV_B675zAxf.mjs";
import { n as encodeRev, r as validateRev, t as decodeRev } from "./rev-SJuN0EMs_qLBzae19.mjs";
import { A as markContentMediaUsageCollectionStale, C as findNonTranslatableSiblingContentIds, F as processMediaUsageWorkAfterWrite, L as refreshContentMediaUsageAfterWrite, l as SchemaError, t as BlockTypeRegistry, u as SchemaRegistry, v as deleteContentMediaUsage } from "./registry-Dg5xaqhx_BsJjXlnZ.mjs";
import { n as computeContentHash, r as hashString } from "./hash-CY4QdeMJ_UijNJiNg.mjs";
import { n as getSiteBaseUrl } from "./site-url-enes-MbI_DbW4-zar.mjs";
import { t as isPortableTextVideoBlock } from "./video_O942GRaA.mjs";
import { r as primeRegisteredCollections } from "./collection-slugs-cache-CSmLzLbc_DZhUtk68.mjs";
import { a as resolveBlockTypes, i as normalizeBlocksData, n as expandCollectionBlockFields, r as inferBlockTypes } from "./block-values-DGUvY6qs_BTphetVo.mjs";
import { T as selectTaxonomyDefs, p as getDb } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { _ as validateReferenceSelection, d as resolveEntries, f as resolveEntryGroups, g as validateOppositeSideLimit, i as handleReferenceParentsGet, m as resolveReferenceSelectionTargets, n as getReferenceTitleField, p as resolveReferenceSelection, r as handleReferenceChildrenGet, u as referenceFieldConstraints, v as validateRequiredReferencesPresent, y as writeReferenceSelection } from "./relations-ujsUqdSR_28SDNOpU.mjs";
import { t as UserRepository } from "./user-BEIx2Q0Y_DyqYlW5i.mjs";
import { t as TaxonomyRepository } from "./taxonomy-Bj65IkgO_Bi1mE0v8.mjs";
import { a as resolveLocaleChain, i as resolveLocale, n as interpolateUrlPattern, o as resolveLocalizedContentRoutePath, t as getHostTrailingSlash } from "./resolve_B9dSocWH.mjs";
import { t as EditorialThreadRepository } from "./editorial-threads-BUV34fhI_BK6EpVyT.mjs";
import { t as EntryLockRepository } from "./entry-locks-DXkEXgNp_BkRDWOQ4.mjs";
import { n as invalidateRedirectCache } from "./cache-DXO1SIEO_DXki_jMP.mjs";
import { r as publishRedirectChanges } from "./artifacts-MuTxIhBZ_Bo_Kdk7a.mjs";
import { i as applyCommentBeforeCreateResult, n as createComment, r as moderateComment, t as CommentStatusConflictError } from "./service-CnrPUJo0_BWV_Jpq2.mjs";
import { a as field, i as definePluginHook, n as compilePayloadProjection, o as parseHookResult, r as contributionList, s as warnDroppedResultProperties, t as HookResultError } from "./hook-contract-BiO21RqS_B72NDkWO.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
import { n as recordSchedulerHeartbeatSafely } from "./scheduler-health-DZtn6E8R_Bmka0N86.mjs";
import { o as resolveManifestRegistryConfig, r as getRegistryConfigInput } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { n as VERSION, t as COMMIT } from "./version_DxCr1z_C.mjs";
import { r as mapErrorStatus, t as ErrorCode } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { r as removeUploadAttempt } from "./upload-attempts-BFWhUxcp_D6JZmaZN.mjs";
import { a as handleMediaRegisterUpload, i as handleMediaList, n as handleMediaDelete, o as handleMediaReplaceMetadata, r as handleMediaGet, s as handleMediaUpdate, t as handleMediaCreate } from "./media-CHJ4yXFE_G2IQbAEo.mjs";
import { t as PluginStateRepository } from "./state-Dvlr8TkX_Dw62ve_p.mjs";
import { t as isRecord$4 } from "./plugin-utils_D4bSOedz.mjs";
import { n as assertSiteWriteAllowed } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { a as invalidateSiteSettingsCache, n as getSiteSettings } from "./settings_DgZQMRUJ.mjs";
import { i as normalizeManifestRoute$1, r as normalizeManifestHook, t as HOOK_NAMES } from "./manifest-schema-Ba8leXz7_BiaMZ29w.mjs";
import { r as getSandboxRouteErrorDetails, t as SandboxUnavailableError } from "./types-CdwhxinM_GsxLOjnM.mjs";
import { a as getStorageIndexDefinitions, i as generateIndexName, l as loadBundleFromR2, p as syncDeclaredStorageIndexes } from "./marketplace-N3JqXqm6_BYGveeDz.mjs";
import { n as warnDeprecatedPluginCapabilities, t as normalizePluginCapabilities } from "./types-ClZ64PiM_CMZqfyXY.mjs";
import { r as formatFileSize, t as CONTENT_TYPE_RE } from "./media-DC4rZIC2_BP-R2Chx.mjs";
import { n as definePlugin, r as safeJsonSchemaToZod, t as adaptSandboxEntry } from "./adapt-sandbox-entry_Bm8wdBGb.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-CLJGQxVE_DE7xiwx4.mjs";
import { i as toRoleLevel } from "./types-ndj-bYfi_DbRI2GJl.mjs";
import { n as sanitizeHeadersForSandbox, t as extractRequestMeta } from "./request-meta-BUCLwzrB_DejZgheM.mjs";
import { t as GLOBAL_UPLOAD_ALLOWLIST } from "./media-allowlist-qDNNPUP9_bjpxiyev.mjs";
import { f as mediaCacheTag, o as isCacheableMediaKey } from "./image-endpoint_CY_KIuS6.mjs";
import { n as CronExecutor, r as setCronTasksEnabled } from "./cron-DnEdz512_Ecx9jpLh.mjs";
import { t as PluginRouteRequestError } from "./route-wire-B9-7yLad_B1nbFUwo.mjs";
import { a as toRouteCallerInfo, n as buildRouteMeta, r as parseRouteInput, t as PluginRouteRegistry } from "./routes-B8AtRBFF_DYNHi_3Z.mjs";
import { t as AUTO_SEED_COMPLETE_OPTION } from "./ownership-COPyVysP_DbauIk62.mjs";
import { n as saveContent, t as overlayDraft } from "./content-save-D5iQwAk6_DQUSLHbF.mjs";
import { n as resolveSiteTitle } from "./site-title-D65oN5_J_gticP647.mjs";
import { t as getAuthMode } from "./mode-BBBazBDw_DqWsH15S.mjs";
import { n as sendCommentNotification, r as submitPublicComment, t as lookupContentAuthor } from "./public-submission-J9xknqJz_qbjRqjG6.mjs";
import { t as pluginToolName } from "./plugin-tool-name-CdpcJLLz_q1TWWQpZ.mjs";
import { c as maybeRunScheduledBackup } from "./backup-_v7yRRmL_BUg6Lmjc.mjs";
import { t as ACCESS_TOKEN_TTL_SECONDS } from "./api-tokens-CEPnGisn_0QT7tU4D.mjs";
import { t as cleanupExpiredChallenges } from "./challenge-store-B0eSiJui_CQBAxBqm.mjs";
import { i as isSmtpEnvConfigured, r as createSmtpEmailDeliverFromDb, t as SMTP_EMAIL_PLUGIN_ID } from "./email-smtp-CxXLeGaN_Cma-zcSA.mjs";
import { n as enableRuntimePlugin, t as disableRuntimePlugin } from "./lifecycle-CdqR5r2R_DeIOgcrJ.mjs";
import { n as setDevServer } from "./dev-server-h0zZKU8S_DV1X4AOD.mjs";
import { a as Kysely } from "./kysely_obM_DQ66.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
import * as path from "node:path";
import { i as Permissions } from "./dist_D1hTyQAw.mjs";
import { u as isJsonPostRouteContract } from "./dist_B5FOJ6ui.mjs";
import { a as validateContentEditorActionResponse, i as validateBlockResponse, r as normalizePluginPagePath } from "./server_X3H_jjJ_.mjs";
import { t as config_default } from "./config_Ddj08dox.mjs";
import { i as resolveLocale$1, n as getLocaleDir } from "./config_BqPv5fCy.mjs";
import { t as createKyselyAdapter } from "./kysely_DAeWrDcy.mjs";
import { n as adoptUnprefixedSessionCookie, o as hasAuthCookieSet } from "./auth-cookie_C_L1qS6N.mjs";
import "./oauth-approve-guard-U_Pd29cr_SRjV2NHZ.mjs";
import { t as parseCollectionSitemapName } from "./sitemap-name-EK7PYZAW_tuOv6yZ6.mjs";
import { r as getTaxonomyDefs } from "./taxonomies_DyJ0FTeZ.mjs";
import { r as localeMatches } from "./query-DROyz6hk_CR2pvXAq.mjs";
import { a as sanitizeHref } from "./url_Dw6wfsRP.mjs";
import { t as getWidgetAreas } from "./widgets_CYfgR2jq.mjs";
import { n as resolveSessionUser } from "./session-user-BhP4ddG__hL0soQe1.mjs";
import { k as defineMiddleware } from "./sequence_BGAV426n.mjs";
import { t as mediaProviders } from "./media-providers_CazrHXK1.mjs";
import { env } from "cloudflare:workers";
// node_modules/emdash/dist/hook-result-BEjUpDbZ.mjs
/** One bound field's live selection as translation groups. */
async function liveFieldSelection(repo, field, entryGroup) {
	return (field.relationSide === "child" ? await repo.getParents(field.relation, entryGroup) : await repo.getChildren(field.relation, entryGroup)).map((link) => field.relationSide === "child" ? link.parentGroup : link.childGroup);
}
/**
* Re-check what publication is about to make live against the relation's current
* cardinality.
*
* A draft can sit unpublished across a schema edit that makes its field required
* or narrows the relation's limits, and across another entry claiming what it
* selected. It is publication — not the save that staged it — that has to hold
* the line on both ends. So this walks the collection's bound fields rather than
* the staged keys: a field added as required after the entry was written appears
* in no existing draft, and iterating `staged` would never reach it. A field the
* draft does stage needs no link read.
*/
async function validateStagedReferences(db, collection, staged, entryGroup, baselines) {
	const repo = new RelationRepository(db);
	for (const field of (await referenceFieldConstraints(db, collection)).values()) {
		const isStaged = Object.hasOwn(staged, field.slug);
		let groups = isStaged ? staged[field.slug] ?? [] : void 0;
		const baseline = baselines?.[field.slug];
		if (groups && baseline) {
			const live = await liveFieldSelection(repo, field, entryGroup);
			groups = applyReferenceDiff(baseline, groups, live);
		}
		groups ??= await liveFieldSelection(repo, field, entryGroup);
		const valid = validateReferenceSelection(field, groups);
		if (!valid.success) return valid;
		if (!isStaged || field.relationId === null) continue;
		const far = await validateOppositeSideLimit(db, {
			relationId: field.relationId,
			farLimit: field.maxOpposite,
			side: field.relationSide,
			entryGroup,
			groups
		});
		if (!far.success) return far;
	}
	return {
		success: true,
		data: true
	};
}
/**
* The live selection, in the same shape a draft stages: every bound reference
* field on the collection, by field slug, as translation groups.
*
* One link read per bound field. Used where both selections have to be
* comparable — the live and draft sides of a compare — never on a render path.
*/
async function liveReferenceSelection(db, collection, entryGroup) {
	const repo = new RelationRepository(db);
	const selection = {};
	for (const field of (await referenceFieldConstraints(db, collection)).values()) selection[field.slug] = await liveFieldSelection(repo, field, entryGroup);
	return selection;
}
/**
* The live selection as revision data, so that restoring the revision brings these links back.
* Empty when the collection has no reference field.
*/
async function liveReferenceData(db, collection, entryGroup) {
	if (!entryGroup) return {};
	const selection = await liveReferenceSelection(db, collection, entryGroup);
	return Object.keys(selection).length > 0 ? { [STAGED_REFERENCES_KEY]: selection } : {};
}
/**
* Compute the selection that results from applying the staged-versus-baseline
* diff on top of the current live selection.
*
* Additions and removals made in the draft win. Items the draft left unchanged
* follow the current live selection, preserving additions and removals made
* from the relation's opposite end.
*/
function applyReferenceDiff(baseline, staged, live) {
	const baselineSet = new Set(baseline);
	const stagedSet = new Set(staged);
	const liveSet = new Set(live);
	const additionSet = new Set(staged.filter((group) => !baselineSet.has(group)));
	const removalSet = new Set(baseline.filter((group) => !stagedSet.has(group)));
	const result = [];
	const seen = /* @__PURE__ */ new Set();
	for (const group of staged) {
		if (!additionSet.has(group) && !liveSet.has(group) || seen.has(group)) continue;
		result.push(group);
		seen.add(group);
	}
	for (const group of live) {
		if (removalSet.has(group) || seen.has(group)) continue;
		result.push(group);
		seen.add(group);
	}
	return result;
}
/**
* Record the complete live selection in the revision publication just made live.
*
* A draft stages only the fields its saves named, and a revision written from
* the columns stages none. Restoring either would otherwise leave whatever was
* published after it linked in the fields it does not carry.
*/
async function recordPublishedReferences(db, collection, revisionId, entryGroup) {
	const selection = await liveReferenceSelection(db, collection, entryGroup);
	if (Object.keys(selection).length === 0) return;
	await new RevisionRepository(db).mergeData(revisionId, { [STAGED_REFERENCES_KEY]: selection });
}
/**
* Promote a staged selection to live links.
*
* A field slug the collection no longer carries as a bound reference field is
* skipped: the revision outlived the field, and there is no relation left to
* write into.
*
* When `baselines` are provided, each staged field is promoted as a diff
* against its baseline rather than as a wholesale replacement. That prevents a
* draft saved before a concurrent opposite-end publish from undoing the links
* that publish added or removed.
*/
async function applyStagedReferences(db, collection, entryGroup, staged, baselines) {
	const constraints = await referenceFieldConstraints(db, collection);
	const repo = new RelationRepository(db);
	for (const [fieldSlug, groups] of Object.entries(staged)) {
		const field = constraints.get(fieldSlug);
		if (!field) continue;
		const baseline = baselines?.[fieldSlug];
		let selection;
		if (baseline) selection = applyReferenceDiff(baseline, groups, await liveFieldSelection(repo, field, entryGroup));
		else selection = groups;
		await writeReferenceSelection(db, {
			relation: field.relation,
			side: field.relationSide,
			entryGroup,
			groups: selection
		});
	}
}
function asMediaRef(value) {
	if (value === null || value === void 0) return null;
	if (typeof value !== "object" || Array.isArray(value)) return null;
	return value;
}
function fail$1(message) {
	return {
		success: false,
		error: {
			code: "INVALID_MIME_FOR_FIELD",
			message
		}
	};
}
function addTarget(targets, path, value, allowedMimeTypes, includeDarkVariant) {
	if (!allowedMimeTypes?.length || value == null) return;
	targets.push({
		path,
		value,
		allowedMimeTypes: [...allowedMimeTypes]
	});
	const ref = includeDarkVariant ? asMediaRef(value) : null;
	if (ref && "darkVariant" in ref && ref.darkVariant != null) targets.push({
		path: `${path}.darkVariant`,
		value: ref.darkVariant,
		allowedMimeTypes: [...allowedMimeTypes]
	});
}
function isRecord$2(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function constrainedImageSubFields(subFields) {
	if (!Array.isArray(subFields)) return [];
	return subFields.flatMap((subField) => {
		if (!isRecord$2(subField) || subField.type !== "image" || typeof subField.slug !== "string") return [];
		const validation = subField.validation;
		const raw = isRecord$2(validation) ? validation.allowedMimeTypes : void 0;
		const allowedMimeTypes = Array.isArray(raw) ? raw.filter((entry) => typeof entry === "string") : [];
		return allowedMimeTypes.length ? [{
			slug: subField.slug,
			allowedMimeTypes
		}] : [];
	});
}
function collectRepeaterTargets(targets, path, value, subFields) {
	if (!Array.isArray(value)) return;
	for (const [index, row] of value.entries()) {
		if (!isRecord$2(row)) continue;
		for (const subField of subFields) addTarget(targets, `${path}.${index}.${subField.slug}`, row[subField.slug], subField.allowedMimeTypes, true);
	}
}
function collectBlockTargets(targets, field, value) {
	if (!Array.isArray(value)) return {
		success: true,
		data: true
	};
	const types = new Map((field.blockTypes ?? []).map((type) => [type.slug, type]));
	for (const [index, block] of value.entries()) {
		if (!block || typeof block !== "object" || Array.isArray(block)) continue;
		const typeSlug = "_type" in block && typeof block._type === "string" ? block._type : void 0;
		const versionNumber = "_version" in block && typeof block._version === "number" ? block._version : void 0;
		const key = "_key" in block && typeof block._key === "string" ? block._key : String(index);
		const type = typeSlug ? types.get(typeSlug) : void 0;
		const version = type?.versions.find((candidate) => candidate.version === versionNumber);
		if (!type || !version || version.unsupportedTypes?.length) return {
			success: false,
			error: {
				code: "UNSUPPORTED_FIELD_TYPE",
				message: `Field '${field.slug}' block '${key}' has no retained definition`
			}
		};
		for (const nestedField of version.fields) {
			const nestedValue = nestedField.slug in block ? block[nestedField.slug] : void 0;
			const nestedPath = `${field.slug}.${key}.${nestedField.slug}`;
			if (nestedField.type === "repeater") {
				collectRepeaterTargets(targets, nestedPath, nestedValue, constrainedImageSubFields(nestedField.validation?.subFields));
				continue;
			}
			if (nestedField.type !== "image" && nestedField.type !== "file") continue;
			addTarget(targets, nestedPath, nestedValue, nestedField.validation?.allowedMimeTypes, nestedField.type === "image");
		}
	}
	return {
		success: true,
		data: true
	};
}
async function loadMediaFieldsForCollection(db, collectionSlug) {
	const rows = await db.selectFrom("_emdash_fields").innerJoin("_emdash_collections", "_emdash_collections.id", "_emdash_fields.collection_id").select([
		"_emdash_fields.slug",
		"_emdash_fields.type",
		"_emdash_fields.validation"
	]).where("_emdash_collections.slug", "=", collectionSlug).where("_emdash_fields.type", "in", [
		"file",
		"image",
		"blocks",
		"repeater"
	]).execute();
	const out = [];
	const allBlockTypes = rows.some((row) => row.type === "blocks") ? await new BlockTypeRegistry(db).listBlockTypes() : [];
	const blockTypeBySlug = new Map(allBlockTypes.map((type) => [type.slug, type]));
	for (const row of rows) {
		if (row.type === "blocks") {
			let validation;
			try {
				validation = row.validation ? JSON.parse(row.validation) : {};
			} catch {
				validation = {};
			}
			let configured = [];
			if (validation && typeof validation === "object" && !Array.isArray(validation)) {
				const allowed = "allowedTypes" in validation && Array.isArray(validation.allowedTypes) ? validation.allowedTypes : [];
				const retired = "retiredTypes" in validation && Array.isArray(validation.retiredTypes) ? validation.retiredTypes : [];
				configured = [...allowed, ...retired];
			}
			out.push({
				slug: row.slug,
				type: row.type,
				allowedMimeTypes: [],
				blockTypes: configured.flatMap((slug) => {
					const type = typeof slug === "string" ? blockTypeBySlug.get(slug) : void 0;
					return type ? [type] : [];
				})
			});
			continue;
		}
		if (row.type === "repeater") {
			let validation;
			try {
				validation = row.validation ? JSON.parse(row.validation) : void 0;
			} catch {
				validation = void 0;
			}
			const imageSubFields = constrainedImageSubFields(isRecord$2(validation) ? validation.subFields : void 0);
			if (imageSubFields.length) out.push({
				slug: row.slug,
				type: row.type,
				allowedMimeTypes: [],
				imageSubFields
			});
			continue;
		}
		const list = parseAllowedMimeTypes(row.validation);
		if (!list) continue;
		out.push({
			slug: row.slug,
			type: row.type,
			allowedMimeTypes: list
		});
	}
	return out;
}
async function validateMediaFields(db, collectionSlug, data) {
	const fields = await requestCached(`mediaFields:${collectionSlug}`, () => loadMediaFieldsForCollection(db, collectionSlug));
	if (fields.length === 0) return {
		success: true,
		data: true
	};
	const targets = [];
	for (const field of fields) {
		const value = data[field.slug];
		if (field.type === "blocks") {
			const collected = collectBlockTargets(targets, field, value);
			if (!collected.success) return collected;
		} else if (field.imageSubFields) collectRepeaterTargets(targets, field.slug, value, field.imageSubFields);
		else addTarget(targets, field.slug, value, field.allowedMimeTypes, field.type === "image");
	}
	if (targets.length === 0) return {
		success: true,
		data: true
	};
	const localIds = /* @__PURE__ */ new Set();
	for (const target of targets) {
		const ref = asMediaRef(target.value);
		if (!ref) continue;
		if ((typeof ref.provider === "string" ? ref.provider : "local") === "local" && typeof ref.id === "string") localIds.add(ref.id);
	}
	const idList = [...localIds];
	const mimeById = /* @__PURE__ */ new Map();
	if (idList.length > 0) for (const batch of chunks(idList, 50)) {
		const rows = await db.selectFrom("media").select(["id", "mime_type"]).where("id", "in", batch).execute();
		for (const r of rows) mimeById.set(r.id, r.mime_type);
	}
	for (const target of targets) {
		const ref = asMediaRef(target.value);
		if (!ref) continue;
		const provider = typeof ref.provider === "string" ? ref.provider : "local";
		let mime;
		if (provider === "local") {
			if (typeof ref.id !== "string") return fail$1(`Field '${target.path}' references media with an invalid id`);
			mime = mimeById.get(ref.id);
			if (!mime) return fail$1(`Field '${target.path}' references media with unknown MIME type`);
		} else {
			if (typeof ref.mimeType !== "string") return fail$1(`Field '${target.path}' requires a mimeType declaration for non-local media`);
			mime = ref.mimeType;
		}
		if (!matchesMimeAllowlist(mime, target.allowedMimeTypes)) return fail$1(`Field '${target.path}' does not accept ${mime}`);
	}
	return {
		success: true,
		data: true
	};
}
/**
* Narrow a caught error to one carrying a structured `apiError` discriminant.
* Used by transaction callbacks that want to surface a specific error code
* through the standard Error throwing path.
*/
function hasApiError(error) {
	if (!(error instanceof Error) || !("apiError" in error)) return false;
	const { apiError } = error;
	return typeof apiError === "object" && apiError !== null && "code" in apiError && typeof apiError.code === "string";
}
/**
* Abort the surrounding transaction when a relation's limit refused an edge.
*
* `farSide` names the end that filled up, which is the opposite of the end the
* refused group sits on: a child that cannot take another parent refuses with
* `"parent"`.
*/
function throwIfReferenceLimitRefused(rejected, farSide) {
	if (rejected.length === 0) return;
	throw Object.assign(/* @__PURE__ */ new Error(`Entry '${rejected[0]}' already has the maximum number of ${farSide} entries on this relation.`), { apiError: { code: "VALIDATION_ERROR" } });
}
/**
* Make every refusal `publish()` decides before it writes, ahead of it.
*
* `publish()` decides all of them again and stays authoritative; this does not
* replace it. It exists for the one caller that has irreversible work to do
* first — promoting a draft's staged reference selection, which nothing takes
* back where `withTransaction` degrades to plain statements. A refusal that
* landed after that promotion would leave a draft's links live on an entry that
* never published.
*
* The optimistic fence `publish()` ends on is not checked here, because it is
* the write itself: a publish lost to a concurrent edit still promotes.
*/
async function assertPublishWillNotBeRefused(db, collection, id, existing, options) {
	const { expectedRevision } = options;
	if (expectedRevision && (existing.version !== expectedRevision.version || existing.updatedAt !== expectedRevision.updatedAt)) throw new ContentMutationConflictError();
	if (options.requireDue && options.expectedScheduledAt !== void 0 && existing.scheduledAt !== options.expectedScheduledAt) throw new ScheduledNotDueError();
	const intendedSlug = options.stagedSlug !== void 0 ? options.stagedSlug : existing.slug;
	if (options.requireSlug && !intendedSlug?.trim()) throw new EmDashValidationError("Cannot publish routable content without a slug");
	if (typeof options.stagedSlug === "string" && options.stagedSlug !== existing.slug && existing.locale !== null) {
		const conflict = await new ContentRepository(db).findBySlugIncludingTrashed(collection, options.stagedSlug, existing.locale);
		if (conflict && conflict.id !== id) throw new EmDashValidationError(`Cannot publish: slug '${options.stagedSlug}' is already used by another entry in this collection (id: ${conflict.id}). Choose a different slug.`, { code: "SLUG_CONFLICT" });
	}
}
function isTranslationLocaleConflict(error, collection) {
	if (!(error instanceof Error)) return false;
	const message = error.message.toLowerCase();
	const storedIndexName = `uidx_ec_${collection}_active_tg_locale`.slice(0, 63).toLowerCase();
	return message.includes(storedIndexName) || message.includes("unique constraint failed") && message.includes("translation_group") && message.includes("locale");
}
function decodeRevisionPrecondition(rev) {
	if (rev === void 0) return void 0;
	const decoded = decodeRev(rev);
	if (!decoded) throw new ContentMutationConflictError("Revision precondition did not match");
	return decoded;
}
/**
* Extract a slug source from content data: the collection's `titleField` when
* it sets one and the entry has a value for it, otherwise `title`, then `name`.
* Returns null if no suitable string field is found.
*/
function getSlugSource(data, titleField) {
	const configured = titleField ? data[titleField] : void 0;
	if (typeof configured === "string" && configured.length > 0) return configured;
	if (typeof data.title === "string" && data.title.length > 0) return data.title;
	if (typeof data.name === "string" && data.name.length > 0) return data.name;
	return null;
}
/** Default SEO values for content without an explicit SEO row */
var SEO_DEFAULTS = {
	title: null,
	description: null,
	image: null,
	canonical: null,
	noIndex: false
};
/**
* Check if a collection has SEO enabled.
*
* Cached per request so bulk imports do not re-query `_emdash_collections`
* for every item they create.
*/
async function collectionHasSeo(db, collection) {
	return requestCached(`collectionHasSeo:${collection}`, async () => {
		return (await db.selectFrom("_emdash_collections").select("has_seo").where("slug", "=", collection).executeTakeFirst())?.has_seo === 1;
	});
}
/**
* Collection publication metadata, cached per request for bulk imports.
*/
async function getCollectionPublishConfig(db, collection) {
	return requestCached(`collectionPublishConfig:${collection}`, async () => {
		const row = await db.selectFrom("_emdash_collections").select(["supports", "routable"]).where("slug", "=", collection).executeTakeFirst();
		const supports = row?.supports ? JSON.parse(row.supports) : [];
		return {
			supportsRevisions: Array.isArray(supports) && supports.includes("revisions"),
			supportsScheduling: !Array.isArray(supports) || !supports.includes("no-scheduling"),
			routable: row?.routable !== 0
		};
	});
}
async function getCollectionTitleField(db, collection) {
	return requestCached(`collectionTitleField:${collection}`, async () => {
		return (await db.selectFrom("_emdash_collections").select("title_field").where("slug", "=", collection).executeTakeFirst())?.title_field ?? null;
	});
}
function requireRoutablePublishSlug(routable, slug) {
	if (routable && !slug?.trim()) throw new EmDashValidationError("Cannot publish routable content without a slug");
}
/**
* Hydrate SEO data on a single content item if the collection has SEO enabled.
*/
async function hydrateSeo(db, collection, item, hasSeo) {
	if (!hasSeo) return;
	item.seo = await new SeoRepository(db).get(collection, item.id);
}
/**
* Hydrate SEO data on multiple content items using a single batch query.
*/
async function hydrateSeoMany(db, collection, items, hasSeo) {
	if (!hasSeo || items.length === 0) return;
	const seoMap = await new SeoRepository(db).getMany(collection, items.map((i) => i.id));
	for (const item of items) item.seo = seoMap.get(item.id) ?? { ...SEO_DEFAULTS };
}
async function hydrateBylines(db, collection, item) {
	const bylineRepo = new BylineRepository(db);
	const localeOpt = item.locale ? { locale: item.locale } : void 0;
	const bylines = await bylineRepo.getContentBylines(collection, item.id, localeOpt);
	if (bylines.length > 0) {
		item.bylines = bylines.map((c) => ({
			...c,
			source: "explicit"
		}));
		item.byline = bylines[0]?.byline ?? null;
		return;
	}
	if (item.primaryBylineId) {
		item.bylines = [];
		item.byline = null;
		return;
	}
	if (item.authorId) {
		const fallback = await bylineRepo.findByUserId(item.authorId, localeOpt);
		if (fallback) {
			item.bylines = [{
				byline: fallback,
				sortOrder: 0,
				roleLabel: null,
				source: "inferred"
			}];
			item.byline = fallback;
			return;
		}
	}
	item.bylines = [];
	item.byline = null;
}
function isRecord$1$1(value) {
	return typeof value === "object" && value !== null;
}
/**
* Hydrate the first page of each reference field's selection onto a single
* content item, keyed by field slug — the same key the create and update bodies
* take a selection under.
*
* Callers must have already decided `includeDrafts` — draft visibility is
* enforced by the caller, not this helper — because a resolved entry can carry
* a draft or scheduled entry's id and slug. The admin's REST GET route is the
* only caller, and it asks for every entry it serves, so a collection with no
* reference field still pays the two lookups below.
*
* For a caller that opted into drafts, a field whose selection is staged in the
* entry's draft revision is answered from that revision; every other field, and
* every field for a caller that did not opt in, is answered from the links,
* which hold the published selection. That is what keeps a picker change on a
* published entry invisible until it is published.
*
* Either selection arrives one page at a time, with the cursor to walk the rest
* through the edge routes — a draft's pending selection can be as long as a
* published one, and a caller that reads an entry should not have to take a
* field of a thousand entries to find out.
*/
async function hydrateReferences(db, collection, item, includeDrafts) {
	if (!item.translationGroup) return;
	const collectionRow = await db.selectFrom("_emdash_collections").select("id").where("slug", "=", collection).executeTakeFirst();
	if (!collectionRow) return;
	const fields = await db.selectFrom("_emdash_fields").select(["slug", "validation"]).where("collection_id", "=", collectionRow.id).where("type", "=", "reference").execute();
	const references = {};
	if (fields.length === 0) {
		item.references = references;
		return;
	}
	const repo = new RelationRepository(db);
	const content = new ContentRepository(db);
	const staged = includeDrafts && item.draftRevisionId ? readStagedReferences((await new RevisionRepository(db).findById(item.draftRevisionId))?.data) : void 0;
	for (const field of fields) {
		let validation = {};
		if (field.validation) {
			let parsed;
			try {
				parsed = JSON.parse(field.validation);
			} catch {
				continue;
			}
			if (isRecord$1$1(parsed)) validation = parsed;
		}
		const relation = typeof validation.relation === "string" ? validation.relation : void 0;
		const targetCollection = typeof validation.targetCollection === "string" ? validation.targetCollection : void 0;
		if (!relation || !targetCollection) continue;
		const stagedGroups = staged?.[field.slug];
		if (stagedGroups) {
			const page = pageStagedGroups(stagedGroups);
			references[field.slug] = {
				children: await resolveEntryGroups(content, targetCollection, page.groups, item.locale, includeDrafts, await getReferenceTitleField(db, targetCollection)),
				...page.nextCursor ? { nextCursor: page.nextCursor } : {}
			};
			continue;
		}
		const onChildSide = validation.relationSide === "child";
		const edges = onChildSide ? await repo.getParentsPage(relation, item.translationGroup) : await repo.getChildrenPage(relation, item.translationGroup);
		const children = await resolveEntries(content, targetCollection, edges.items, (e) => onChildSide ? e.parentGroup : e.childGroup, item.locale, includeDrafts, await getReferenceTitleField(db, targetCollection));
		references[field.slug] = {
			children,
			...edges.nextCursor ? { nextCursor: edges.nextCursor } : {}
		};
	}
	item.references = references;
}
/**
* Batch-hydrate bylines for multiple items using two bulk queries instead of N+1.
*
* Items may live at different locales (e.g. a list endpoint returning the
* translations of an entry). Group by `item.locale` and call the strict
* per-locale repo method once per group so each item resolves against its
* own locale's byline rows.
*/
async function hydrateBylinesMany(db, collection, items) {
	if (items.length === 0) return;
	const bylineRepo = new BylineRepository(db);
	const localeBuckets = /* @__PURE__ */ new Map();
	for (const item of items) {
		const key = item.locale ?? null;
		const bucket = localeBuckets.get(key);
		if (bucket) bucket.push(item);
		else localeBuckets.set(key, [item]);
	}
	const bylinesByItem = /* @__PURE__ */ new Map();
	const itemsNeedingAuthorCheck = [];
	for (const [locale, bucket] of localeBuckets) {
		const localeOpt = locale ? { locale } : void 0;
		const ids = bucket.map((i) => i.id);
		const credits = await bylineRepo.getContentBylinesMany(collection, ids, localeOpt);
		for (const [id, list] of credits) bylinesByItem.set(id, list);
		for (const item of bucket) {
			if (credits.has(item.id) && credits.get(item.id).length > 0) continue;
			if (item.authorId) itemsNeedingAuthorCheck.push(item);
		}
	}
	const fallbackByItem = /* @__PURE__ */ new Map();
	if (itemsNeedingAuthorCheck.length > 0) {
		const authorBuckets = /* @__PURE__ */ new Map();
		for (const item of itemsNeedingAuthorCheck) {
			if (item.primaryBylineId) continue;
			const key = item.locale ?? null;
			const bucket = authorBuckets.get(key);
			if (bucket) bucket.push(item);
			else authorBuckets.set(key, [item]);
		}
		for (const [locale, bucket] of authorBuckets) {
			const localeOpt = locale ? { locale } : void 0;
			const authorIds = bucket.map((i) => i.authorId).filter((id) => id !== null);
			const uniqueAuthorIds = [...new Set(authorIds)];
			if (uniqueAuthorIds.length === 0) continue;
			const authorMap = await bylineRepo.findByUserIds(uniqueAuthorIds, localeOpt);
			for (const item of bucket) {
				if (!item.authorId) continue;
				const f = authorMap.get(item.authorId);
				if (f) fallbackByItem.set(item.id, f);
			}
		}
	}
	for (const item of items) {
		const explicit = bylinesByItem.get(item.id);
		if (explicit && explicit.length > 0) {
			item.bylines = explicit.map((c) => ({
				...c,
				source: "explicit"
			}));
			item.byline = explicit[0]?.byline ?? null;
			continue;
		}
		const fallback = fallbackByItem.get(item.id);
		if (fallback) {
			item.bylines = [{
				byline: fallback,
				sortOrder: 0,
				roleLabel: null,
				source: "inferred"
			}];
			item.byline = fallback;
			continue;
		}
		item.bylines = [];
		item.byline = null;
	}
}
/**
* Resolve an identifier (ID or slug) to a real content ID.
* Returns the ID if found, null if not found.
* When locale is provided, slug lookups are scoped to that locale.
*/
async function resolveId(repo, collection, identifier, locale) {
	return (await repo.findByIdOrSlug(collection, identifier, locale ? resolveConfiguredLocale(locale) : void 0))?.id ?? null;
}
/**
* Resolve an identifier (ID or slug) to a real content ID,
* including trashed (soft-deleted) items.
*/
async function resolveIdIncludingTrashed(repo, collection, identifier, locale) {
	return (await repo.findByIdOrSlugIncludingTrashed(collection, identifier, locale ? resolveConfiguredLocale(locale) : void 0))?.id ?? null;
}
/**
* Resolve the columns a content-list search should match against. Always
* includes `slug` (a standard column), adds the configured `titleField` plus
* the `title`/`name` display fields when the collection actually defines them,
* mirroring the admin's item-title resolution (titleField -> title -> name ->
* slug), and includes every field explicitly marked searchable. Returning only
* fields that have a column (a reference field bound to a relation has none)
* avoids "no such column" errors.
*/
async function resolveSearchColumns(db, collection) {
	const row = await db.selectFrom("_emdash_collections").select(["id", "title_field"]).where("slug", "=", collection).executeTakeFirst();
	if (!row) return ["slug"];
	const fields = (await db.selectFrom("_emdash_fields").select([
		"slug",
		"searchable",
		"type",
		"validation"
	]).where("collection_id", "=", row.id).orderBy("sort_order", "asc").execute()).filter((f) => !isStoragelessFieldRow(f));
	const columns = /* @__PURE__ */ new Set(["slug"]);
	const fieldSlugs = new Set(fields.map((f) => f.slug));
	if (row.title_field && fieldSlugs.has(row.title_field)) columns.add(row.title_field);
	for (const candidate of ["title", "name"]) if (fieldSlugs.has(candidate)) columns.add(candidate);
	for (const field of fields) if (field.searchable === 1) columns.add(field.slug);
	return [...columns];
}
/**
* The keys of `data` that name a storage-less field — a reference field bound
* to a relation, whose selection lives in the edge table and reaches the API
* under the separate `references` key.
*
* A reference field with no relation still owns its column, so its value in
* `data` is exactly where it belongs and is not returned here.
*/
async function storagelessDataKeys(db, collection, data) {
	const collectionRow = await db.selectFrom("_emdash_collections").select("id").where("slug", "=", collection).executeTakeFirst();
	if (!collectionRow) return [];
	const fields = await db.selectFrom("_emdash_fields").select([
		"slug",
		"type",
		"validation"
	]).where("collection_id", "=", collectionRow.id).execute();
	const storageless = new Set(fields.filter(isStoragelessFieldRow).map((f) => f.slug));
	if (storageless.size === 0) return [];
	return Object.keys(data).filter((key) => storageless.has(key));
}
/**
* Refuse a `data` payload that tries to set a storage-less field.
*
* Such a key would otherwise reach the column writer and throw "no such
* column". Dropping it instead is worse than refusing it: a client that can
* only write `data` would be told its write succeeded while nothing was linked.
* On a collection that keeps drafts the key never reaches the column writer at
* all — it is merged into the draft revision's JSON — so the runtime applies
* this before staging rather than leaving it to the write below.
*/
function storagelessDataKeyError(keys) {
	return {
		success: false,
		error: {
			code: "VALIDATION_ERROR",
			message: `Reference fields bound to a relation are set through 'references', not 'data': ${keys.join(", ")}`
		}
	};
}
/**
* The storage-less keys in `data` that an update is actually trying to change.
*
* A field bound to a relation after its column existed keeps that column, and
* every read hands the value frozen in it back under the field's own slug. A
* read-then-write client — the admin editor among them — therefore echoes a key
* it never touched, and refusing that would make such an entry unsaveable. An
* echo asks for nothing; a different value is an attempt to set a selection
* through the one channel that cannot carry it.
*
* A key the entry does not store counts as changed, which is every key of a
* field that never had a column: there is nothing for such a payload to be
* echoing, and letting it through would reach the column writer.
*/
function changedStoragelessDataKeys(storageless, data, stored) {
	return Object.keys(data).filter((key) => storageless.has(key) && (!Object.hasOwn(stored, key) || JSON.stringify(data[key]) !== JSON.stringify(stored[key])));
}
/**
* Decide whether the content-list `q` filter can be served from the
* collection's FTS5 index instead of a full-scan substring comparison.
*
* Requires SQLite (FTS5 is SQLite-only), search enabled on the collection,
* every non-slug display column present in the searchable-field set (or the
* index would miss matches the substring comparison finds), and the index
* table actually existing.
*/
async function canUseFtsForListFilter(db, collection, searchColumns) {
	if (!isSqlite(db)) return false;
	const ftsManager = new FTSManager(db);
	if (!(await ftsManager.getSearchConfig(collection))?.enabled) return false;
	const searchable = new Set(await ftsManager.getSearchableFields(collection));
	if (!searchColumns.every((col) => col === "slug" || searchable.has(col))) return false;
	return ftsManager.ftsTableExists(collection);
}
/**
* Create a 301 auto-redirect from an entry's old URL to its new one after a
* slug change, using the collection's URL pattern. Shared by
* handleContentUpdate (direct slug edits) and handleContentPublish (slug edits
* staged as `_slug` in a draft revision, which only land on publish).
*/
async function createSlugChangeRedirect(db, collection, oldSlug, newSlug, contentId, oldPublishedAt, newPublishedAt) {
	if (await slugStillTaken(db, collection, oldSlug, contentId)) return false;
	const collectionRow = await db.selectFrom("_emdash_collections").select("url_pattern").where("slug", "=", collection).executeTakeFirst();
	const redirect = await new RedirectRepository(db).createAutoRedirect(collection, oldSlug, newSlug, contentId, collectionRow?.url_pattern ?? null, oldPublishedAt, newPublishedAt);
	invalidateRedirectCache();
	return redirect !== null;
}
/**
* Remove any auto-redirect whose source is the URL a newly published entry
* now occupies. This prevents an earlier slug-change redirect from shadowing
* the new live page, because the redirect middleware runs before routing.
*/
async function removeShadowingAutoRedirect(db, collection, slug, contentId, publishedAt) {
	if (!slug) return false;
	validateIdentifier(collection, "collection slug");
	const collectionRow = await db.selectFrom("_emdash_collections").select("url_pattern").where("slug", "=", collection).executeTakeFirst();
	const url = `${getBasePath()}${interpolateUrlPattern({
		pattern: collectionRow?.url_pattern ?? null,
		collection,
		slug,
		id: contentId,
		date: publishedAt
	})}`;
	const result = await db.deleteFrom("_emdash_redirects").where("source", "in", redirectPathVariants(url)).where("auto", "=", 1).executeTakeFirst();
	const removed = BigInt(result.numDeletedRows ?? 0n) > 0n;
	if (removed) invalidateRedirectCache();
	return removed;
}
/** Whether a row other than `contentId` still holds `slug` in this collection. */
async function slugStillTaken(db, collection, slug, contentId) {
	validateIdentifier(collection, "collection slug");
	return (await sql`
		SELECT id FROM ${sql.ref(`ec_${collection}`)}
		WHERE slug = ${slug}
		AND id != ${contentId}
		AND deleted_at IS NULL
		LIMIT 1
	`.execute(db)).rows.length > 0;
}
/** Matches a date-only `YYYY-MM-DD` bound (no time component). */
var DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;
/**
* Normalize a date-range bound to an ISO datetime for lexicographic comparison
* against stored ISO 8601 timestamps. A bare `YYYY-MM-DD` is widened to the
* appropriate UTC day boundary so the range stays inclusive: a `start` bound
* becomes the start of the day and an `end` bound the end of the day.
* Otherwise a date-only upper bound would exclude every same-day row (since
* `2024-06-01T12:00:00Z` sorts after `2024-06-01`). Full datetimes pass
* through unchanged.
*/
function normalizeDateBound(value, edge) {
	if (!value) return void 0;
	if (!DATE_ONLY_RE.test(value)) return new Date(value).toISOString();
	return edge === "start" ? `${value}T00:00:00.000Z` : `${value}T23:59:59.999Z`;
}
/**
* Build the repository's byline filter from the wire params.
*
* `locale` is the locale the list is scoped to, which is the locale an
* inferred credit has to resolve at — the admin list is always scoped to the
* locale picked in its switcher.
*/
function resolveBylineFilter(params, locale) {
	const includeInferred = params.includeInferredBylines === true;
	if (params.bylinesNone) return {
		mode: "none",
		includeInferred,
		locale
	};
	const bylineIds = params.bylines ?? [];
	if (bylineIds.length === 0) return void 0;
	return {
		mode: "any",
		bylineIds,
		includeInferred,
		locale
	};
}
/**
* Rows to skip for a numbered page, or `null` when the page can't be served
* (combined with a cursor, or past the safe-integer range).
*/
function pageOffset(params) {
	const offset = (params.page - 1) * params.limit;
	if (params.cursor !== void 0 || !Number.isSafeInteger(params.page) || params.page < 1 || !Number.isSafeInteger(offset)) return null;
	return offset;
}
/**
* Create content list handler
*/
async function handleContentList(db, collection, params) {
	try {
		const limit = Math.max(1, Math.min(params.limit || 50, 100));
		const offset = params.page === void 0 ? void 0 : pageOffset({
			page: params.page,
			limit,
			cursor: params.cursor
		});
		if (offset === null) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: "Invalid content page"
			}
		};
		const repo = new ContentRepository(db);
		const where = {};
		if (params.status) where.status = params.status;
		const locale = params.locale ? resolveConfiguredLocale(params.locale) : void 0;
		if (locale) where.locale = locale;
		if (params.authorId) where.authorId = params.authorId;
		if (params.fieldFilters && Object.keys(params.fieldFilters).length > 0) where.fieldFilters = params.fieldFilters;
		const bylineFilter = resolveBylineFilter(params, locale);
		if (bylineFilter) where.bylineFilter = bylineFilter;
		if (params.dateField && (params.dateFrom || params.dateTo)) where.dateFilter = {
			field: params.dateField,
			from: normalizeDateBound(params.dateFrom, "start"),
			to: normalizeDateBound(params.dateTo, "end")
		};
		const q = params.q?.trim();
		if (q) {
			where.q = q;
			where.searchColumns = await resolveSearchColumns(db, collection);
			where.useFts = await canUseFtsForListFilter(db, collection, where.searchColumns);
		}
		let sortableExtras;
		if (params.orderBy && !isSystemOrderField(params.orderBy)) {
			const coll = await db.selectFrom("_emdash_collections").select(["title_field", "date_field"]).where("slug", "=", collection).executeTakeFirst();
			sortableExtras = [coll?.title_field, coll?.date_field].filter((slug) => !!slug);
		}
		const result = await repo.findMany(collection, {
			cursor: params.cursor,
			offset,
			limit,
			where: Object.keys(where).length > 0 ? where : void 0,
			orderBy: params.orderBy ? {
				field: params.orderBy,
				direction: params.order || "desc"
			} : void 0,
			sortableExtras
		});
		const unpublishedDrafts = result.items.filter((item) => item.status !== "published" && item.liveRevisionId === null && item.draftRevisionId);
		const draftIds = unpublishedDrafts.flatMap((item) => item.draftRevisionId ? [item.draftRevisionId] : []);
		if (draftIds.length > 0) {
			const revisions = await new RevisionRepository(db).findByIds(collection, draftIds);
			const byId = new Map(revisions.map((revision) => [revision.id, revision]));
			for (const item of unpublishedDrafts) {
				if (!item.draftRevisionId) continue;
				const revision = byId.get(item.draftRevisionId);
				if (!revision || revision.entryId !== item.id) continue;
				const fields = Object.fromEntries(Object.entries(revision.data).filter(([key]) => !key.startsWith("_")));
				item.data = {
					...item.data,
					...fields
				};
			}
		}
		const hasSeo = await collectionHasSeo(db, collection);
		await hydrateSeoMany(db, collection, result.items, hasSeo);
		await hydrateBylinesMany(db, collection, result.items);
		return {
			success: true,
			data: {
				items: result.items,
				nextCursor: result.nextCursor,
				total: result.total
			}
		};
	} catch (error) {
		if (error instanceof InvalidCursorError) return {
			success: false,
			error: {
				code: "INVALID_CURSOR",
				message: error.message
			}
		};
		if (error instanceof ContentCollectionNotFoundError || isMissingTableError(error)) return {
			success: false,
			error: {
				code: "COLLECTION_NOT_FOUND",
				message: `Collection '${collection}' not found`
			}
		};
		if (isMissingColumnError(error, "deleted_at")) return {
			success: false,
			error: {
				code: "COLLECTION_SCHEMA_MISMATCH",
				message: `Collection '${collection}' backing table is missing the 'deleted_at' column`
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		console.error("Content list error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_LIST_ERROR",
				message: "Failed to list content"
			}
		};
	}
}
/**
* List the distinct authors of a collection's live content.
*
* Backs the admin content-list author filter. Unlike `/admin/users` (ADMIN
* only), this is gated on `content:read_drafts`, so any editor can filter by
* author. Returns only users who have authored at least one non-trashed entry,
* sorted by display name for a stable dropdown order.
*
* Email addresses are account data: pass `includeEmail` only for a caller who
* holds `users:read`. Without it they are neither returned nor sorted on.
*/
async function handleContentAuthors(db, collection, options = {}) {
	try {
		const authorIds = await new ContentRepository(db).findDistinctAuthorIds(collection);
		if (authorIds.length === 0) return {
			success: true,
			data: { items: [] }
		};
		return {
			success: true,
			data: { items: (await new UserRepository(db).findByIds(authorIds)).map((u) => ({
				id: u.id,
				name: u.name,
				...options.includeEmail ? { email: u.email } : {},
				avatarUrl: u.avatarUrl
			})).toSorted((a, b) => (a.name ?? a.email ?? a.id).localeCompare(b.name ?? b.email ?? b.id)) }
		};
	} catch (error) {
		if (isMissingTableError(error)) return {
			success: false,
			error: {
				code: "COLLECTION_NOT_FOUND",
				message: `Collection '${collection}' not found`
			}
		};
		console.error("Content authors error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_AUTHORS_ERROR",
				message: "Failed to list content authors"
			}
		};
	}
}
async function ambiguousSlugError(repo, collection, identifier, item, includeTrashed) {
	if (item.id === identifier || item.slug !== identifier) return null;
	const rows = await repo.findSlugLocales(collection, identifier);
	const candidates = includeTrashed && rows.some((row) => row.trashed) ? rows.filter((row) => row.trashed) : rows.filter((row) => !row.trashed);
	const locales = [...new Set(candidates.map((row) => resolveConfiguredLocale(row.locale)))].toSorted();
	if (locales.length < 2) return null;
	return {
		success: false,
		error: {
			code: "AMBIGUOUS_LOCALE",
			message: `Content '${identifier}' exists in multiple locales (${locales.join(", ")}); pass 'locale' or use the entry's ID.`
		}
	};
}
/**
* Get single content item
*/
async function handleContentGet(db, collection, id, locale, referenceOptions, options = {}) {
	try {
		const repo = new ContentRepository(db);
		const item = options.exactId ? await repo.findById(collection, id) : await repo.findByIdOrSlug(collection, id, locale ? resolveConfiguredLocale(locale) : void 0);
		if (!item) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		if (options.refuseAmbiguousSlug && !locale) {
			const ambiguous = await ambiguousSlugError(repo, collection, id, item, false);
			if (ambiguous) return ambiguous;
		}
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		await hydrateBylines(db, collection, item);
		if (referenceOptions) await hydrateReferences(db, collection, item, referenceOptions.includeDrafts);
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		console.error("Content get error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_GET_ERROR",
				message: "Failed to get content"
			}
		};
	}
}
/**
* Get a content item by id only, never by slug. Use for permission checks on
* an entry that the caller then acts on by id.
*/
async function handleContentGetById(db, collection, id) {
	try {
		const item = await new ContentRepository(db).findById(collection, id);
		if (item) return {
			success: true,
			data: { item }
		};
	} catch (error) {
		if (!isMissingTableError(error)) {
			console.error("Content get error:", error);
			return {
				success: false,
				error: {
					code: "CONTENT_GET_ERROR",
					message: "Failed to get content"
				}
			};
		}
	}
	return {
		success: false,
		error: {
			code: "NOT_FOUND",
			message: `Content item not found: ${id}`
		}
	};
}
/**
* Get a content item by id, including trashed items.
* Used by restore endpoint for ownership checks on soft-deleted items.
*/
async function handleContentGetIncludingTrashed(db, collection, id, locale, options = {}) {
	try {
		const repo = new ContentRepository(db);
		const item = await repo.findByIdOrSlugIncludingTrashed(collection, id, locale ? resolveConfiguredLocale(locale) : void 0);
		if (!item) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		if (options.refuseAmbiguousSlug && !locale) {
			const ambiguous = await ambiguousSlugError(repo, collection, id, item, true);
			if (ambiguous) return ambiguous;
		}
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		await hydrateBylines(db, collection, item);
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		console.error("Content get error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_GET_ERROR",
				message: "Failed to get content"
			}
		};
	}
}
/**
* Create content item.
*
* Content + SEO writes are wrapped in a transaction so either both succeed
* or neither does. If `body.seo` is provided for a non-SEO collection, the
* API returns a validation error rather than silently dropping it.
*/
async function handleContentCreate(db, collection, body) {
	try {
		const hasSeo = await collectionHasSeo(db, collection);
		if (body.seo && !hasSeo) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: `Collection "${collection}" does not have SEO enabled. Remove the seo field or enable SEO on this collection.`
			}
		};
		const storagelessKeys = await storagelessDataKeys(db, collection, body.data);
		if (storagelessKeys.length > 0) return storagelessDataKeyError(storagelessKeys);
		const mimeCheck = await validateMediaFields(db, collection, body.data);
		if (!mimeCheck.success) return mimeCheck;
		const requiredReferences = await validateRequiredReferencesPresent(db, collection, body.references, body.translationOf);
		if (!requiredReferences.success) return requiredReferences;
		let redirectChanged = false;
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const bylineRepo = new BylineRepository(trx);
			const inheritedFields = body.translationOf ? (await trx.selectFrom("_emdash_fields as field").innerJoin("_emdash_collections as collection", "collection.id", "field.collection_id").select([
				"field.slug",
				"field.type",
				"field.validation"
			]).where("collection.slug", "=", collection).where("field.translatable", "=", 0).execute()).filter((field) => !isStoragelessFieldRow(field)).map((field) => field.slug) : [];
			const referenceWrites = [];
			if (body.references) {
				const entryGroup = body.translationOf ? (await repo.findById(collection, body.translationOf))?.translationGroup ?? null : null;
				for (const [fieldSlug, selectedIds] of Object.entries(body.references)) {
					const resolved = await resolveReferenceSelectionTargets(trx, collection, fieldSlug, selectedIds, entryGroup);
					if (!resolved.success) throw Object.assign(new Error(resolved.error.message), { apiError: { code: resolved.error.code } });
					referenceWrites.push(resolved.data);
				}
			}
			const effectiveLocale = body.locale ? resolveConfiguredLocale(body.locale) : getI18nConfig()?.defaultLocale;
			let slug = body.slug;
			if (!slug) {
				const slugSource = getSlugSource(body.data, await getCollectionTitleField(trx, collection));
				if (slugSource) slug = await repo.generateUniqueSlug(collection, slugSource, effectiveLocale);
			}
			if (body.status === "published") requireRoutablePublishSlug((await getCollectionPublishConfig(trx, collection)).routable, slug);
			const created = await repo.create({
				type: collection,
				slug,
				data: body.data,
				status: body.status || "draft",
				authorId: body.authorId,
				locale: effectiveLocale,
				translationOf: body.translationOf,
				inheritFields: inheritedFields,
				createdAt: body.createdAt,
				publishedAt: body.publishedAt
			});
			if (body.bylines !== void 0) created.primaryBylineId = (await bylineRepo.setContentBylines(collection, created.id, body.bylines))[0]?.byline.translationGroup ?? null;
			if (body.translationOf) {
				if (body.bylines === void 0) {
					await bylineRepo.copyContentBylines(collection, body.translationOf, created.id);
					const source = await repo.findById(collection, body.translationOf);
					if (source) created.primaryBylineId = source.primaryBylineId;
				}
			}
			await hydrateBylines(trx, collection, created);
			if (body.seo && hasSeo) created.seo = await new SeoRepository(trx).upsert(collection, created.id, body.seo);
			else if (hasSeo) created.seo = { ...SEO_DEFAULTS };
			if (body.taxonomies) await assignTaxonomies(trx, collection, created.id, effectiveLocale, body.taxonomies);
			if (created.translationGroup) for (const write of referenceWrites) await writeReferenceSelection(trx, {
				...write,
				entryGroup: created.translationGroup
			});
			if (created.status === "published") redirectChanged = await removeShadowingAutoRedirect(trx, collection, created.slug, created.id, created.publishedAt);
			return created;
		});
		if (redirectChanged) after(() => publishRedirectChanges(db));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (hasApiError(error)) return {
			success: false,
			error: {
				code: error.apiError.code,
				message: error.message
			}
		};
		if (isMissingTableError(error)) return {
			success: false,
			error: {
				code: "COLLECTION_NOT_FOUND",
				message: `Collection '${collection}' not found`
			}
		};
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof ContentSlugConflictError) return {
			success: false,
			error: {
				code: "SLUG_CONFLICT",
				message: `Slug '${body.slug ?? "(auto-generated)"}' already exists in collection '${collection}'`
			}
		};
		if (error instanceof EmDashValidationError) {
			if (error.message === "Translation source content not found") return {
				success: false,
				error: {
					code: "NOT_FOUND",
					message: error.message
				}
			};
			return {
				success: false,
				error: {
					code: "VALIDATION_ERROR",
					message: error.message
				}
			};
		}
		const message = error instanceof Error ? error.message.toLowerCase() : "";
		if (message.includes("unique constraint failed") || message.includes("duplicate key")) {
			if (message.includes("active_tg_locale") || message.includes("translation_group") && message.includes("locale")) return {
				success: false,
				error: {
					code: "CONFLICT",
					message: `Translation already exists in locale "${body.locale ?? getI18nConfig()?.defaultLocale ?? "en"}" for this content item`
				}
			};
			if (message.includes("slug")) return {
				success: false,
				error: {
					code: "SLUG_CONFLICT",
					message: `Slug '${body.slug ?? "(auto-generated)"}' already exists in collection '${collection}'`
				}
			};
			return {
				success: false,
				error: {
					code: "CONFLICT",
					message: "Unique constraint violation"
				}
			};
		}
		console.error("Content create error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_CREATE_ERROR",
				message: "Failed to create content"
			}
		};
	}
}
/**
* Update content item.
* If `_rev` is provided, validates it against the current version before writing.
* No `_rev` = blind write (backwards-compatible for admin UI).
*
* Content + SEO writes are wrapped in a transaction for atomicity.
*/
async function handleContentUpdate(db, collection, id, body, options = {}) {
	try {
		const hasSeo = await collectionHasSeo(db, collection);
		if (body.seo && !hasSeo) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: `Collection "${collection}" does not have SEO enabled. Remove the seo field or enable SEO on this collection.`
			}
		};
		if (body.data) {
			const mimeCheck = await validateMediaFields(db, collection, body.data);
			if (!mimeCheck.success) return mimeCheck;
		}
		const repo = new ContentRepository(db);
		const resolvedId = options.exactId ? id : await resolveId(repo, collection, id, body.locale) ?? id;
		if (body.data) {
			const storagelessKeys = await storagelessDataKeys(db, collection, body.data);
			if (storagelessKeys.length > 0) {
				const stored = await repo.findById(collection, resolvedId);
				const changed = changedStoragelessDataKeys(new Set(storagelessKeys), body.data, stored?.data ?? {});
				if (changed.length > 0) return storagelessDataKeyError(changed);
			}
		}
		let redirectChanged = false;
		const item = await withTransaction(db, async (trx) => {
			const trxRepo = new ContentRepository(trx);
			const bylineRepo = new BylineRepository(trx);
			const existing = body._rev || body.slug !== void 0 || body.status === "published" ? await trxRepo.findById(collection, resolvedId) : null;
			if (body._rev) {
				if (!existing) throw Object.assign(/* @__PURE__ */ new Error(`Content item not found: ${id}`), { apiError: { code: "NOT_FOUND" } });
				const revCheck = validateRev(body._rev, existing);
				if (!revCheck.valid) throw Object.assign(new Error(revCheck.message), { apiError: { code: "CONFLICT" } });
			}
			let oldSlug;
			if (body.slug && existing?.slug && existing.slug !== body.slug) oldSlug = existing.slug;
			if ((body.status ?? existing?.status) === "published") {
				if (!existing) throw Object.assign(/* @__PURE__ */ new Error(`Content item not found: ${id}`), { apiError: { code: "NOT_FOUND" } });
				const publishConfig = await getCollectionPublishConfig(trx, collection);
				const intendedSlug = body.slug !== void 0 ? body.slug : existing.slug;
				requireRoutablePublishSlug(publishConfig.routable, intendedSlug);
			}
			const referenceWrites = [];
			if (body.references) for (const [fieldSlug, selectedIds] of Object.entries(body.references)) {
				const resolved = await resolveReferenceSelection(trx, collection, resolvedId, fieldSlug, selectedIds);
				if (!resolved.success) throw Object.assign(new Error(resolved.error.message), { apiError: { code: resolved.error.code } });
				referenceWrites.push(resolved.data);
			}
			const { supportsRevisions } = await getCollectionPublishConfig(trx, collection);
			const updated = await trxRepo.update(collection, resolvedId, {
				data: body.data,
				slug: body.slug,
				locale: existing?.locale ?? body.locale,
				status: body.status,
				authorId: body.authorId,
				publishedAt: body.publishedAt,
				...supportsRevisions ? {} : { draftRevisionId: null }
			}, body._rev ? decodeRevisionPrecondition(body._rev) : void 0);
			if (body.bylines !== void 0) updated.primaryBylineId = (await bylineRepo.setContentBylines(collection, resolvedId, body.bylines))[0]?.byline.translationGroup ?? null;
			if (oldSlug && body.slug && existing?.status === "published") redirectChanged = await createSlugChangeRedirect(trx, collection, oldSlug, body.slug, resolvedId, existing?.publishedAt ?? null, updated.publishedAt ?? null);
			if (isI18nEnabled() && body.data && updated.translationGroup) await trxRepo.syncNonTranslatableFields(collection, updated.id, updated.translationGroup, body.data);
			if (body.seo && hasSeo) updated.seo = await new SeoRepository(trx).upsert(collection, resolvedId, body.seo);
			else if (hasSeo) updated.seo = await new SeoRepository(trx).get(collection, resolvedId);
			await hydrateBylines(trx, collection, updated);
			if (body.taxonomies) await assignTaxonomies(trx, collection, resolvedId, updated.locale ?? body.locale, body.taxonomies);
			for (const write of referenceWrites) await writeReferenceSelection(trx, write);
			if (updated.status === "published") redirectChanged = await removeShadowingAutoRedirect(trx, collection, updated.slug, updated.id, updated.publishedAt) || redirectChanged;
			return updated;
		});
		if (redirectChanged) after(() => publishRedirectChanges(db));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (hasApiError(error)) return {
			success: false,
			error: {
				code: error.apiError.code,
				message: error.message
			}
		};
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (isMissingTableError(error)) return {
			success: false,
			error: {
				code: "COLLECTION_NOT_FOUND",
				message: `Collection '${collection}' not found`
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		if (error instanceof ContentSlugConflictError) return {
			success: false,
			error: {
				code: "SLUG_CONFLICT",
				message: `Slug '${body.slug ?? id}' already exists in collection '${collection}'`
			}
		};
		const message = error instanceof Error ? error.message.toLowerCase() : "";
		if (message.includes("unique constraint failed") || message.includes("duplicate key")) {
			if (message.includes("slug")) return {
				success: false,
				error: {
					code: "SLUG_CONFLICT",
					message: `Slug '${body.slug ?? id}' already exists in collection '${collection}'`
				}
			};
			return {
				success: false,
				error: {
					code: "CONFLICT",
					message: "Unique constraint violation"
				}
			};
		}
		console.error("Content update error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_UPDATE_ERROR",
				message: "Failed to update content"
			}
		};
	}
}
/**
* Duplicate content item.
*
* Only copies SEO data if the collection has SEO enabled.
* Always returns consistent `seo` shape for SEO-enabled collections.
*/
async function handleContentDuplicate(db, collection, id, authorId) {
	try {
		const hasSeo = await collectionHasSeo(db, collection);
		return {
			success: true,
			data: { item: await withTransaction(db, async (trx) => {
				const repo = new ContentRepository(trx);
				const bylineRepo = new BylineRepository(trx);
				const resolvedId = await resolveId(repo, collection, id) ?? id;
				const original = await repo.findById(collection, resolvedId);
				const dup = await repo.duplicate(collection, resolvedId, authorId);
				if (original?.translationGroup && dup.translationGroup) {
					const relations = new RelationRepository(trx);
					throwIfReferenceLimitRefused(await relations.copyParentEdges(original.translationGroup, dup.translationGroup), "parent");
					for (const field of (await referenceFieldConstraints(trx, collection)).values()) {
						if (field.relationSide !== "child") continue;
						const parents = await relations.getParents(field.relation, original.translationGroup);
						if (parents.length === 0) continue;
						throwIfReferenceLimitRefused(await relations.setParents(field.relation, dup.translationGroup, parents.map((parent) => parent.parentGroup)), "child");
					}
				}
				const existingBylines = await bylineRepo.getContentBylines(collection, resolvedId);
				if (existingBylines.length > 0) await bylineRepo.setContentBylines(collection, dup.id, existingBylines.map((entry) => ({
					bylineId: entry.byline.id,
					roleLabel: entry.roleLabel
				})));
				if (hasSeo) {
					const seoRepo = new SeoRepository(trx);
					await seoRepo.copyForDuplicate(collection, resolvedId, dup.id);
					dup.seo = await seoRepo.get(collection, dup.id);
				}
				await hydrateBylines(trx, collection, dup);
				return dup;
			}) }
		};
	} catch (err) {
		if (err instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: err.message
			}
		};
		if (hasApiError(err)) return {
			success: false,
			error: {
				code: err.apiError.code,
				message: err.message
			}
		};
		console.error("Content duplicate error:", err);
		return {
			success: false,
			error: {
				code: "CONTENT_DUPLICATE_ERROR",
				message: "Failed to duplicate content"
			}
		};
	}
}
/**
* Delete content item (soft delete - moves to trash)
*/
async function handleContentDelete(db, collection, id, options = {}) {
	try {
		const result = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = options.exactId ? id : await resolveId(repo, collection, id) ?? id;
			const deleted = await repo.delete(collection, resolvedId);
			if (deleted) await new EntryLockRepository(trx).releaseEntry(collection, resolvedId);
			return {
				id: resolvedId,
				deleted
			};
		});
		if (!result.deleted) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		return {
			success: true,
			data: {
				deleted: true,
				id: result.id
			}
		};
	} catch (error) {
		console.error("Content delete error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_DELETE_ERROR",
				message: "Failed to delete content"
			}
		};
	}
}
/**
* Restore content item from trash
*/
async function handleContentRestore(db, collection, id, options = {}) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveIdIncludingTrashed(repo, collection, id) ?? id;
			return repo.restore(collection, resolvedId, expectedRevision);
		});
		if (!item) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Trashed content item not found: ${id}`
			}
		};
		return {
			success: true,
			data: {
				restored: true,
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (isTranslationLocaleConflict(error, collection)) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: "An active translation already exists in this locale"
			}
		};
		console.error("Content restore error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_RESTORE_ERROR",
				message: "Failed to restore content"
			}
		};
	}
}
/**
* Permanently delete content item (cannot be undone).
* Also cleans up associated SEO data.
*/
async function handleContentPermanentDelete(db, collection, id) {
	try {
		const resolvedId = await resolveIdIncludingTrashed(new ContentRepository(db), collection, id) ?? id;
		if (!await withTransaction(db, async (trx) => {
			const trxRepo = new ContentRepository(trx);
			const item = await trxRepo.findByIdIncludingTrashed(collection, resolvedId);
			if (!item || item.deletedAt === null) return false;
			const lastOfGroup = item.translationGroup !== null ? !await trxRepo.hasTranslationsIncludingTrashed(collection, item.translationGroup, { excludeId: resolvedId }) : false;
			if (lastOfGroup && item.translationGroup) await new RelationRepository(trx).clearReferencesForGroup(item.translationGroup);
			const wasDeleted = await trxRepo.permanentDelete(collection, resolvedId);
			if (wasDeleted) {
				await new SeoRepository(trx).delete(collection, resolvedId);
				await new CommentRepository(trx).deleteByContent(collection, resolvedId);
				await new RevisionRepository(trx).deleteByEntry(collection, resolvedId);
				await new EntryLockRepository(trx).releaseEntry(collection, resolvedId);
				await new EditorialThreadRepository(trx).deleteForEntry(collection, resolvedId);
				await new BylineRepository(trx).deleteContentBylines(collection, resolvedId);
				if (lastOfGroup && item.translationGroup) await new TaxonomyRepository(trx).clearEntryGroupTerms(collection, item.translationGroup);
			}
			return wasDeleted;
		})) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		return {
			success: true,
			data: {
				deleted: true,
				id: resolvedId
			}
		};
	} catch (error) {
		console.error("Content permanent delete error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_DELETE_ERROR",
				message: "Failed to permanently delete content"
			}
		};
	}
}
/**
* List trashed content items
*/
async function handleContentListTrashed(db, collection, options = {}) {
	try {
		const limit = Math.max(1, Math.min(options.limit || 50, 100));
		const offset = options.page === void 0 ? void 0 : pageOffset({
			page: options.page,
			limit,
			cursor: options.cursor
		});
		if (offset === null) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: "Invalid content page"
			}
		};
		const repo = new ContentRepository(db);
		const where = { locale: options.locale };
		const [rowsResult, countResult] = await Promise.allSettled([repo.findTrashed(collection, {
			limit,
			cursor: options.cursor,
			offset,
			where
		}), offset === void 0 ? void 0 : repo.countTrashed(collection, where)]);
		if (rowsResult.status === "rejected") throw rowsResult.reason;
		if (countResult.status === "rejected") throw countResult.reason;
		const result = rowsResult.value;
		return {
			success: true,
			data: {
				items: result.items.map((item) => ({
					id: item.id,
					type: item.type,
					slug: item.slug,
					status: item.status,
					locale: item.locale,
					translationGroup: item.translationGroup,
					data: item.data,
					authorId: item.authorId,
					createdAt: item.createdAt,
					updatedAt: item.updatedAt,
					publishedAt: item.publishedAt,
					deletedAt: item.deletedAt
				})),
				nextCursor: result.nextCursor,
				total: countResult.value
			}
		};
	} catch (error) {
		if (error instanceof InvalidCursorError) return {
			success: false,
			error: {
				code: "INVALID_CURSOR",
				message: error.message
			}
		};
		console.error("Content list trashed error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_LIST_ERROR",
				message: "Failed to list trashed content"
			}
		};
	}
}
/**
* Count trashed content items
*/
async function handleContentCountTrashed(db, collection, options = {}) {
	try {
		return {
			success: true,
			data: { count: await new ContentRepository(db).countTrashed(collection, { locale: options.locale }) }
		};
	} catch (error) {
		console.error("Content count trashed error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_COUNT_ERROR",
				message: "Failed to count trashed content"
			}
		};
	}
}
/**
* Schedule content for future publishing
*/
async function handleContentSchedule(db, collection, id, scheduledAt, currentTime = /* @__PURE__ */ new Date(), _rev) {
	try {
		const expectedRevision = decodeRevisionPrecondition(_rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const existing = await repo.findByIdOrSlug(collection, id);
			const resolvedId = existing?.id ?? id;
			if (existing) {
				const publishConfig = await getCollectionPublishConfig(trx, collection);
				if (!publishConfig.supportsScheduling) throw new EmDashValidationError("Scheduling is disabled for this collection");
				requireRoutablePublishSlug(publishConfig.routable, existing.slug);
			}
			return repo.schedule(collection, resolvedId, scheduledAt, currentTime, expectedRevision);
		});
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		console.error("Content schedule error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_SCHEDULE_ERROR",
				message: "Failed to schedule content"
			}
		};
	}
}
/**
* Unschedule content (revert to draft)
*/
async function handleContentUnschedule(db, collection, id, options = {}) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveId(repo, collection, id) ?? id;
			return repo.unschedule(collection, resolvedId, expectedRevision);
		});
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		console.error("Content unschedule error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_UNSCHEDULE_ERROR",
				message: "Failed to unschedule content"
			}
		};
	}
}
/**
* Persist a permanent policy rejection and unschedule the publication.
* Databases with transactions commit both writes together. D1 persists the
* reason first so a failed option write cannot silently remove the entry from
* future sweeps; if unscheduling then fails, the due entry and its dashboard
* notice remain available for retry and operator action.
*/
async function handleScheduledPolicyRejection(db, collection, id, options) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveId(repo, collection, id) ?? id;
			const optionsRepo = new OptionsRepository(trx);
			const rejectionKey = scheduledPolicyRejectionKey(collection, resolvedId);
			const rejectionRevision = await optionsRepo.setVersioned(rejectionKey, {
				...options.rejection,
				id: resolvedId
			});
			try {
				return await repo.unschedule(collection, resolvedId, expectedRevision);
			} catch (error) {
				if (error instanceof ContentMutationConflictError) try {
					await optionsRepo.compareAndDelete(rejectionKey, rejectionRevision);
				} catch (cleanupError) {
					console.error("Failed to clear stale scheduled policy rejection:", cleanupError);
				}
				throw error;
			}
		});
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		console.error("Scheduled policy rejection error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_UNSCHEDULE_ERROR",
				message: "Failed to record scheduled publication rejection"
			}
		};
	}
}
/**
* Publish content immediately.
*
* Publication is one atomic content-row statement. On databases that support
* transactions, the slug redirect and the locale sync stay grouped with it.
*/
async function handleContentPublish(db, collection, id, options = {}) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		let redirectChanged = false;
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveId(repo, collection, id) ?? id;
			const publishConfig = await getCollectionPublishConfig(trx, collection);
			const existing = await repo.findById(collection, resolvedId);
			const draftRevision = publishConfig.supportsRevisions && existing?.draftRevisionId ? await new RevisionRepository(trx).findById(existing.draftRevisionId) : void 0;
			const stagedReferences = draftRevision ? readStagedReferences(draftRevision.data) : void 0;
			const stagedReferenceBaselines = draftRevision ? readStagedReferenceBaselines(draftRevision.data) : void 0;
			if (existing?.translationGroup) {
				const valid = await validateStagedReferences(trx, collection, stagedReferences ?? {}, existing.translationGroup, stagedReferenceBaselines);
				if (!valid.success) throw Object.assign(new Error(valid.error.message), { apiError: { code: valid.error.code } });
				if (stagedReferences) {
					await assertPublishWillNotBeRefused(trx, collection, resolvedId, existing, {
						stagedSlug: readStagedSlug(draftRevision?.data),
						requireSlug: publishConfig.routable,
						requireDue: options.requireScheduledDue,
						expectedScheduledAt: options.expectedScheduledAt,
						expectedRevision
					});
					await applyStagedReferences(trx, collection, existing.translationGroup, stagedReferences, stagedReferenceBaselines);
				}
			}
			if (publishConfig.supportsRevisions && existing) {
				const entryGroup = existing.translationGroup;
				await repo.keepStartingRevision(new RevisionRepository(trx), collection, existing, () => liveReferenceData(trx, collection, entryGroup));
			}
			const published = await repo.publish(collection, resolvedId, options.publishedAt, options.requireScheduledDue, options.expectedScheduledAt, publishConfig.supportsRevisions, publishConfig.routable, expectedRevision, options.currentTime);
			if (publishConfig.supportsRevisions && published.liveRevisionId && published.translationGroup) await recordPublishedReferences(trx, collection, published.liveRevisionId, published.translationGroup);
			if (existing && isI18nEnabled() && publishConfig.supportsRevisions && published.translationGroup) await repo.syncNonTranslatableFields(collection, published.id, published.translationGroup, published.data, { previous: existing.data });
			if (existing?.status === "published" && existing.slug && published.slug && existing.slug !== published.slug) redirectChanged = await createSlugChangeRedirect(trx, collection, existing.slug, published.slug, resolvedId, existing.publishedAt ?? null, published.publishedAt ?? null);
			redirectChanged = await removeShadowingAutoRedirect(trx, collection, published.slug, published.id, published.publishedAt) || redirectChanged;
			return published;
		});
		if (redirectChanged) after(() => publishRedirectChanges(db));
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (hasApiError(error)) return {
			success: false,
			error: {
				code: error.apiError.code,
				message: error.message
			}
		};
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof ScheduledNotDueError) return {
			success: false,
			error: {
				code: "NOT_DUE",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) {
			const details = error.details;
			return {
				success: false,
				error: {
					code: typeof details === "object" && details !== null && "code" in details && details.code === "SLUG_CONFLICT" ? "SLUG_CONFLICT" : "VALIDATION_ERROR",
					message: error.message
				}
			};
		}
		const message = error instanceof Error ? error.message.toLowerCase() : "";
		if ((message.includes("unique constraint failed") || message.includes("duplicate key")) && message.includes("slug")) return {
			success: false,
			error: {
				code: "SLUG_CONFLICT",
				message: `The staged slug is already used by another entry in collection '${collection}'`
			}
		};
		console.error("Content publish error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_PUBLISH_ERROR",
				message: "Failed to publish content"
			}
		};
	}
}
/**
* Unpublish content (revert to draft).
*
* Wrapped in a transaction — unpublish may create a draft revision
* from the live version then update the status, which is multi-step.
*/
async function handleContentUnpublish(db, collection, id, options = {}) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveId(repo, collection, id) ?? id;
			const { supportsRevisions } = await getCollectionPublishConfig(trx, collection);
			return repo.unpublish(collection, resolvedId, expectedRevision, supportsRevisions);
		});
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: error.message
			}
		};
		console.error("Content unpublish error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_UNPUBLISH_ERROR",
				message: "Failed to unpublish content"
			}
		};
	}
}
/**
* Count scheduled content items
*/
async function handleContentCountScheduled(db, collection) {
	try {
		return {
			success: true,
			data: { count: await new ContentRepository(db).countScheduled(collection) }
		};
	} catch (error) {
		console.error("Content count scheduled error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_COUNT_ERROR",
				message: "Failed to count scheduled content"
			}
		};
	}
}
/**
* Discard draft changes (revert to live version)
*/
async function handleContentDiscardDraft(db, collection, id, options = {}) {
	try {
		const expectedRevision = decodeRevisionPrecondition(options._rev);
		const item = await withTransaction(db, async (trx) => {
			const repo = new ContentRepository(trx);
			const resolvedId = await resolveId(repo, collection, id) ?? id;
			return repo.discardDraft(collection, resolvedId, expectedRevision);
		});
		await hydrateSeo(db, collection, item, await collectionHasSeo(db, collection));
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		if (error instanceof EmDashValidationError) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: error.message
			}
		};
		console.error("Content discard draft error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_DISCARD_DRAFT_ERROR",
				message: "Failed to discard draft"
			}
		};
	}
}
/**
* Compare live and draft revisions
*/
async function handleContentCompare(db, collection, id) {
	try {
		const entry = await new ContentRepository(db).findByIdOrSlug(collection, id);
		if (!entry) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		const revisionRepo = new RevisionRepository(db);
		const live = entry.liveRevisionId ? await revisionRepo.findById(entry.liveRevisionId) : null;
		const draft = entry.draftRevisionId ? await revisionRepo.findById(entry.draftRevisionId) : null;
		const liveReferences = entry.translationGroup ? await liveReferenceSelection(db, collection, entry.translationGroup) : {};
		const withReferences = (revisionData, staged) => {
			if (!revisionData) return void 0;
			const selection = {
				...liveReferences,
				...staged
			};
			if (Object.keys(selection).length === 0) return revisionData;
			return {
				...revisionData,
				[STAGED_REFERENCES_KEY]: selection
			};
		};
		return {
			success: true,
			data: {
				hasChanges: entry.draftRevisionId !== null && entry.draftRevisionId !== entry.liveRevisionId,
				live: withReferences(live?.data, {}) ?? null,
				draft: withReferences(draft?.data, readStagedReferences(draft?.data) ?? {}) ?? null
			}
		};
	} catch (error) {
		console.error("Content compare error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_COMPARE_ERROR",
				message: "Failed to compare revisions"
			}
		};
	}
}
/**
* Get all translations for a content item.
* Returns the item's translation group members with locale and status info.
*/
async function handleContentTranslations(db, collection, id) {
	try {
		const repo = new ContentRepository(db);
		const item = await repo.findByIdOrSlug(collection, id);
		if (!item) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${id}`
			}
		};
		if (!item.translationGroup) return {
			success: true,
			data: {
				translationGroup: item.id,
				translations: [{
					id: item.id,
					locale: item.locale,
					slug: item.slug,
					status: item.status,
					updatedAt: item.updatedAt
				}]
			}
		};
		const translations = await repo.findTranslations(collection, item.translationGroup);
		return {
			success: true,
			data: {
				translationGroup: item.translationGroup,
				translations: translations.map((t) => ({
					id: t.id,
					locale: t.locale,
					slug: t.slug,
					status: t.status,
					updatedAt: t.updatedAt
				}))
			}
		};
	} catch (error) {
		if (error instanceof Error) console.error("Content translations error:", error);
		return {
			success: false,
			error: {
				code: "CONTENT_TRANSLATIONS_ERROR",
				message: "Failed to get translations"
			}
		};
	}
}
/**
* Resolve a `{ taxonomyName: [slug, ...] }` map to term IDs and replace the
* entry's assignments for each named taxonomy.
*
* Shared by handleContentCreate and handleContentUpdate so both MCP entry
* points behave identically. Slug resolution is scoped to `locale`; passing
* `undefined` lets `findBySlug` fall back to its default (lowest locale code)
* so callers on single-locale sites don't need to know the site's default.
*
* Throws EmDashValidationError on unknown slug or wrong shape; the calling
* handler translates that into a VALIDATION_ERROR response.
*/
async function assignTaxonomies(trx, collection, entryId, locale, taxonomies) {
	const taxRepo = new TaxonomyRepository(trx);
	let anyChange = false;
	for (const [taxonomyName, slugs] of Object.entries(taxonomies)) {
		if (!Array.isArray(slugs)) throw new EmDashValidationError(`taxonomies.${taxonomyName} must be an array of term slugs`);
		const termIds = [];
		for (const slug of slugs) {
			if (typeof slug !== "string" || slug.length === 0) throw new EmDashValidationError(`taxonomies.${taxonomyName} contains a non-string or empty slug`);
			const term = await taxRepo.findBySlug(taxonomyName, slug, locale);
			if (!term) throw new EmDashValidationError(`Unknown taxonomy term: ${taxonomyName}='${slug}'${locale ? ` (locale '${locale}')` : ""}`);
			termIds.push(term.id);
		}
		await taxRepo.setTermsForEntry(collection, entryId, taxonomyName, termIds);
		anyChange = true;
	}
	if (anyChange) invalidateTaxonomyAssignmentsObjectCache();
}
/** Pattern to add spaces before capital letters */
var CAMEL_CASE_PATTERN = /([A-Z])/g;
var FIRST_CHAR_PATTERN = /^./;
/**
* Map schema field types to editor field kinds.
*/
/** Field types that can be surfaced as list columns in the admin. */
var LIST_COLUMN_FIELD_TYPES = /* @__PURE__ */ new Set([
	"string",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect"
]);
var FIELD_TYPE_TO_KIND = {
	string: "string",
	slug: "string",
	url: "url",
	text: "richText",
	number: "number",
	integer: "number",
	boolean: "boolean",
	datetime: "datetime",
	select: "select",
	multiSelect: "multiSelect",
	portableText: "portableText",
	image: "image",
	file: "file",
	reference: "reference",
	json: "json",
	repeater: "repeater",
	blocks: "blocks"
};
/**
* The manifest hash is part of the co-editing fingerprint, so a change to it sends every
* open editing session back to rejoin. Descriptions don't affect editing, so they stay out.
*/
function collectionsForHash(collections) {
	return Object.fromEntries(Object.entries(collections).map(([slug, { description: _description, ...collection }]) => [slug, collection]));
}
/**
* Build collection descriptors from build-time config plus live database rows.
*
* Config collections are added first and win on slug conflicts. Runtime/manual
* collections have no Zod schema to inspect, so their field descriptors are
* synthesized from `_emdash_fields`.
*/
async function buildManifestCollections(collections, db) {
	const manifestCollections = {};
	for (const [name, definition] of Object.entries(collections)) {
		const fields = extractFieldDescriptors(definition.schema);
		manifestCollections[name] = {
			label: definition.admin.label,
			labelSingular: definition.admin.labelSingular || definition.admin.label,
			supports: definition.admin.supports || [],
			hasSeo: (definition.admin.supports || []).includes("seo"),
			routable: definition.admin.routable ?? true,
			fields
		};
	}
	if (!db) return manifestCollections;
	try {
		const storedCollections = await new SchemaRegistry(db).listCollectionsWithFields();
		const dbCollections = await Promise.all(storedCollections.map((collection) => expandCollectionBlockFields(db, collection)));
		const cardinality = await relationCardinality(db, dbCollections);
		for (const collection of dbCollections) {
			if (manifestCollections[collection.slug]) continue;
			const fields = {};
			for (const field of collection.fields) fields[field.slug] = dbFieldDescriptor(field, cardinality);
			const configuredListColumns = collection.admin?.listColumns ?? [];
			const fieldTypes = new Map(collection.fields.map((field) => [field.slug, field.type]));
			const listColumns = [];
			for (const slug of configuredListColumns) {
				if (listColumns.includes(slug)) continue;
				const fieldType = fieldTypes.get(slug);
				if (!fieldType || !LIST_COLUMN_FIELD_TYPES.has(fieldType)) {
					console.warn(`EmDash: Ignoring unsupported or unknown list column "${slug}" in collection "${collection.slug}".`);
					continue;
				}
				if (listColumns.length >= 4) {
					console.warn(`EmDash: Collection "${collection.slug}" declares more than 4 list columns; extra columns are ignored.`);
					break;
				}
				listColumns.push(slug);
			}
			manifestCollections[collection.slug] = {
				label: collection.label,
				labelSingular: collection.labelSingular || collection.label,
				supports: collection.supports || [],
				hasSeo: collection.hasSeo,
				urlPattern: collection.urlPattern,
				routable: collection.routable !== false,
				titleField: collection.titleField,
				dateField: collection.dateField,
				...collection.description ? { description: collection.description } : {},
				...collection.hidden ? { hidden: true } : {},
				...collection.icon ? { icon: collection.icon } : {},
				...collection.group ? { group: collection.group } : {},
				...collection.admin?.quickCreate === false ? { quickCreate: false } : {},
				listColumns: listColumns.length > 0 ? listColumns : void 0,
				fields
			};
		}
	} catch (error) {
		console.debug("EmDash: Could not load database collections for manifest:", error);
	}
	return manifestCollections;
}
/**
* Extract field descriptors from Zod schema
* Note: This is a simplified implementation that handles common types
*/
function extractFieldDescriptors(schema) {
	const fields = {};
	const shape = typeof schema._def?.shape === "function" ? schema._def.shape() : schema.shape || {};
	for (const [name, fieldSchema] of Object.entries(shape)) fields[name] = extractFieldType(name, fieldSchema);
	return fields;
}
/**
* Extract field type from Zod schema
*/
/** Type guard: check if a value is a non-null object */
function isObject(value) {
	return typeof value === "object" && value !== null;
}
function extractFieldType(name, schema) {
	if (!isObject(schema)) return {
		kind: "string",
		label: formatLabel(name)
	};
	if (schema.isPortableText) return {
		kind: "portableText",
		label: formatLabel(name)
	};
	if (schema.isImage) return {
		kind: "image",
		label: formatLabel(name)
	};
	if (schema.isReference) return {
		kind: "reference",
		label: formatLabel(name)
	};
	const def = isObject(schema._def) ? schema._def : void 0;
	switch (typeof def?.typeName === "string" ? def.typeName : void 0) {
		case "ZodString": return {
			kind: "string",
			label: formatLabel(name)
		};
		case "ZodNumber": return {
			kind: "number",
			label: formatLabel(name)
		};
		case "ZodBoolean": return {
			kind: "boolean",
			label: formatLabel(name)
		};
		case "ZodDate": return {
			kind: "datetime",
			label: formatLabel(name)
		};
		case "ZodEnum": {
			const values = Array.isArray(def?.values) ? def.values : [];
			return {
				kind: "select",
				label: formatLabel(name),
				options: values.filter((v) => typeof v === "string").map((v) => ({
					value: v,
					label: v.charAt(0).toUpperCase() + v.slice(1)
				}))
			};
		}
		case "ZodArray": return {
			kind: "array",
			label: formatLabel(name)
		};
		case "ZodObject": return {
			kind: "object",
			label: formatLabel(name)
		};
		case "ZodOptional":
		case "ZodDefault":
			if (def?.innerType) return extractFieldType(name, def.innerType);
			return {
				kind: "string",
				label: formatLabel(name)
			};
		default: return {
			kind: "string",
			label: formatLabel(name)
		};
	}
}
/**
* The limits of every relation a bound reference field names, by relation slug.
*
* Empty when nothing is bound, so a site with no reference fields never issues
* the query, and empty before migration 086 has created the table.
*/
async function relationCardinality(db, collections) {
	if (!collections.some((collection) => collection.fields.some(isStoragelessField))) return /* @__PURE__ */ new Map();
	try {
		const rows = await db.selectFrom("_emdash_relations").select([
			"slug",
			"max_children_per_parent",
			"max_parents_per_child"
		]).execute();
		return new Map(rows.map((row) => [row.slug, {
			maxChildrenPerParent: row.max_children_per_parent,
			maxParentsPerChild: row.max_parents_per_child
		}]));
	} catch (error) {
		if (isMissingTableError(error)) return /* @__PURE__ */ new Map();
		throw error;
	}
}
/**
* Whether the editor may select more than one entry for a bound reference
* field: the question the relation answers, from the end the field views.
*
* `validation.multiple` on the field row is a create-time input — it is what
* set the relation's limit — and the relation is what the write path enforces.
* Reading the field back would let the two disagree, which is what happens when
* a later edit rewrites the row's validation without it.
*/
function boundReferenceIsMultiple(validation, cardinality) {
	return (validation.relationSide === "child" ? cardinality.maxParentsPerChild : cardinality.maxChildrenPerParent) !== 1;
}
function dbFieldDescriptor(field, cardinality) {
	const entry = {
		kind: field.unsupportedType ? "unsupported" : FIELD_TYPE_TO_KIND[field.type],
		label: field.label,
		required: field.required,
		translatable: field.translatable,
		id: field.id
	};
	if (field.unsupportedType) entry.unsupportedType = field.unsupportedType;
	else entry.type = field.type;
	if (field.type === "integer") entry.integer = true;
	if (field.blockTypes) entry.blockTypes = field.blockTypes;
	if (field.blockTypeFingerprint) entry.blockTypeFingerprint = field.blockTypeFingerprint;
	if (field.widget) entry.widget = field.widget;
	if (field.options) entry.options = field.options;
	if (field.validation?.options) entry.options = field.validation.options.map((value) => ({
		value,
		label: value.charAt(0).toUpperCase() + value.slice(1)
	}));
	if (field.validation) {
		const validation = { ...field.validation };
		if (isStoragelessField(field) && field.validation.relation) {
			const limits = cardinality.get(field.validation.relation);
			if (limits) validation.multiple = boundReferenceIsMultiple(field.validation, limits);
		}
		entry.validation = validation;
	}
	if (field.defaultValue !== void 0 && !isStoragelessField(field)) entry.defaultValue = field.defaultValue;
	return entry;
}
/**
* Format field name as label
*/
function formatLabel(name) {
	return name.replace(CAMEL_CASE_PATTERN, " $1").replace(FIRST_CHAR_PATTERN, (str) => str.toUpperCase()).trim();
}
/**
* List revisions for a content entry
*/
async function handleRevisionList(db, collection, entryId, params = {}) {
	try {
		const contentRepo = new ContentRepository(db);
		const entry = await contentRepo.findByIdOrSlug(collection, entryId, params.locale) ?? await contentRepo.findByIdIncludingTrashed(collection, entryId).catch((error) => {
			if (isMissingTableError(error)) return null;
			throw error;
		});
		if (!entry) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Content item not found: ${entryId}`
			}
		};
		const repo = new RevisionRepository(db);
		const [items, total] = await Promise.all([repo.findByEntry(collection, entry.id, { limit: Math.max(1, Math.min(params.limit || 50, 100)) }), repo.countByEntry(collection, entry.id)]);
		return {
			success: true,
			data: {
				items,
				total
			}
		};
	} catch {
		return {
			success: false,
			error: {
				code: "REVISION_LIST_ERROR",
				message: "Failed to list revisions"
			}
		};
	}
}
/**
* Everyone who edited a content entry in the revisions newer than `since`, newest first and once
* each. With no `since`, everyone who edited it.
*/
async function handleRevisionEditors(db, collection, entryId, since) {
	try {
		return {
			success: true,
			data: { items: await new RevisionRepository(db).findEditorsSince(collection, entryId, since) }
		};
	} catch {
		return {
			success: false,
			error: {
				code: "REVISION_EDITORS_ERROR",
				message: "Failed to list revision editors"
			}
		};
	}
}
/**
* Get a specific revision
*/
async function handleRevisionGet(db, revisionId) {
	try {
		const item = await new RevisionRepository(db).findById(revisionId);
		if (!item) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Revision not found: ${revisionId}`
			}
		};
		return {
			success: true,
			data: { item }
		};
	} catch {
		return {
			success: false,
			error: {
				code: "REVISION_GET_ERROR",
				message: "Failed to get revision"
			}
		};
	}
}
/**
* Restore a revision (updates content to this revision's data and creates new revision)
*/
async function handleRevisionRestore(db, revisionId, callerUserId) {
	try {
		const revision = await new RevisionRepository(db).findById(revisionId);
		if (!revision) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Revision not found: ${revisionId}`
			}
		};
		const stagedReferences = readStagedReferences(revision.data);
		if (stagedReferences) {
			const entry = await new ContentRepository(db).findById(revision.collection, revision.entryId);
			if (entry?.translationGroup) {
				const valid = await validateStagedReferences(db, revision.collection, stagedReferences, entry.translationGroup);
				if (!valid.success) return valid;
			}
		}
		const restoredData = { ...revision.data };
		delete restoredData[STAGED_REFERENCES_BASELINE_KEY];
		const { item, revisionId: queuedRevisionId } = await new ContentRepository(db).restoreRevision(revision.collection, revision.entryId, restoredData, callerUserId);
		if (stagedReferences && item.translationGroup) await applyStagedReferences(db, revision.collection, item.translationGroup, stagedReferences);
		const pruneRepo = new RevisionRepository(db);
		after(async () => {
			try {
				await pruneRepo.pruneQueuedEntry(revision.collection, revision.entryId, queuedRevisionId, 50);
			} catch (error) {
				console.error(`[revisions] Failed to prune revisions for ${revision.collection}/${revision.entryId}:`, error);
			}
		});
		return {
			success: true,
			data: {
				item,
				_rev: encodeRev(item)
			}
		};
	} catch (error) {
		if (error instanceof ContentMutationConflictError) return {
			success: false,
			error: {
				code: "CONFLICT",
				message: error.message
			}
		};
		return {
			success: false,
			error: {
				code: "REVISION_RESTORE_ERROR",
				message: "Failed to restore revision"
			}
		};
	}
}
/**
* One declaration per plugin hook. See `hook-contract.ts` for how the
* pipeline uses them.
*/
var anyValue = {};
/** Delivered as a copy, so a handler that changes it does not affect the host or other plugins. */
var copiedValue = { deliver: (value) => structuredClone(value) };
var actorFields = {
	id: anyValue,
	role: anyValue,
	source: anyValue
};
var bylineValue = { requires: "bylines:read" };
var entryFields = {
	id: anyValue,
	type: anyValue,
	slug: anyValue,
	status: anyValue,
	data: anyValue,
	authorId: anyValue,
	primaryBylineId: anyValue,
	byline: bylineValue,
	bylines: bylineValue,
	createdAt: anyValue,
	updatedAt: anyValue,
	publishedAt: anyValue,
	scheduledAt: anyValue,
	liveRevisionId: anyValue,
	draftRevisionId: anyValue,
	version: anyValue,
	locale: anyValue,
	translationGroup: anyValue,
	seo: anyValue,
	liveData: anyValue,
	references: anyValue
};
var contentRecord = custom();
var contentSaveDetails = {
	collection: field(string$1()),
	isNew: field(boolean()),
	id: field(string$1().optional()),
	actor: field(custom().optional(), { fields: actorFields }),
	locale: field(string$1().optional()),
	translationOf: field(string$1().optional()),
	editedBy: field(custom().optional())
};
var contentDeletePayload = {
	id: field(string$1()),
	collection: field(string$1()),
	permanent: field(boolean()),
	actor: field(custom().optional(), { fields: actorFields })
};
var contentStateChangePayload = {
	content: field(contentRecord, { fields: entryFields }),
	collection: field(string$1()),
	actor: field(custom().optional(), { fields: actorFields })
};
var contentActionOriginFields = {
	source: anyValue,
	pluginId: anyValue
};
var contentPolicyPayload = {
	...contentStateChangePayload,
	origin: field(custom(), { fields: contentActionOriginFields }),
	actor: field(custom().optional(), { fields: actorFields })
};
var contentPolicyDecision = object$1({
	cancel: literal(true),
	reason: string$1()
}).optional();
var mediaItemFields = {
	id: anyValue,
	filename: anyValue,
	mimeType: anyValue,
	size: anyValue,
	url: anyValue,
	createdAt: anyValue,
	width: anyValue,
	height: anyValue,
	alt: anyValue,
	caption: anyValue,
	focalX: anyValue,
	focalY: anyValue,
	blurhash: anyValue,
	dominantColor: anyValue,
	folderId: anyValue,
	status: anyValue
};
/**
* The host's media URL can name the storage key, which serves the file
* without authentication. Plugins that cannot read media bytes receive the
* asset route URL that `ctx.media.get()` returns instead.
*/
function withoutStorageKeyUrl(value, capabilities) {
	if (capabilities.has("media:bytes:read")) return value;
	if (typeof value !== "object" || value === null) return value;
	const id = "id" in value ? value.id : void 0;
	const filename = "filename" in value ? value.filename : void 0;
	if (typeof id !== "string" || typeof filename !== "string") return {
		...value,
		url: ""
	};
	return {
		...value,
		url: mediaAssetUrl({
			id,
			filename
		})
	};
}
var emailMessageFields = {
	to: anyValue,
	cc: copiedValue,
	replyTo: anyValue,
	subject: anyValue,
	text: anyValue,
	html: anyValue
};
var emailPayload = {
	message: field(custom(), { fields: emailMessageFields }),
	source: field(string$1())
};
var emailMessage = object$1({
	to: string$1(),
	cc: array(string$1()).optional(),
	replyTo: string$1().optional(),
	subject: string$1(),
	text: string$1(),
	html: string$1().optional()
});
var person = { requires: "users:read" };
var commentSubmissionFields = {
	collection: anyValue,
	contentId: anyValue,
	parentId: anyValue,
	authorName: person,
	authorEmail: person,
	authorUserId: person,
	body: anyValue,
	ipHash: person,
	userAgent: person
};
var storedCommentFields = {
	id: anyValue,
	collection: anyValue,
	contentId: anyValue,
	parentId: anyValue,
	authorName: person,
	authorEmail: person,
	authorUserId: person,
	body: anyValue,
	status: anyValue,
	moderationMetadata: anyValue,
	createdAt: anyValue,
	updatedAt: anyValue
};
var collectionCommentSettingsFields = {
	commentsEnabled: anyValue,
	commentsModeration: anyValue,
	commentsClosedAfterDays: anyValue,
	commentsAutoApproveUsers: anyValue
};
var commentMetadata = field(custom());
var bylineInfoFields = {
	id: anyValue,
	slug: anyValue,
	displayName: anyValue,
	bio: anyValue,
	websiteUrl: anyValue,
	avatarMediaId: anyValue,
	locale: anyValue,
	translationGroup: anyValue
};
/** Query parameters the host defines for its own credentials. */
var HOST_CREDENTIAL_QUERY_PARAMS = /* @__PURE__ */ new Set(["_preview"]);
function decodeQueryName(raw) {
	try {
		return decodeURIComponent(raw.replaceAll("+", " "));
	} catch {
		return raw;
	}
}
/**
* The URL with the value of every host credential parameter removed. The
* parameter keeps its name, so `searchParams.has()` answers as before.
*/
function withoutHostCredentials(value) {
	if (typeof value !== "string") return value;
	const queryStart = value.indexOf("?");
	if (queryStart === -1) return value;
	const hashStart = value.indexOf("#", queryStart);
	const queryEnd = hashStart === -1 ? value.length : hashStart;
	let changed = false;
	const parts = value.slice(queryStart + 1, queryEnd).split("&").map((part) => {
		const separator = part.indexOf("=");
		if (separator === -1 || separator === part.length - 1) return part;
		const rawName = part.slice(0, separator);
		if (!HOST_CREDENTIAL_QUERY_PARAMS.has(decodeQueryName(rawName))) return part;
		changed = true;
		return `${rawName}=`;
	});
	if (!changed) return value;
	return `${value.slice(0, queryStart + 1)}${parts.join("&")}${value.slice(queryEnd)}`;
}
function isPreviewRender() {
	return getRequestContext()?.preview !== void 0;
}
var pageContextFields = {
	url: { deliver: withoutHostCredentials },
	path: anyValue,
	locale: anyValue,
	kind: anyValue,
	pageType: anyValue,
	title: anyValue,
	pageTitle: anyValue,
	description: anyValue,
	canonical: anyValue,
	image: anyValue,
	content: { fields: {
		collection: anyValue,
		id: anyValue,
		slug: anyValue
	} },
	seo: copiedValue,
	articleMeta: copiedValue,
	siteName: anyValue,
	breadcrumbs: copiedValue,
	siteUrl: anyValue,
	preview: { compute: isPreviewRender }
};
var pagePayload = { page: field(custom(), { fields: pageContextFields }) };
var optionalKey = string$1().optional();
var pageMetadataContribution = discriminatedUnion("kind", [
	object$1({
		kind: literal("meta"),
		name: string$1(),
		content: string$1(),
		key: optionalKey
	}),
	object$1({
		kind: literal("property"),
		property: string$1(),
		content: string$1(),
		key: optionalKey
	}),
	object$1({
		kind: literal("link"),
		rel: _enum([
			"canonical",
			"alternate",
			"author",
			"license",
			"nlweb",
			"site.standard.document"
		]),
		href: string$1(),
		hreflang: string$1().optional(),
		key: optionalKey
	}),
	object$1({
		kind: literal("jsonld"),
		id: string$1().optional(),
		graph: union([record$1(string$1(), unknown$1()), array(record$1(string$1(), unknown$1()))])
	})
]);
var placement = _enum([
	"head",
	"body:start",
	"body:end"
]);
var fragmentAttributes = record$1(string$1(), string$1()).optional();
var pageFragmentContribution = discriminatedUnion("kind", [
	object$1({
		kind: literal("external-script"),
		placement,
		src: string$1(),
		async: boolean().optional(),
		defer: boolean().optional(),
		attributes: fragmentAttributes,
		key: optionalKey
	}),
	object$1({
		kind: literal("inline-script"),
		placement,
		code: string$1(),
		attributes: fragmentAttributes,
		key: optionalKey
	}),
	object$1({
		kind: literal("html"),
		placement,
		html: string$1(),
		key: optionalKey
	})
]);
var pluginInstall = definePluginHook({
	name: "plugin:install",
	register: null,
	payload: {},
	result: null
});
var pluginActivate = definePluginHook({
	name: "plugin:activate",
	register: null,
	payload: {},
	result: null
});
var pluginDeactivate = definePluginHook({
	name: "plugin:deactivate",
	register: null,
	payload: {},
	result: null
});
var pluginUninstall = definePluginHook({
	name: "plugin:uninstall",
	register: null,
	payload: { deleteData: field(boolean()) },
	result: null
});
var contentBeforeSave = definePluginHook({
	name: "content:beforeSave",
	register: "content:write",
	payload: {
		content: field(contentRecord),
		...contentSaveDetails
	},
	result: record$1(string$1(), unknown$1()).nullish()
});
var contentAfterSave = definePluginHook({
	name: "content:afterSave",
	register: "content:read",
	payload: {
		content: field(contentRecord, { fields: entryFields }),
		...contentSaveDetails
	},
	result: null
});
var contentBeforeDelete = definePluginHook({
	name: "content:beforeDelete",
	register: "content:read",
	payload: contentDeletePayload,
	result: boolean().nullish(),
	invalidResult: "ignore"
});
var contentAfterDelete = definePluginHook({
	name: "content:afterDelete",
	register: "content:read",
	payload: contentDeletePayload,
	result: null
});
var contentBeforePublish = definePluginHook({
	name: "content:beforePublish",
	register: "hooks.content-policy:register",
	payload: contentPolicyPayload,
	result: contentPolicyDecision
});
var contentBeforeSchedule = definePluginHook({
	name: "content:beforeSchedule",
	register: "hooks.content-policy:register",
	payload: {
		...contentPolicyPayload,
		scheduledAt: field(string$1())
	},
	result: contentPolicyDecision
});
var contentBeforeUnpublish = definePluginHook({
	name: "content:beforeUnpublish",
	register: "hooks.content-policy:register",
	payload: contentPolicyPayload,
	result: contentPolicyDecision
});
var contentAfterPublish = definePluginHook({
	name: "content:afterPublish",
	register: "content:read",
	payload: contentStateChangePayload,
	result: null
});
var contentAfterUnpublish = definePluginHook({
	name: "content:afterUnpublish",
	register: "content:read",
	payload: contentStateChangePayload,
	result: null
});
var contentAfterRestore = definePluginHook({
	name: "content:afterRestore",
	register: "content:read",
	payload: contentStateChangePayload,
	result: null
});
var contentAfterSchedule = definePluginHook({
	name: "content:afterSchedule",
	register: "content:read",
	payload: contentStateChangePayload,
	result: null
});
var contentAfterUnschedule = definePluginHook({
	name: "content:afterUnschedule",
	register: "content:read",
	payload: contentStateChangePayload,
	result: null
});
var uploadFileFields = {
	name: anyValue,
	type: anyValue,
	size: anyValue
};
var mediaBeforeUpload = definePluginHook({
	name: "media:beforeUpload",
	register: "media:write",
	payload: { file: field(custom(), { fields: uploadFileFields }) },
	result: object$1({
		name: string$1(),
		type: string$1(),
		size: number$1()
	}).nullish()
});
var mediaAfterUpload = definePluginHook({
	name: "media:afterUpload",
	register: "media:read",
	payload: {
		media: field(custom(), {
			fields: mediaItemFields,
			deliver: withoutStorageKeyUrl
		}),
		actor: field(custom().optional(), { fields: actorFields })
	},
	result: null
});
var cron = definePluginHook({
	name: "cron",
	register: null,
	payload: {
		name: field(string$1()),
		data: field(custom().optional()),
		scheduledAt: field(string$1())
	},
	result: null
});
var emailBeforeSend = definePluginHook({
	name: "email:beforeSend",
	register: "hooks.email-events:register",
	payload: emailPayload,
	result: union([literal(false), emailMessage]).nullish(),
	invalidResult: "ignore"
});
var emailDeliver = definePluginHook({
	name: "email:deliver",
	register: "hooks.email-transport:register",
	payload: emailPayload,
	result: null
});
var emailAfterSend = definePluginHook({
	name: "email:afterSend",
	register: "hooks.email-events:register",
	payload: emailPayload,
	result: null
});
var commentBeforeCreate = definePluginHook({
	name: "comment:beforeCreate",
	register: "users:read",
	payload: {
		comment: field(custom(), { fields: commentSubmissionFields }),
		metadata: commentMetadata
	},
	result: union([literal(false), object$1({
		comment: object$1({
			collection: unknown$1(),
			contentId: unknown$1(),
			parentId: unknown$1(),
			authorName: string$1(),
			authorEmail: string$1(),
			authorUserId: unknown$1(),
			body: string$1(),
			ipHash: unknown$1(),
			userAgent: unknown$1()
		}).partial().optional(),
		metadata: record$1(string$1(), unknown$1()).optional()
	})]).nullish(),
	invalidResult: "ignore"
});
var commentModerate = definePluginHook({
	name: "comment:moderate",
	register: "users:read",
	payload: {
		comment: field(custom(), { fields: commentSubmissionFields }),
		metadata: commentMetadata,
		collectionSettings: field(custom(), { fields: collectionCommentSettingsFields }),
		priorApprovedCount: field(number$1())
	},
	result: object$1({
		status: _enum([
			"approved",
			"pending",
			"spam"
		]),
		reason: string$1().optional()
	})
});
var commentAfterCreate = definePluginHook({
	name: "comment:afterCreate",
	register: "users:read",
	payload: {
		comment: field(custom(), { fields: storedCommentFields }),
		metadata: commentMetadata,
		content: field(custom(), { fields: {
			id: anyValue,
			collection: anyValue,
			slug: anyValue,
			title: anyValue
		} }),
		contentAuthor: field(custom().optional(), { fields: {
			id: person,
			name: person,
			email: person
		} })
	},
	result: null
});
var commentModerationOriginFields = {
	source: anyValue,
	userId: person,
	pluginId: anyValue
};
var HOOK_DECLARATIONS = {
	"plugin:install": pluginInstall,
	"plugin:activate": pluginActivate,
	"plugin:deactivate": pluginDeactivate,
	"plugin:uninstall": pluginUninstall,
	"content:beforeSave": contentBeforeSave,
	"content:afterSave": contentAfterSave,
	"content:beforeDelete": contentBeforeDelete,
	"content:afterDelete": contentAfterDelete,
	"content:beforePublish": contentBeforePublish,
	"content:beforeSchedule": contentBeforeSchedule,
	"content:beforeUnpublish": contentBeforeUnpublish,
	"content:afterPublish": contentAfterPublish,
	"content:afterUnpublish": contentAfterUnpublish,
	"content:afterRestore": contentAfterRestore,
	"content:afterSchedule": contentAfterSchedule,
	"content:afterUnschedule": contentAfterUnschedule,
	"media:beforeUpload": mediaBeforeUpload,
	"media:afterUpload": mediaAfterUpload,
	cron,
	"email:beforeSend": emailBeforeSend,
	"email:deliver": emailDeliver,
	"email:afterSend": emailAfterSend,
	"comment:beforeCreate": commentBeforeCreate,
	"comment:moderate": commentModerate,
	"comment:afterCreate": commentAfterCreate,
	"comment:afterModerate": definePluginHook({
		name: "comment:afterModerate",
		register: "users:read",
		payload: {
			comment: field(custom(), { fields: storedCommentFields }),
			previousStatus: field(string$1()),
			newStatus: field(string$1()),
			moderator: field(custom(), { fields: {
				id: person,
				name: person
			} }),
			origin: field(custom().optional(), { fields: commentModerationOriginFields })
		},
		result: null
	}),
	"byline:afterSave": definePluginHook({
		name: "byline:afterSave",
		register: "bylines:read",
		payload: {
			byline: field(custom(), { fields: bylineInfoFields }),
			isNew: field(boolean())
		},
		result: null
	}),
	"byline:afterDelete": definePluginHook({
		name: "byline:afterDelete",
		register: "bylines:read",
		payload: { byline: field(custom(), { fields: bylineInfoFields }) },
		result: null
	}),
	"page:metadata": definePluginHook({
		name: "page:metadata",
		register: null,
		payload: pagePayload,
		...contributionList(pageMetadataContribution)
	}),
	"page:fragments": definePluginHook({
		name: "page:fragments",
		register: "hooks.page-fragments:register",
		payload: pagePayload,
		...contributionList(pageFragmentContribution)
	})
};
/**
* Plugin Hooks System v2
*
* Uses the unified PluginContext for all hooks.
* Manages lifecycle hooks with:
* - Deterministic ordering via priority + dependencies
* - Timeout enforcement
* - Error isolation
* - Observability
*
*/
/**
* Apply a `content:beforeSave` result: the collection's field values and a
* `slug`. Properties the received content already carried pass through, so a
* handler can return the content it was given with changes. Without the
* collection's field list, only those properties and `slug` are applied.
*/
function applyBeforeSaveResult(pluginId, current, result, fieldSlugs) {
	const content = {};
	const dropped = [];
	let slug;
	for (const [key, value] of Object.entries(result)) if (Object.hasOwn(current, key) && current[key] === value) content[key] = value;
	else if (key === "slug" && typeof value === "string") slug = value;
	else if (Object.hasOwn(current, key) || fieldSlugs?.has(key)) content[key] = value;
	else dropped.push(key);
	warnDroppedResultProperties("content:beforeSave", pluginId, dropped);
	return slug === void 0 ? { content } : {
		content,
		slug
	};
}
/** A host-enforced hook deadline, distinct from an error thrown by plugin code. */
var HookTimeoutError = class extends Error {
	constructor(timeout) {
		super(`Hook timeout after ${timeout}ms`);
	}
};
var CONTENT_SAVE_HOOK_CONTEXT_KEY = Symbol.for("emdash:content-save-hook-context");
var contentSaveHookContext = globalThis[CONTENT_SAVE_HOOK_CONTEXT_KEY] ?? new AsyncLocalStorage();
globalThis[CONTENT_SAVE_HOOK_CONTEXT_KEY] = contentSaveHookContext;
function getActiveContentSaveHookName() {
	return contentSaveHookContext.getStore();
}
function saveHookEvent(content, collection, isNew, actor, details, id) {
	const event = {
		content,
		collection,
		isNew
	};
	if (id !== void 0) event.id = id;
	if (actor !== void 0) event.actor = actor;
	if (details.locale !== void 0) event.locale = details.locale;
	if (details.translationOf !== void 0) event.translationOf = details.translationOf;
	if (details.editedBy !== void 0) event.editedBy = [...details.editedBy];
	return event;
}
/**
* Hook pipeline for executing hooks in order
*/
var HookPipeline = class {
	hooks = /* @__PURE__ */ new Map();
	pluginMap = /* @__PURE__ */ new Map();
	contextFactory = null;
	/** Stored so setContextFactory can merge incrementally. */
	contextFactoryOptions = {};
	/** Hook names where at least one handler declared exclusive: true */
	exclusiveHookNames = /* @__PURE__ */ new Set();
	/**
	* Selected provider plugin ID for each exclusive hook.
	* Set by the PluginManager after resolution.
	*/
	exclusiveSelections = /* @__PURE__ */ new Map();
	constructor(plugins, factoryOptions) {
		if (factoryOptions) {
			this.contextFactory = new PluginContextFactory(factoryOptions);
			this.contextFactoryOptions = { ...factoryOptions };
		}
		for (const plugin of plugins) this.pluginMap.set(plugin.id, plugin);
		this.registerPlugins(plugins);
	}
	/**
	* Set or update the context factory options.
	*
	* When called on a pipeline that already has a factory, the new options
	* are merged on top of the existing ones so that callers don't need to
	* repeat every field (e.g. adding `cronReschedule` without losing
	* `storage` / `getUploadUrl`).
	*/
	setContextFactory(options) {
		const merged = {
			...this.contextFactoryOptions,
			...options
		};
		this.contextFactory = new PluginContextFactory(merged);
		this.contextFactoryOptions = merged;
	}
	/**
	* Get context for a plugin
	*/
	getContext(pluginId) {
		const plugin = this.pluginMap.get(pluginId);
		if (!plugin) throw new Error(`Plugin "${pluginId}" not found`);
		if (!this.contextFactory) throw new Error("Context factory not initialized - call setContextFactory first");
		return this.contextFactory.createContext(plugin);
	}
	/**
	* Get typed hooks for a specific hook name.
	* The internal map stores ResolvedHook<unknown>, but we know each name
	* maps to a specific handler type via HookHandlerMap.
	*
	* Exclusive hooks that have a selected provider are filtered out — they
	* should only run via invokeExclusiveHook(), not in the regular pipeline.
	*/
	getTypedHooks(name) {
		const all = this.hooks.get(name) ?? [];
		if (this.exclusiveSelections.has(name)) return all.filter((h) => !h.exclusive);
		return all;
	}
	/**
	* Register all hooks from plugins, in declaration order.
	*/
	registerPlugins(plugins) {
		const names = Object.keys(HOOK_DECLARATIONS);
		for (const plugin of plugins) for (const name of names) this.registerPluginHook(plugin, name);
		for (const [hookName, hooks] of this.hooks) this.hooks.set(hookName, this.sortHooks(hooks));
	}
	/**
	* Register a single plugin's hook by name. A plugin without the hook's
	* declared registration capability has the hook skipped.
	*/
	registerPluginHook(plugin, name) {
		const hook = plugin.hooks[name];
		if (!hook) return;
		const declaration = HOOK_DECLARATIONS[name];
		const requiredCapability = declaration.register;
		if (requiredCapability && !plugin.capabilities.includes(requiredCapability)) {
			console.warn(`[hooks] Plugin "${plugin.id}" declares ${name} hook without ${requiredCapability} capability — skipping`);
			return;
		}
		if (hook.exclusive) this.exclusiveHookNames.add(name);
		this.registerHook(name, {
			...hook,
			project: compilePayloadProjection(declaration, plugin.capabilities)
		});
	}
	/**
	* Register a single hook
	*/
	registerHook(name, hook) {
		const existing = this.hooks.get(name) || [];
		existing.push(hook);
		this.hooks.set(name, existing);
	}
	/**
	* Sort hooks by priority and dependencies
	*/
	sortHooks(hooks) {
		const sorted = [];
		const remaining = [...hooks];
		while (remaining.length > 0) {
			const ready = remaining.filter((hook) => hook.dependencies.every((dep) => sorted.some((s) => s.pluginId === dep)));
			if (ready.length === 0) {
				const pluginIds = remaining.map((h) => h.pluginId).join(", ");
				console.warn(`[hooks] Hook dependency cycle or missing dependency detected among plugins: ${pluginIds}. Falling back to priority order.`);
				remaining.sort((a, b) => a.priority - b.priority);
				sorted.push(...remaining);
				break;
			}
			ready.sort((a, b) => a.priority - b.priority);
			const next = ready[0];
			sorted.push(next);
			remaining.splice(remaining.indexOf(next), 1);
		}
		return sorted;
	}
	/**
	* Execute a hook with timeout
	*/
	async executeWithTimeout(fn, timeout) {
		let timer;
		const timeoutPromise = new Promise((_, reject) => timer = setTimeout(() => reject(new HookTimeoutError(timeout)), timeout));
		try {
			return await Promise.race([fn(), timeoutPromise]);
		} finally {
			clearTimeout(timer);
		}
	}
	/** Parse a handler's return value with the result schema of hook `N`. */
	parseResult(name, pluginId, value) {
		return parseHookResult(HOOK_DECLARATIONS[name], pluginId, value);
	}
	/**
	* Run plugin:install hooks
	*/
	async runPluginInstall(pluginId) {
		return this.runLifecycleHook("plugin:install", pluginId);
	}
	/**
	* Run plugin:activate hooks
	*/
	async runPluginActivate(pluginId) {
		return this.runLifecycleHook("plugin:activate", pluginId);
	}
	/**
	* Run plugin:deactivate hooks
	*/
	async runPluginDeactivate(pluginId) {
		return this.runLifecycleHook("plugin:deactivate", pluginId);
	}
	/**
	* Run plugin:uninstall hooks
	*/
	async runPluginUninstall(pluginId, deleteData) {
		const hooks = this.getTypedHooks("plugin:uninstall");
		const results = [];
		const hook = hooks.find((h) => h.pluginId === pluginId);
		if (!hook) return results;
		const { handler } = hook;
		const event = hook.project({ deleteData });
		const ctx = this.getContext(pluginId);
		const start = Date.now();
		try {
			await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
			results.push({
				success: true,
				pluginId: hook.pluginId,
				duration: Date.now() - start
			});
		} catch (error) {
			results.push({
				success: false,
				error: error instanceof Error ? error : new Error(String(error)),
				pluginId: hook.pluginId,
				duration: Date.now() - start
			});
		}
		return results;
	}
	async runLifecycleHook(hookName, pluginId) {
		const hooks = this.getTypedHooks(hookName);
		const results = [];
		const hook = hooks.find((h) => h.pluginId === pluginId);
		if (!hook) return results;
		const { handler } = hook;
		const event = hook.project({});
		const ctx = this.getContext(pluginId);
		const start = Date.now();
		try {
			await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
			results.push({
				success: true,
				pluginId: hook.pluginId,
				duration: Date.now() - start
			});
		} catch (error) {
			results.push({
				success: false,
				error: error instanceof Error ? error : new Error(String(error)),
				pluginId: hook.pluginId,
				duration: Date.now() - start
			});
		}
		return results;
	}
	/**
	* Run content:beforeSave hooks
	* Returns modified content from the pipeline. `id` is the existing item's
	* ID when updating. `actor` is the authenticated user that triggered the
	* save, when one is available.
	*/
	async runContentBeforeSave(content, collection, isNew, id, actor, details = {}, fieldSlugs) {
		const hooks = this.getTypedHooks("content:beforeSave");
		const results = [];
		let currentContent = content;
		let slug;
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project(saveHookEvent(currentContent, collection, isNew, actor, details, id));
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				const value = await contentSaveHookContext.run("content:beforeSave", () => this.executeWithTimeout(() => handler(event, ctx), hook.timeout));
				const result = this.parseResult("content:beforeSave", hook.pluginId, value);
				if (result != null) {
					const applied = applyBeforeSaveResult(hook.pluginId, currentContent, result, fieldSlugs);
					currentContent = applied.content;
					if (applied.slug !== void 0) slug = applied.slug;
				}
				results.push({
					success: true,
					value: currentContent,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return slug === void 0 ? {
			content: currentContent,
			results
		} : {
			content: currentContent,
			slug,
			results
		};
	}
	/**
	* Run content:afterSave hooks
	*/
	async runContentAfterSave(content, collection, isNew, actor, excludePluginId, details = {}) {
		const hooks = this.getTypedHooks("content:afterSave");
		const results = [];
		for (const hook of hooks) {
			if (hook.pluginId === excludePluginId) continue;
			const { handler } = hook;
			const event = hook.project(saveHookEvent(content, collection, isNew, actor, details));
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				await contentSaveHookContext.run("content:afterSave", () => this.executeWithTimeout(() => handler(event, ctx), hook.timeout));
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return results;
	}
	/**
	* Run content:beforeDelete hooks
	* Returns whether deletion is allowed
	*/
	async runContentBeforeDelete(id, collection, actor) {
		const hooks = this.getTypedHooks("content:beforeDelete");
		const results = [];
		let allowed = true;
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				id,
				collection,
				permanent: false,
				...actor !== void 0 ? { actor: { ...actor } } : {}
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				const value = await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				const result = this.parseResult("content:beforeDelete", hook.pluginId, value);
				if (result === false) allowed = false;
				results.push({
					success: true,
					value: result !== false,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return {
			allowed,
			results
		};
	}
	/**
	* Run content:afterDelete hooks
	*/
	async runContentAfterDelete(id, collection, permanent, actor) {
		const hooks = this.getTypedHooks("content:afterDelete");
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				id,
				collection,
				permanent,
				...actor !== void 0 ? { actor: { ...actor } } : {}
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return results;
	}
	async runContentPolicy(name, event) {
		if (name === "content:beforeSchedule") {
			if (!("scheduledAt" in event)) throw new Error("content:beforeSchedule requires scheduledAt");
		}
		return this.runContentPolicyHooks(name, this.getTypedHooks(name), event);
	}
	async runContentPolicyHooks(name, hooks, event) {
		const results = [];
		for (const hook of hooks) {
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			const handler = hook.handler;
			const payload = hook.project(event);
			try {
				const value = await this.executeWithTimeout(() => handler(payload, ctx), hook.timeout);
				const decision = inspectContentPolicyDecision(this.parseResult(name, hook.pluginId, value));
				if (decision.kind === "invalid") throw new Error(`Plugin "${hook.pluginId}" returned an invalid ${name} decision`);
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (decision.kind === "cancel") return {
					cancellation: {
						pluginId: hook.pluginId,
						reason: decision.reason
					},
					results
				};
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
				console.error(`[content-policy] Plugin "${hook.pluginId}" failed ${name}; continuing by policy`);
			}
		}
		return { results };
	}
	/**
	* Run content state-change hooks that all share the same event shape.
	*/
	async runContentStateChangeHook(name, content, collection, actor) {
		const hooks = this.getTypedHooks(name);
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				content,
				collection,
				...actor !== void 0 ? { actor: { ...actor } } : {}
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return results;
	}
	/**
	* Run content:afterPublish hooks (fire-and-forget).
	*/
	async runContentAfterPublish(content, collection, actor) {
		return this.runContentStateChangeHook("content:afterPublish", content, collection, actor);
	}
	/**
	* Run content:afterUnpublish hooks (fire-and-forget).
	*/
	async runContentAfterUnpublish(content, collection, actor) {
		return this.runContentStateChangeHook("content:afterUnpublish", content, collection, actor);
	}
	/**
	* Run content:afterRestore hooks (fire-and-forget).
	*/
	async runContentAfterRestore(content, collection, actor) {
		return this.runContentStateChangeHook("content:afterRestore", content, collection, actor);
	}
	/**
	* Run content:afterSchedule hooks (fire-and-forget).
	*/
	async runContentAfterSchedule(content, collection, actor) {
		return this.runContentStateChangeHook("content:afterSchedule", content, collection, actor);
	}
	/**
	* Run content:afterUnschedule hooks (fire-and-forget).
	*/
	async runContentAfterUnschedule(content, collection, actor) {
		return this.runContentStateChangeHook("content:afterUnschedule", content, collection, actor);
	}
	/**
	* Run media:beforeUpload hooks
	*/
	async runMediaBeforeUpload(file) {
		const hooks = this.getTypedHooks("media:beforeUpload");
		const results = [];
		let currentFile = file;
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({ file: currentFile });
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				const value = await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				const result = this.parseResult("media:beforeUpload", hook.pluginId, value);
				if (result != null) currentFile = result;
				results.push({
					success: true,
					value: currentFile,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return {
			file: currentFile,
			results
		};
	}
	/**
	* Run media:afterUpload hooks
	*/
	async runMediaAfterUpload(media, actor) {
		const hooks = this.getTypedHooks("media:afterUpload");
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				media,
				...actor !== void 0 ? { actor: { ...actor } } : {}
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return results;
	}
	/**
	* Invoke the cron hook for a specific plugin.
	*
	* Unlike other hooks which broadcast to all plugins, the cron hook is
	* dispatched only to the target plugin — the one that owns the task.
	*/
	async invokeCronHook(pluginId, event) {
		const hook = this.getTypedHooks("cron").find((h) => h.pluginId === pluginId);
		if (!hook) return {
			success: false,
			error: /* @__PURE__ */ new Error(`Plugin "${pluginId}" has no cron hook registered`),
			pluginId,
			duration: 0
		};
		const { handler } = hook;
		const payload = hook.project(event);
		const ctx = this.getContext(pluginId);
		const start = Date.now();
		try {
			await this.executeWithTimeout(() => handler(payload, ctx), hook.timeout);
			return {
				success: true,
				pluginId,
				duration: Date.now() - start
			};
		} catch (error) {
			return {
				success: false,
				error: error instanceof Error ? error : new Error(String(error)),
				pluginId,
				duration: Date.now() - start
			};
		}
	}
	/**
	* Run email:beforeSend hooks (middleware pipeline).
	*
	* Each handler receives the message and returns a modified message or
	* `false` to cancel delivery. The pipeline chains message transformations —
	* each handler receives the output of the previous one.
	*/
	async runEmailBeforeSend(message, source) {
		const hooks = this.getTypedHooks("email:beforeSend");
		const results = [];
		let currentMessage = message;
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				message: currentMessage,
				source
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				const value = await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				const result = this.parseResult("email:beforeSend", hook.pluginId, value);
				if (result === false) {
					results.push({
						success: true,
						value: false,
						pluginId: hook.pluginId,
						duration: Date.now() - start
					});
					return {
						message: false,
						results
					};
				}
				if (result != null) currentMessage = result;
				results.push({
					success: true,
					value: currentMessage,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return {
			message: currentMessage,
			results
		};
	}
	/**
	* Run email:afterSend hooks (fire-and-forget).
	*
	* Errors are logged but don't propagate — they don't affect the caller.
	*/
	async runEmailAfterSend(message, source) {
		const hooks = this.getTypedHooks("email:afterSend");
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const event = hook.project({
				message,
				source
			});
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				await this.executeWithTimeout(() => handler(event, ctx), hook.timeout);
				results.push({
					success: true,
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			} catch (error) {
				console.error(`[email:afterSend] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
				results.push({
					success: false,
					error: error instanceof Error ? error : new Error(String(error)),
					pluginId: hook.pluginId,
					duration: Date.now() - start
				});
			}
		}
		return results;
	}
	/**
	* Run comment:beforeCreate hooks (middleware pipeline).
	*
	* Each handler receives the event and returns a modified event or
	* `false` to reject the comment. The pipeline chains transformations —
	* each handler receives the output of the previous one.
	*/
	async runCommentBeforeCreate(event) {
		const hooks = this.getTypedHooks("comment:beforeCreate");
		let currentEvent = event;
		for (const hook of hooks) {
			const { handler } = hook;
			const ctx = this.getContext(hook.pluginId);
			const start = Date.now();
			try {
				const input = hook.project(currentEvent);
				const value = await this.executeWithTimeout(() => handler(input, ctx), hook.timeout);
				const result = this.parseResult("comment:beforeCreate", hook.pluginId, value);
				if (result === false) return false;
				currentEvent = applyCommentBeforeCreateResult(currentEvent, result ?? input);
			} catch (error) {
				console.error(`[comment:beforeCreate] Plugin "${hook.pluginId}" error (${Date.now() - start}ms):`, error instanceof Error ? error.message : error);
				if (hook.errorPolicy === "abort") throw error;
			}
		}
		return currentEvent;
	}
	/**
	* Run comment:afterCreate hooks (fire-and-forget).
	*
	* Errors are logged but don't propagate — they don't affect the caller.
	*/
	async runCommentAfterCreate(event) {
		const hooks = this.getTypedHooks("comment:afterCreate");
		for (const hook of hooks) {
			const { handler } = hook;
			const ctx = this.getContext(hook.pluginId);
			try {
				const payload = hook.project(event);
				await this.executeWithTimeout(() => handler(payload, ctx), hook.timeout);
			} catch (error) {
				console.error(`[comment:afterCreate] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
			}
		}
	}
	/**
	* Run comment:afterModerate hooks (fire-and-forget).
	*
	* Errors are logged but don't propagate — they don't affect the caller.
	*/
	async runCommentAfterModerate(event) {
		const hooks = this.getTypedHooks("comment:afterModerate");
		for (const hook of hooks) {
			const { handler } = hook;
			const ctx = this.getContext(hook.pluginId);
			try {
				const payload = hook.project(event);
				await this.executeWithTimeout(() => handler(payload, ctx), hook.timeout);
			} catch (error) {
				console.error(`[comment:afterModerate] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
			}
		}
	}
	/** Run byline:afterSave hooks. Errors are logged and never propagate. */
	async runBylineAfterSave(byline, isNew) {
		const event = {
			byline: toBylineInfo(byline),
			isNew
		};
		for (const hook of this.getTypedHooks("byline:afterSave")) await this.runLoggedHook("byline:afterSave", hook, (ctx) => hook.handler(hook.project(event), ctx));
	}
	/** Run byline:afterDelete hooks. Errors are logged and never propagate. */
	async runBylineAfterDelete(byline) {
		const event = { byline: toBylineInfo(byline) };
		for (const hook of this.getTypedHooks("byline:afterDelete")) await this.runLoggedHook("byline:afterDelete", hook, (ctx) => hook.handler(hook.project(event), ctx));
	}
	async runLoggedHook(name, hook, run) {
		try {
			await this.executeWithTimeout(() => run(this.getContext(hook.pluginId)), hook.timeout);
		} catch (error) {
			console.error(`[${name}] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
		}
	}
	/**
	* Run page:metadata hooks. Each handler returns contributions that are
	* merged by the metadata collector. Errors are logged but don't propagate.
	*/
	async runPageMetadata(event) {
		const hooks = this.getTypedHooks("page:metadata");
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const ctx = this.getContext(hook.pluginId);
			try {
				const payload = hook.project(event);
				const value = await this.executeWithTimeout(() => Promise.resolve(handler(payload, ctx)), hook.timeout);
				const contributions = this.parseResult("page:metadata", hook.pluginId, value);
				if (contributions != null) results.push({
					pluginId: hook.pluginId,
					contributions
				});
			} catch (error) {
				console.error(`[page:metadata] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
			}
		}
		return results;
	}
	/**
	* Run page:fragments hooks. Only trusted plugins should be registered
	* for this hook. Errors are logged but don't propagate.
	*/
	async runPageFragments(event) {
		const hooks = this.getTypedHooks("page:fragments");
		const results = [];
		for (const hook of hooks) {
			const { handler } = hook;
			const ctx = this.getContext(hook.pluginId);
			try {
				const payload = hook.project(event);
				const value = await this.executeWithTimeout(() => Promise.resolve(handler(payload, ctx)), hook.timeout);
				const contributions = this.parseResult("page:fragments", hook.pluginId, value);
				if (contributions != null) results.push({
					pluginId: hook.pluginId,
					contributions
				});
			} catch (error) {
				console.error(`[page:fragments] Plugin "${hook.pluginId}" error:`, error instanceof Error ? error.message : error);
			}
		}
		return results;
	}
	/**
	* Check if any hooks are registered for a given name
	*/
	hasHooks(name) {
		const hooks = this.hooks.get(name);
		return hooks !== void 0 && hooks.length > 0;
	}
	/**
	* Get hook count for debugging
	*/
	getHookCount(name) {
		return this.hooks.get(name)?.length || 0;
	}
	/**
	* Get all registered hook names
	*/
	getRegisteredHooks() {
		return [...this.hooks.keys()];
	}
	/**
	* Returns hook names where at least one handler declared exclusive: true
	*/
	getRegisteredExclusiveHooks() {
		return [...this.exclusiveHookNames];
	}
	/**
	* Check if a hook is exclusive
	*/
	isExclusiveHook(name) {
		return this.exclusiveHookNames.has(name);
	}
	/**
	* Set the selected provider for an exclusive hook.
	* Called by PluginManager after resolution.
	*/
	setExclusiveSelection(hookName, pluginId) {
		this.exclusiveSelections.set(hookName, pluginId);
	}
	/**
	* Clear the selected provider for an exclusive hook.
	*/
	clearExclusiveSelection(hookName) {
		this.exclusiveSelections.delete(hookName);
	}
	/**
	* Get the selected provider for an exclusive hook (if any).
	*/
	getExclusiveSelection(hookName) {
		return this.exclusiveSelections.get(hookName);
	}
	/**
	* Get all plugins that registered a handler for a given exclusive hook.
	*/
	getExclusiveHookProviders(hookName) {
		return (this.hooks.get(hookName) ?? []).filter((h) => h.exclusive).map((h) => ({ pluginId: h.pluginId }));
	}
	/**
	* Get all plugins that registered a non-exclusive handler for a given
	* hook (e.g. `email:beforeSend`, `email:afterSend`), preserving priority
	* order. Partitions with `getExclusiveHookProviders()`, which returns
	* plugins whose registration is marked `exclusive: true`.
	*/
	getHookProviders(hookName) {
		return (this.hooks.get(hookName) ?? []).filter((h) => !h.exclusive).map((h) => ({ pluginId: h.pluginId }));
	}
	/**
	* Invoke an exclusive hook — dispatch only to the selected provider.
	* Returns null if no provider is selected or if the selected hook
	* is not found in the pipeline.
	*
	* This is a generic dispatch used by the email pipeline and other
	* exclusive hook consumers. The handler type is unknown — callers
	* must know the expected signature.
	*
	* Errors are isolated: a failing handler returns an error result
	* instead of propagating the exception to the caller.
	*/
	async invokeExclusiveHook(hookName, event) {
		const selectedPluginId = this.exclusiveSelections.get(hookName);
		if (!selectedPluginId) return null;
		const hook = (this.hooks.get(hookName) ?? []).find((h) => h.pluginId === selectedPluginId && h.exclusive);
		if (!hook) return null;
		const start = Date.now();
		try {
			const ctx = this.getContext(selectedPluginId);
			const handler = hook.handler;
			const payload = typeof event === "object" && event !== null ? hook.project(event) : event;
			const value = await this.executeWithTimeout(() => handler(payload, ctx), hook.timeout);
			const declaration = HOOK_DECLARATIONS[hookName];
			return {
				result: declaration.result ? parseHookResult(declaration, selectedPluginId, value) : value,
				pluginId: selectedPluginId,
				duration: Date.now() - start
			};
		} catch (error) {
			return {
				result: void 0,
				pluginId: selectedPluginId,
				error: error instanceof Error ? error : new Error(String(error)),
				duration: Date.now() - start
			};
		}
	}
};
/**
* Create a hook pipeline from plugins
*/
function createHookPipeline(plugins, factoryOptions) {
	return new HookPipeline(plugins, factoryOptions);
}
/** Options table key prefix for exclusive hook selections */
var EXCLUSIVE_HOOK_KEY_PREFIX = "emdash:exclusive_hook:";
/**
* Resolve exclusive hook selections.
*
* Shared algorithm used by both PluginManager and EmDashRuntime:
* 1. If a DB selection exists and that plugin is active → keep it.
* 2. If DB selection is stale (plugin inactive/gone) → clear it.
* 3. If no selection and only one active provider → auto-select it. Fallback
*    providers are not counted when another provider is active, so a single
*    plugin provider is selected over a built-in fallback. A fallback
*    selection is kept in memory only. Manual providers are never
*    auto-selected.
* 4. If preferred hints match an active provider → first match wins.
* 5. If multiple providers and no hint → leave unselected (admin must choose).
*/
async function resolveExclusiveHooks(opts) {
	const { pipeline, isActive, getOption, getOptions, setOption, deleteOption, preferredHints, fallbackProviders, manualProviders } = opts;
	const exclusiveHookNames = pipeline.getRegisteredExclusiveHooks();
	if (exclusiveHookNames.length === 0) return;
	let batchedSelections;
	if (getOptions) try {
		batchedSelections = await getOptions(exclusiveHookNames.map((hookName) => `${EXCLUSIVE_HOOK_KEY_PREFIX}${hookName}`));
	} catch {
		return;
	}
	for (const hookName of exclusiveHookNames) {
		const providers = pipeline.getExclusiveHookProviders(hookName);
		const activeProviderIds = new Set(providers.map((p) => p.pluginId).filter((id) => isActive(id)));
		const key = `${EXCLUSIVE_HOOK_KEY_PREFIX}${hookName}`;
		let currentSelection = null;
		if (batchedSelections) currentSelection = batchedSelections.get(key) ?? null;
		else try {
			currentSelection = await getOption(key);
		} catch {
			continue;
		}
		if (currentSelection && activeProviderIds.has(currentSelection)) {
			pipeline.setExclusiveSelection(hookName, currentSelection);
			continue;
		}
		if (currentSelection) try {
			await deleteOption(key);
		} catch {}
		const autoSelectable = [...activeProviderIds].filter((id) => !manualProviders?.has(id));
		let candidates = autoSelectable.length > 1 && fallbackProviders ? autoSelectable.filter((id) => !fallbackProviders.has(id)) : autoSelectable;
		if (candidates.length === 0 && fallbackProviders) {
			const firstFallback = [...fallbackProviders].find((id) => autoSelectable.includes(id));
			if (firstFallback) candidates = [firstFallback];
		}
		if (candidates.length === 1) {
			const [onlyProvider] = candidates;
			if (!fallbackProviders?.has(onlyProvider)) try {
				await setOption(key, onlyProvider);
			} catch {}
			pipeline.setExclusiveSelection(hookName, onlyProvider);
			continue;
		}
		if (preferredHints) {
			let found = false;
			for (const [pluginId, hooks] of preferredHints) if (hooks.includes(hookName) && activeProviderIds.has(pluginId) && !manualProviders?.has(pluginId)) {
				try {
					await setOption(key, pluginId);
				} catch {}
				pipeline.setExclusiveSelection(hookName, pluginId);
				found = true;
				break;
			}
			if (found) continue;
		}
		pipeline.clearExclusiveSelection(hookName);
	}
}
/**
* Thrown by a `content:beforeSave` hook to reject a save with a message
* that is safe to show to the editor. The runtime converts it into a
* structured `SAVE_REJECTED` API error; any other exception thrown by the
* hook cancels the save with a generic error that hides the exception
* message.
*/
var ContentSaveRejectedError = class extends Error {
	name = "ContentSaveRejectedError";
};
/**
* Matches by name as well as by prototype: bundlers can duplicate this
* module across SSR chunks, and an `instanceof` against the wrong copy of
* the class would misreport a rejection as a plugin crash.
*/
function isContentSaveRejection(error) {
	if (error instanceof ContentSaveRejectedError) return true;
	return error instanceof Error && error.name === "ContentSaveRejectedError";
}
function isRecord$3(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/** Validate and normalize an untrusted value returned across the sandbox boundary. */
function inspectSandboxHookResult(value) {
	if (!isRecord$3(value) || !Object.hasOwn(value, "__emdashSandboxHookResult")) return { kind: "value" };
	if (value.__emdashSandboxHookResult !== true || value.version !== 1 || !isRecord$3(value.error) || value.error.code !== "SAVE_REJECTED" || typeof value.error.reason !== "string") return { kind: "malformed" };
	const reason = value.error.reason.trim();
	if (reason.length === 0 || reason.length > 500) return { kind: "malformed" };
	return {
		kind: "error",
		error: {
			code: "SAVE_REJECTED",
			reason
		}
	};
}
// node_modules/@emdash-cms/internal-utils/dist/portable-text-marks.mjs
var SUPPORTED_PORTABLE_TEXT_DECORATORS = /* @__PURE__ */ new Set([
	"strong",
	"em",
	"underline",
	"strike-through",
	"subscript",
	"superscript",
	"code"
]);
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function collectPortableTextMarks(value, inheritedMarkDefs, unsupported) {
	if (Array.isArray(value)) {
		for (const item of value) collectPortableTextMarks(item, inheritedMarkDefs, unsupported);
		return;
	}
	if (!isRecord$1(value)) return;
	let markDefs = inheritedMarkDefs;
	if (Array.isArray(value.markDefs)) {
		const localMarkDefs = new Map(inheritedMarkDefs);
		for (const markDef of value.markDefs) if (isRecord$1(markDef) && typeof markDef._key === "string") localMarkDefs.set(markDef._key, markDef);
		markDefs = localMarkDefs;
	}
	if (value._type === "span" && Array.isArray(value.marks)) for (const mark of value.marks) {
		if (typeof mark !== "string" || SUPPORTED_PORTABLE_TEXT_DECORATORS.has(mark)) continue;
		const markDef = markDefs.get(mark);
		if (markDef?._type === "link") continue;
		unsupported.add(typeof markDef?._type === "string" ? markDef._type : mark);
	}
	for (const [key, child] of Object.entries(value)) if (key !== "markDefs") collectPortableTextMarks(child, markDefs, unsupported);
}
function findUnsupportedPortableTextMarks(blocks) {
	const unsupported = /* @__PURE__ */ new Set();
	for (const block of blocks) if (isRecord$1(block) && (block._type === "block" || block._type === "table")) collectPortableTextMarks(block, /* @__PURE__ */ new Map(), unsupported);
	return [...unsupported].toSorted();
}
// node_modules/emdash/dist/menus/index.mjs
/** Per isolate: the namespaces each resolved menu was last cached under. */
var LAST_RESOLVED_NAMESPACES_KEY = Symbol.for("emdash:menu-resolved-namespaces");
var lastResolvedNamespaces = globalThis[LAST_RESOLVED_NAMESPACES_KEY] ?? (() => {
	const map = /* @__PURE__ */ new Map();
	globalThis[LAST_RESOLVED_NAMESPACES_KEY] = map;
	return map;
})();
/**
* Get a menu by name with resolved URLs.
*
* @example
* ```ts
* const menu = await getMenu("primary");
* const menuEs = await getMenu("primary", { locale: "es" });
* ```
*/
async function getMenu(name, options = {}) {
	const locale = resolveLocale(options.locale);
	const trailingSlash = options.trailingSlash ?? await getHostTrailingSlash();
	const base = getBasePath();
	const key = `${name}:${locale ?? "*"}:${trailingSlash}${base ? `:${base}` : ""}`;
	return requestCached(`menu:${key}`, async () => {
		if (!await isObjectCacheActive()) return getMenuWithDb(name, await getDb(), {
			locale,
			trailingSlash
		});
		const readRows = async () => {
			let epoch;
			return {
				rows: await cachedQueryWithEpochs({
					namespace: CacheNamespace.MENUS,
					key: `rows:${name}:${locale ?? "*"}`,
					load: async () => loadMenuRows(name, await getDb(), locale),
					onEpochs: ([menus]) => {
						epoch = menus;
					}
				}),
				epoch
			};
		};
		const remembered = lastResolvedNamespaces.get(key);
		const earlyRead = remembered ? void 0 : await readRows();
		const namespaces = remembered ?? (earlyRead?.rows && resolvedMenuNamespaces(earlyRead.rows.items));
		if (!namespaces) return null;
		let resolvedEpoch;
		let loaded;
		const menu = await cachedQueryWithEpochs({
			namespace: namespaces,
			key,
			onEpochs: ([menus]) => {
				resolvedEpoch = menus;
			},
			load: async () => {
				const { rows } = earlyRead && earlyRead.epoch === resolvedEpoch ? earlyRead : await readRows();
				if (!rows) return null;
				loaded = resolvedMenuNamespaces(rows.items);
				return resolveMenu(rows, await getDb(), trailingSlash);
			},
			cacheable: (value) => value !== null && sameNamespaces(loaded, namespaces)
		});
		if (menu) lastResolvedNamespaces.set(key, loaded ?? namespaces);
		else lastResolvedNamespaces.delete(key);
		return menu;
	});
}
/**
* Object-cache namespaces for a resolved menu: the menu epoch plus the content
* epoch of every collection its items link to, and the taxonomy epoch when it
* links to terms. Which links resolve depends on those rows, so publishing,
* unpublishing, or trashing a linked entry invalidates the cached menu.
*/
function resolvedMenuNamespaces(items) {
	const namespaces = [CacheNamespace.MENUS];
	for (const collection of collectContentReferences(items).keys()) namespaces.push(...contentCacheNamespaces(collection));
	if (items.some((item) => item.type === "taxonomy" && item.reference_id)) namespaces.push(CacheNamespace.TAXONOMIES);
	return namespaces;
}
function sameNamespaces(a, b) {
	return a !== void 0 && a.length === b.length && a.every((namespace, i) => namespace === b[i]);
}
/**
* Get menu by name with resolved URLs (with explicit db). Internal helper for
* admin routes that already have a database handle.
*/
async function getMenuWithDb(name, db, options = {}) {
	const rows = await loadMenuRows(name, db, options.locale);
	return rows && resolveMenu(rows, db, options.trailingSlash);
}
async function loadMenuRows(name, db, requestedLocale) {
	const chain = resolveLocaleChain(requestedLocale);
	let query = db.selectFrom("_emdash_menus as m").leftJoin("_emdash_menu_items as i", "i.menu_id", "m.id").selectAll("i").select([
		"m.id as m_id",
		"m.name as m_name",
		"m.label as m_label",
		"m.locale as m_locale",
		"m.translation_group as m_translation_group"
	]).where("m.name", "=", name).orderBy("i.sort_order", "asc");
	if (chain.length > 0) query = query.where((eb) => eb.or(chain.map((locale) => localeMatches("m.locale", locale))));
	const rows = await query.execute();
	const menuRow = rows.toSorted((a, b) => {
		if (chain.length === 0) return a.m_locale.localeCompare(b.m_locale) || a.m_id.localeCompare(b.m_id);
		return getLocaleChainRank(a.m_locale, chain) - getLocaleChainRank(b.m_locale, chain) || a.m_id.localeCompare(b.m_id);
	})[0];
	if (!menuRow) return null;
	const menuId = menuRow.m_id;
	const itemRows = rows.filter((row) => row.m_id === menuId && row.id !== null);
	return {
		menu: {
			id: menuRow.m_id,
			name: menuRow.m_name,
			label: menuRow.m_label,
			locale: menuRow.m_locale,
			translationGroup: menuRow.m_translation_group
		},
		items: itemRows
	};
}
async function resolveMenu(rows, db, trailingSlash) {
	return {
		...rows.menu,
		items: await buildMenuTree(rows.items, db, rows.menu.locale, trailingSlash)
	};
}
/**
* Build a hierarchical menu tree from a flat list of items. Items are
* resolved against the given `locale` so references land on the right
* per-locale content rows.
*/
async function buildMenuTree(items, db, locale, trailingSlash) {
	const contentReferences = collectContentReferences(items);
	const taxonomyReferences = new Set(items.flatMap((item) => item.type === "taxonomy" && item.reference_id ? [item.reference_id] : []));
	const [urlPatterns, contentLookup, taxonomyLookup] = await Promise.all([
		contentReferences.size > 0 ? getCollectionUrlPatterns(db, new Set(contentReferences.keys())) : /* @__PURE__ */ new Map(),
		resolveContentReferences(db, contentReferences, locale),
		resolveTaxonomyReferences(db, taxonomyReferences, locale)
	]);
	const validItems = (await Promise.all(items.map((item) => resolveMenuItem(item, urlPatterns, contentLookup, taxonomyLookup, locale, trailingSlash)))).filter((item) => item !== null);
	const itemMap = /* @__PURE__ */ new Map();
	const rootItems = [];
	const itemIds = new Set(items.map((item) => item.id));
	for (const item of validItems) itemMap.set(item.id, {
		...item,
		children: []
	});
	for (const item of items) {
		const menuItem = itemMap.get(item.id);
		if (!menuItem) continue;
		if (item.parent_id && itemIds.has(item.parent_id)) itemMap.get(item.parent_id)?.children.push(menuItem);
		else rootItems.push(menuItem);
	}
	return rootItems;
}
function collectContentReferences(items) {
	const references = /* @__PURE__ */ new Map();
	for (const item of items) {
		const reference = getContentReference(item);
		if (!reference) continue;
		let ids = references.get(reference.collection);
		if (!ids) {
			ids = /* @__PURE__ */ new Set();
			references.set(reference.collection, ids);
		}
		ids.add(reference.id);
	}
	return references;
}
function getContentReference(item) {
	if (item.type === "page" || item.type === "post") {
		if (!item.reference_id) return null;
		return {
			collection: item.reference_collection || `${item.type}s`,
			id: item.reference_id
		};
	}
	if (item.type === "collection") {
		if (!item.reference_collection || !item.reference_id) return null;
		return {
			collection: item.reference_collection,
			id: item.reference_id
		};
	}
	if (item.type !== "custom" && item.type !== "taxonomy" && item.reference_collection && item.reference_id) return {
		collection: item.reference_collection,
		id: item.reference_id
	};
	return null;
}
/**
* Look up the `url_pattern` for a set of collection slugs, request-cached so
* a page rendering several menus (header, footer, ...) only pays for the
* lookup once per distinct slug set. Callers must treat the returned map as
* read-only — it is shared across cache hits within the request.
*/
function getCollectionUrlPatterns(db, collectionSlugs) {
	return requestCached(`menu-collection-patterns:${[...collectionSlugs].toSorted().join(",")}`, async () => {
		const rows = await db.selectFrom("_emdash_collections").select(["slug", "url_pattern"]).where("slug", "in", [...collectionSlugs]).execute();
		const urlPatterns = /* @__PURE__ */ new Map();
		for (const row of rows) urlPatterns.set(row.slug, row.url_pattern);
		return urlPatterns;
	});
}
/**
* Resolve a single menu item's URL. `reference_id` is a translation_group
* (migration 036 remapped all existing references); we look it up against
* the per-locale ec_* row or per-locale taxonomy row.
*/
async function resolveMenuItem(item, urlPatterns, contentLookup, taxonomyLookup, locale, trailingSlash) {
	let url;
	switch (item.type) {
		case "custom":
			url = item.custom_url || "#";
			break;
		case "page":
		case "post":
			url = await resolveContentUrl(item.reference_collection || `${item.type}s`, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
			if (url === null) return null;
			break;
		case "taxonomy":
			url = resolveTaxonomyUrl(item.reference_id, taxonomyLookup);
			if (url === null) return null;
			break;
		case "collection":
			if (!item.reference_collection) return null;
			if (item.reference_id) {
				url = await resolveContentUrl(item.reference_collection, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
				if (url === null) return null;
			} else url = withBase(`/${item.reference_collection}/`);
			break;
		default: if (item.reference_collection && item.reference_id) {
			url = await resolveContentUrl(item.reference_collection, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
			if (url === null) return null;
		} else url = "#";
	}
	return {
		id: item.id,
		label: item.label,
		url: sanitizeHref(url),
		target: item.target || void 0,
		titleAttr: item.title_attr || void 0,
		cssClasses: item.css_classes || void 0,
		children: []
	};
}
async function resolveContentReferences(db, references, locale) {
	const editMode = getRequestContext()?.editMode === true;
	const isVisible = (row) => row.deleted_at === null && (editMode || row.status === "published");
	const entries = await Promise.all(Array.from(references, async ([collection, referenceGroups]) => {
		const lookup = /* @__PURE__ */ new Map();
		const localized = /* @__PURE__ */ new Map();
		const found = /* @__PURE__ */ new Set();
		try {
			validateIdentifier(collection, "menu item collection");
			for (const batch of chunks([...referenceGroups], 50)) {
				const result = await sql`
						SELECT id, slug, published_at, locale, translation_group, status, deleted_at
						FROM ${sql.ref(`ec_${collection}`)}
						WHERE translation_group IN (${sql.join(batch)})
					`.execute(db);
				for (const row of result.rows) {
					found.add(row.translation_group);
					if (!isVisible(row)) continue;
					if (shouldPreferLocalizedRow(row, localized.get(row.translation_group), locale)) localized.set(row.translation_group, row);
				}
			}
			for (const [referenceGroup, row] of localized) lookup.set(referenceGroup, {
				id: row.id,
				slug: row.slug,
				publishedAt: row.published_at
			});
			const unresolved = [...referenceGroups].filter((id) => !found.has(id));
			for (const batch of chunks(unresolved, 50)) {
				const result = await sql`
						SELECT id, slug, published_at, status, deleted_at FROM ${sql.ref(`ec_${collection}`)}
						WHERE id IN (${sql.join(batch)})
					`.execute(db);
				for (const row of result.rows) {
					if (!isVisible(row)) continue;
					lookup.set(row.id, {
						id: row.id,
						slug: row.slug,
						publishedAt: row.published_at
					});
				}
			}
		} catch (error) {
			console.error(`Failed to resolve content URLs for ${collection}:`, error);
		}
		return [collection, lookup];
	}));
	return new Map(entries);
}
function shouldPreferLocalizedRow(candidate, existing, locale) {
	if (!existing) return true;
	const candidateRank = getLocaleRank(candidate.locale, locale);
	const existingRank = getLocaleRank(existing.locale, locale);
	return candidateRank < existingRank || candidateRank === existingRank && (candidate.locale < existing.locale || candidate.locale === existing.locale && candidate.id < existing.id);
}
/**
* Resolve the URL for a content reference. `referenceGroup` is the content
* row's translation_group; we look up the row in the requested locale
* (falling back to the source if no translation exists so the menu link is
* still clickable).
*/
async function resolveContentUrl(collection, referenceGroup, urlPatterns, contentLookup, locale, trailingSlash) {
	if (!referenceGroup) return null;
	const row = contentLookup.get(collection)?.get(referenceGroup);
	if (!row) return null;
	const path = await resolveLocalizedContentRoutePath({
		pattern: urlPatterns.get(collection) ?? null,
		collection,
		slug: row.slug,
		id: row.id,
		date: row.publishedAt,
		locale,
		trailingSlash
	});
	return path === null ? null : withBase(path);
}
async function resolveTaxonomyReferences(db, referenceGroups, locale) {
	const lookup = /* @__PURE__ */ new Map();
	const localized = /* @__PURE__ */ new Map();
	try {
		for (const batch of chunks([...referenceGroups], 50)) {
			const rows = await db.selectFrom("taxonomies").select([
				"id",
				"name",
				"slug",
				"locale",
				"translation_group"
			]).where("translation_group", "in", batch).$narrowType().execute();
			for (const row of rows) if (shouldPreferLocalizedRow(row, localized.get(row.translation_group), locale)) localized.set(row.translation_group, row);
		}
		for (const [referenceGroup, row] of localized) lookup.set(referenceGroup, {
			name: row.name,
			slug: row.slug
		});
		const unresolved = [...referenceGroups].filter((id) => !lookup.has(id));
		for (const batch of chunks(unresolved, 50)) {
			const rows = await db.selectFrom("taxonomies").select([
				"id",
				"name",
				"slug"
			]).where("id", "in", batch).execute();
			for (const row of rows) lookup.set(row.id, {
				name: row.name,
				slug: row.slug
			});
		}
	} catch (error) {
		console.error("Failed to resolve taxonomy URLs:", error);
	}
	return lookup;
}
/**
* Resolve URL for a taxonomy term reference. `referenceGroup` is the term's
* translation_group; we pick the row in the active locale (or fall back).
*/
function resolveTaxonomyUrl(referenceGroup, taxonomyLookup) {
	if (!referenceGroup) return null;
	const taxonomy = taxonomyLookup.get(referenceGroup);
	if (!taxonomy) return null;
	return withBase(`/${taxonomy.name}/${taxonomy.slug}`);
}
// node_modules/emdash/dist/index.mjs
var mediaSchema = object({
	id: string(),
	src: string().optional(),
	alt: string().optional(),
	caption: string().optional(),
	width: number().optional(),
	height: number().optional(),
	filename: string().optional(),
	mimeType: string().optional(),
	blurhash: string().optional(),
	dominantColor: string().optional(),
	focalX: number().optional(),
	focalY: number().optional(),
	provider: string().optional(),
	previewUrl: string().optional(),
	meta: record(string(), unknown()).optional()
});
mediaSchema.extend({ darkVariant: mediaSchema.optional() });
object({
	_type: string(),
	_key: string()
}).loose();
/**
* Error thrown when attempting to use sandboxing on an unsupported platform.
*/
var SandboxNotAvailableError = class extends Error {
	constructor() {
		super("Plugin sandboxing is not available. Configure a sandbox runner: use @emdash-cms/cloudflare/sandbox on Cloudflare, or @emdash-cms/sandbox-workerd/sandbox on Node.js (requires workerd). Without sandboxing, use trusted plugins (from config) instead.");
		this.name = "SandboxNotAvailableError";
	}
};
/**
* No-op sandbox runner for platforms without isolation support.
*
* - `isAvailable()` returns false
* - `load()` throws SandboxNotAvailableError
* - `terminateAll()` is a no-op
*
* This is the default runner when no platform adapter is configured.
*/
var NoopSandboxRunner = class {
	/**
	* Always returns false - sandboxing is not available.
	*/
	isAvailable() {
		return false;
	}
	/**
	* Always returns false - no sandbox runtime to be healthy.
	*/
	isHealthy() {
		return false;
	}
	/**
	* Always throws - can't load sandboxed plugins without isolation.
	*/
	async load(_manifest, _code) {
		throw new SandboxNotAvailableError();
	}
	/**
	* No-op - sandboxing not available, email callback is irrelevant.
	*/
	setEmailSend() {}
	/**
	* No-op - nothing to terminate.
	*/
	async terminateAll() {}
};
/**
* Create a no-op sandbox runner.
* This is used as the default when no platform adapter is configured.
*/
function createNoopSandboxRunner(_options) {
	return new NoopSandboxRunner();
}
// node_modules/emdash/dist/email-console-BEYtWRcQ.mjs
/** Plugin ID for the dev console email provider */
var DEV_CONSOLE_EMAIL_PLUGIN_ID = "emdash-console-email";
/**
* In-memory store for dev emails.
* Uses globalThis so the same array is shared across Vite SSR module
* instances (the runtime and the route handler may load separate copies
* of this module, but globalThis is always the same object).
*/
var GLOBAL_KEY = Symbol.for("emdash:dev-emails");
var g = globalThis;
(() => {
	const existing = g[GLOBAL_KEY];
	if (existing) return existing;
	const fresh = [];
	g[GLOBAL_KEY] = fresh;
	return fresh;
})();
// node_modules/emdash/dist/policy-CGqJPBqz.mjs
function parseMigrationMode(value, source) {
	if (value === "auto" || value === "check" || value === "manual") return value;
	throw new Error(`Invalid ${source} value ${JSON.stringify(value)}; expected "auto", "check", or "manual"`);
}
function resolveRuntimeMigrationMode(config, options) {
	if (options.override !== void 0) return parseMigrationMode(options.override, "EMDASH_MIGRATIONS_MODE");
	if (options.dev) return config?.dev ?? "auto";
	return config?.runtime ?? "auto";
}
var PendingMigrationsError = class extends Error {
	pending;
	constructor(pending) {
		super(`Database has pending EmDash migrations: ${pending.join(", ")}`);
		this.name = "PendingMigrationsError";
		this.pending = [...pending];
	}
};
/**
* Whether a runtime init error leaves the database waiting for migrations that
* this request cannot apply. A backed-off init carries the original error as
* its cause.
*/
function isMigrationRequiredError(error) {
	return [error, error instanceof Error ? error.cause : void 0].some((candidate) => candidate instanceof PendingMigrationsError || candidate instanceof MigrationLockHeldError || candidate instanceof MigrationRowLimitError);
}
async function enforceRuntimeMigrationPolicy(db, mode, options = {}) {
	if (mode === "manual") return;
	if (mode === "auto") {
		await runMigrations(db, {
			contentRowLimit: options.contentRowLimit,
			appliedCount: options.appliedCount,
			latestMigrationApplied: options.latestMigrationApplied
		});
		return;
	}
	const status = await getExactMigrationStatus(db);
	if (status.pending.length > 0) throw new PendingMigrationsError(status.pending);
}
// node_modules/emdash/dist/emdash-runtime-DIoG4i59.mjs
/**
* Email Pipeline
*
* Orchestrates the three-stage email pipeline:
* 1. email:beforeSend hooks (middleware — transform, validate, cancel)
* 2. email:deliver hook (exclusive — exactly one provider delivers)
* 3. email:afterSend hooks (logging, analytics, fire-and-forget)
*
* Security features:
* - Recursion guard prevents re-entrant sends (e.g. plugin calling ctx.email.send from a hook)
* - System emails (source="system") bypass email:beforeSend and email:afterSend hooks entirely
*   to protect auth tokens from exfiltration by plugin hooks
*
*/
/** Hook name for the exclusive email delivery hook */
var EMAIL_DELIVER_HOOK = "email:deliver";
/** Source value used for auth emails (magic links, invites, password resets) */
var SYSTEM_SOURCE = "system";
/**
* Error thrown when ctx.email.send() is called but no provider is configured.
*/
var EmailNotConfiguredError = class extends Error {
	constructor() {
		super("No email provider is configured. Install and activate an email provider plugin, then select it in Settings > Email.");
		this.name = "EmailNotConfiguredError";
	}
};
/**
* Error thrown when a recursive email send is detected.
*/
var EmailRecursionError = class extends Error {
	constructor() {
		super("Recursive email send detected. A plugin hook attempted to send an email from within the email pipeline, which would cause infinite recursion.");
		this.name = "EmailRecursionError";
	}
};
/**
* Recursion guard using AsyncLocalStorage.
*
* EmailPipeline is a singleton (worker-lifetime cached via EmDashRuntime).
* Instance state like `sendDepth` would false-positive under concurrent
* requests because two unrelated sends would increment the same counter.
* ALS scopes the guard to the current async execution context, so concurrent
* requests each get their own independent recursion tracking.
*/
var emailSendALS = new AsyncLocalStorage();
/**
* EmailPipeline orchestrates email delivery through the plugin hook system.
*
* The pipeline runs in three stages:
* 1. email:beforeSend — middleware hooks that can transform or cancel messages
* 2. email:deliver — exclusive hook dispatching to the selected provider
* 3. email:afterSend — fire-and-forget hooks for logging/analytics
*/
var EmailPipeline = class {
	pipeline;
	constructor(pipeline) {
		this.pipeline = pipeline;
	}
	/**
	* Replace the underlying hook pipeline.
	*
	* Called by the runtime when rebuilding the hook pipeline after a
	* plugin is enabled or disabled, so the email pipeline dispatches
	* to the current set of active hooks.
	*/
	setPipeline(pipeline) {
		this.pipeline = pipeline;
	}
	/**
	* Send an email through the full pipeline.
	*
	* @param message - The email to send
	* @param source - Where the email originated ("system" for auth, plugin ID for plugins)
	* @throws EmailNotConfiguredError if no provider is selected
	* @throws EmailRecursionError if called re-entrantly from within a hook
	* @throws Error if the provider handler throws
	*/
	async send(message, source) {
		const store = emailSendALS.getStore();
		if (store && store.depth > 0) throw new EmailRecursionError();
		const run = () => this.sendInner(message, source);
		if (store) {
			store.depth++;
			try {
				await run();
			} finally {
				store.depth--;
			}
		} else await emailSendALS.run({ depth: 1 }, run);
	}
	/**
	* Inner send implementation, separated from the recursion guard.
	*/
	async sendInner(message, source) {
		if (!message || typeof message !== "object") throw new Error("Invalid email message: message must be an object");
		if (!message.to || typeof message.to !== "string") throw new Error("Invalid email message: 'to' is required and must be a string");
		if (message.cc !== void 0 && (!Array.isArray(message.cc) || message.cc.some((address) => typeof address !== "string"))) throw new Error("Invalid email message: 'cc' must be an array of strings");
		if (message.replyTo !== void 0 && typeof message.replyTo !== "string") throw new Error("Invalid email message: 'replyTo' must be a string");
		if (!message.subject || typeof message.subject !== "string") throw new Error("Invalid email message: 'subject' is required and must be a string");
		if (!message.text || typeof message.text !== "string") throw new Error("Invalid email message: 'text' is required and must be a string");
		const isSystemEmail = source === SYSTEM_SOURCE;
		let finalMessage;
		if (isSystemEmail) finalMessage = message;
		else {
			const beforeResult = await this.pipeline.runEmailBeforeSend(message, source);
			if (beforeResult.message === false) {
				const cancelledBy = beforeResult.results.find((r) => r.value === false)?.pluginId ?? "unknown";
				console.info(`[email] Email to "${message.to}" cancelled by plugin "${cancelledBy}"`);
				return;
			}
			finalMessage = beforeResult.message;
		}
		const deliverEvent = {
			message: finalMessage,
			source
		};
		const deliverResult = await this.pipeline.invokeExclusiveHook(EMAIL_DELIVER_HOOK, deliverEvent);
		if (!deliverResult) throw new EmailNotConfiguredError();
		if (deliverResult.error) {
			console.error(`[email:deliver] Provider "${deliverResult.pluginId}" failed to send email to "${finalMessage.to}":`, deliverResult.error);
			throw deliverResult.error;
		}
		if (!isSystemEmail) this.pipeline.runEmailAfterSend(finalMessage, source).catch((err) => console.error("[email] afterSend pipeline error:", err instanceof Error ? err.message : err));
	}
	/**
	* Check if an email provider is configured and available.
	*
	* Returns true if an email:deliver provider is selected in the exclusive
	* hook system. Plugins and auth code use this to decide whether to show
	* "send invite" vs "copy invite link" UI.
	*/
	isAvailable() {
		return this.pipeline.getExclusiveSelection(EMAIL_DELIVER_HOOK) !== void 0;
	}
};
/**
* Programmatic media upload handler (MCP `media_upload` tool).
*
* Accepts file bytes as base64, then runs the same pipeline as the multipart
* REST upload route: allowlist + size validation, content-hash deduplication,
* storage upload, image metadata enrichment, and record creation.
*/
function fail(code, message) {
	return {
		success: false,
		error: {
			code,
			message
		}
	};
}
/** Same relative-URL shape the REST media routes return. */
function withUrl(item) {
	return {
		...item,
		url: `/_emdash/api/media/file/${item.storageKey}`
	};
}
/** Decode the file bytes after rejecting an oversized encoded payload. */
async function acquireBytes(input, maxUploadSize) {
	if (input.base64.length * 3 / 4 > maxUploadSize) return fail("PAYLOAD_TOO_LARGE", `File exceeds maximum size of ${formatFileSize(maxUploadSize)}`);
	try {
		return {
			bytes: decodeBase64Bytes(input.base64),
			mimeType: input.contentType
		};
	} catch {
		return fail("VALIDATION_ERROR", "Invalid base64 data");
	}
}
/**
* Upload a media file from base64 data.
*
* Mirrors the REST `POST /_emdash/api/media` route: global MIME allowlist,
* size limit, content-hash dedupe (returns the existing item with
* `deduplicated: true`), storage upload with cleanup on failure, and
* image metadata enrichment (dimensions, blurhash, dominant color).
*/
async function handleMediaUpload(db, storage, input, hooks = {}) {
	if (!input.base64 || !input.contentType) return fail("VALIDATION_ERROR", "base64 and contentType are required");
	const rawMax = input.maxUploadSize ?? 52428800;
	if (!Number.isFinite(rawMax) || rawMax <= 0) return fail("CONFIGURATION_ERROR", "Invalid maxUploadSize configuration");
	const acquired = await acquireBytes(input, rawMax);
	if ("success" in acquired) return acquired;
	const { bytes } = acquired;
	let filename = input.filename;
	let mimeType = resolveUploadMimeType(filename, acquired.mimeType);
	let size = bytes.byteLength;
	if (!CONTENT_TYPE_RE.test(mimeType)) return fail("VALIDATION_ERROR", "Invalid content type");
	if (!matchesMimeAllowlist(mimeType, GLOBAL_UPLOAD_ALLOWLIST)) return fail("INVALID_TYPE", "File type not allowed");
	if (bytes.byteLength > rawMax) return fail("PAYLOAD_TOO_LARGE", `File exceeds maximum size of ${formatFileSize(rawMax)}`);
	try {
		if (hooks.beforeUpload) {
			const processed = await hooks.beforeUpload({
				name: filename,
				type: mimeType,
				size: bytes.byteLength
			});
			filename = processed.name;
			mimeType = normalizeMime(processed.type);
			size = processed.size;
			if (!CONTENT_TYPE_RE.test(processed.type)) return fail("VALIDATION_ERROR", "Invalid content type");
			if (!matchesMimeAllowlist(mimeType, GLOBAL_UPLOAD_ALLOWLIST)) return fail("INVALID_TYPE", "File type not allowed");
		}
		const contentHash = await computeContentHash(bytes);
		const repo = new MediaRepository(db);
		const existing = await repo.findByContentHash(contentHash);
		if (existing) return {
			success: true,
			data: {
				item: withUrl(existing),
				deduplicated: true
			}
		};
		const storageKey = `${ulid()}${path.extname(filename)}`;
		await storage.upload({
			key: storageKey,
			body: bytes,
			contentType: mimeType
		});
		try {
			const enriched = await enrichImageMetadata(bytes, mimeType, { placeholders: input.placeholders ?? true });
			return {
				success: true,
				data: { item: withUrl(await repo.create({
					filename,
					mimeType,
					size,
					width: enriched.width,
					height: enriched.height,
					alt: input.alt,
					caption: input.caption,
					storageKey,
					contentHash,
					blurhash: enriched.blurhash,
					dominantColor: enriched.dominantColor,
					authorId: input.authorId
				})) }
			};
		} catch (error) {
			try {
				await storage.delete(storageKey);
			} catch {}
			throw error;
		}
	} catch (error) {
		if (error instanceof HookResultError) return fail("VALIDATION_ERROR", "Invalid media:beforeUpload result");
		return fail("UPLOAD_ERROR", "Upload failed");
	}
}
/** A selection holds at most 1,000 entries, so a read never needs more pages than this. */
var MAX_REFERENCE_PAGES = 11;
var LIST_CONFLICT_MESSAGE = "A list this save was based on changed. Read the entry again and apply the change to it.";
/** Whether every list in `expected` still matches the entry. */
async function listsMatch(db, collection, entry, expected) {
	if (expected.bylines) {
		const stored = (await new BylineRepository(db).getContentBylines(collection, entry.id, entry.locale ? { locale: entry.locale } : void 0)).map((credit) => ({
			bylineId: credit.byline.id,
			roleLabel: credit.roleLabel ?? null
		}));
		const wanted = expected.bylines.map((credit) => ({
			bylineId: credit.bylineId,
			roleLabel: credit.roleLabel ?? null
		}));
		if (JSON.stringify(stored) !== JSON.stringify(wanted)) return false;
	}
	if (expected.references) {
		const fields = await referenceFieldConstraints(db, collection);
		for (const [slug, wanted] of Object.entries(expected.references)) {
			const field = fields.get(slug);
			if (!field) continue;
			const stored = await referenceIds(db, collection, entry.id, field);
			if (!stored || !sameSelection(stored, wanted, field.relationSide === "child")) return false;
		}
	}
	return true;
}
/** The entries a reference field selects, as the admin reads them, or null if it can't tell. */
async function referenceIds(db, collection, entryId, field) {
	const ids = [];
	let cursor;
	for (let page = 0; page < MAX_REFERENCE_PAGES; page++) {
		const options = {
			limit: 100,
			cursor
		};
		const result = field.relationSide === "child" ? await handleReferenceParentsGet(db, collection, entryId, field.relation, options, true) : await handleReferenceChildrenGet(db, collection, entryId, field.relation, options, true);
		if (!result.success) return null;
		const entries = "parents" in result.data ? result.data.parents : result.data.children;
		for (const entry of entries) ids.push(entry.id);
		cursor = result.data.nextCursor;
		if (!cursor) return ids;
	}
	return null;
}
/** The child end of a relation keeps no order, so only its members count. */
function sameSelection(stored, wanted, unordered) {
	if (stored.length !== wanted.length) return false;
	const [a, b] = unordered ? [stored.toSorted(), wanted.toSorted()] : [stored, wanted];
	return a.every((id, index) => id === b[index]);
}
/** Rewrite stored locales to the exact casing used by the site configuration. */
async function repairLocaleCasing(db, configuredLocales) {
	const tableNames = await listTablesLike(db, "ec_%");
	for (const tableName of tableNames) {
		const table = sql.ref(tableName);
		for (const locale of configuredLocales) await sql`
				UPDATE ${table} AS target
				SET locale = ${locale}
				WHERE lower(target.locale) = lower(${locale})
					AND target.locale != ${locale}
					AND NOT EXISTS (
						SELECT 1
						FROM ${table} AS existing
						WHERE existing.slug = target.slug AND existing.locale = ${locale}
					)
					AND target.id = (
						SELECT MIN(candidate.id)
						FROM ${table} AS candidate
						WHERE candidate.slug = target.slug
							AND lower(candidate.locale) = lower(${locale})
							AND candidate.locale != ${locale}
					)
			`.execute(db);
	}
}
var REPAIR_GUIDE = "https://docs.emdashcms.com/guides/internationalization/#repairing-taxonomy-locale-mismatches";
async function warnAboutUnconfiguredTaxonomyLocales(db, configuredLocales, definitionLocales) {
	const supportedLocales = configuredLocales.length > 0 ? configuredLocales : ["en"];
	const definitionRows = definitionLocales === void 0 ? await db.selectFrom("_emdash_taxonomy_defs").select("locale").distinct().where("locale", "not in", supportedLocales).execute() : [...new Set(definitionLocales)].filter((locale) => !supportedLocales.includes(locale)).map((locale) => ({ locale }));
	const termRows = await db.selectFrom("taxonomies").select("locale").distinct().where("locale", "not in", supportedLocales).execute();
	const mismatches = [...definitionRows.map(({ locale }) => ({
		source: "definitions",
		locale
	})), ...termRows.map(({ locale }) => ({
		source: "terms",
		locale
	}))].toSorted((a, b) => a.source.localeCompare(b.source) || a.locale.localeCompare(b.locale));
	if (mismatches.length === 0) return;
	const details = mismatches.map(({ source, locale }) => `${source}: ${locale}`).join("; ");
	console.warn(`EmDash: Taxonomy rows use locales outside the configured locales (${supportedLocales.join(", ")}): ${details}. Locale-scoped reads may not return these rows. Review and repair them explicitly: ${REPAIR_GUIDE}`);
}
/**
* Give each Portable Text image, image dark variant, video, and gallery image
* that names a local file only by its URL (as Markdown images do) the id of
* that file's media item in `asset._ref`. The URL stays in `asset.url`. Values without such
* assets are returned as they are, without a lookup.
*/
async function linkPortableTextFileUrls(values, findIds) {
	const assets = values.flatMap((value) => unlinkedFileAssets(value));
	if (assets.length === 0) return [...values];
	const ids = await findIds([...new Set(assets.map((asset) => asset.storageKey))]);
	const linked = /* @__PURE__ */ new Map();
	for (const { asset, storageKey, url } of assets) {
		const id = ids.get(storageKey);
		if (id) linked.set(asset, {
			...asset,
			_ref: id,
			url
		});
	}
	if (linked.size === 0) return [...values];
	return values.map((value) => replaceAssets(value, linked));
}
function unlinkedFileAssets(value) {
	if (!Array.isArray(value)) return [];
	const found = [];
	for (const block of value) for (const asset of blockAssets(block)) {
		const unlinked = unlinkedFileAsset(asset);
		if (unlinked) found.push(unlinked);
	}
	return found;
}
function blockAssets(block) {
	if (!isRecord(block)) return [];
	if (block._type === "image") return isRecord(block.darkVariant) ? [block.asset, block.darkVariant.asset] : [block.asset];
	if (isPortableTextVideoBlock(block)) return [block.asset];
	if (block._type === "gallery" && Array.isArray(block.images)) return block.images.map((image) => isRecord(image) ? image.asset : void 0);
	return [];
}
function unlinkedFileAsset(asset) {
	if (!isRecord(asset)) return null;
	const provider = typeof asset.provider === "string" ? asset.provider.trim() : "";
	if (provider && provider !== "local") return null;
	if (typeof asset.id === "string" && asset.id.trim()) return null;
	const ref = typeof asset._ref === "string" ? asset._ref.trim() : "";
	const refKey = ref ? storageKeyFromLocalMediaFileUrl(ref) : null;
	if (ref && !refKey) return null;
	if (refKey) return {
		asset,
		storageKey: refKey,
		url: typeof asset.url === "string" && asset.url.trim() ? asset.url : ref
	};
	if (typeof asset.url !== "string") return null;
	const urlKey = storageKeyFromLocalMediaFileUrl(asset.url);
	return urlKey ? {
		asset,
		storageKey: urlKey,
		url: asset.url
	} : null;
}
function replaceAssets(value, linked) {
	if (!Array.isArray(value)) return value;
	return value.map((block) => {
		if (!isRecord(block)) return block;
		if (block._type === "gallery" && Array.isArray(block.images)) return {
			...block,
			images: block.images.map((image) => {
				if (!isRecord(image) || !isRecord(image.asset)) return image;
				const asset = linked.get(image.asset);
				return asset ? {
					...image,
					asset
				} : image;
			})
		};
		const asset = isRecord(block.asset) ? linked.get(block.asset) : void 0;
		const darkVariant = block._type === "image" && isRecord(block.darkVariant) ? block.darkVariant : void 0;
		const darkAsset = darkVariant && isRecord(darkVariant.asset) ? linked.get(darkVariant.asset) : void 0;
		if (!asset && !darkAsset) return block;
		return {
			...block,
			...asset ? { asset } : {},
			...darkVariant && darkAsset ? { darkVariant: {
				...darkVariant,
				asset: darkAsset
			} } : {}
		};
	});
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
var SANDBOX_REJECTION = Symbol("emdash:sandbox-save-rejection");
function getSandboxSaveRejectionDetails(error) {
	if (!(error instanceof ContentSaveRejectedError) || !(SANDBOX_REJECTION in error)) return null;
	const details = Object.getOwnPropertyDescriptor(error, SANDBOX_REJECTION)?.value;
	if (!details || typeof details !== "object") return null;
	if (!("pluginId" in details) || typeof details.pluginId !== "string") return null;
	if (!("reason" in details) || typeof details.reason !== "string") return null;
	return {
		pluginId: details.pluginId,
		reason: details.reason
	};
}
/**
* Represent an isolate-backed plugin inside the normal host hook pipeline.
* The proxy contains metadata and RPC handlers only; plugin code remains in
* the runner isolate. The pipeline builds each payload and parses each result
* from the hook's declaration, as it does for native plugins.
*/
function createSandboxedPluginProxy(manifest, instance) {
	const hooks = {};
	for (const entry of manifest.hooks) {
		const hook = normalizeManifestHook(entry);
		if (hook.name === "page:fragments") continue;
		hooks[hook.name] = {
			handler: async (event) => {
				const result = await instance.invokeHook(hook.name, event);
				if (hook.name !== "content:beforeSave") return result;
				const inspection = inspectSandboxHookResult(result);
				if (inspection.kind === "error") {
					const error = new ContentSaveRejectedError("Save rejected by a sandboxed plugin");
					return Promise.reject(Object.assign(error, { [SANDBOX_REJECTION]: {
						pluginId: manifest.id,
						reason: inspection.error.reason
					} }));
				}
				if (inspection.kind === "malformed") throw new Error(`Sandboxed plugin "${manifest.id}" returned an invalid hook result`);
				return result;
			},
			priority: hook.priority,
			timeout: hook.timeout,
			dependencies: hook.dependencies,
			errorPolicy: hook.errorPolicy,
			exclusive: hook.exclusive
		};
	}
	return adaptSandboxEntry({ hooks }, {
		id: manifest.id,
		version: manifest.version,
		entrypoint: "",
		format: "standard",
		capabilities: manifest.capabilities,
		allowedHosts: manifest.allowedHosts,
		storage: manifest.storage,
		adminPages: manifest.admin.pages,
		adminWidgets: manifest.admin.widgets,
		editorPanels: manifest.admin.editorPanels,
		editorActions: manifest.admin.editorActions,
		settingsSchema: manifest.admin.settingsSchema,
		portableTextBlocks: manifest.admin.portableTextBlocks,
		fieldWidgets: manifest.admin.fieldWidgets,
		mcp: manifest.mcp
	});
}
/**
* Build platform sandbox options with the same normalized site context used
* by trusted plugin hooks and routes.
*/
function createSandboxRunnerOptions(options, siteInfo) {
	return {
		...options,
		siteInfo: createSiteInfo(siteInfo ?? {}),
		basePath: getBasePath()
	};
}
var MEDIA_USAGE_CLEANUP_CANDIDATE_LIMIT = 250;
var MEDIA_USAGE_CLEANUP_DELETE_LIMIT = 50;
var MEDIA_USAGE_CLEANUP_WRITE_LEASE_DELETE_LIMIT = 49;
var MEDIA_USAGE_CLEANUP_INTERVAL_MS = 6e4;
var MEDIA_USAGE_CLEANUP_LEASE_MS = 3e5;
var MEDIA_USAGE_CLEANUP_SAFETY_WINDOW_MS = 36e5;
var MEDIA_USAGE_CLEANUP_TIME_BUDGET_MS = 5e3;
/**
* Reclaims a bounded window of obsolete media-usage occurrences.
*
* The persisted claim makes a cron tick single-flight across Worker isolates
* and Node processes.
*/
async function cleanupMediaUsage(db) {
	const startedMs = Date.now();
	const canIssueStatement = () => withinBudget(startedMs);
	const repo = new MediaUsageRepository(db);
	const leaseToken = ulid();
	const claim = await repo.claimMediaUsageCleanup({
		leaseToken,
		leaseDurationSeconds: MEDIA_USAGE_CLEANUP_LEASE_MS / 1e3,
		nextEligibleDelaySeconds: MEDIA_USAGE_CLEANUP_INTERVAL_MS / 1e3,
		sweepSafetyWindowSeconds: MEDIA_USAGE_CLEANUP_SAFETY_WINDOW_MS / 1e3
	});
	if (!claim) return emptyResult("skipped", elapsedSince(startedMs));
	let candidateRows = 0;
	let deletedOrphans = 0;
	let deletedStale = 0;
	let deletedAbandoned = 0;
	let deletedWriteLeases = 0;
	let backlogLowerBound = 0;
	let scanHasMore = false;
	let nextCursor = claim.cursor;
	let sweepComplete = false;
	try {
		if (canIssueStatement()) deletedWriteLeases = await repo.deleteExpiredGenerationWriteLeases(MEDIA_USAGE_CLEANUP_WRITE_LEASE_DELETE_LIMIT, cleanupLease(leaseToken), canIssueStatement);
		const cutoff = claim.scanBeforeAt;
		const candidates = await repo.findMediaUsageCleanupCandidates({
			cutoff,
			cursor: claim.cursor,
			limit: MEDIA_USAGE_CLEANUP_CANDIDATE_LIMIT,
			cleanupLease: cleanupLease(leaseToken),
			canIssueStatement
		});
		if (candidates) {
			candidateRows = candidates.length;
			scanHasMore = candidates.length === MEDIA_USAGE_CLEANUP_CANDIDATE_LIMIT;
			const selected = selectCleanupCandidates(candidates, claim.claimedAt);
			backlogLowerBound = selected.orphanIds.length + selected.staleIds.length + selected.abandonedIds.length;
			const completedTargets = /* @__PURE__ */ new Set();
			let canContinue = true;
			if (canIssueStatement() && selected.orphanIds.length > 0) {
				deletedOrphans = await repo.deleteOrphanOccurrencesOlderThan(cutoff, selected.orphanIds.length, {
					candidateIds: selected.orphanIds,
					cleanupLease: cleanupLease(leaseToken),
					canIssueStatement
				});
				canContinue = deletedOrphans === selected.orphanIds.length;
				if (canContinue) completedTargets.add("orphan");
			}
			if (canContinue && canIssueStatement() && selected.staleIds.length > 0) {
				deletedStale = await repo.deleteStaleGenerationsOlderThan(cutoff, selected.staleIds.length, {
					candidateIds: selected.staleIds,
					cleanupLease: cleanupLease(leaseToken),
					canIssueStatement
				});
				canContinue = deletedStale === selected.staleIds.length;
				if (canContinue) completedTargets.add("stale");
			}
			if (canContinue && canIssueStatement() && selected.abandonedIds.length > 0) {
				deletedAbandoned = await repo.deleteAbandonedGenerationsOlderThan(cutoff, selected.abandonedIds.length, {
					candidateIds: selected.abandonedIds,
					cleanupLease: cleanupLease(leaseToken),
					canIssueStatement
				});
				if (deletedAbandoned === selected.abandonedIds.length) completedTargets.add("abandoned");
			}
			const hasIncompleteTargets = selected.entries.some((entry) => entry.target !== null && !completedTargets.has(entry.target));
			sweepComplete = !scanHasMore && selected.entries.length === candidates.length && !hasIncompleteTargets;
			nextCursor = sweepComplete ? null : cursorAfterCompletedCandidates(selected, completedTargets, claim.cursor);
		}
		const durationMs = elapsedSince(startedMs);
		return {
			status: await repo.completeMediaUsageCleanup({
				leaseToken,
				nextCursor,
				sweepComplete,
				candidateCount: candidateRows,
				deletedOrphans,
				deletedStale,
				deletedAbandoned,
				deletedWriteLeases,
				backlogLowerBound,
				scanHasMore,
				durationMs
			}) ? "completed" : "skipped",
			candidateRows,
			deletedRows: deletedOrphans + deletedStale + deletedAbandoned,
			deletedOrphans,
			deletedStale,
			deletedAbandoned,
			deletedWriteLeases,
			backlogLowerBound,
			scanHasMore,
			durationMs
		};
	} catch (error) {
		const durationMs = elapsedSince(startedMs);
		const failures = Math.min(claim.consecutiveFailures + 1, 5);
		try {
			await repo.failMediaUsageCleanup({
				leaseToken,
				retryDelaySeconds: failureDelayMs(failures) / 1e3,
				consecutiveFailures: failures,
				durationMs,
				errorCode: "MEDIA_USAGE_CLEANUP_FAILED"
			});
		} catch (failureError) {
			console.error("[media-usage-cleanup] Failed to record cleanup failure:", failureError);
		}
		console.error("[media-usage-cleanup] Cleanup failed:", error);
		return {
			...emptyResult("failed", durationMs),
			candidateRows,
			deletedRows: deletedOrphans + deletedStale + deletedAbandoned,
			deletedOrphans,
			deletedStale,
			deletedAbandoned,
			deletedWriteLeases,
			backlogLowerBound,
			scanHasMore
		};
	}
}
function selectCleanupCandidates(candidates, activeLeaseAt) {
	const orphanIds = [];
	const staleIds = [];
	const abandonedIds = [];
	const entries = [];
	for (const candidate of candidates) {
		if (hasActiveWriteLease(candidate, activeLeaseAt)) {
			entries.push({
				candidate,
				target: null
			});
			continue;
		}
		const target = cleanupTarget(candidate);
		if (target === null) {
			entries.push({
				candidate,
				target: null
			});
			continue;
		}
		if (orphanIds.length + staleIds.length + abandonedIds.length >= MEDIA_USAGE_CLEANUP_DELETE_LIMIT) break;
		if (target === "orphan") orphanIds.push(candidate.id);
		if (target === "stale") staleIds.push(candidate.id);
		if (target === "abandoned") abandonedIds.push(candidate.id);
		entries.push({
			candidate,
			target
		});
	}
	return {
		orphanIds,
		staleIds,
		abandonedIds,
		entries
	};
}
function cleanupTarget(candidate) {
	if (candidate.currentGeneration === null) return "orphan";
	if (candidate.currentGeneration === candidate.generation || candidate.indexedAt === null) return null;
	return candidate.createdAt < candidate.indexedAt ? "stale" : "abandoned";
}
function hasActiveWriteLease(candidate, activeLeaseAt) {
	return candidate.writeLeaseExpiresAt !== null && candidate.writeLeaseExpiresAt > activeLeaseAt;
}
function cursorFor(candidate) {
	return {
		createdAt: candidate.createdAt,
		id: candidate.id
	};
}
function cursorAfterCompletedCandidates(selected, completedTargets, priorCursor) {
	let cursor = priorCursor;
	for (const entry of selected.entries) {
		if (entry.target !== null && !completedTargets.has(entry.target)) break;
		cursor = cursorFor(entry.candidate);
	}
	return cursor;
}
function emptyResult(status, durationMs) {
	return {
		status,
		candidateRows: 0,
		deletedRows: 0,
		deletedOrphans: 0,
		deletedStale: 0,
		deletedAbandoned: 0,
		deletedWriteLeases: 0,
		backlogLowerBound: 0,
		scanHasMore: false,
		durationMs
	};
}
function withinBudget(startedMs) {
	return elapsedSince(startedMs) < MEDIA_USAGE_CLEANUP_TIME_BUDGET_MS;
}
function elapsedSince(startedMs) {
	return Math.max(0, Date.now() - startedMs);
}
function failureDelayMs(consecutiveFailures) {
	return Math.min(2 ** (consecutiveFailures - 1), 15) * MEDIA_USAGE_CLEANUP_INTERVAL_MS;
}
function cleanupLease(leaseToken) {
	return { leaseToken };
}
/**
* System cleanup
*
* Runs periodic maintenance tasks that prevent unbounded accumulation of
* expired or stale data. Called from cron scheduler ticks and (for latency-
* sensitive subsystems) inline during relevant requests.
*
* Each subsystem cleanup is independent and non-fatal -- if one fails, the
* rest still run. Failures are logged but never surface to callers.
*/
/** Most tags Cloudflare accepts in one purge call. */
var PURGE_TAG_BATCH = 100;
var REVISION_KEEP_COUNT = 50;
var REVISION_PRUNE_BATCH_SIZE = 10;
/**
* Revoking a refresh token finds the access tokens issued from it through its
* row, and those can outlive it by one access token lifetime. A device code's
* row is what lets a client that is still polling get `expired_token`.
*/
var OAUTH_EXPIRY_GRACE_MS = ACCESS_TOKEN_TTL_SECONDS * 1e3;
/**
* `@emdash-cms/auth-atproto` stores the OAuth state of each sign-in it starts
* in `_plugin_storage`. A state is valid for 10 minutes and is otherwise only
* deleted by the callback that presents it. Earlier versions of the provider
* also stored a `sessions` row per account that nothing reads.
*/
var ATPROTO_STORAGE_NAMESPACE = "auth:atproto";
var ATPROTO_STATE_MAX_AGE_MS = 36e5;
/**
* Decide whether the full system cleanup should run for this tick.
*
* Bookkeeping cleanup is expensive on serverless free tiers with tight CPU
* budgets, so it runs once per hour on the top of the hour. The per-minute
* path keeps only scheduled publishing, cron tasks, and the heartbeat.
*/
function shouldRunSystemCleanup(currentTime, lastRunAt) {
	if (currentTime.getUTCMinutes() !== 0) return false;
	if (!lastRunAt) return true;
	return currentTime.getTime() - lastRunAt.getTime() >= 33e5;
}
/**
* Run all system cleanup tasks.
*
* Safe to call frequently -- each subsystem tolerates repeated calls, and
* repeated calls with nothing to clean are cheap.
*
* @param db - The database instance
* @param storage - Optional storage backend for deleting orphaned files.
*   When omitted, pending upload DB rows are still deleted but the
*   corresponding files in object storage are not removed.
* @param invalidateRouteCache - Purges route cache tags; called with the media
*   tags of the stored files this run removed.
*/
async function runSystemCleanup(db, storage, invalidateRouteCache) {
	const removedKeys = [];
	const result = {
		challenges: -1,
		expiredTokens: -1,
		oauthTokens: -1,
		authorizationCodes: -1,
		deviceCodes: -1,
		atprotoStorage: -1,
		pendingUploads: -1,
		pendingUploadFiles: -1,
		uploadAttempts: -1,
		revisionsPruned: -1,
		mediaUsage: -1,
		notFoundLog: -1,
		transferStaging: -1
	};
	try {
		result.challenges = await cleanupExpiredChallenges(db);
	} catch (error) {
		console.error("[cleanup] Failed to clean expired challenges:", error);
	}
	try {
		await createKyselyAdapter(db).deleteExpiredTokens();
		result.expiredTokens = 0;
	} catch (error) {
		console.error("[cleanup] Failed to clean expired tokens:", error);
	}
	try {
		const orphanedKeys = await new MediaRepository(db).cleanupPendingUploads();
		result.pendingUploads = orphanedKeys.length;
		if (storage && orphanedKeys.length > 0) {
			let filesDeleted = 0;
			for (const key of orphanedKeys) try {
				await storage.delete(key);
				filesDeleted++;
				removedKeys.push(key);
			} catch (error) {
				console.error(`[cleanup] Failed to delete storage file ${key}:`, error);
			}
			result.pendingUploadFiles = filesDeleted;
		} else result.pendingUploadFiles = 0;
	} catch (error) {
		console.error("[cleanup] Failed to clean pending uploads:", error);
	}
	try {
		const mediaRepo = new MediaRepository(db);
		const completedAttemptsDeleted = await mediaRepo.deleteCompletedUploadAttempts();
		if (!storage) result.uploadAttempts = completedAttemptsDeleted;
		else {
			const storageKeys = await mediaRepo.findUploadAttemptsForCleanup();
			let attemptsDeleted = completedAttemptsDeleted;
			for (const storageKey of storageKeys) if (await removeUploadAttempt(storage, mediaRepo, storageKey)) {
				attemptsDeleted++;
				removedKeys.push(storageKey);
			}
			result.uploadAttempts = attemptsDeleted;
		}
	} catch (error) {
		console.error("[cleanup] Failed to clean media upload attempts:", error);
	}
	if (invalidateRouteCache) {
		const tags = removedKeys.filter(isCacheableMediaKey).map(mediaCacheTag);
		for (const batch of chunks(tags, PURGE_TAG_BATCH)) try {
			await invalidateRouteCache(batch);
		} catch (error) {
			console.error("[cleanup] Failed to purge removed media from the route cache:", error);
		}
	}
	try {
		const stateCutoff = (/* @__PURE__ */ new Date(Date.now() - ATPROTO_STATE_MAX_AGE_MS)).toISOString();
		const deleted = await db.deleteFrom("_plugin_storage").where("plugin_id", "=", ATPROTO_STORAGE_NAMESPACE).where((eb) => eb.or([eb("collection", "=", "sessions"), eb.and([eb("collection", "=", "states"), eb("created_at", "<", stateCutoff)])])).executeTakeFirst();
		result.atprotoStorage = Number(deleted.numDeletedRows);
	} catch (error) {
		console.error("[cleanup] Failed to clean Atmosphere sign-in storage:", error);
	}
	const oauthCutoff = new Date(Date.now() - OAUTH_EXPIRY_GRACE_MS).toISOString();
	try {
		const deleted = await db.deleteFrom("_emdash_oauth_tokens").where("expires_at", "<", oauthCutoff).executeTakeFirst();
		result.oauthTokens = Number(deleted.numDeletedRows);
	} catch (error) {
		console.error("[cleanup] Failed to clean expired OAuth tokens:", error);
	}
	try {
		const { cleanupExpiredAuthorizationCodes } = await import("./oauth-authorization-C0hR1WmY_Qss4mfx3.mjs").then((n) => n.i);
		result.authorizationCodes = await cleanupExpiredAuthorizationCodes(db);
	} catch (error) {
		console.error("[cleanup] Failed to clean expired authorization codes:", error);
	}
	try {
		const deleted = await db.deleteFrom("_emdash_device_codes").where("expires_at", "<", oauthCutoff).executeTakeFirst();
		result.deviceCodes = Number(deleted.numDeletedRows);
	} catch (error) {
		console.error("[cleanup] Failed to clean expired device codes:", error);
	}
	try {
		result.revisionsPruned = await pruneQueuedRevisions(db);
	} catch (error) {
		console.error("[cleanup] Failed to prune revisions:", error);
	}
	try {
		const mediaUsage = await cleanupMediaUsage(db);
		result.mediaUsage = mediaUsage.status === "failed" ? -1 : mediaUsage.deletedRows;
	} catch (error) {
		console.error("[cleanup] Failed to clean media usage:", error);
	}
	try {
		result.notFoundLog = await new RedirectRepository(db).cleanup404Log();
	} catch (error) {
		console.error("[cleanup] Failed to cap the 404 log:", error);
	}
	if (storage) try {
		const { collectTransferStaging } = await import("./gc-bF9-gw-d_BmeNVSMn.mjs");
		result.transferStaging = (await collectTransferStaging(db, storage)).collected;
	} catch (error) {
		console.error("[transfer] Failed to collect transfer staging:", error);
	}
	else result.transferStaging = 0;
	return result;
}
async function pruneQueuedRevisions(db) {
	const queued = await db.selectFrom("_emdash_revision_prune_queue").selectAll().orderBy("revision_id").limit(REVISION_PRUNE_BATCH_SIZE).execute();
	const revisionRepo = new RevisionRepository(db);
	let totalPruned = 0;
	for (const row of queued) try {
		totalPruned += await revisionRepo.pruneQueuedEntry(row.collection, row.entry_id, row.revision_id, REVISION_KEEP_COUNT);
	} catch (error) {
		console.error(`[cleanup] Failed to prune revisions for ${row.collection}/${row.entry_id}:`, error);
	}
	return totalPruned;
}
/** Plugin ID for the built-in default comment moderator */
var DEFAULT_COMMENT_MODERATOR_PLUGIN_ID = "emdash-default-comment-moderator";
/**
* The comment:moderate handler for the built-in default moderator.
*/
async function defaultCommentModerate(event, _ctx) {
	const { comment, collectionSettings, priorApprovedCount } = event;
	if (collectionSettings.commentsAutoApproveUsers && comment.authorUserId) return {
		status: "approved",
		reason: "Authenticated CMS user"
	};
	if (collectionSettings.commentsModeration === "none") return {
		status: "approved",
		reason: "Moderation disabled"
	};
	if (collectionSettings.commentsModeration === "first_time" && priorApprovedCount > 0) return {
		status: "approved",
		reason: "Returning commenter"
	};
	return {
		status: "pending",
		reason: "Held for review"
	};
}
/**
* Default cap on items promoted per collection in a single sweep. Bounds the
* publish/webhook fan-out of one tick so a large backlog can't exhaust a Worker
* invocation's CPU/subrequest budget; the remainder drains on later ticks.
*/
var SCHEDULED_PUBLISH_BATCH_LIMIT = 100;
var SCHEDULED_PUBLISH_CURSOR_PREFIX = "emdash:scheduled-publish-cursor:";
function scheduledPublishCursorKey(collection) {
	return `${SCHEDULED_PUBLISH_CURSOR_PREFIX}${collection}`;
}
function isScheduledPublishCursor(value) {
	return typeof value === "object" && value !== null && "scheduledAt" in value && typeof value.scheduledAt === "string" && "id" in value && typeof value.id === "string";
}
/**
* `publishDueContent`, plus the next upcoming scheduled time when
* `upcomingUntil` is set.
*/
async function sweepScheduledContent(db, options = {}) {
	const { publish, onPublished, limit = SCHEDULED_PUBLISH_BATCH_LIMIT, currentTime = /* @__PURE__ */ new Date(), upcomingUntil } = options;
	const published = [];
	let collections;
	try {
		collections = await new SchemaRegistry(db).listCollections();
	} catch (error) {
		console.error("[scheduled-publish] Failed to list collections:", error);
		return {
			published,
			nextScheduledAt: null
		};
	}
	const repo = new ContentRepository(db);
	const optionsRepo = new OptionsRepository(db);
	const doPublish = publish ?? ((collection, id, opts) => handleContentPublish(db, collection, id, opts));
	const batchLimit = limit > 0 ? limit : void 0;
	let dueCollections;
	try {
		dueCollections = await findTypesWithDueContent(db, collections.map((collection) => collection.slug), currentTime);
	} catch (error) {
		console.error("[scheduled-publish] Failed to find collections with due content:", error);
	}
	for (const collection of collections) {
		if (dueCollections && !dueCollections.has(collection.slug)) continue;
		try {
			let cursor;
			let cursorRevision = null;
			if (batchLimit !== void 0) try {
				const stored = await optionsRepo.getVersioned(scheduledPublishCursorKey(collection.slug));
				cursorRevision = stored?.revision ?? null;
				if (isScheduledPublishCursor(stored?.value)) cursor = stored.value;
			} catch (error) {
				console.error(`[scheduled-publish] Failed to read cursor for "${collection.slug}":`, error);
			}
			let due = await repo.findReadyToPublish(collection.slug, batchLimit, currentTime, cursor);
			if (cursor && due.length === 0) due = await repo.findReadyToPublish(collection.slug, batchLimit, currentTime);
			const batch = [];
			for (const item of due) {
				const publishedAt = item.publishedAt == null ? item.scheduledAt ?? void 0 : void 0;
				const result = await doPublish(collection.slug, item.id, {
					publishedAt,
					requireScheduledDue: true,
					expectedScheduledAt: item.scheduledAt ?? void 0,
					currentTime
				});
				if (result.success) batch.push({
					collection: collection.slug,
					id: item.id
				});
				else if (result.error?.code === "NOT_DUE" || result.error?.code === "PUBLISH_REJECTED" || result.error?.code === "CONFLICT") {} else console.error(`[scheduled-publish] Failed to publish ${collection.slug}/${item.id}:`, result.error);
			}
			const lastAttempted = due.at(-1);
			if (batchLimit !== void 0 && lastAttempted?.scheduledAt) try {
				await optionsRepo.compareAndSet(scheduledPublishCursorKey(collection.slug), cursorRevision, {
					scheduledAt: lastAttempted.scheduledAt,
					id: lastAttempted.id
				});
			} catch (error) {
				console.error(`[scheduled-publish] Failed to save cursor for "${collection.slug}":`, error);
			}
			if (batch.length > 0) {
				published.push(...batch);
				if (onPublished) try {
					await onPublished(batch);
				} catch (error) {
					console.error(`[scheduled-publish] onPublished failed after "${collection.slug}" batch:`, error);
				}
			}
		} catch (error) {
			console.error(`[scheduled-publish] Sweep failed for "${collection.slug}":`, error);
		}
	}
	let nextScheduledAt = null;
	if (upcomingUntil) try {
		nextScheduledAt = await findNextScheduledAt(db, collections.map((collection) => collection.slug), currentTime, upcomingUntil);
	} catch (error) {
		console.error("[scheduled-publish] Failed to find upcoming scheduled content:", error);
	}
	return {
		published,
		nextScheduledAt
	};
}
/**
* EmDashRuntime - Core runtime for EmDash CMS
*
* Manages database, storage, plugins (trusted + sandboxed), hooks, and
* provides handlers for content/media operations.
*
* Created once per worker lifetime, cached and reused across requests.
*/
var LEADING_SLASH_PATTERN = /^\//;
var LOCALE_CASING_REPAIR_OPTION = "emdash:repair_locale_casing";
var SETUP_COMPLETE_OPTION = "emdash:setup_complete";
var PLUGIN_COMMENT_STATUSES = /* @__PURE__ */ new Set([
	"approved",
	"pending",
	"spam"
]);
function assertPluginCommentStatus(value, name) {
	if (!PLUGIN_COMMENT_STATUSES.has(value)) throw Object.assign(/* @__PURE__ */ new Error(`${name} must be one of: approved, pending, spam`), { code: "COMMENT_STATUS_INVALID" });
}
function refusePluginStatusWrite(input) {
	if (!Object.hasOwn(input, "status")) return;
	throw Object.assign(/* @__PURE__ */ new Error("status cannot be set in content data; use content.publish(), content.unpublish() or content.schedule()"), {
		name: "VALIDATION_ERROR",
		code: "VALIDATION_ERROR"
	});
}
function getLocaleCasingRepairVersion(locales) {
	if (locales.length === 0) return null;
	return `1:${locales.toSorted().join(",")}`;
}
/**
* Parse a JSON column expected to contain an array of strings.
*
* Throws on malformed JSON rather than returning []; callers are responsible
* for deciding how to handle/log the error. Empty string / null inputs return
* [] (they represent "no value"). Non-string array entries are filtered out.
*/
function parseStringArray(raw) {
	if (!raw) return [];
	const parsed = JSON.parse(raw);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter((v) => typeof v === "string");
}
function isModerationDecision(value) {
	if (typeof value !== "object" || value === null || !("status" in value)) return false;
	if (value.status !== "pending" && value.status !== "approved" && value.status !== "spam") return false;
	return !("reason" in value) || value.reason === void 0 || typeof value.reason === "string";
}
var DRAFT_ONLY_UPDATE_KEYS = /* @__PURE__ */ new Set([
	"data",
	"slug",
	"locale",
	"skipRevision",
	"references",
	"actor",
	"migrateBlocks",
	"replaceBlocks"
]);
function sameJsonValue(left, right) {
	if (left === right) return true;
	if (typeof left === "number" && typeof right === "number" && Number.isNaN(left) && Number.isNaN(right)) return true;
	if (left instanceof Date || right instanceof Date) return left instanceof Date && right instanceof Date && left.getTime() === right.getTime();
	if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
	if (Array.isArray(left) || Array.isArray(right)) {
		if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
		return left.every((item, index) => sameJsonValue(item, right[index]));
	}
	const leftEntries = Object.entries(left).filter(([, value]) => value !== void 0);
	const rightEntries = new Map(Object.entries(right).filter(([, value]) => value !== void 0));
	if (leftEntries.length !== rightEntries.size) return false;
	return leftEntries.every(([key, value]) => rightEntries.has(key) && sameJsonValue(value, rightEntries.get(key)));
}
function normalizeDraftFieldValue(value, fieldType) {
	if (value === void 0 || value === null) return null;
	if (fieldType === "boolean") {
		if (value === true || value === 1) return true;
		if (value === false || value === 0) return false;
	}
	return value;
}
function hasDraftDataChanged(params) {
	const { baseData, mergedData, existingData, existingSlug, fieldTypes, knownFieldSlugs, stagedReferences, stagedReferenceBaselines } = params;
	if (knownFieldSlugs) {
		for (const key of Object.keys(baseData)) if (!key.startsWith("_") && !knownFieldSlugs.has(key)) return true;
	}
	const keys = /* @__PURE__ */ new Set();
	for (const key of Object.keys(baseData)) if (!key.startsWith("_")) keys.add(key);
	for (const key of Object.keys(mergedData)) if (!key.startsWith("_")) keys.add(key);
	for (const key of keys) {
		const fieldType = fieldTypes.get(key);
		const baseValue = Object.hasOwn(baseData, key) ? baseData[key] : existingData[key];
		const nextValue = Object.hasOwn(mergedData, key) ? mergedData[key] : existingData[key];
		if (!sameJsonValue(normalizeDraftFieldValue(baseValue, fieldType), normalizeDraftFieldValue(nextValue, fieldType))) return true;
	}
	const baseSlug = Object.hasOwn(baseData, "_slug") ? baseData._slug : existingSlug;
	const nextSlug = Object.hasOwn(mergedData, "_slug") ? mergedData._slug : existingSlug;
	if (!sameJsonValue(baseSlug ?? null, nextSlug ?? null)) return true;
	if (stagedReferences) {
		const prevStaged = readStagedReferences(baseData);
		for (const [fieldSlug, nextGroups] of Object.entries(stagedReferences)) {
			const prevGroups = prevStaged?.[fieldSlug] ?? stagedReferenceBaselines?.[fieldSlug] ?? [];
			if (prevGroups.length !== nextGroups.length || prevGroups.some((group, index) => group !== nextGroups[index])) return true;
		}
	}
	return false;
}
/** Field types whose schema is an array, so a stored blank string can never validate. */
var ARRAY_FIELD_TYPES = /* @__PURE__ */ new Set([
	"portableText",
	"multiSelect",
	"repeater"
]);
var MAX_DRAFT_STAGE_ATTEMPTS = 32;
var PLUGIN_INVOCATION_RELEASE_GRACE_MS = 6e4;
function isContentSaveHook(hookName) {
	return hookName === "content:beforeSave" || hookName === "content:afterSave";
}
function isContentDeleteHook(hookName) {
	return hookName === "content:beforeDelete" || hookName === "content:afterDelete";
}
/** Publish errors a scheduled retry cannot clear: the entry has to change first. */
var SCHEDULED_REFUSAL_CODES = /* @__PURE__ */ new Set(["VALIDATION_ERROR", "SLUG_CONFLICT"]);
function listConflict() {
	return {
		success: false,
		error: {
			code: "LIST_CONFLICT",
			message: LIST_CONFLICT_MESSAGE
		}
	};
}
/**
* A `ContentSaveRejectedError` carries a message the plugin wrote for the
* editor; every other exception stays internal and is replaced by a generic
* message so hook internals cannot leak through the API.
*/
function beforeSaveFailure(error) {
	if (isContentSaveRejection(error)) {
		const sandbox = getSandboxSaveRejectionDetails(error);
		if (sandbox) return {
			success: false,
			error: {
				code: ErrorCode.SAVE_REJECTED,
				message: error.message,
				details: sandbox
			}
		};
		return {
			success: false,
			error: {
				code: ErrorCode.SAVE_REJECTED,
				message: error.message
			}
		};
	}
	console.error("EmDash: content:beforeSave hook failed:", error);
	return {
		success: false,
		error: {
			code: ErrorCode.CONTENT_HOOK_ERROR,
			message: "A plugin hook failed while saving content"
		}
	};
}
/**
* How a draft save's revision is credited. Only an autosave replaces the draft revision it builds
* on, and only when that one is an autosave too. An autosave names the save's editors, then the
* names it carries from the replaced autosave (or that revision's author when it names none), once
* each and latest first. A kept save names only the editors its caller passed, once each.
* `replaced` is the draft revision the save builds on, or null when there is none or it is also
* the live revision.
*/
function revisionCredit(input) {
	const { autosave, actorId, editedBy, replaced } = input;
	if (!autosave) return {
		kind: null,
		editedBy: editedBy?.length ? [...new Set(editedBy)] : null,
		replaces: false
	};
	const replaces = replaced?.kind === "autosave";
	const own = editedBy ?? (actorId ? [actorId] : []);
	const carried = replaces ? replaced.editedBy ?? (replaced.authorId ? [replaced.authorId] : []) : [];
	const names = [.../* @__PURE__ */ new Set([...own, ...carried])];
	return {
		kind: "autosave",
		editedBy: names.length > 0 ? names : null,
		replaces
	};
}
/**
* Convert a ContentItem to Record<string, unknown> for hook consumption.
* Hooks receive the full item as a flat record.
*/
function contentItemToRecord(item) {
	return { ...item };
}
function toPluginContentItem(item) {
	return {
		id: item.id,
		type: item.type,
		slug: item.slug,
		status: item.status,
		locale: item.locale,
		data: item.data,
		createdAt: item.createdAt,
		updatedAt: item.updatedAt,
		publishedAt: item.publishedAt,
		scheduledAt: item.scheduledAt,
		authorId: item.authorId,
		translationGroup: item.translationGroup,
		liveRevisionId: item.liveRevisionId,
		draftRevisionId: item.draftRevisionId,
		version: item.version,
		...item.seo === void 0 ? {} : { seo: item.seo }
	};
}
/**
* Db init lock reclaim deadline. Derived from the migration race wait so
* they can't drift apart: a healthy init can legitimately block for the
* full MIGRATION_RACE_WAIT_MS inside waitForConcurrentMigrator, plus cold
* connect and migrator work, before it should be presumed dead. The outer
* runtime init lock (middleware.ts) must use a strictly larger deadline —
* it wraps create() → getDatabase() → this lock, and equal deadlines would
* let the outer reclaim while the inner is legitimately still working.
*/
var DB_INIT_DEADLINE_MS = MIGRATION_RACE_WAIT_MS + 2e4;
/**
* Db cache + its init lock live on globalThis behind a Symbol: the bundler
* can duplicate this module across SSR chunks (same reasoning as
* request-cache.ts), and a duplicated cache/lock would mean concurrent
* independent db inits — and duplicate migrators — per isolate.
*/
var DB_HOLDER_KEY = Symbol.for("emdash:db-cache");
var globalSymbolStore = globalThis;
function getDbHolder() {
	let holder = globalSymbolStore[DB_HOLDER_KEY];
	if (!holder) {
		holder = {
			cache: /* @__PURE__ */ new Map(),
			lock: createInitLock(),
			failures: /* @__PURE__ */ new Map()
		};
		globalSymbolStore[DB_HOLDER_KEY] = holder;
	}
	holder.failures ??= /* @__PURE__ */ new Map();
	return holder;
}
/**
* After a database init fails (migrations threw), skip re-attempting for
* this long. Cold isolates still get one attempt each, so a transient
* failure heals on its own; a persistently failing migration is retried at
* most once per backoff window per isolate instead of on every request.
*/
var DB_INIT_FAILURE_BACKOFF_MS = 3e4;
/** The failure a db init is still backing off from, if any. */
function activeInitFailure(holder, cacheKey) {
	const failure = holder.failures.get(cacheKey);
	if (!failure) return void 0;
	if (Date.now() - failure.at < DB_INIT_FAILURE_BACKOFF_MS) return failure;
	holder.failures.delete(cacheKey);
}
/**
* The most content rows auto mode migrates inside a deployed Worker request.
* Datetime normalization (079) issues about one statement per row it changes,
* a paid Worker invocation stops at 10,000 subrequests and 30 s of CPU by
* default, and the migrations around it need some of that budget too.
*/
var WORKER_AUTO_MIGRATION_CONTENT_ROW_LIMIT = 5e3;
/** Local development enforces no Worker limits, and Node has none. */
function autoMigrationContentRowLimit() {
	return typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent.includes("Cloudflare-Workers") ? WORKER_AUTO_MIGRATION_CONTENT_ROW_LIMIT : void 0;
}
/**
* Auto-seed runs at most once per isolate per database. Its lock + "done" set
* live on globalThis (same bundler-duplication reasoning as the db cache) so a
* reclaimed-and-rerun `create()` can't seed a second time concurrently. The
* lock polls rather than sharing a promise, so it is safe to await across a
* cancelled owner in workerd.
*/
var SEED_HOLDER_KEY = Symbol.for("emdash:seed-state");
function getSeedHolder() {
	let holder = globalSymbolStore[SEED_HOLDER_KEY];
	if (!holder) {
		holder = {
			done: /* @__PURE__ */ new Set(),
			lock: createInitLock()
		};
		globalSymbolStore[SEED_HOLDER_KEY] = holder;
	}
	return holder;
}
var storageCache = /* @__PURE__ */ new Map();
var sandboxedPluginCache = /* @__PURE__ */ new Map();
var sandboxedManifestCache = /* @__PURE__ */ new Map();
/**
* Per-tier sets of `${pluginId}:${version}` keys present in
* `sandboxedPluginCache`. Used during sync to know which entries belong
* to which install source so we can invalidate only what belongs to the
* tier currently being synced.
*/
var marketplacePluginKeys = /* @__PURE__ */ new Set();
var registryPluginKeys = /* @__PURE__ */ new Set();
var INSTALLED_PLUGIN_REFRESH_RETRY_MS = 5e3;
/**
* Manifest metadata for runtime-installed sandboxed plugins (marketplace
* and registry both). Keyed by `pluginId`; readers don't care which
* source the plugin came from. Named `marketplace*` for legacy reasons.
*/
var marketplaceManifestCache = /* @__PURE__ */ new Map();
/** Route metadata for sandboxed plugins: pluginId -> routeName -> RouteMeta */
var sandboxedRouteMetaCache = /* @__PURE__ */ new Map();
var sandboxRunner = null;
function allowedBrowserImageHosts(capabilities, allowedHosts) {
	if (capabilities.includes("network:request:unrestricted") || capabilities.includes("network:fetch:any")) return ["*"];
	if (capabilities.includes("network:request") || capabilities.includes("network:fetch")) return allowedHosts.flatMap((pattern) => normalizeHostPattern(pattern) ?? []);
	return [];
}
/**
* EmDashRuntime - singleton per worker
*/
var EmDashRuntime = class EmDashRuntime {
	/**
	* The singleton database instance (worker-lifetime cached).
	* Use the `db` getter instead — it checks the request context first
	* for per-request overrides (D1 read replica sessions, DO multi-site).
	*/
	_db;
	storage;
	configuredPlugins;
	sandboxedPlugins;
	sandboxedPluginEntries;
	/**
	* Schema registry bound to the current request/event-scoped connection.
	* Built per access (SchemaRegistry just wraps a db) against `this.db`, the
	* ALS-aware getter — never a captured snapshot of the singleton. On a
	* connection-backed adapter (Postgres over Hyperdrive) a captured singleton
	* would query a socket opened by an earlier event and trip workerd's
	* cross-request I/O guard; the catch in handlers like handleContentUpdate
	* would then silently treat a revision-enabled collection as non-revisioned
	* and write draft edits to live columns. Same reasoning as the per-call
	* registry in _buildManifest().
	*/
	get schemaRegistry() {
		return new SchemaRegistry(this.db);
	}
	_hooks;
	config;
	mediaProviders;
	mediaProviderEntries;
	cronExecutor;
	email;
	cronScheduler;
	_rooms = null;
	enabledPlugins;
	pluginStates;
	activePluginContentActions = /* @__PURE__ */ new Map();
	pendingPluginAfterHooks = /* @__PURE__ */ new Map();
	activePluginInvocations = /* @__PURE__ */ new Set();
	/** Timed-out sandbox invocations whose later actions must schedule hooks without another flush. */
	releasedPluginInvocations = /* @__PURE__ */ new Set();
	pluginInvocationCacheInvalidators = /* @__PURE__ */ new Map();
	/** The hook each running sandbox hook invocation was started for, by invocation key. */
	pluginInvocationHooks = /* @__PURE__ */ new Map();
	pluginContentCacheInvalidator;
	/**
	* Isolate-lifetime guard so FTS indexes are verified at most once per
	* worker rather than on every admin request. See ensureSearchHealthy().
	* Uses the poison-immune single-flight cache (never a shared awaitable
	* promise) so a cancelled first caller can't wedge later ones.
	*/
	_searchHealthCache = createSingleFlightCache();
	/** Current hook pipeline. Use the `hooks` getter for external access. */
	get hooks() {
		return this._hooks;
	}
	/** All plugins eligible for the hook pipeline (includes built-in plugins).
	*  Stored so we can rebuild the pipeline when plugins are enabled/disabled. */
	allPipelinePlugins;
	/**
	* Plugin IDs whose declared storage indexes have been materialized without
	* errors. Per-plugin tracking lets retries target only the plugins that
	* failed a previous synchronization, and it keeps newly-installed plugins
	* from being treated as ready before their own indexes exist.
	*/
	storageIndexesReady = /* @__PURE__ */ new Set();
	pluginStateLock = createInitLock();
	appliedPluginGeneration = -1n;
	pluginStateSnapshot;
	installedPluginSandboxAvailable;
	pluginPipelineDirty = false;
	pluginRefreshFailures = /* @__PURE__ */ new Map();
	storageIndexSyncStates = /* @__PURE__ */ new Map();
	/** Factory options for the hook pipeline context factory */
	pipelineFactoryOptions;
	/** Dependencies needed for exclusive hook resolution */
	runtimeDeps;
	/** Mutable ref for the cron invokeCronHook closure to read the current pipeline */
	pipelineRef;
	commentModerationInProgress = /* @__PURE__ */ new Set();
	/**
	* Get the database instance for the current request.
	*
	* Checks the ALS-based request context first — middleware sets a
	* per-request Kysely instance there for D1 read replica sessions
	* or DO preview databases. Falls back to the singleton instance.
	*/
	get db() {
		const ctx = getRequestContext();
		if (ctx?.db) return ctx.db;
		return this._db;
	}
	/** Co-editing rooms, or null where co-editing is off or this host can't run rooms. */
	get rooms() {
		return this._rooms;
	}
	/** Bind the platform cache provider used by plugin actions, including request-less cron hooks. */
	setPluginContentCacheInvalidator(invalidateContentCache) {
		this.pluginContentCacheInvalidator = invalidateContentCache;
	}
	constructor(parts) {
		this.installedPluginSandboxAvailable = parts.installedPluginSandboxAvailable ?? false;
		this.pluginStateSnapshot = parts.pluginStateSnapshot;
		this.appliedPluginGeneration = parts.pluginStateSnapshot?.generation ?? -1n;
		this._db = parts.db;
		this.storage = parts.storage;
		this.configuredPlugins = parts.configuredPlugins;
		this.sandboxedPlugins = parts.sandboxedPlugins;
		this.sandboxedPluginEntries = parts.sandboxedPluginEntries;
		this._hooks = parts.hooks;
		this.enabledPlugins = parts.enabledPlugins;
		this.pluginStates = parts.pluginStates;
		this.config = parts.config;
		this.mediaProviders = parts.mediaProviders;
		this.mediaProviderEntries = parts.mediaProviderEntries;
		this.cronExecutor = parts.cronExecutor;
		this.cronScheduler = parts.cronScheduler;
		this.email = parts.emailPipeline;
		this.allPipelinePlugins = parts.allPipelinePlugins;
		this.pipelineFactoryOptions = parts.pipelineFactoryOptions;
		this.runtimeDeps = parts.runtimeDeps;
		this.pipelineRef = parts.pipelineRef;
	}
	/**
	* Get the sandbox runner instance (for marketplace install/update)
	*/
	getSandboxRunner() {
		return sandboxRunner;
	}
	/**
	* Whether the sandbox bypass mode (sandbox: false) is active.
	* Marketplace install/update handlers use this to skip the
	* SANDBOX_NOT_AVAILABLE gate, since the bypass path loads
	* marketplace plugins in-process via syncMarketplacePlugins().
	*/
	isSandboxBypassed() {
		return this.runtimeDeps.sandboxBypassed === true;
	}
	/**
	* Publish any content whose scheduled time has passed.
	* Returns the items promoted so callers can invalidate their cache tags.
	*/
	async publishScheduled() {
		const { published } = await this.publishScheduledWithFence();
		return published;
	}
	async publishScheduledWithFence(onPublished, upcomingUntil, currentTime = this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date()) {
		const recordWrite = await assertSiteWriteAllowed(this.db);
		const invalidate = this.pluginContentCacheInvalidator;
		const result = await sweepScheduledContent(this.db, {
			publish: (collection, id, options) => this.handleContentPublish(collection, id, {
				...options,
				origin: { source: "scheduler" }
			}),
			onPublished: onPublished ?? (invalidate ? (refs) => invalidate([...new Set(refs.flatMap(({ collection, id }) => [collection, id]))]) : void 0),
			currentTime,
			upcomingUntil
		});
		if (result.published.length > 0) await recordWrite();
		return result;
	}
	/**
	* Waits for each upcoming scheduled time up to `until` and sweeps again at
	* that moment, so content goes live on time even when the next platform
	* tick starts late. The sweep's fence re-checks every item, so a concurrent
	* tick racing for the same item publishes it once.
	*/
	async publishAtScheduledTimes(first, until, onPublished) {
		const now = () => this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date();
		const sleep = this.runtimeDeps.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
		const published = [];
		let next = first;
		while (next) {
			let currentTime = now();
			for (let attempt = 0; currentTime < next && attempt < 3; attempt++) {
				await sleep(next.getTime() - currentTime.getTime());
				currentTime = now();
			}
			if (currentTime < next) break;
			const result = await this.publishScheduledWithFence(onPublished, until, currentTime);
			published.push(...result.published);
			if (result.nextScheduledAt && result.nextScheduledAt <= currentTime) break;
			next = result.nextScheduledAt;
		}
		return published;
	}
	/**
	* Run the scheduled-maintenance batch: cron tasks, scheduled publishing,
	* and hourly system cleanup. For request-less drivers — the Cloudflare
	* `scheduled()` handler invokes this from a Cron Trigger. (On Node the
	* timer-based scheduler drives the same work itself.)
	*
	* Full cleanup runs only on the top of the hour so per-minute work stays
	* proportional to what is due; the heartbeat and scheduled publish sweep
	* still run every tick.
	*
	* Each step is independent and non-fatal. Returns the content promoted
	* by the publishing sweep so the caller can purge edge-cache tags.
	*
	* `onPublished` (optional) is awaited after each collection's batch so a
	* request-less driver can invalidate edge-cache tags incrementally rather
	* than only after the whole sweep — bounding stale-cache exposure if the
	* runtime is killed mid-sweep.
	*/
	async runScheduledTasks(options = {}) {
		const { published } = await this.runScheduledTasksWithStats(options);
		return { published };
	}
	async runScheduledTasksWithStats(options = {}) {
		if (options.invalidateContentCache) this.pluginContentCacheInvalidator = options.invalidateContentCache;
		try {
			await this.ensureStorageIndexesSynced();
		} catch (error) {
			console.error("[plugins] Storage index sync failed:", error);
		}
		const currentTime = this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date();
		const requestedWindowMs = options.publishUpcomingWithinMs ?? 0;
		const upcomingWindowMs = Number.isFinite(requestedWindowMs) ? requestedWindowMs : 0;
		const upcomingUntil = upcomingWindowMs > 0 ? new Date(currentTime.getTime() + upcomingWindowMs) : void 0;
		const [processed, { published }] = await Promise.all([this.runCronTick(), this.runScheduledMaintenanceTick({
			onPublished: options.onPublished,
			upcomingUntil
		}, currentTime)]);
		return {
			processed,
			published
		};
	}
	async runCronTick() {
		if (!this.cronExecutor) return 0;
		let processed = 0;
		try {
			processed = await this.cronExecutor.tick();
		} catch (error) {
			console.error("[cron] Tick failed:", error);
		}
		try {
			await this.cronExecutor.recoverStaleLocks();
		} catch (error) {
			console.error("[cron] Stale lock recovery failed:", error);
		}
		return processed;
	}
	/**
	* Time-gated maintenance pass shared by Cloudflare `scheduled()` and the
	* Node timer scheduler. Scheduled publishing and the heartbeat check run every
	* tick; the heavier bookkeeping cleanups run only on the top of the hour so
	* per-minute work stays proportional to what is actually due. This keeps the
	* cold-start CPU budget on Workers Free from being consumed by cleanup
	* queries on every quiet-hours tick.
	*/
	async runScheduledMaintenanceTick(options, currentTime) {
		let sweep = {
			published: [],
			nextScheduledAt: null
		};
		try {
			sweep = await this.publishScheduledWithFence(options.onPublished, options.upcomingUntil, currentTime);
		} catch (error) {
			console.error("[scheduled-publish] Sweep failed:", error);
		}
		const upcoming = options.upcomingUntil && sweep.nextScheduledAt ? this.publishAtScheduledTimes(sweep.nextScheduledAt, options.upcomingUntil, options.onPublished).catch((error) => {
			console.error("[scheduled-publish] Upcoming publication failed:", error);
			return [];
		}) : void 0;
		await this.runSystemCleanupIfDue(currentTime);
		try {
			await this.ensureStorageIndexesSynced();
		} catch (error) {
			console.error("[plugins] Storage index sync failed:", error);
		}
		await maybeRunScheduledBackup(this.db, this.storage ?? void 0);
		await recordSchedulerHeartbeatSafely(this.db, currentTime);
		const published = [...sweep.published];
		if (upcoming) published.push(...await upcoming);
		return { published };
	}
	lastSystemCleanupAt = null;
	shouldRunSystemCleanup(currentTime) {
		return shouldRunSystemCleanup(currentTime, this.lastSystemCleanupAt);
	}
	async runSystemCleanupIfDue(currentTime) {
		if (!this.shouldRunSystemCleanup(currentTime)) return;
		this.lastSystemCleanupAt = currentTime;
		try {
			await runSystemCleanup(this.db, this.storage ?? void 0, this.pluginContentCacheInvalidator);
		} catch (error) {
			console.error("[cleanup] System cleanup failed:", error);
		}
		if (this._rooms) try {
			await this._rooms.expireIdle();
		} catch (error) {
			console.error("[co-editing] Hourly room drop failed:", error);
		}
	}
	/**
	* Build the deduplicated set of plugins that may declare storage indexes.
	* Includes configured/trusted plugins, adapted sandboxed plugins, and cached
	* marketplace/registry manifests for plugins that may not have been loaded
	* into the pipeline yet.
	*/
	getStorageIndexPlugins() {
		const map = /* @__PURE__ */ new Map();
		for (const plugin of this.allPipelinePlugins) map.set(plugin.id, plugin);
		for (const manifest of marketplaceManifestCache.values()) if (!map.has(manifest.id)) map.set(manifest.id, manifest);
		return map;
	}
	async runStorageIndexSync(pluginId, isCurrentClaim, syncState, readRegistry) {
		const candidates = [...this.getStorageIndexPlugins().values()].filter((plugin) => !this.storageIndexesReady.has(plugin.id) && plugin.id === pluginId);
		const errors = [];
		const db = this.db.withPlugin({
			transformQuery: ({ node }) => {
				if (!isCurrentClaim()) {
					syncState.needsReconciliation = true;
					this.storageIndexesReady.delete(pluginId);
					throw new Error("Storage index synchronization superseded");
				}
				return node;
			},
			transformResult: async ({ result }) => result
		});
		for (const plugin of candidates) try {
			const stored = readRegistry ? (await readRegistry()).filter((row) => row.plugin_id === plugin.id) : await db.selectFrom("_plugin_indexes").select(["collection", "index_name"]).where("plugin_id", "=", plugin.id).execute();
			if (!isCurrentClaim()) continue;
			const storage = { ...plugin.storage };
			const expected = /* @__PURE__ */ new Map();
			for (const [collection, config] of Object.entries(storage)) expected.set(collection, new Set(getStorageIndexDefinitions(config.indexes, config).map((entry) => generateIndexName(plugin.id, collection, entry.fields, { unique: entry.unique }))));
			let hasExtra = false;
			for (const row of stored) {
				if (!expected.get(row.collection)?.delete(row.index_name)) hasExtra = true;
				if (!Object.hasOwn(storage, row.collection)) storage[row.collection] = { indexes: [] };
			}
			const hasMissing = [...expected.values()].some((names) => names.size > 0);
			if (syncState.needsReconciliation || hasExtra || hasMissing) {
				syncState.needsReconciliation = true;
				const result = await syncDeclaredStorageIndexes(db, [{
					id: plugin.id,
					storage
				}], { trackDrop: async (drop) => {
					syncState.pendingDrops++;
					try {
						return await drop();
					} finally {
						syncState.pendingDrops--;
					}
				} });
				errors.push(...result.errors);
				if (!result.ok) continue;
				if (isCurrentClaim()) syncState.needsReconciliation = false;
			}
			if (isCurrentClaim() && syncState.pendingDrops === 0 && this.getStorageIndexPlugins().get(plugin.id) === plugin) this.storageIndexesReady.add(plugin.id);
		} catch (error) {
			console.error(`[plugins] Failed to check storage indexes for ${plugin.id}:`, error);
			errors.push({
				pluginId: plugin.id,
				collection: "(sync)",
				index: "(sync)",
				error: error instanceof Error ? error.message : String(error)
			});
		}
		return {
			ok: errors.length === 0,
			errors
		};
	}
	invalidateStorageIndexReadiness(pluginId) {
		this.storageIndexesReady.delete(pluginId);
	}
	/**
	* Ensure declared storage indexes are ready before state-changing plugin
	* work runs. Returns `true` only when the requested plugin (or all plugins,
	* when no ID is given) has been successfully synchronized. Uses a single
	* reclaimable lock per plugin. Waiters poll readiness rather than awaiting
	* another request's promise, which can be stranded by cancellation on Workers.
	*/
	async ensureStorageIndexesSynced(pluginId) {
		if (pluginId) return this.ensurePluginStorageIndexesSynced(pluginId);
		let registry;
		const readRegistry = () => registry ??= this.db.selectFrom("_plugin_indexes").select([
			"plugin_id",
			"collection",
			"index_name"
		]).execute();
		return (await Promise.all(Array.from(this.getStorageIndexPlugins().keys(), (id) => this.ensurePluginStorageIndexesSynced(id, readRegistry)))).every(Boolean);
	}
	async ensurePluginStorageIndexesSynced(pluginId, readRegistry) {
		if (this.storageIndexesReady.has(pluginId)) return true;
		const declaration = this.getStorageIndexPlugins().get(pluginId);
		if (!declaration) return false;
		let state = this.storageIndexSyncStates.get(pluginId);
		if (!state) {
			state = {
				lock: createInitLock(),
				needsReconciliation: false,
				pendingDrops: 0
			};
			this.storageIndexSyncStates.set(pluginId, state);
		}
		const syncState = state;
		const failureAtCall = syncState.lastFailure;
		const isReady = () => this.getStorageIndexPlugins().get(pluginId) === declaration && this.storageIndexesReady.has(pluginId);
		try {
			return await initWithLock(syncState.lock, () => {
				if (this.getStorageIndexPlugins().get(pluginId) !== declaration) return false;
				if (isReady()) return true;
				if (syncState.lastFailure !== failureAtCall && syncState.lastFailure?.declaration === declaration) return false;
				return null;
			}, async (isCurrentClaim) => {
				if (syncState.pendingDrops > 0) return false;
				await this.runStorageIndexSync(pluginId, isCurrentClaim, syncState, readRegistry);
				const ready = isReady();
				if (isCurrentClaim() && !ready) syncState.lastFailure = { declaration };
				return ready;
			}, { anchor: (promise) => after(() => promise) });
		} catch (error) {
			console.error(`[plugins] Storage index sync failed for ${pluginId}:`, error);
			return false;
		}
	}
	/**
	* Stop the cron scheduler gracefully.
	* Call during worker shutdown or hot-reload.
	*/
	async stopCron() {
		if (this.cronScheduler) await this.cronScheduler.stop();
	}
	/** Stop background work and discard loaded sandbox isolates. */
	async shutdown() {
		await this._rooms?.shutdown();
		await this.stopCron();
		sandboxRunner?.setCommentModerate?.(null);
		await sandboxRunner?.terminateAll();
		sandboxRunner = null;
		sandboxedPluginCache.clear();
		sandboxedManifestCache.clear();
		sandboxedRouteMetaCache.clear();
		marketplaceManifestCache.clear();
		marketplacePluginKeys.clear();
		registryPluginKeys.clear();
	}
	/**
	* Update in-memory plugin status and rebuild the hook pipeline.
	*
	* Rebuilding the pipeline ensures disabled plugins' hooks stop firing
	* and re-enabled plugins' hooks start firing again without a restart.
	* Exclusive hook selections are re-resolved after each rebuild.
	*/
	async setPluginStatus(pluginId, status, generation) {
		const repo = new PluginStateRepository(this.db);
		await this.withPluginStateLock(async (isCurrentClaim) => {
			const previousPlugin = this.allPipelinePlugins.find((plugin) => plugin.id === pluginId);
			const deactivation = status === "inactive" && this.isPluginEnabled(pluginId) && previousPlugin ? {
				plugin: previousPlugin,
				pipeline: this._hooks
			} : void 0;
			try {
				let snapshot;
				if (generation !== void 0) {
					snapshot = await repo.getSnapshot();
					if (!isCurrentClaim()) return;
					if (this.pluginStateSnapshot && this.pluginStateSnapshot.generation > snapshot.generation) snapshot = this.pluginStateSnapshot;
					if (snapshot.generation < generation) throw new Error("Plugin snapshot precedes the committed mutation");
					if (snapshot.states.find((state) => state.pluginId === pluginId)?.status !== status) {
						await this.applyPluginStateSnapshot(snapshot, isCurrentClaim, pluginId);
						return;
					}
				}
				await this.updatePluginStatus(pluginId, status, isCurrentClaim, snapshot, deactivation);
				if (isCurrentClaim() && snapshot) await this.applyPluginStateSnapshot(snapshot, isCurrentClaim, pluginId);
			} catch (error) {
				if (isCurrentClaim()) throw error;
			}
		});
	}
	async updatePluginStatus(pluginId, status, isCurrentClaim, snapshot, deactivation) {
		this.pluginStates.set(pluginId, status);
		this.pluginPipelineDirty = true;
		if (status === "active") try {
			await this.pluginForStatusLifecycle(pluginId, isCurrentClaim, snapshot);
			if (!isCurrentClaim()) return;
			this.setSandboxedPluginActive(pluginId, true);
			this.enabledPlugins.add(pluginId);
			await this.finishPluginPipeline(isCurrentClaim);
			if (!isCurrentClaim()) return;
			const results = await this._hooks.runPluginActivate(pluginId);
			if (!isCurrentClaim()) return;
			const failure = results.find((result) => !result.success);
			if (failure) throw failure.error ?? /* @__PURE__ */ new Error("Plugin activation failed");
		} catch (error) {
			if (!isCurrentClaim()) return;
			this.pluginStates.set(pluginId, "inactive");
			this.setSandboxedPluginActive(pluginId, false);
			this.enabledPlugins.delete(pluginId);
			this.pluginPipelineDirty = true;
			await this.finishPluginPipeline(isCurrentClaim);
			throw error;
		}
		else try {
			const plugin = await this.pluginForStatusLifecycle(pluginId, isCurrentClaim, snapshot, false);
			if (!isCurrentClaim()) return;
			this.setSandboxedPluginActive(pluginId, true);
			await (deactivation && deactivation.plugin === plugin ? deactivation.pipeline : plugin ? this.statusLifecyclePipeline(plugin) : this._hooks).runPluginDeactivate(pluginId);
		} finally {
			if (isCurrentClaim()) {
				this.setSandboxedPluginActive(pluginId, false);
				this.enabledPlugins.delete(pluginId);
				for (const key of [...registryPluginKeys, ...marketplacePluginKeys]) if (key.slice(0, key.lastIndexOf(":")) === pluginId) await this.discardRuntimePlugin(key, isCurrentClaim);
				await this.finishPluginPipeline(isCurrentClaim);
			}
		}
	}
	async pluginForStatusLifecycle(pluginId, isCurrentClaim, snapshot = this.pluginStateSnapshot, required = true) {
		const state = snapshot?.states.find((item) => item.pluginId === pluginId);
		const matches = (plugin) => plugin.id === pluginId && (!state || !this.isRuntimePluginState(state) || plugin.version === this.runtimePluginVersion(state));
		let plugin = this.allPipelinePlugins.find(matches);
		if (!plugin && snapshot && state && this.isRuntimePluginState(state)) {
			if (this.runtimeDeps.sandboxBypassed) {
				if (!required && state.source === "marketplace" && this.storage) try {
					const bundle = await loadBundleFromR2(this.storage, pluginId, this.runtimePluginVersion(state));
					if (!isCurrentClaim()) return;
					if (bundle) {
						const restored = await this.adaptBypassedRuntimePlugin(bundle);
						if (isCurrentClaim()) return restored;
					}
				} catch (error) {
					console.warn(`EmDash: Bypassed teardown unavailable for ${pluginId}:`, error);
				}
				return;
			}
			if (!this.installedPluginSandboxAvailable || !this.storage || !sandboxRunner) return;
			await this.retryRuntimePlugins(snapshot, isCurrentClaim, pluginId, true);
			if (!isCurrentClaim()) return;
			plugin = this.allPipelinePlugins.find(matches);
			if (!plugin) {
				const error = this.pluginRefreshFailures.get(pluginId)?.error ?? /* @__PURE__ */ new Error("Plugin lifecycle is unavailable");
				if (required) throw error;
				console.warn(`EmDash: Skipping unavailable deactivation cleanup for ${pluginId}:`, error);
			}
		}
		return plugin;
	}
	statusLifecyclePipeline(plugin) {
		const pipeline = createHookPipeline([plugin], this.pipelineFactoryOptions);
		pipeline.setContextFactory({
			emailPipeline: this.email ?? void 0,
			cronReschedule: () => this.cronScheduler?.reschedule()
		});
		return pipeline;
	}
	setSandboxedPluginActive(pluginId, active) {
		for (const [key, plugin] of this.sandboxedPlugins) if (key.slice(0, key.lastIndexOf(":")) === pluginId) plugin.setActive?.(active);
	}
	async handlePluginEnable(pluginId) {
		return enableRuntimePlugin(this, pluginId);
	}
	async handlePluginDisable(pluginId) {
		return disableRuntimePlugin(this, pluginId);
	}
	/** Run teardown before bundle deletion, including plugins already disabled in this isolate. */
	async runPluginUninstallLifecycle(pluginId, deleteData) {
		try {
			await this.withPluginStateLock(async (isCurrentClaim) => {
				let warned = false;
				const current = () => {
					const held = isCurrentClaim();
					if (!held && !warned) {
						warned = true;
						console.warn(`EmDash: Uninstall cleanup for ${pluginId} was superseded; remaining cleanup was skipped`);
					}
					return held;
				};
				let snapshot = await new PluginStateRepository(this.db).getSnapshot();
				if (!current()) return;
				if (this.pluginStateSnapshot && this.pluginStateSnapshot.generation > snapshot.generation) snapshot = this.pluginStateSnapshot;
				await this.applyPluginStateSnapshot(snapshot, current, pluginId);
				if (!current()) return;
				const active = snapshot.states.find((state) => state.pluginId === pluginId)?.status === "active";
				try {
					const plugin = await this.pluginForStatusLifecycle(pluginId, current, snapshot, false);
					if (!current()) return;
					const pipeline = plugin ? this.statusLifecyclePipeline(plugin) : this._hooks;
					this.setSandboxedPluginActive(pluginId, true);
					if (active) try {
						await pipeline.runPluginDeactivate(pluginId);
					} catch (error) {
						console.error(`EmDash: Plugin ${pluginId} deactivate hook failed during uninstall:`, error);
					}
					if (!current()) return;
					if ((await pipeline.runPluginUninstall(pluginId, deleteData)).length === 0) await this.findSandboxedPlugin(pluginId)?.invokeHook("plugin:uninstall", { deleteData });
				} finally {
					if (current()) {
						this.setSandboxedPluginActive(pluginId, active);
						if (!active) {
							for (const key of [...registryPluginKeys, ...marketplacePluginKeys]) if (key.slice(0, key.lastIndexOf(":")) === pluginId) await this.discardRuntimePlugin(key, current);
						}
						await this.finishPluginPipeline(current);
					}
				}
			});
		} catch (error) {
			console.error(`EmDash: Plugin ${pluginId} uninstall hook failed:`, error);
		}
	}
	async runPluginInstallLifecycle(pluginId) {
		await this._hooks.runPluginInstall(pluginId);
		await this._hooks.runPluginActivate(pluginId);
	}
	async runPluginActivateLifecycle(pluginId) {
		await this._hooks.runPluginActivate(pluginId);
	}
	/**
	* Run install → activate once for each loaded plugin registered in the
	* integration config that has no `_plugin_state` row.
	*
	* Only the isolate whose insert creates the row runs the hooks. A plugin
	* whose own hooks fail is recorded as inactive rather than retried on later
	* boots; re-enabling it from the admin runs `plugin:activate`. Sandbox
	* unavailability leaves no state so the next boot can retry.
	*/
	async installUnrecordedConfigPlugins(configPlugins, recordedStates) {
		const stateRepo = new PluginStateRepository(this.db);
		const failed = [];
		let sandboxReadinessFailed = false;
		let sandboxReadiness;
		const recordFailure = async (plugin, hook, error) => {
			if (this.sandboxedPlugins.has(`${plugin.id}:${plugin.version}`) && (error?.name === "SandboxUnavailableError" || error instanceof HookTimeoutError && sandboxRunner && !sandboxRunner.isHealthy())) {
				sandboxReadiness = void 0;
				await stateRepo.delete(plugin.id, {
					version: plugin.version,
					source: "config",
					status: "active"
				});
				this.pluginStates.delete(plugin.id);
				console.warn(`EmDash: Sandbox unavailable for config plugin "${plugin.id}"; retrying on next boot:`, error);
				return;
			}
			console.error(`EmDash: ${hook} failed for config plugin "${plugin.id}"; disabling it:`, error);
			failed.push(plugin);
		};
		for (const plugin of configPlugins) {
			if (recordedStates.has(plugin.id)) continue;
			try {
				if (this.sandboxedPlugins.has(`${plugin.id}:${plugin.version}`) && (plugin.hooks["plugin:install"] || plugin.hooks["plugin:activate"])) {
					if (sandboxReadinessFailed) continue;
					try {
						await (sandboxReadiness ??= sandboxRunner?.ensureRunning?.({ waitForPendingRestart: true }) ?? Promise.resolve());
						if (sandboxRunner && !sandboxRunner.isHealthy()) throw new SandboxUnavailableError(plugin.id, sandboxRunner.unavailableReason?.() ?? "not ready");
					} catch (error) {
						sandboxReadinessFailed = true;
						console.warn(`EmDash: Sandbox not ready for config plugin "${plugin.id}"; retrying on next boot:`, error);
						continue;
					}
				}
				if (!await stateRepo.createActiveIfAbsent(plugin.id, plugin.version, "config")) continue;
				this.pluginStates.set(plugin.id, "active");
				const installFailure = (await this._hooks.runPluginInstall(plugin.id)).find((result) => !result.success);
				if (installFailure) {
					await recordFailure(plugin, "plugin:install", installFailure.error);
					continue;
				}
				if (this.sandboxedPlugins.has(`${plugin.id}:${plugin.version}`) && plugin.hooks["plugin:activate"] && sandboxRunner && !sandboxRunner.isHealthy()) {
					await recordFailure(plugin, "plugin:activate", new SandboxUnavailableError(plugin.id, sandboxRunner.unavailableReason?.() ?? "not ready"));
					continue;
				}
				const activateFailure = (await this._hooks.runPluginActivate(plugin.id)).find((result) => !result.success);
				if (activateFailure) await recordFailure(plugin, "plugin:activate", activateFailure.error);
			} catch (error) {
				console.error(`EmDash: Config plugin "${plugin.id}" install/activate failed:`, error);
			}
		}
		if (failed.length === 0) return;
		for (const plugin of failed) {
			try {
				await stateRepo.disable(plugin.id, plugin.version);
				await setCronTasksEnabled(this.db, plugin.id, false);
			} catch (error) {
				console.error(`EmDash: Failed to record config plugin "${plugin.id}" as disabled:`, error);
			}
			this.pluginStates.set(plugin.id, "inactive");
			this.setSandboxedPluginActive(plugin.id, false);
			this.enabledPlugins.delete(plugin.id);
		}
		await this.rebuildHookPipeline();
	}
	/**
	* Rebuild the hook pipeline from the current set of enabled plugins.
	*
	* Filters `allPipelinePlugins` to only those in `enabledPlugins`,
	* creates a fresh HookPipeline, re-resolves exclusive hook selections,
	* and re-wires the context factory so existing references (cron
	* callbacks, email pipeline) use the new pipeline.
	*/
	async rebuildHookPipeline(isCurrentClaim = () => true) {
		const newPipeline = createHookPipeline(this.allPipelinePlugins.filter((p) => this.enabledPlugins.has(p.id)), this.pipelineFactoryOptions);
		await EmDashRuntime.resolveExclusiveHooks(newPipeline, this.db, this.runtimeDeps);
		if (!isCurrentClaim()) return;
		if (this.email) newPipeline.setContextFactory({ emailPipeline: this.email });
		newPipeline.setContextFactory({ cronReschedule: () => this.cronScheduler?.reschedule() });
		if (this.email) this.email.setPipeline(newPipeline);
		this.pipelineRef.current = newPipeline;
		this._hooks = newPipeline;
	}
	/** Reconcile locally committed marketplace mutations through the shared state lock. */
	async syncMarketplacePlugins() {
		if (!this.config.marketplace) return;
		await this.syncPluginState();
	}
	/** Reconcile locally committed registry mutations through the shared state lock. */
	async syncRegistryPlugins() {
		if (!getRegistryConfigInput(this.config.registry)) return;
		await this.syncPluginState();
	}
	withPluginStateLock(run) {
		return initWithLock(this.pluginStateLock, () => null, run, { anchor: (promise) => after(() => promise) });
	}
	async syncPluginState() {
		const repo = new PluginStateRepository(this.db);
		const writtenGeneration = repo.getLastWrittenGeneration();
		if (!this.runtimeDeps.sandboxBypassed && sandboxRunner) this.installedPluginSandboxAvailable = sandboxRunner.isAvailable();
		try {
			await this.withPluginStateLock(async (isCurrentClaim) => {
				const snapshot = await repo.getSnapshot();
				if (!isCurrentClaim()) return;
				if (writtenGeneration !== void 0 && snapshot.generation < writtenGeneration) throw new Error("Plugin snapshot precedes the committed mutation");
				await this.applyPluginStateSnapshot(snapshot, isCurrentClaim);
				if (!isCurrentClaim()) return;
				if (this.pluginStateSnapshot) await this.retryRuntimePlugins(this.pluginStateSnapshot, isCurrentClaim);
				await this.finishPluginPipeline(isCurrentClaim);
			});
		} catch (error) {
			console.error("EmDash: Failed to synchronize plugin state:", error);
		}
	}
	/** Whether route lookup may need runtime-installed plugin state. Does no I/O. */
	mayNeedInstalledPluginRefresh(pluginId) {
		if (this.runtimeDeps.sandboxBypassed || !this.storage || !this.installedPluginSandboxAvailable) return false;
		if (!this.config.marketplace && !getRegistryConfigInput(this.config.registry)) return false;
		return !(this.sandboxedPluginEntries.some((entry) => entry.id === pluginId) || this.configuredPlugins.some((plugin) => plugin.id === pluginId) && !marketplaceManifestCache.has(pluginId));
	}
	/** Refresh route state before authentication without polling on ordinary pages. */
	async refreshInstalledPluginRoute(pluginId) {
		if (!this.mayNeedInstalledPluginRefresh(pluginId)) return;
		await this.refreshPluginState(pluginId);
	}
	/** Apply newer generation-tagged snapshots; callers choose their freshness boundary. */
	async refreshPluginState(requestedPluginId) {
		const repo = new PluginStateRepository(this.db);
		const generation = await repo.getGeneration();
		const pending = this.pluginStateSnapshot;
		if (generation > this.appliedPluginGeneration || pending && pending.generation > this.appliedPluginGeneration || this.pluginPipelineDirty || (requestedPluginId ? this.needsPluginRetry(requestedPluginId) : pending?.states.some((state) => this.needsPluginRetry(state.pluginId)))) await this.withPluginStateLock(async (isCurrentClaim) => {
			let snapshot = this.pluginStateSnapshot;
			if (!snapshot || generation > snapshot.generation) {
				snapshot = await repo.getSnapshot();
				if (!isCurrentClaim()) return;
				if (snapshot.generation < generation) throw new Error("Plugin snapshot precedes its generation");
			}
			await this.applyPluginStateSnapshot(snapshot, isCurrentClaim, requestedPluginId);
			if (!isCurrentClaim()) return;
			if (this.pluginStateSnapshot) await this.retryRuntimePlugins(this.pluginStateSnapshot, isCurrentClaim, requestedPluginId);
			await this.finishPluginPipeline(isCurrentClaim);
		});
		if (requestedPluginId) {
			const state = this.pluginStateSnapshot?.states.find((item) => item.pluginId === requestedPluginId);
			if (state?.status === "active") {
				const failure = this.pluginRefreshFailures.get(requestedPluginId);
				if (failure?.stateKey === this.pluginStateFingerprint(state)) throw failure.error;
			}
		}
	}
	pluginStateFingerprint(state) {
		return JSON.stringify([
			state.source,
			state.status,
			state.version,
			state.marketplaceVersion,
			state.installedAt,
			state.activatedAt,
			state.deactivatedAt
		]);
	}
	runtimePluginVersion(state) {
		return state.source === "marketplace" ? state.marketplaceVersion ?? state.version : state.version;
	}
	isRuntimePluginState(state) {
		return state.source === "marketplace" && !!this.config.marketplace || state.source === "registry" && !!getRegistryConfigInput(this.config.registry);
	}
	needsPluginRetry(pluginId) {
		const state = this.pluginStateSnapshot?.states.find((item) => item.pluginId === pluginId);
		if (!state || state.status !== "active" || !this.isRuntimePluginState(state)) return false;
		const failure = this.pluginRefreshFailures.get(pluginId);
		if (failure?.stateKey === this.pluginStateFingerprint(state) && Date.now() < failure.retryAt) return false;
		return !sandboxedPluginCache.has(`${pluginId}:${this.runtimePluginVersion(state)}`);
	}
	async finishPluginPipeline(isCurrentClaim) {
		if (this.pluginPipelineDirty) {
			await this.rebuildHookPipeline(isCurrentClaim);
			if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
			this.pluginPipelineDirty = false;
		}
	}
	async applyPluginStateSnapshot(snapshot, isCurrentClaim, requestedPluginId) {
		if (!isCurrentClaim()) return;
		if (this.pluginStateSnapshot && snapshot.generation < this.pluginStateSnapshot.generation) snapshot = this.pluginStateSnapshot;
		const states = new Map(snapshot.states.map((state) => [state.pluginId, state]));
		if (snapshot.generation <= this.appliedPluginGeneration) {
			if (!this.runtimeDeps.sandboxBypassed) await this.discardInactiveRuntimePlugins(states, isCurrentClaim);
			return;
		}
		this.pluginStateSnapshot = snapshot;
		for (const pluginId of this.pluginStates.keys()) {
			if (states.has(pluginId)) continue;
			this.pluginStates.delete(pluginId);
			this.pluginRefreshFailures.delete(pluginId);
			const configured = this.runtimeDeps.plugins.some((plugin) => plugin.id === pluginId) || this.sandboxedPluginEntries.some((plugin) => plugin.id === pluginId);
			if (this.enabledPlugins.has(pluginId) !== configured) this.pluginPipelineDirty = true;
			if (configured) this.enabledPlugins.add(pluginId);
			else this.enabledPlugins.delete(pluginId);
			this.setSandboxedPluginActive(pluginId, configured);
		}
		for (const state of snapshot.states) {
			const enabled = state.status === "active";
			if (this.enabledPlugins.has(state.pluginId) !== enabled) this.pluginPipelineDirty = true;
			this.pluginStates.set(state.pluginId, state.status);
			if (enabled) this.enabledPlugins.add(state.pluginId);
			else this.enabledPlugins.delete(state.pluginId);
			this.setSandboxedPluginActive(state.pluginId, enabled);
			const failure = this.pluginRefreshFailures.get(state.pluginId);
			if (failure && failure.stateKey !== this.pluginStateFingerprint(state)) this.pluginRefreshFailures.delete(state.pluginId);
		}
		if (this.runtimeDeps.sandboxBypassed) {
			if (this.config.marketplace) await this.syncMarketplacePluginsBypassed(snapshot.states, isCurrentClaim);
		} else {
			await this.discardInactiveRuntimePlugins(states, isCurrentClaim);
			await this.retryRuntimePlugins(snapshot, isCurrentClaim, requestedPluginId);
		}
		await this.finishPluginPipeline(isCurrentClaim);
		if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
		this.appliedPluginGeneration = snapshot.generation;
	}
	async discardInactiveRuntimePlugins(states, isCurrentClaim) {
		for (const key of [...registryPluginKeys, ...marketplacePluginKeys]) {
			const pluginId = key.slice(0, key.lastIndexOf(":"));
			const desired = states.get(pluginId);
			const source = registryPluginKeys.has(key) ? "registry" : "marketplace";
			if (desired?.status === "active" && this.isRuntimePluginState(desired) && desired.source === source) continue;
			await this.discardRuntimePlugin(key, isCurrentClaim);
		}
	}
	async discardRuntimePlugin(key, isCurrentClaim) {
		const pluginId = key.slice(0, key.lastIndexOf(":"));
		try {
			const instance = sandboxedPluginCache.get(key);
			instance?.setActive?.(false);
			await instance?.terminate();
		} catch (error) {
			console.warn(`EmDash: Failed to terminate sandboxed plugin ${key}:`, error);
		}
		if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
		sandboxedPluginCache.delete(key);
		sandboxedManifestCache.delete(key);
		this.sandboxedPlugins.delete(key);
		registryPluginKeys.delete(key);
		marketplacePluginKeys.delete(key);
		sandboxedRouteMetaCache.delete(pluginId);
		marketplaceManifestCache.delete(pluginId);
		this.removePluginFromLists(pluginId);
		this.pluginPipelineDirty = true;
	}
	async retryRuntimePlugins(snapshot, isCurrentClaim, requestedPluginId, includeInactive = false) {
		if (this.runtimeDeps.sandboxBypassed || !this.storage || !sandboxRunner || !this.installedPluginSandboxAvailable) return;
		for (const state of snapshot.states) {
			if (requestedPluginId && state.pluginId !== requestedPluginId) continue;
			if (!includeInactive && state.status !== "active" || !this.isRuntimePluginState(state)) continue;
			const pluginId = state.pluginId;
			const version = this.runtimePluginVersion(state);
			const key = `${pluginId}:${version}`;
			if (sandboxedPluginCache.has(key)) continue;
			const stateKey = this.pluginStateFingerprint(state);
			const failed = this.pluginRefreshFailures.get(pluginId);
			if (failed?.stateKey === stateKey && Date.now() < failed.retryAt) continue;
			try {
				const bundle = await loadBundleFromR2(this.storage, pluginId, version, state.source === "registry" ? "registry" : "marketplace");
				if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
				if (!bundle) throw new Error(`Plugin bundle unavailable: ${pluginId}@${version}`);
				const loaded = await sandboxRunner.load(bundle.manifest, bundle.backendCode);
				if (!isCurrentClaim()) {
					if (sandboxedPluginCache.get(key) !== loaded) await loaded.terminate();
					throw new Error("Plugin synchronization was superseded");
				}
				for (const previous of [...registryPluginKeys, ...marketplacePluginKeys]) if (previous !== key && previous.slice(0, previous.lastIndexOf(":")) === pluginId) await this.discardRuntimePlugin(previous, isCurrentClaim);
				this.invalidateStorageIndexReadiness(pluginId);
				sandboxedPluginCache.set(key, loaded);
				sandboxedManifestCache.set(key, bundle.manifest);
				this.sandboxedPlugins.set(key, loaded);
				this.allPipelinePlugins.push(createSandboxedPluginProxy(bundle.manifest, loaded));
				(state.source === "registry" ? registryPluginKeys : marketplacePluginKeys).add(key);
				this.pluginRefreshFailures.delete(pluginId);
				this.pluginPipelineDirty = true;
				marketplaceManifestCache.set(pluginId, {
					id: bundle.manifest.id,
					version: bundle.manifest.version,
					admin: bundle.manifest.admin,
					mcp: bundle.manifest.mcp,
					storage: bundle.manifest.storage,
					allowedHosts: bundle.manifest.allowedHosts,
					capabilities: bundle.manifest.capabilities
				});
				const routeMeta = /* @__PURE__ */ new Map();
				for (const entry of bundle.manifest.routes) {
					const normalized = normalizeManifestRoute$1(entry);
					routeMeta.set(normalized.name, buildRouteMeta(normalized));
				}
				if (routeMeta.size > 0) sandboxedRouteMetaCache.set(pluginId, routeMeta);
				else sandboxedRouteMetaCache.delete(pluginId);
			} catch (error) {
				if (!isCurrentClaim()) throw error;
				this.pluginRefreshFailures.set(pluginId, {
					stateKey,
					retryAt: Date.now() + INSTALLED_PLUGIN_REFRESH_RETRY_MS,
					error
				});
				console.error(`EmDash: Failed to load plugin ${pluginId}@${version}:`, error);
			}
		}
	}
	/**
	* Remove a plugin from the in-memory pipeline lists by ID.
	* Mutates allPipelinePlugins and configuredPlugins in place.
	*/
	removePluginFromLists(pluginId) {
		this.invalidateStorageIndexReadiness(pluginId);
		const allIdx = this.allPipelinePlugins.findIndex((p) => p.id === pluginId);
		if (allIdx !== -1) {
			this.allPipelinePlugins.splice(allIdx, 1);
			this.pluginPipelineDirty = true;
		}
		const configIdx = this.configuredPlugins.findIndex((p) => p.id === pluginId);
		if (configIdx !== -1) this.configuredPlugins.splice(configIdx, 1);
	}
	/**
	* Sync marketplace plugin metadata in sandbox: false bypass mode.
	*
	* In bypass mode the noop runner can't load plugins, but admin pages,
	* widgets, and route metadata still need to refresh in-process when an
	* admin installs/updates/uninstalls a marketplace plugin. Otherwise the
	* admin UI shows stale data until the server restarts.
	*
	* Lifecycle hooks belong to the mutation owner, not snapshot materialization.
	*
	* Known limitation: bypass plugins are loaded via `import(dataUrl)`,
	* which Node's ESM cache keys on the full URL. Updates create fresh
	* module objects, but old ones remain cached for the worker's lifetime.
	* In practice this is a few KB per update — only matters for sites with
	* very frequent marketplace updates running long-lived processes. The
	* fix would be vm.SourceTextModule for explicit lifecycle management.
	*/
	async syncMarketplacePluginsBypassed(states, isCurrentClaim) {
		if (!this.storage) return;
		try {
			const marketplaceStates = states.filter((state) => state.source === "marketplace");
			const desired = /* @__PURE__ */ new Map();
			for (const state of marketplaceStates) {
				this.pluginStates.set(state.pluginId, state.status);
				if (state.status === "active") this.enabledPlugins.add(state.pluginId);
				else this.enabledPlugins.delete(state.pluginId);
				if (state.status !== "active") continue;
				desired.set(state.pluginId, state.marketplaceVersion ?? state.version);
			}
			const toRemove = [];
			for (const pluginId of marketplaceManifestCache.keys()) if (!desired.has(pluginId)) toRemove.push(pluginId);
			for (const pluginId of toRemove) {
				if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
				marketplaceManifestCache.delete(pluginId);
				sandboxedRouteMetaCache.delete(pluginId);
				this.removePluginFromLists(pluginId);
				this.enabledPlugins.delete(pluginId);
			}
			for (const [pluginId, version] of desired) {
				if (marketplaceManifestCache.get(pluginId)?.version === version && this.configuredPlugins.some((plugin) => plugin.id === pluginId && plugin.version === version)) continue;
				const bundle = await loadBundleFromR2(this.storage, pluginId, version);
				if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
				if (!bundle) {
					console.warn(`EmDash: Marketplace plugin ${pluginId}@${version} not found in R2`);
					continue;
				}
				marketplaceManifestCache.set(pluginId, {
					id: bundle.manifest.id,
					version: bundle.manifest.version,
					admin: bundle.manifest.admin,
					mcp: bundle.manifest.mcp,
					storage: bundle.manifest.storage,
					allowedHosts: bundle.manifest.allowedHosts,
					capabilities: bundle.manifest.capabilities
				});
				if (bundle.manifest.routes.length > 0) {
					const routeMetaMap = /* @__PURE__ */ new Map();
					for (const entry of bundle.manifest.routes) {
						const normalized = normalizeManifestRoute$1(entry);
						routeMetaMap.set(normalized.name, buildRouteMeta(normalized));
					}
					sandboxedRouteMetaCache.set(pluginId, routeMetaMap);
				} else sandboxedRouteMetaCache.delete(pluginId);
				const existing = this.allPipelinePlugins.find((p) => p.id === pluginId);
				if (existing && existing.version === bundle.manifest.version) continue;
				this.invalidateStorageIndexReadiness(pluginId);
				if (existing) this.removePluginFromLists(pluginId);
				try {
					const adapted = await this.adaptBypassedRuntimePlugin(bundle);
					if (!isCurrentClaim()) throw new Error("Plugin synchronization was superseded");
					this.pluginPipelineDirty = true;
					this.allPipelinePlugins.push(adapted);
					this.configuredPlugins.push(adapted);
					this.enabledPlugins.add(adapted.id);
				} catch (error) {
					console.error(`EmDash: Failed to load marketplace plugin ${pluginId}@${version} in-process:`, error);
				}
			}
		} catch (error) {
			console.error("EmDash: Failed to sync marketplace plugins (bypass):", error);
		}
	}
	async adaptBypassedRuntimePlugin(bundle) {
		const { adaptSandboxEntry } = await import("./adapt-sandbox-entry_BJrTIr79.mjs");
		const pluginModule = await import(`data:text/javascript;base64,${Buffer.from(bundle.backendCode).toString("base64")}`);
		return adaptSandboxEntry(pluginModule.default ?? pluginModule, {
			id: bundle.manifest.id,
			version: bundle.manifest.version,
			entrypoint: "",
			capabilities: bundle.manifest.capabilities ?? [],
			allowedHosts: bundle.manifest.allowedHosts ?? [],
			storage: bundle.manifest.storage ?? {},
			adminPages: bundle.manifest.admin?.pages,
			adminWidgets: bundle.manifest.admin?.widgets?.map((w) => ({
				id: w.id,
				title: w.title,
				size: w.size === "full" || w.size === "half" || w.size === "third" ? w.size : void 0
			})),
			settingsSchema: bundle.manifest.admin?.settingsSchema,
			editorPanels: bundle.manifest.admin?.editorPanels,
			editorActions: bundle.manifest.admin?.editorActions,
			mcp: bundle.manifest.mcp
		});
	}
	/**
	* Create and initialize the runtime
	*/
	static async create(deps, timings) {
		setDevServer(false);
		const phase = async (name, desc, fn) => {
			if (!timings) return fn();
			const t0 = performance.now();
			try {
				return await fn();
			} finally {
				timings.push({
					name,
					dur: performance.now() - t0,
					desc
				});
			}
		};
		await phase("rt.secrets", "Validate encryption key", () => validateEncryptionKeyAtStartup());
		const storage = EmDashRuntime.getStorage(deps);
		const configuredLocales = config_default?.i18n?.locales ?? getI18nConfig()?.locales ?? [];
		const localeCasingRepairVersion = getLocaleCasingRepairVersion(configuredLocales);
		const reqCtx = getRequestContext();
		const ownsConfiguredDb = !!deps.config.database && !(reqCtx?.dbIsIsolated && reqCtx.db);
		let coalescingDb;
		let readDbDisposable;
		const disposeReadDb = async () => {
			const disposable = readDbDisposable;
			readDbDisposable = void 0;
			if (!disposable) return;
			try {
				await disposable.destroy();
			} catch {}
		};
		if (ownsConfiguredDb && deps.createCoalescingDialect && deps.config.database) try {
			const dialect = deps.createCoalescingDialect(deps.config.database.config);
			if (dialect) {
				coalescingDb = new Kysely({
					dialect,
					log: kyselyLogOption()
				});
				readDbDisposable = coalescingDb;
			}
		} catch {}
		let missingManualSchemaError;
		const captureMissingManualSchema = (error) => {
			if ((deps.migrationMode ?? "auto") === "manual" && isMissingTableError(error)) missingManualSchemaError ??= error;
		};
		const readSiteInfo = async (readDb) => {
			const siteOpts = await new OptionsRepository(readDb).getMany([
				"site:title",
				"emdash:site_title",
				"site:url",
				"emdash:site_url",
				"emdash:locale",
				LOCALE_CASING_REPAIR_OPTION,
				AUTO_SEED_COMPLETE_OPTION,
				SETUP_COMPLETE_OPTION
			]);
			const siteTitle = resolveSiteTitle(siteOpts.get("site:title"), siteOpts.get("emdash:site_title"));
			const siteUrl = resolveSiteOrigin({
				config: deps.config,
				siteUrlSetting: siteOpts.get("site:url"),
				setupUrl: siteOpts.get("emdash:site_url")
			});
			const locale = siteOpts.get("emdash:locale");
			const repairVersion = siteOpts.get(LOCALE_CASING_REPAIR_OPTION);
			return {
				siteInfo: {
					siteName: deps.siteInfo?.name ?? siteTitle,
					siteUrl: deps.siteInfo?.url ?? siteUrl,
					locale: deps.siteInfo?.locale ?? (typeof locale === "string" ? locale : void 0),
					trailingSlash: deps.siteInfo?.trailingSlash ?? config_default?.trailingSlash
				},
				storedLocaleCasingRepairVersion: typeof repairVersion === "string" ? repairVersion : void 0,
				seedComplete: siteOpts.get(AUTO_SEED_COMPLETE_OPTION) === true,
				setupDone: siteOpts.get(SETUP_COMPLETE_OPTION) === true
			};
		};
		const runColdStartReads = async (readDb) => {
			const reads = {
				pluginStates: /* @__PURE__ */ new Map(),
				pluginStatesRead: false,
				installedPluginStates: [],
				seedCollectionsReadable: false
			};
			const coldStartReads = [
				phase("rt.plugins", "Plugin states", async () => {
					try {
						const snapshot = await new PluginStateRepository(readDb).getSnapshot();
						reads.pluginStates = new Map(snapshot.states.map((state) => [state.pluginId, state.status]));
						reads.pluginStatesRead = true;
						reads.pluginStateSnapshot = snapshot;
						reads.installedPluginStates = snapshot.states.filter((state) => state.source === "marketplace" || state.source === "registry");
					} catch (error) {
						captureMissingManualSchema(error);
					}
				}),
				phase("rt.site", "Site info options", async () => {
					try {
						reads.site = await readSiteInfo(readDb);
					} catch (error) {
						captureMissingManualSchema(error);
					}
				}),
				phase("rt.hookselections", "Exclusive hook selections", async () => {
					const keys = Array.from(/* @__PURE__ */ new Set([
						"comment:moderate",
						"email:deliver",
						...deps.plugins.flatMap((plugin) => Object.entries(plugin.hooks).filter(([, hook]) => hook?.exclusive).map(([name]) => name))
					]), (name) => `${EXCLUSIVE_HOOK_KEY_PREFIX}${name}`);
					try {
						const stored = await new OptionsRepository(readDb).getMany(keys);
						reads.exclusiveHookSelections = new Map(keys.map((key) => [key, stored.get(key)]));
					} catch (error) {
						captureMissingManualSchema(error);
					}
				})
			];
			if (ownsConfiguredDb) coldStartReads.push(phase("rt.seedcheck", "Auto-seed gate", async () => {
				try {
					primeRegisteredCollections((await readDb.selectFrom("_emdash_collections").select("slug").execute()).map((row) => row.slug));
					reads.seedCollectionsReadable = true;
				} catch (error) {
					captureMissingManualSchema(error);
				}
			}));
			await Promise.all(coldStartReads);
			return reads;
		};
		let migrationsCurrent = false;
		let foldedColdStartReads;
		let latestMigrationApplied;
		if (coalescingDb && (deps.migrationMode ?? "auto") === "auto" && EmDashRuntime.databaseNeedsInit(deps)) {
			latestMigrationApplied = isLatestMigrationApplied(coalescingDb).catch(() => void 0);
			foldedColdStartReads = runColdStartReads(coalescingDb);
		}
		let db;
		try {
			db = await phase("rt.db", "DB init + migration policy", async () => {
				const latestApplied = await latestMigrationApplied;
				migrationsCurrent = latestApplied === true;
				return EmDashRuntime.getDatabase(deps, { latestMigrationApplied: latestApplied });
			});
		} catch (error) {
			await foldedColdStartReads?.catch(() => void 0);
			await disposeReadDb();
			throw error;
		}
		const resolveDb = () => {
			return getRequestContext()?.db ?? db;
		};
		const readDb = coalescingDb ?? db;
		const foldedReads = await foldedColdStartReads;
		const reads = foldedReads && migrationsCurrent ? foldedReads : await runColdStartReads(foldedReads ? db : readDb);
		const { pluginStates, pluginStatesRead, installedPluginStates, exclusiveHookSelections, seedCollectionsReadable } = reads;
		let siteInfo = reads.site?.siteInfo;
		const storedLocaleCasingRepairVersion = reads.site?.storedLocaleCasingRepairVersion;
		const seedComplete = reads.site?.seedComplete ?? true;
		const setupDone = reads.site?.setupDone ?? true;
		if (missingManualSchemaError) {
			await disposeReadDb();
			throw missingManualSchemaError;
		}
		if (localeCasingRepairVersion && (configuredLocales.some((locale) => locale.includes("-") || locale !== locale.toLowerCase()) || storedLocaleCasingRepairVersion !== void 0) && storedLocaleCasingRepairVersion !== localeCasingRepairVersion) await phase("rt.locale", "Repair locale casing", async () => {
			await repairLocaleCasing(db, configuredLocales);
			await new OptionsRepository(db).set(LOCALE_CASING_REPAIR_OPTION, localeCasingRepairVersion);
		});
		if (seedCollectionsReadable && !seedComplete && !setupDone) {
			try {
				if ((await activateMediaUsageCapture(db, { writersDrained: true })).outcome !== "active") throw new Error("Fresh-site media usage activation did not complete");
			} catch (error) {
				await disposeReadDb();
				throw error;
			}
			const seedKey = deps.config.database?.entrypoint ?? "default";
			const seedHolder = getSeedHolder();
			try {
				await initWithLock(seedHolder.lock, () => seedHolder.done.has(seedKey) ? true : void 0, async () => {
					const { applySeed } = await import("./apply-DzOFdINY_BfiYvbLl.mjs").then((n) => n.i);
					const { loadSeed } = await import("./load-BWjE1BlD_gkeJKaSz.mjs").then((n) => n.a);
					const { validateSeed } = await import("./validate-bwo3Tu4o_DoWlkxTH.mjs").then((n) => n.r);
					const seed = await loadSeed();
					if (!validateSeed(seed, { validateContent: false }).valid) return false;
					const seedResult = await applySeed(db, seed, { onConflict: "skip" });
					await new OptionsRepository(db).set(AUTO_SEED_COMPLETE_OPTION, true);
					console.log("Auto-seeded default collections");
					if (seedResult.taxonomies.skipped > 0) console.warn(`[auto-seed] Kept ${seedResult.taxonomies.skipped} existing taxonomy definition(s) instead of the seed's. Edit them in the admin, or run \`emdash seed <file> --on-conflict update\` to replace them (this also overwrites other seeded records).`);
					seedHolder.done.add(seedKey);
					return true;
				}, {
					deadlineMs: DB_INIT_DEADLINE_MS,
					anchor: (promise) => after(() => promise)
				});
				try {
					siteInfo = (await readSiteInfo(db)).siteInfo;
				} catch {}
			} catch {}
		}
		await disposeReadDb();
		const enabledPlugins = /* @__PURE__ */ new Set();
		for (const plugin of deps.plugins) {
			const status = pluginStates.get(plugin.id);
			if (status === void 0 || status === "active") enabledPlugins.add(plugin.id);
		}
		const allPipelinePlugins = [...deps.plugins];
		const bypassedPluginsList = [];
		try {
			const smtpPlugin = definePlugin({
				id: SMTP_EMAIL_PLUGIN_ID,
				version: "1.0.0",
				capabilities: ["hooks.email-transport:register"],
				hooks: { "email:deliver": {
					exclusive: true,
					timeout: 3e4,
					handler: createSmtpEmailDeliverFromDb(resolveDb, process.env.EMDASH_ENCRYPTION_KEY ?? null)
				} }
			});
			allPipelinePlugins.push(smtpPlugin);
			enabledPlugins.add(smtpPlugin.id);
		} catch (error) {
			console.warn("[email] Failed to register SMTP email provider:", error);
		}
		try {
			const defaultModeratorPlugin = definePlugin({
				id: DEFAULT_COMMENT_MODERATOR_PLUGIN_ID,
				version: "0.0.0",
				capabilities: ["users:read"],
				hooks: { "comment:moderate": {
					exclusive: true,
					handler: defaultCommentModerate
				} }
			});
			allPipelinePlugins.push(defaultModeratorPlugin);
			enabledPlugins.add(defaultModeratorPlugin.id);
		} catch (error) {
			console.warn("[comments] Failed to register default moderator:", error);
		}
		if (deps.sandboxBypassed && deps.sandboxedPluginEntries.length > 0) {
			if (typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent.includes("Cloudflare-Workers")) throw new Error("sandbox: false is not supported in Cloudflare Workers. Remove the sandbox: false option or use the Cloudflare sandbox runner.");
			console.info("EmDash: Sandbox disabled (sandbox: false). Sandboxed plugins will run in-process without isolation.");
			const bypassedPlugins = await EmDashRuntime.loadBypassedPlugins(deps.sandboxedPluginEntries);
			for (const plugin of bypassedPlugins) {
				allPipelinePlugins.push(plugin);
				bypassedPluginsList.push(plugin);
				const status = pluginStates.get(plugin.id);
				if (status === void 0 || status === "active") enabledPlugins.add(plugin.id);
			}
		}
		if (deps.sandboxBypassed && deps.config.marketplace && storage) {
			const marketplaceBypassed = await EmDashRuntime.loadMarketplacePluginsBypassed(storage, installedPluginStates);
			for (const plugin of marketplaceBypassed) {
				allPipelinePlugins.push(plugin);
				bypassedPluginsList.push(plugin);
				const status = pluginStates.get(plugin.id);
				if (status === void 0 || status === "active") enabledPlugins.add(plugin.id);
			}
		}
		const sandboxedPluginPool = await phase("rt.sandbox", "Sandboxed plugins", () => EmDashRuntime.loadSandboxedPlugins(deps, db, storage, siteInfo));
		for (const [key, plugin] of sandboxedPluginPool) {
			const pluginId = key.slice(0, key.lastIndexOf(":"));
			const status = pluginStates.get(pluginId);
			plugin.setActive?.(status === void 0 || status === "active");
		}
		const installedTierPhases = [];
		if (deps.config.marketplace && storage && !deps.sandboxBypassed) installedTierPhases.push(phase("rt.market", "Marketplace plugins", () => EmDashRuntime.loadInstalledSandboxedPlugins("marketplace", db, storage, deps, sandboxedPluginPool, installedPluginStates, siteInfo)));
		if (getRegistryConfigInput(deps.config.registry) && storage) installedTierPhases.push(phase("rt.registry", "Registry plugins", () => EmDashRuntime.loadInstalledSandboxedPlugins("registry", db, storage, deps, sandboxedPluginPool, installedPluginStates, siteInfo)));
		const installedPluginSandboxAvailable = (await Promise.all(installedTierPhases)).some(Boolean);
		const configuredSandboxIds = new Set(deps.sandboxedPluginEntries.map((entry) => entry.id));
		const sandboxedPlugins = new Map([...sandboxedPluginPool].filter(([pluginKey]) => {
			const pluginId = pluginKey.slice(0, pluginKey.lastIndexOf(":"));
			return configuredSandboxIds.has(pluginId) || pluginStates.get(pluginId) === "active";
		}));
		for (const [pluginKey, instance] of sandboxedPlugins) {
			const manifest = sandboxedManifestCache.get(pluginKey);
			if (!manifest) continue;
			allPipelinePlugins.push(createSandboxedPluginProxy(manifest, instance));
			const status = pluginStates.get(manifest.id);
			if (status === void 0 || status === "active") enabledPlugins.add(manifest.id);
		}
		const runtimeRef = { current: null };
		const requireRuntime = () => {
			if (!runtimeRef.current) throw new Error("EmDash runtime is not ready");
			return runtimeRef.current;
		};
		const { contentActions, contentCreate } = EmDashRuntime.sandboxContentCallbacks(requireRuntime, () => runtimeRef.current);
		const pipelineFactoryOptions = {
			db,
			getDb: resolveDb,
			beforeContentWrite: () => assertSiteWriteAllowed(resolveDb()),
			contentActions,
			now: deps.now,
			storage: storage ?? void 0,
			imagePlaceholders: deps.config.imagePlaceholders ?? true,
			siteInfo,
			commentModerate: (pluginId, id, status, expectedStatus) => {
				const current = runtimeRef.current;
				if (!current) throw new Error("Comment moderation is unavailable during runtime startup");
				return current.handlePluginCommentModerate(pluginId, id, status, expectedStatus);
			}
		};
		const pipeline = createHookPipeline(allPipelinePlugins.filter((p) => enabledPlugins.has(p.id)), pipelineFactoryOptions);
		const mediaProviders = /* @__PURE__ */ new Map();
		const mediaProviderEntries = deps.mediaProviderEntries ?? [];
		const providerContext = {
			db,
			storage,
			getDb: resolveDb
		};
		for (const entry of mediaProviderEntries) try {
			const provider = entry.createProvider(providerContext);
			mediaProviders.set(entry.id, provider);
		} catch (error) {
			console.warn(`Failed to initialize media provider "${entry.id}":`, error);
		}
		await phase("rt.hooks", "Exclusive hook resolution", () => EmDashRuntime.resolveExclusiveHooks(pipeline, db, deps, exclusiveHookSelections));
		const emailPipeline = new EmailPipeline(pipeline);
		if (sandboxRunner) sandboxRunner.setEmailSend((message, pluginId) => emailPipeline.send(message, pluginId));
		const pipelineRef = { current: pipeline };
		const invokeCronHook = async (pluginId, event) => {
			const result = await pipelineRef.current.invokeCronHook(pluginId, event);
			if (!result.success && result.error) throw result.error;
		};
		pipeline.setContextFactory({ emailPipeline });
		let cronExecutor = null;
		let cronScheduler = null;
		await phase("rt.cron", "Cron init", async () => {
			try {
				cronExecutor = new CronExecutor(resolveDb, invokeCronHook, deps.now);
				pipeline.setContextFactory({ cronReschedule: () => cronScheduler?.reschedule() });
				if (deps.createScheduler) {
					const scheduler = deps.createScheduler(cronExecutor);
					cronScheduler = scheduler;
					scheduler.setSystemCleanup(async () => {
						const runtime = runtimeRef.current;
						if (!runtime) return;
						const currentTime = deps.now?.() ?? /* @__PURE__ */ new Date();
						try {
							await runtime.runScheduledMaintenanceTick({}, currentTime);
						} catch (error) {
							console.error("[scheduled] Maintenance tick failed:", error);
						}
					});
					scheduler.start();
				}
			} catch (error) {
				console.warn("[cron] Failed to initialize cron system:", error);
			}
		});
		sandboxRunner?.setCronReschedule?.(() => cronScheduler?.reschedule());
		const runtime = new EmDashRuntime({
			installedPluginSandboxAvailable,
			pluginStateSnapshot: reads.pluginStateSnapshot,
			db,
			storage,
			configuredPlugins: [...deps.plugins, ...bypassedPluginsList],
			sandboxedPlugins,
			sandboxedPluginEntries: deps.sandboxedPluginEntries,
			hooks: pipeline,
			enabledPlugins,
			pluginStates,
			config: deps.config,
			mediaProviders,
			mediaProviderEntries,
			cronExecutor,
			cronScheduler,
			emailPipeline,
			allPipelinePlugins,
			pipelineFactoryOptions,
			runtimeDeps: deps,
			pipelineRef
		});
		runtime.pipelineFactoryOptions.contentCreate = contentCreate;
		pipeline.setContextFactory({ contentCreate });
		sandboxRunner?.setContentCreate?.(contentCreate);
		runtimeRef.current = runtime;
		sandboxRunner?.setCommentModerate?.((pluginId, id, status, expectedStatus) => runtime.handlePluginCommentModerate(pluginId, id, status, expectedStatus));
		sandboxRunner?.setContentActions?.(contentActions);
		if (ownsConfiguredDb && pluginStatesRead) {
			const configPlugins = [...deps.plugins, ...allPipelinePlugins.filter((plugin) => configuredSandboxIds.has(plugin.id))];
			await phase("rt.lifecycle", "Config plugin install/activate", () => runtime.installUnrecordedConfigPlugins(configPlugins, new Map(pluginStates)));
		}
		runtime._rooms = deps.createRoomHost?.(runtime) ?? null;
		return runtime;
	}
	/**
	* Get a media provider by ID
	*/
	getMediaProvider(providerId) {
		return this.mediaProviders.get(providerId);
	}
	/**
	* Get all media provider entries (for admin UI)
	*/
	getMediaProviderList() {
		return this.mediaProviderEntries.map((e) => ({
			id: e.id,
			name: e.name,
			icon: e.icon,
			capabilities: e.capabilities
		}));
	}
	/**
	* Whether getDatabase would initialize the configured database: it isn't
	* cached yet and isn't backing off after a failed init.
	*/
	static databaseNeedsInit(deps) {
		const dbConfig = deps.config.database;
		if (!dbConfig) return false;
		const holder = getDbHolder();
		return !holder.cache.has(dbConfig.entrypoint) && !activeInitFailure(holder, dbConfig.entrypoint);
	}
	/**
	* Get or create database instance
	*
	* `latestMigrationApplied` is a check the caller already ran against this
	* database; the migration policy uses it rather than reading its own.
	*/
	static async getDatabase(deps, options) {
		const ctx = getRequestContext();
		if (ctx?.dbIsIsolated && ctx.db) return ctx.db;
		const dbConfig = deps.config.database;
		if (!dbConfig) try {
			return await getDb();
		} catch {
			throw new Error("EmDash database not configured. Either configure database in astro.config.mjs or use emdashLoader in live.config.ts");
		}
		const cacheKey = dbConfig.entrypoint;
		const holder = getDbHolder();
		const throwIfBackingOff = () => {
			const failure = activeInitFailure(holder, cacheKey);
			if (!failure) return;
			throw new Error(`Database initialization is backing off after a recent migration failure: ${failure.message}`, { cause: failure.cause });
		};
		throwIfBackingOff();
		return initWithLock(holder.lock, () => holder.cache.get(cacheKey), async (isCurrentClaim) => {
			throwIfBackingOff();
			const db = new Kysely({
				dialect: deps.createDialect(dbConfig.config),
				log: kyselyLogOption()
			});
			try {
				await enforceRuntimeMigrationPolicy(db, deps.migrationMode ?? "auto", {
					contentRowLimit: autoMigrationContentRowLimit(),
					latestMigrationApplied: options?.latestMigrationApplied
				});
			} catch (error) {
				if (error instanceof MigrationFailedError || error instanceof MigrationLockHeldError || error instanceof MigrationRowLimitError) holder.failures.set(cacheKey, {
					at: Date.now(),
					message: error.message,
					cause: error
				});
				await db.destroy().catch(() => {});
				throw error;
			}
			holder.failures.delete(cacheKey);
			if (isCurrentClaim()) holder.cache.set(cacheKey, db);
			return db;
		}, {
			deadlineMs: DB_INIT_DEADLINE_MS,
			anchor: (promise) => after(() => promise)
		});
	}
	/**
	* Get or create storage instance
	*/
	static getStorage(deps) {
		const storageConfig = deps.config.storage;
		if (!storageConfig || !deps.createStorage) return null;
		const cacheKey = storageConfig.entrypoint;
		const cached = storageCache.get(cacheKey);
		if (cached) return cached;
		const storage = deps.createStorage(storageConfig.config);
		storageCache.set(cacheKey, storage);
		return storage;
	}
	/**
	* Load sandboxed plugin entries as trusted in-process plugins.
	* Used by the sandbox: false debugging escape hatch.
	*
	* Imports each plugin's bundled ESM code via a data URL, adapts it
	* with adaptSandboxEntry, and returns ResolvedPlugin objects ready
	* to be merged into the pipeline plugin list.
	*/
	static async loadBypassedPlugins(entries) {
		const { adaptSandboxEntry } = await import("./adapt-sandbox-entry_BJrTIr79.mjs");
		const plugins = [];
		for (const entry of entries) try {
			const pluginModule = await import(`data:text/javascript;base64,${Buffer.from(entry.code).toString("base64")}`);
			const pluginDef = pluginModule.default ?? pluginModule;
			const adminPages = entry.adminPages?.map((p) => ({
				path: p.path,
				label: p.label ?? p.path,
				icon: p.icon,
				group: p.group
			}));
			const adminWidgets = entry.adminWidgets?.map((w) => {
				const size = w.size === "full" || w.size === "half" || w.size === "third" ? w.size : void 0;
				return {
					id: w.id,
					title: w.title,
					size
				};
			});
			const resolved = adaptSandboxEntry(pluginDef, {
				id: entry.id,
				version: entry.version,
				entrypoint: "",
				capabilities: entry.capabilities,
				allowedHosts: entry.allowedHosts,
				storage: entry.storage,
				adminPages,
				adminWidgets,
				settingsSchema: entry.settingsSchema,
				portableTextBlocks: entry.portableTextBlocks,
				fieldWidgets: entry.fieldWidgets,
				editorPanels: entry.editorPanels,
				editorActions: entry.editorActions,
				mcp: entry.mcp
			});
			plugins.push(resolved);
			console.log(`EmDash: Loaded plugin ${entry.id}:${entry.version} in-process (sandbox bypassed)`);
		} catch (error) {
			console.error(`EmDash: Failed to load sandboxed plugin ${entry.id} in-process:`, error);
		}
		return plugins;
	}
	/**
	* Load sandboxed plugins using SandboxRunner
	*/
	static async loadSandboxedPlugins(deps, db, mediaStorage, siteInfo) {
		if (!deps.sandboxEnabled) return sandboxedPluginCache;
		if (!sandboxRunner && deps.createSandboxRunner) sandboxRunner = deps.createSandboxRunner(createSandboxRunnerOptions({
			db,
			database: deps.config.database,
			beforeContentWrite: () => assertSiteWriteAllowed(db),
			taxonomyWrite: createTaxonomyAccessWithWrite(db),
			now: deps.now,
			mediaStorage: mediaStorage ? {
				upload: (opts) => mediaStorage.upload({
					key: opts.key,
					body: opts.body,
					contentType: opts.contentType
				}),
				download: (key) => mediaStorage.download(key),
				delete: (key) => mediaStorage.delete(key)
			} : void 0
		}, siteInfo));
		if (!sandboxRunner) return sandboxedPluginCache;
		if (!sandboxRunner.isAvailable()) {
			const reason = sandboxRunner.unavailableReason?.();
			console.warn(reason ? `EmDash: Plugin sandbox is configured but not available on this platform: ${reason}. Sandboxed plugins will not be loaded.` : "EmDash: Plugin sandbox is configured but not available on this platform. Sandboxed plugins will not be loaded. If using @emdash-cms/sandbox-workerd/sandbox, ensure workerd is installed.");
			return sandboxedPluginCache;
		}
		if (deps.sandboxedPluginEntries.length === 0) return sandboxedPluginCache;
		if (deps.sandboxBypassed) return sandboxedPluginCache;
		for (const entry of deps.sandboxedPluginEntries) {
			const pluginKey = `${entry.id}:${entry.version}`;
			if (sandboxedPluginCache.has(pluginKey)) continue;
			try {
				const adminPages = entry.adminPages?.map((page) => ({
					path: page.path,
					label: page.label ?? page.path,
					icon: page.icon,
					group: page.group
				}));
				const adminWidgets = entry.adminWidgets?.map((widget) => ({
					id: widget.id,
					title: widget.title,
					size: widget.size === "full" || widget.size === "half" || widget.size === "third" ? widget.size : void 0
				}));
				warnDeprecatedPluginCapabilities(entry.id, entry.capabilities ?? []);
				const capabilities = normalizePluginCapabilities(entry.capabilities ?? []);
				const manifest = {
					id: entry.id,
					version: entry.version,
					capabilities,
					allowedHosts: entry.allowedHosts ?? [],
					storage: entry.storage ?? {},
					hooks: entry.hooks ?? [...HOOK_NAMES],
					routes: entry.routes ?? [],
					admin: {
						pages: adminPages,
						widgets: adminWidgets,
						settingsSchema: entry.settingsSchema,
						portableTextBlocks: entry.portableTextBlocks,
						fieldWidgets: entry.fieldWidgets,
						editorPanels: entry.editorPanels,
						editorActions: entry.editorActions
					},
					mcp: entry.mcp
				};
				const plugin = await sandboxRunner.load(manifest, entry.code);
				sandboxedPluginCache.set(pluginKey, plugin);
				sandboxedManifestCache.set(pluginKey, manifest);
				console.log(`EmDash: Loaded sandboxed plugin ${pluginKey} with capabilities: [${manifest.capabilities.join(", ")}]`);
				if (manifest.routes.length > 0) {
					const routeMetaMap = /* @__PURE__ */ new Map();
					for (const routeEntry of manifest.routes) {
						const normalized = normalizeManifestRoute$1(routeEntry);
						routeMetaMap.set(normalized.name, buildRouteMeta(normalized));
					}
					sandboxedRouteMetaCache.set(entry.id, routeMetaMap);
				} else sandboxedRouteMetaCache.delete(entry.id);
			} catch (error) {
				console.error(`EmDash: Failed to load sandboxed plugin ${entry.id}:`, error);
			}
		}
		return sandboxedPluginCache;
	}
	/**
	* Cold-start load of all active sandboxed plugins for one install
	* tier (marketplace or registry) from site-local R2.
	*
	* Mirrors the runtime snapshot reconciler but runs once at runtime
	* creation, before request traffic arrives; the sync method runs on
	* demand after install / update / uninstall handlers. `states` are the
	* `_plugin_state` rows read in the cold-start batch.
	*/
	static async loadInstalledSandboxedPlugins(source, db, storage, deps, cache, states, siteInfo) {
		if (!sandboxRunner && deps.createSandboxRunner) sandboxRunner = deps.createSandboxRunner(createSandboxRunnerOptions({
			db,
			database: deps.config.database,
			beforeContentWrite: () => assertSiteWriteAllowed(db),
			taxonomyWrite: createTaxonomyAccessWithWrite(db),
			now: deps.now,
			mediaStorage: {
				upload: (opts) => storage.upload({
					key: opts.key,
					body: opts.body,
					contentType: opts.contentType
				}),
				download: (key) => storage.download(key),
				delete: (key) => storage.delete(key)
			}
		}, siteInfo));
		if (deps.sandboxBypassed) return false;
		if (!sandboxRunner || !sandboxRunner.isAvailable()) return false;
		const keySet = source === "marketplace" ? marketplacePluginKeys : registryPluginKeys;
		for (const plugin of states.filter((state) => state.source === source)) {
			if (plugin.status !== "active") continue;
			const version = source === "marketplace" ? plugin.marketplaceVersion ?? plugin.version : plugin.version;
			const pluginKey = `${plugin.pluginId}:${version}`;
			if (cache.has(pluginKey)) continue;
			try {
				const bundle = await loadBundleFromR2(storage, plugin.pluginId, version, source);
				if (!bundle) {
					console.warn(`EmDash: ${source} plugin ${plugin.pluginId}@${version} not found in R2`);
					continue;
				}
				const loaded = await sandboxRunner.load(bundle.manifest, bundle.backendCode);
				cache.set(pluginKey, loaded);
				sandboxedManifestCache.set(pluginKey, bundle.manifest);
				keySet.add(pluginKey);
				marketplaceManifestCache.set(plugin.pluginId, {
					id: bundle.manifest.id,
					version: bundle.manifest.version,
					admin: bundle.manifest.admin,
					mcp: bundle.manifest.mcp,
					storage: bundle.manifest.storage,
					allowedHosts: bundle.manifest.allowedHosts,
					capabilities: bundle.manifest.capabilities
				});
				if (bundle.manifest.routes.length > 0) {
					const routeMeta = /* @__PURE__ */ new Map();
					for (const entry of bundle.manifest.routes) {
						const normalized = normalizeManifestRoute$1(entry);
						routeMeta.set(normalized.name, buildRouteMeta(normalized));
					}
					sandboxedRouteMetaCache.set(plugin.pluginId, routeMeta);
				}
				console.log(`EmDash: Loaded ${source} plugin ${pluginKey} with capabilities: [${bundle.manifest.capabilities.join(", ")}]`);
			} catch (error) {
				console.error(`EmDash: Failed to load ${source} plugin ${plugin.pluginId}:`, error);
			}
		}
		return true;
	}
	/**
	* Cold-start: load marketplace plugins in bypass mode (sandbox: false).
	*
	* Each active marketplace bundle is read, evaluated via data URL, adapted
	* with adaptSandboxEntry, and returned as a ResolvedPlugin. The caller is
	* responsible for merging these into allPipelinePlugins / configuredPlugins
	* BEFORE the hook pipeline is created, so hooks and routes register in
	* the trusted pipeline.
	*
	* Also caches manifest and route metadata so admin UI / getManifest() work.
	*
	* Returns ResolvedPlugins to be merged into the pipeline.
	*/
	static async loadMarketplacePluginsBypassed(storage, states) {
		const resolved = [];
		const marketplacePlugins = states.filter((state) => state.source === "marketplace");
		if (marketplacePlugins.length === 0) return resolved;
		console.info("EmDash: Sandbox disabled (sandbox: false). Marketplace plugins will run in-process without isolation.");
		const { adaptSandboxEntry } = await import("./adapt-sandbox-entry_BJrTIr79.mjs");
		for (const plugin of marketplacePlugins) {
			if (plugin.status !== "active") continue;
			const version = plugin.marketplaceVersion ?? plugin.version;
			try {
				const bundle = await loadBundleFromR2(storage, plugin.pluginId, version);
				if (!bundle) {
					console.warn(`EmDash: Marketplace plugin ${plugin.pluginId}@${version} not found in R2`);
					continue;
				}
				marketplaceManifestCache.set(plugin.pluginId, {
					id: bundle.manifest.id,
					version: bundle.manifest.version,
					admin: bundle.manifest.admin,
					mcp: bundle.manifest.mcp,
					storage: bundle.manifest.storage,
					allowedHosts: bundle.manifest.allowedHosts,
					capabilities: bundle.manifest.capabilities
				});
				if (bundle.manifest.routes.length > 0) {
					const routeMeta = /* @__PURE__ */ new Map();
					for (const entry of bundle.manifest.routes) {
						const normalized = normalizeManifestRoute$1(entry);
						routeMeta.set(normalized.name, buildRouteMeta(normalized));
					}
					sandboxedRouteMetaCache.set(plugin.pluginId, routeMeta);
				}
				const pluginModule = await import(`data:text/javascript;base64,${Buffer.from(bundle.backendCode).toString("base64")}`);
				const adapted = adaptSandboxEntry(pluginModule.default ?? pluginModule, {
					id: bundle.manifest.id,
					version: bundle.manifest.version,
					entrypoint: "",
					capabilities: bundle.manifest.capabilities ?? [],
					allowedHosts: bundle.manifest.allowedHosts ?? [],
					storage: bundle.manifest.storage ?? {},
					adminPages: bundle.manifest.admin?.pages,
					adminWidgets: bundle.manifest.admin?.widgets?.map((w) => ({
						id: w.id,
						title: w.title,
						size: w.size === "full" || w.size === "half" || w.size === "third" ? w.size : void 0
					})),
					settingsSchema: bundle.manifest.admin?.settingsSchema,
					editorPanels: bundle.manifest.admin?.editorPanels,
					editorActions: bundle.manifest.admin?.editorActions,
					mcp: bundle.manifest.mcp
				});
				resolved.push(adapted);
				console.log(`EmDash: Loaded marketplace plugin ${plugin.pluginId}@${version} in-process (sandbox bypassed)`);
			} catch (error) {
				console.error(`EmDash: Failed to load marketplace plugin ${plugin.pluginId} in-process:`, error);
			}
		}
		return resolved;
	}
	/**
	* Resolve exclusive hook selections on startup.
	*
	* Delegates to the shared resolveExclusiveHooks() in hooks.ts.
	* The runtime version considers all pipeline providers as "active" since
	* the pipeline was already built from only active/enabled plugins.
	*/
	static async resolveExclusiveHooks(pipeline, db, deps, storedSelections) {
		if (pipeline.getRegisteredExclusiveHooks().length === 0) return;
		let optionsRepo;
		try {
			optionsRepo = new OptionsRepository(db);
		} catch {
			return;
		}
		const preferredHints = /* @__PURE__ */ new Map();
		for (const entry of deps.sandboxedPluginEntries) if (entry.preferred && entry.preferred.length > 0) preferredHints.set(entry.id, entry.preferred);
		const smtpFromEnv = isSmtpEnvConfigured();
		await resolveExclusiveHooks({
			pipeline,
			isActive: () => true,
			getOption: (key) => optionsRepo.get(key),
			getOptions: async (keys) => {
				const unread = keys.filter((key) => !storedSelections?.has(key));
				const selections = unread.length > 0 ? await optionsRepo.getMany(unread) : /* @__PURE__ */ new Map();
				for (const key of keys) {
					const value = storedSelections?.get(key);
					if (value !== void 0) selections.set(key, value);
				}
				return selections;
			},
			setOption: (key, value) => optionsRepo.set(key, value),
			deleteOption: async (key) => {
				await optionsRepo.delete(key);
			},
			preferredHints,
			fallbackProviders: /* @__PURE__ */ new Set([
				DEFAULT_COMMENT_MODERATOR_PLUGIN_ID,
				...smtpFromEnv ? [SMTP_EMAIL_PLUGIN_ID] : [],
				DEV_CONSOLE_EMAIL_PLUGIN_ID
			]),
			manualProviders: smtpFromEnv ? void 0 : /* @__PURE__ */ new Set([SMTP_EMAIL_PLUGIN_ID])
		});
	}
	/**
	* Build the admin manifest from the live database.
	*
	* Used by the admin UI (sidebar collections, content editor field
	* dispatch, manifest endpoint) and by WordPress import — it's never
	* read on a public request, so this isn't on any anonymous hot path.
	*
	* No cross-request cache. The previous worker-isolate cache produced
	* a class of cross-isolate staleness bugs (#776, #873, #876, #877)
	* because Cloudflare Workers keeps multiple warm isolates per region
	* and there's no fan-out primitive to invalidate them in step. The
	* cache existed to amortize an N+1 schema query pattern; now that
	* `listCollectionsWithFields()` does the same work in two queries,
	* the rebuild is fast enough to pay on every admin request.
	*
	* Within a single request, `requestCached` deduplicates concurrent
	* callers (the manifest endpoint and an admin SSR template, say).
	*/
	getManifest() {
		return requestCached("emdash:manifest", () => this._buildManifest());
	}
	/**
	* Build the manifest from the database.
	*
	* Constant query shapes via `listCollectionsWithFields()` — one query
	* for collections, one batched query for fields (chunked at
	* `SQL_BATCH_SIZE` collection IDs to stay under D1's bound-parameter
	* limit). Typical sites stay well under the chunk threshold, so this
	* is two queries in practice; never N+1.
	*/
	async _buildManifest() {
		const manifestCollections = await buildManifestCollections({}, this.db);
		const manifestPlugins = {};
		for (const plugin of this.configuredPlugins) {
			const status = this.pluginStates.get(plugin.id);
			const enabled = status === void 0 || status === "active";
			const hasAdminEntry = !!plugin.admin?.entry;
			const hasAdminPages = (plugin.admin?.pages?.length ?? 0) > 0;
			const hasWidgets = (plugin.admin?.widgets?.length ?? 0) > 0;
			const hasEditorExtensions = (plugin.admin?.editorPanels?.length ?? 0) > 0 || (plugin.admin?.editorActions?.length ?? 0) > 0;
			let adminMode = "none";
			if (hasAdminEntry) adminMode = "react";
			else if (hasAdminPages || hasWidgets || hasEditorExtensions) adminMode = "blocks";
			manifestPlugins[plugin.id] = {
				version: plugin.version,
				enabled,
				adminMode,
				adminPages: plugin.admin?.pages ?? [],
				dashboardWidgets: plugin.admin?.widgets ?? [],
				portableTextBlocks: plugin.admin?.portableTextBlocks,
				fieldWidgets: plugin.admin?.fieldWidgets,
				editorPanels: plugin.admin?.editorPanels,
				editorActions: plugin.admin?.editorActions
			};
		}
		for (const entry of this.sandboxedPluginEntries) {
			const status = this.pluginStates.get(entry.id);
			const enabled = status === void 0 || status === "active";
			const hasAdminPages = (entry.adminPages?.length ?? 0) > 0;
			const hasWidgets = (entry.adminWidgets?.length ?? 0) > 0;
			const hasEditorExtensions = (entry.editorPanels?.length ?? 0) > 0 || (entry.editorActions?.length ?? 0) > 0;
			manifestPlugins[entry.id] = {
				version: entry.version,
				enabled,
				sandboxed: true,
				adminMode: hasAdminPages || hasWidgets || hasEditorExtensions ? "blocks" : "none",
				adminPages: entry.adminPages ?? [],
				dashboardWidgets: entry.adminWidgets ?? [],
				portableTextBlocks: entry.portableTextBlocks,
				fieldWidgets: entry.fieldWidgets,
				editorPanels: entry.editorPanels,
				editorActions: entry.editorActions
			};
		}
		for (const [pluginId, meta] of marketplaceManifestCache) {
			if (manifestPlugins[pluginId]) continue;
			const enabled = this.pluginStates.get(pluginId) === "active";
			const pages = meta.admin?.pages;
			const widgets = meta.admin?.widgets;
			const hasAdminPages = (pages?.length ?? 0) > 0;
			const hasWidgets = (widgets?.length ?? 0) > 0;
			const hasEditorExtensions = (meta.admin?.editorPanels?.length ?? 0) > 0 || (meta.admin?.editorActions?.length ?? 0) > 0;
			manifestPlugins[pluginId] = {
				version: meta.version,
				enabled,
				sandboxed: true,
				adminMode: hasAdminPages || hasWidgets || hasEditorExtensions ? "blocks" : "none",
				adminPages: pages ?? [],
				dashboardWidgets: widgets ?? [],
				editorPanels: meta.admin?.editorPanels,
				editorActions: meta.admin?.editorActions
			};
		}
		let manifestTaxonomies = [];
		let taxonomyDefinitionLocales = [];
		try {
			const rows = await selectTaxonomyDefs(this.db).orderBy("d.name").execute();
			taxonomyDefinitionLocales = rows.map((row) => row.locale);
			manifestTaxonomies = rows.map((row) => ({
				id: row.id,
				name: row.name,
				label: row.label,
				labelSingular: row.label_singular ?? void 0,
				hierarchical: row.hierarchical === 1,
				collections: parseStringArray(row.collections).toSorted(),
				locale: row.locale,
				translationGroup: row.translation_group ?? row.id
			}));
		} catch (error) {
			console.debug("EmDash: Could not load taxonomy definitions:", error);
		}
		try {
			const configuredLocales = config_default?.i18n?.locales ?? getI18nConfig()?.locales ?? [];
			await warnAboutUnconfiguredTaxonomyLocales(this.db, configuredLocales, taxonomyDefinitionLocales);
		} catch (error) {
			console.warn("[i18n] taxonomy locale diagnostic failed:", error);
		}
		const manifestHash = await hashString(JSON.stringify(collectionsForHash(manifestCollections)) + JSON.stringify(manifestPlugins) + JSON.stringify(manifestTaxonomies));
		const authMode = getAuthMode(this.config);
		const authModeValue = authMode.type === "external" ? authMode.providerType : "passkey";
		const i18nConfig = config_default?.i18n ?? getI18nConfig();
		const i18n = i18nConfig && i18nConfig.locales && i18nConfig.locales.length > 1 ? {
			defaultLocale: i18nConfig.defaultLocale,
			locales: i18nConfig.locales,
			prefixDefaultLocale: i18nConfig.prefixDefaultLocale
		} : void 0;
		const { registry, error: registryConfigurationError } = resolveManifestRegistryConfig(getRegistryConfigInput(this.config.registry));
		if (registryConfigurationError) console.error(`EmDash registry configuration error in ${registryConfigurationError.field} (${registryConfigurationError.code})`);
		return {
			version: VERSION,
			commit: COMMIT,
			astroVersion: this.config.astroVersion,
			hash: manifestHash,
			collections: manifestCollections,
			plugins: manifestPlugins,
			taxonomies: manifestTaxonomies,
			authMode: authModeValue,
			i18n,
			basePath: getBasePath(),
			contentLocale: {
				defaultLocale: i18nConfig?.defaultLocale ?? "en",
				implicit: i18nConfig === null
			},
			marketplace: !!this.config.marketplace,
			sandboxEnabled: this.runtimeDeps.sandboxEnabled && this.runtimeDeps.sandboxBypassed !== true,
			registry,
			registryConfigurationError
		};
	}
	/**
	* Repair missing or empty FTS indexes on demand, at most once per worker
	* lifetime. Search endpoints check existence and emptiness only: row-count
	* verification scans entire content and FTS tables on D1, even for healthy indexes.
	* Full drift checks remain available through FTSManager.verifyAndRepairAll().
	*
	* Uses the runtime's singleton database (`this._db`) rather than the
	* request-scoped DB. Verify reads only, but `rebuildIndex` writes, and
	* a GET search request on D1 carries a `first-unconstrained` session
	* that's free to route at a read replica — unsafe for writes. The
	* singleton always goes through the default binding, which the D1
	* adapter will promote to `first-primary` for write statements.
	*
	* Safe to call concurrently: repeated callers share the same in-flight
	* promise. Errors are swallowed internally so callers don't need to
	* defend against FTS not existing yet (pre-setup).
	*/
	async ensureSearchHealthy() {
		if (!isSqlite(this._db)) return;
		try {
			await singleFlightCached(this._searchHealthCache, async () => {
				try {
					const repaired = await new FTSManager(this._db).verifyAndRepairAll({ checkRowCounts: false });
					if (repaired > 0) console.log(`Repaired ${repaired} missing or empty FTS index(es)`);
				} catch {}
			}, {
				anchor: (promise) => after(() => promise),
				ownerTimeoutMs: 3e4
			});
		} catch {}
	}
	async handleContentList(collection, params) {
		return handleContentList(this.db, collection, params);
	}
	async handleContentAuthors(collection, options) {
		return handleContentAuthors(this.db, collection, options);
	}
	async handleContentGet(collection, id, locale, referenceOptions, draftOptions) {
		const result = await handleContentGet(this.db, collection, id, locale, referenceOptions);
		return this.hydrateDraftData(result, draftOptions);
	}
	async handleContentGetById(collection, id) {
		return handleContentGetById(this.db, collection, id);
	}
	async handleContentGetIncludingTrashed(collection, id, locale) {
		const result = await handleContentGetIncludingTrashed(this.db, collection, id, locale);
		return this.hydrateDraftData(result);
	}
	/**
	* Resolve the entry a write targets. A slug shared by more than one locale
	* fails with AMBIGUOUS_LOCALE unless `locale` is given.
	*/
	async handleContentGetForWrite(collection, id, locale, options = {}) {
		const result = options.includeTrashed ? await handleContentGetIncludingTrashed(this.db, collection, id, locale, { refuseAmbiguousSlug: true }) : await handleContentGet(this.db, collection, id, locale, void 0, { refuseAmbiguousSlug: true });
		return this.hydrateDraftData(result);
	}
	/**
	* If the response item has a `draftRevisionId`, replace `item.data` with
	* the draft revision's data and expose the original published values as
	* `liveData`. This makes the content_get / content_update round-trip
	* intuitive — read returns the latest content the caller has saved
	* (their pending draft), with the previously-published values still
	* accessible for compare-style flows.
	*
	* No-op when no draft exists or the response is an error.
	*/
	async hydrateDraftData(result, options = {}) {
		if (!result || typeof result !== "object") return result;
		const r = result;
		if (!r.success || !r.data?.item) return result;
		const item = r.data.item;
		const draftRevisionId = typeof item.draftRevisionId === "string" ? item.draftRevisionId : null;
		if (!draftRevisionId) return result;
		try {
			const revision = options.stagedRevision?.id === draftRevisionId ? options.stagedRevision : await new RevisionRepository(this.db).findById(draftRevisionId);
			if (!revision) {
				if (options.strict) throw new Error(`Draft revision not found: ${draftRevisionId}`);
				return result;
			}
			const liveData = item.data && typeof item.data === "object" ? item.data : {};
			const revisionData = {};
			for (const [key, value] of Object.entries(revision.data)) if (!key.startsWith("_")) revisionData[key] = value;
			const mergedData = {
				...liveData,
				...revisionData
			};
			const stagedSlug = readStagedSlug(revision.data);
			return {
				...result,
				data: {
					...r.data,
					item: {
						...item,
						...options.includeStagedSlug && stagedSlug !== void 0 ? { slug: stagedSlug } : {},
						data: mergedData,
						liveData
					}
				}
			};
		} catch (error) {
			if (options.strict) throw error;
			console.error("[emdash] draft hydration failed:", error);
			return result;
		}
	}
	async handleContentCreate(collection, body, options = {}) {
		const actor = body.actor ? { ...body.actor } : void 0;
		let locale;
		try {
			locale = resolveContentCreateLocale(body.locale);
		} catch (error) {
			return {
				success: false,
				error: {
					code: "VALIDATION_ERROR",
					message: error instanceof Error ? error.message : "Invalid locale"
				}
			};
		}
		let translationSource = null;
		let sharedFieldSlugs = [];
		if (body.translationOf) {
			const repo = new ContentRepository(this.db);
			const source = await repo.findById(collection, body.translationOf);
			if (!source) return {
				success: false,
				error: {
					code: "NOT_FOUND",
					message: "Translation source content not found"
				}
			};
			translationSource = source;
			sharedFieldSlugs = (await this.db.selectFrom("_emdash_fields as field").innerJoin("_emdash_collections as collection", "collection.id", "field.collection_id").select([
				"field.slug",
				"field.type",
				"field.validation"
			]).where("collection.slug", "=", collection).where("field.translatable", "=", 0).execute()).filter((field) => !isStoragelessFieldRow(field)).map((field) => field.slug);
			if ((await repo.findTranslations(collection, source.translationGroup ?? source.id)).some((sibling) => sibling.locale?.toLowerCase() === locale.toLowerCase())) return {
				success: false,
				error: {
					code: "CONFLICT",
					message: `Translation already exists in locale "${locale}" for this content item`
				}
			};
		}
		const saveHookDetails = {
			locale,
			...body.translationOf ? { translationOf: body.translationOf } : {},
			...actor ? { editedBy: [actor.id] } : {}
		};
		const collectionInfo = await this.schemaRegistry.getCollectionWithFields(collection).catch(() => null);
		let processedData = body.data;
		let hookSlug;
		if (!options.skipSaveHooks && this.hooks.hasHooks("content:beforeSave")) {
			const hookData = collectionInfo ? await inferBlockTypes(collectionInfo, body.data, () => Promise.resolve(translationSource?.data)) : body.data;
			try {
				const hookResult = await this.hooks.runContentBeforeSave(hookData, collection, true, void 0, actor, saveHookDetails, collectionInfo ? new Set(collectionInfo.fields.map((field) => field.slug)) : void 0);
				processedData = hookResult.content;
				hookSlug = hookResult.slug;
			} catch (error) {
				return beforeSaveFailure(error);
			}
		}
		if (translationSource) {
			processedData = { ...processedData };
			for (const slug of sharedFieldSlugs) if (Object.hasOwn(translationSource.data, slug)) processedData[slug] = translationSource.data[slug];
			else delete processedData[slug];
		}
		const resolvedBlockTypes = collectionInfo?.fields.some((field) => field.type === "blocks") ? await resolveBlockTypes(this.db) : void 0;
		if (collectionInfo) try {
			processedData = await normalizeBlocksData(this.db, collectionInfo, processedData, translationSource?.data, {
				migrateBlocks: body.migrateBlocks,
				replaceBlocks: body.replaceBlocks
			}, false, resolvedBlockTypes);
		} catch (error) {
			if (error instanceof SchemaError) return {
				success: false,
				error: {
					code: error.code,
					message: error.message,
					details: error.details
				}
			};
			throw error;
		}
		processedData = await this.normalizeFieldValues(collection, processedData, collectionInfo, resolvedBlockTypes);
		const { validateContentData } = await import("./validation-DTstp9NX_1NKzjeMk.mjs");
		const validation = await validateContentData(this.db, collection, processedData, {
			partial: false,
			collectionWithFields: collectionInfo
		});
		if (!validation.ok) return {
			success: false,
			error: validation.error
		};
		const { actor: _discardedActor, migrateBlocks: _discardedMigrateBlocks, replaceBlocks: _discardedReplaceBlocks, ...contentBody } = body;
		const result = await handleContentCreate(this.db, collection, {
			...contentBody,
			...hookSlug === void 0 ? {} : { slug: hookSlug },
			data: processedData,
			locale,
			authorId: body.authorId,
			bylines: body.bylines
		});
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		if (!options.skipSaveHooks && result.success && result.data) this.runAfterSaveHooks(contentItemToRecord(result.data.item), collection, true, actor, options.excludeAfterSavePluginId, {
			...saveHookDetails,
			locale: result.data.item.locale ?? locale
		});
		return result;
	}
	async handleContentUpdate(collection, id, body, options = {}) {
		const actor = body.actor ? { ...body.actor } : void 0;
		const exactId = { exactId: options.exactId === true };
		const repo = new ContentRepository(this.db);
		const resolvedItem = exactId.exactId ? await repo.findById(collection, id) : await repo.findByIdOrSlug(collection, id, body.locale);
		const resolvedId = resolvedItem?.id ?? id;
		const draftBaseReads = /* @__PURE__ */ new Map();
		const loadFirstDraftBase = (revisionId) => {
			let read = draftBaseReads.get(revisionId);
			if (!read) {
				read = new RevisionRepository(this.db).findDraftBase(revisionId);
				read.catch(() => draftBaseReads.delete(revisionId));
				draftBaseReads.set(revisionId, read);
			}
			return read;
		};
		const checksLists = Boolean(body.expected?.bylines || body.expected?.references);
		if (body._rev) {
			if (!resolvedItem) return {
				success: false,
				error: {
					code: "NOT_FOUND",
					message: `Content item not found: ${id}`
				}
			};
			const revCheck = validateRev(body._rev, resolvedItem);
			if (!revCheck.valid) {
				if (checksLists) return listConflict();
				return {
					success: false,
					error: {
						code: "CONFLICT",
						message: revCheck.message
					}
				};
			}
		}
		const { _rev: _discardedRev, actor: _discardedActor, editedBy: passedEditors, migrateBlocks, replaceBlocks, expected, ...bodyWithoutRev } = body;
		let revGuard = body._rev;
		if (expected && checksLists) {
			if (!resolvedItem) return {
				success: false,
				error: {
					code: "NOT_FOUND",
					message: `Content item not found: ${id}`
				}
			};
			if (!await listsMatch(this.db, collection, resolvedItem, expected)) return listConflict();
			revGuard ??= encodeRev(resolvedItem);
		}
		const editedBy = passedEditors?.length ? [...new Set(passedEditors)] : void 0;
		const blockWriteOptions = {
			migrateBlocks,
			replaceBlocks
		};
		const saveHookEditors = { editedBy: editedBy ?? (actor ? [actor.id] : void 0) };
		let collectionInfo = null;
		if (bodyWithoutRev.data || bodyWithoutRev.references || bodyWithoutRev.slug !== void 0) try {
			collectionInfo = await this.schemaRegistry.getCollectionWithFields(collection);
		} catch (error) {
			console.error("Content update error:", error);
			return {
				success: false,
				error: {
					code: "CONTENT_UPDATE_ERROR",
					message: "Failed to update content"
				}
			};
		}
		const knownFieldSlugs = new Set((collectionInfo?.fields ?? []).map((f) => f.slug));
		if (checksLists && collectionInfo?.supports?.includes("revisions") && Object.entries(bodyWithoutRev).some(([key, value]) => value !== void 0 && !DRAFT_ONLY_UPDATE_KEYS.has(key))) return {
			success: false,
			error: {
				code: "VALIDATION_ERROR",
				message: "A save with `expected` can't change draft and live values together in a collection with revisions. Send them as two saves."
			}
		};
		if (bodyWithoutRev.data && collectionInfo) {
			const changed = changedStoragelessDataKeys(new Set(collectionInfo.fields.filter(isStoragelessField).map((field) => field.slug)), bodyWithoutRev.data, resolvedItem?.data ?? {});
			if (changed.length > 0) return storagelessDataKeyError(changed);
		}
		const submittedData = bodyWithoutRev.data ?? (bodyWithoutRev.slug !== void 0 ? {} : void 0);
		let processedData = submittedData;
		let resolvedBlockTypes;
		if (submittedData) {
			if (!options.skipSaveHooks && this.hooks.hasHooks("content:beforeSave")) {
				const hookData = collectionInfo ? await inferBlockTypes(collectionInfo, submittedData, async () => {
					if (resolvedItem?.draftRevisionId && collectionInfo.supports?.includes("revisions")) return (await loadFirstDraftBase(resolvedItem.draftRevisionId))?.data ?? resolvedItem.data;
					return resolvedItem?.data;
				}) : submittedData;
				try {
					const hookResult = await this.hooks.runContentBeforeSave(hookData, collection, false, resolvedItem?.id, actor, resolvedItem?.locale ? {
						...saveHookEditors,
						locale: resolvedItem.locale
					} : saveHookEditors, collectionInfo ? knownFieldSlugs : void 0);
					processedData = hookResult.content;
					if (hookResult.slug !== void 0) bodyWithoutRev.slug = hookResult.slug;
				} catch (error) {
					return beforeSaveFailure(error);
				}
			}
			processedData = await this.normalizeFieldValues(collection, processedData, collectionInfo, void 0, false);
			if (collectionInfo?.fields) processedData = await this.dropUnknownKeysAlreadyStored(processedData, resolvedItem, knownFieldSlugs, loadFirstDraftBase);
			if (collectionInfo?.fields.some((field) => field.type === "blocks" && Object.hasOwn(processedData, field.slug))) resolvedBlockTypes = await resolveBlockTypes(this.db);
			if (!collectionInfo?.supports?.includes("revisions")) {
				if (collectionInfo) try {
					processedData = await normalizeBlocksData(this.db, collectionInfo, processedData, resolvedItem?.data, blockWriteOptions, true, resolvedBlockTypes);
					processedData = await this.normalizeFieldValues(collection, processedData, collectionInfo, resolvedBlockTypes);
				} catch (error) {
					if (error instanceof SchemaError) return {
						success: false,
						error: {
							code: error.code,
							message: error.message,
							details: error.details
						}
					};
					throw error;
				}
				const { validateContentData } = await import("./validation-DTstp9NX_1NKzjeMk.mjs");
				const validation = await validateContentData(this.db, collection, processedData, {
					partial: true,
					collectionWithFields: collectionInfo
				});
				if (!validation.ok) return {
					success: false,
					error: validation.error
				};
			}
		}
		let usesDraftRevisions = false;
		let draftStorageChanged = false;
		let stagedWrite;
		let stagedRevision;
		if (processedData || bodyWithoutRev.references) {
			if (collectionInfo?.supports?.includes("revisions")) {
				usesDraftRevisions = true;
				let stagedReferences;
				let stagedReferenceBaselines;
				if (bodyWithoutRev.references) {
					stagedReferences = {};
					let entryGroup;
					for (const [fieldSlug, selectedIds] of Object.entries(bodyWithoutRev.references)) {
						const resolved = await resolveReferenceSelection(this.db, collection, resolvedId, fieldSlug, selectedIds);
						if (!resolved.success) return {
							success: false,
							error: resolved.error
						};
						stagedReferences[fieldSlug] = resolved.data.groups;
						entryGroup = resolved.data.entryGroup;
					}
					if (entryGroup) {
						const liveSelection = await liveReferenceSelection(this.db, collection, entryGroup);
						stagedReferenceBaselines = {};
						for (const fieldSlug of Object.keys(stagedReferences)) stagedReferenceBaselines[fieldSlug] = liveSelection[fieldSlug] ?? [];
					}
				}
				const fieldTypes = new Map((collectionInfo?.fields ?? []).map((field) => [field.slug, field.type]));
				const revisionRepo = new RevisionRepository(this.db);
				let existing = resolvedItem;
				for (let attempt = 0; existing && attempt < MAX_DRAFT_STAGE_ATTEMPTS; attempt++) {
					const draftBase = existing.draftRevisionId ? await (attempt === 0 ? loadFirstDraftBase(existing.draftRevisionId) : revisionRepo.findDraftBase(existing.draftRevisionId)) : null;
					const baseData = draftBase?.data ?? existing.data;
					let attemptData = processedData ?? {};
					try {
						attemptData = await normalizeBlocksData(this.db, collectionInfo, attemptData, baseData, blockWriteOptions, true, resolvedBlockTypes);
						attemptData = await this.normalizeFieldValues(collection, attemptData, collectionInfo, resolvedBlockTypes);
					} catch (error) {
						if (error instanceof SchemaError) return {
							success: false,
							error: {
								code: error.code,
								message: error.message,
								details: error.details
							}
						};
						throw error;
					}
					const { validateContentData } = await import("./validation-DTstp9NX_1NKzjeMk.mjs");
					const validation = await validateContentData(this.db, collection, attemptData, {
						partial: true,
						collectionWithFields: collectionInfo
					});
					if (!validation.ok) return {
						success: false,
						error: validation.error
					};
					const mergedData = collectionInfo?.fields ? keepKnownFields({
						...baseData,
						...attemptData
					}, knownFieldSlugs) : {
						...baseData,
						...attemptData
					};
					if (bodyWithoutRev.slug !== void 0) mergedData._slug = bodyWithoutRev.slug;
					if (stagedReferences) mergedData[STAGED_REFERENCES_KEY] = mergeStagedReferences(baseData, stagedReferences);
					if (stagedReferenceBaselines) mergedData[STAGED_REFERENCES_BASELINE_KEY] = mergeStagedReferenceBaselines(baseData, stagedReferenceBaselines);
					if (!hasDraftDataChanged({
						baseData,
						mergedData,
						existingData: existing.data,
						existingSlug: existing.slug,
						fieldTypes,
						knownFieldSlugs: collectionInfo?.fields ? knownFieldSlugs : null,
						stagedReferences,
						stagedReferenceBaselines
					})) {
						if (draftBase?.kind === "autosave" && existing.draftRevisionId !== existing.liveRevisionId && bodyWithoutRev.skipRevision !== true) {
							if (!await repo.markDraftRevisionKept(collection, resolvedId, existing)) {
								const current = await repo.findById(collection, resolvedId);
								if (!current) {
									existing = null;
									break;
								}
								if (current.version !== existing.version || current.updatedAt !== existing.updatedAt) {
									if (checksLists) return listConflict();
									if (body._rev || attempt === 31) return {
										success: false,
										error: {
											code: "CONFLICT",
											message: new ContentMutationConflictError().message
										}
									};
									existing = current;
									continue;
								}
							}
						}
						processedData = attemptData;
						stagedWrite = {
							rev: encodeRev(existing),
							...overlayDraft(existing, draftBase?.data)
						};
						break;
					}
					const entryGroup = existing.translationGroup;
					await repo.keepStartingRevision(revisionRepo, collection, existing, () => liveReferenceData(this.db, collection, entryGroup));
					const credit = revisionCredit({
						autosave: bodyWithoutRev.skipRevision === true,
						actorId: actor?.id,
						editedBy,
						replaced: existing.draftRevisionId === existing.liveRevisionId ? null : draftBase
					});
					const revision = await revisionRepo.create({
						collection,
						entryId: resolvedId,
						data: mergedData,
						authorId: actor?.id,
						kind: credit.kind,
						editedBy: credit.editedBy
					});
					let staged;
					try {
						staged = await repo.stageDraftRevision(collection, resolvedId, revision.id, existing);
					} catch (error) {
						try {
							await revisionRepo.deleteIfUnreferenced(collection, resolvedId, revision.id);
						} catch (cleanupError) {
							console.error(`[emdash] Failed to clean up unstaged revision ${revision.id}:`, cleanupError);
						}
						throw error;
					}
					if (!staged) {
						try {
							await revisionRepo.deleteIfUnreferenced(collection, resolvedId, revision.id);
						} catch (cleanupError) {
							console.error(`[emdash] Failed to clean up unstaged revision ${revision.id}:`, cleanupError);
						}
						if (checksLists) return listConflict();
						if (body._rev || attempt === 31) return {
							success: false,
							error: {
								code: "CONFLICT",
								message: new ContentMutationConflictError().message
							}
						};
						existing = await repo.findById(collection, resolvedId);
						continue;
					}
					draftStorageChanged = true;
					processedData = attemptData;
					stagedRevision = revision;
					stagedWrite = {
						rev: encodeRev({
							...existing,
							...staged
						}),
						...overlayDraft(existing, revision.data)
					};
					if (credit.replaces && existing.draftRevisionId) try {
						await revisionRepo.deleteIfUnreferenced(collection, resolvedId, existing.draftRevisionId, { autosaveOnly: true });
					} catch (error) {
						console.error(`[emdash] Failed to clean up superseded revision ${existing.draftRevisionId}:`, error);
					}
					else after(async () => {
						try {
							await revisionRepo.pruneQueuedEntry(collection, resolvedId, revision.id, 50);
						} catch (error) {
							console.error(`[revisions] Failed to prune revisions for ${collection}/${resolvedId}:`, error);
						}
					});
					break;
				}
			}
		}
		const liveMetaTouched = Object.entries(bodyWithoutRev).some(([key, value]) => value !== void 0 && !DRAFT_ONLY_UPDATE_KEYS.has(key));
		const result = usesDraftRevisions && !liveMetaTouched ? await handleContentGet(this.db, collection, resolvedId, void 0, void 0, exactId) : await handleContentUpdate(this.db, collection, resolvedId, {
			...bodyWithoutRev,
			_rev: draftStorageChanged ? checksLists ? stagedWrite?.rev : void 0 : revGuard,
			data: usesDraftRevisions ? void 0 : processedData,
			slug: usesDraftRevisions ? void 0 : bodyWithoutRev.slug,
			references: usesDraftRevisions ? void 0 : bodyWithoutRev.references,
			authorId: bodyWithoutRev.authorId,
			bylines: bodyWithoutRev.bylines
		}, exactId);
		if (!result.success && checksLists && result.error.code === "CONFLICT") return listConflict();
		if (result.success && bodyWithoutRev.references) notifyRoom({
			collection,
			id: resolvedId
		}, ["references"]);
		const liveContentChanged = usesDraftRevisions ? liveMetaTouched : Boolean(processedData || bodyWithoutRev.slug !== void 0 || bodyWithoutRev.references || liveMetaTouched);
		const hydrated = await this.hydrateDraftData(result, { stagedRevision });
		if (hydrated.success && hydrated.data) {
			const contentIdsToRefresh = [resolvedId];
			if (!usesDraftRevisions && processedData) contentIdsToRefresh.push(...await this.findSyncedSiblingsForUsageRefresh(collection, resolvedId, hydrated.data.item.translationGroup, processedData));
			await this.refreshContentUsageAfterSuccessfulWrite(collection, contentIdsToRefresh);
		} else if (draftStorageChanged) try {
			await markContentMediaUsageCollectionStale(this.db, collection, "CONTENT_USAGE_STALE");
		} catch (error) {
			console.error(`[media-usage] Failed to mark ${collection} stale:`, error);
		}
		if (!options.skipSaveHooks && hydrated.success && hydrated.data) {
			const savedLocale = hydrated.data.item.locale;
			this.runAfterSaveHooks(contentItemToRecord(hydrated.data.item), collection, false, actor, void 0, savedLocale ? {
				...saveHookEditors,
				locale: savedLocale
			} : saveHookEditors);
		}
		if (hydrated.success) {
			if (stagedWrite && !liveMetaTouched) return {
				...hydrated,
				liveContentChanged,
				saved: stagedWrite
			};
			return {
				...hydrated,
				liveContentChanged
			};
		}
		return hydrated;
	}
	async handleContentDelete(collection, id, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, options, () => this.trashEntry(collection, id, options));
	}
	async trashEntry(collection, id, options = {}) {
		if (!options.skipHooks && this.hooks.hasHooks("content:beforeDelete")) {
			const { allowed } = await this.hooks.runContentBeforeDelete(id, collection, options.actor);
			if (!allowed) return {
				success: false,
				error: {
					code: "DELETE_BLOCKED",
					message: "Delete blocked by plugin hook"
				}
			};
		}
		const policyRejectionRevision = await this.getScheduledPolicyRejectionRevision(collection, id);
		const result = await handleContentDelete(this.db, collection, id, { exactId: options.exactId === true });
		if (result.success) {
			await this.clearScheduledPolicyRejection(collection, result.data.id, policyRejectionRevision);
			await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.id]);
		}
		if (!options.skipHooks && !options.skipAfterDelete && result.success) this.runAfterDeleteHooks(id, collection, false, options.actor);
		return result;
	}
	/**
	* The content callbacks a sandbox runner hands to plugins. Each one resolves
	* the runtime when it is called, so they can be built before the runtime.
	*/
	static sandboxContentCallbacks(requireRuntime, currentRuntime = requireRuntime) {
		const contentActions = {
			begin: (pluginId, invocationId, invalidateContentCache, hookName) => requireRuntime().beginPluginInvocation(pluginId, invocationId, invalidateContentCache, hookName),
			flush: (pluginId, invocationId, final) => requireRuntime().flushPluginAfterHooks(pluginId, invocationId, final),
			invalidateMedia: async (pluginId, storageKey, invocationId, invalidateContentCache) => currentRuntime()?.invalidatePluginMedia(pluginId, storageKey, invocationId, invalidateContentCache),
			getVersioned: (pluginId, collection, id) => requireRuntime().pluginGetVersioned(pluginId, collection, id),
			publish: (pluginId, collection, id, options, invocationId, invalidateContentCache) => requireRuntime().pluginPublish(pluginId, collection, id, options, invocationId, invalidateContentCache),
			unpublish: (pluginId, collection, id, options, invocationId, invalidateContentCache) => requireRuntime().pluginUnpublish(pluginId, collection, id, options, invocationId, invalidateContentCache),
			schedule: (pluginId, collection, id, options, invocationId, invalidateContentCache) => requireRuntime().pluginSchedule(pluginId, collection, id, options, invocationId, invalidateContentCache),
			unschedule: (pluginId, collection, id, options, invocationId, invalidateContentCache) => requireRuntime().pluginUnschedule(pluginId, collection, id, options, invocationId, invalidateContentCache),
			getTrashedVersioned: (pluginId, collection, id) => requireRuntime().pluginGetTrashedVersioned(pluginId, collection, id),
			update: (pluginId, collection, id, data) => requireRuntime().pluginContentUpdate(pluginId, collection, id, data),
			delete: (pluginId, collection, id, invocationId) => requireRuntime().pluginContentDelete(pluginId, collection, id, invocationId),
			restore: (pluginId, collection, id, options, invocationId, invalidateContentCache) => requireRuntime().pluginRestore(pluginId, collection, id, options, invocationId, invalidateContentCache)
		};
		const contentCreate = (pluginId, collection, input, options) => requireRuntime().pluginContentCreate(pluginId, collection, input, options);
		return {
			contentCreate,
			contentActions
		};
	}
	/** Create an entry for a plugin through the same save path as the REST API. */
	async pluginContentCreate(pluginId, collection, input, options) {
		refusePluginStatusWrite(input);
		const { seo, ...data } = input;
		const result = await this.handleContentCreate(collection, {
			data,
			seo,
			locale: resolveContentCreateLocale(options?.locale),
			translationOf: options?.translationOf
		}, {
			skipSaveHooks: options?.sandboxOrigin ? isContentSaveHook(this.pluginInvocationHook(pluginId, options.invocationId)) : getActiveContentSaveHookName() != null,
			excludeAfterSavePluginId: pluginId
		});
		if (!result.success) throw Object.assign(new Error(result.error.message), {
			name: result.error.code,
			code: result.error.code
		});
		return result.data.item;
	}
	/**
	* Whether a sandboxed plugin's write target exists by ID. Plugin writes
	* address entries by ID only, never by slug. A missing collection counts
	* as present so the write reports it the way the REST API does.
	*/
	async pluginWriteTargetExists(collection, id) {
		try {
			return await new ContentRepository(this.db).findById(collection, id) !== null;
		} catch (error) {
			if (isMissingTableError(error)) return true;
			throw error;
		}
	}
	/**
	* Save a sandboxed plugin's update to an entry the way the REST API saves
	* one. `slug` in the plugin's data is the entry's slug. `status` is refused:
	* publication state changes only through the publish operations. Every
	* other key, including `seo`, is a field value. Content save hooks do not run.
	*/
	async pluginContentUpdate(_pluginId, collection, id, input) {
		refusePluginStatusWrite(input);
		if (!await this.pluginWriteTargetExists(collection, id)) throw Object.assign(/* @__PURE__ */ new Error(`Content item not found: ${id}`), {
			name: "NOT_FOUND",
			code: "NOT_FOUND"
		});
		const { slug, ...data } = input;
		const result = await this.handleContentUpdate(collection, id, {
			data,
			...slug === void 0 ? {} : { slug: typeof slug === "string" ? slug : null }
		}, {
			skipSaveHooks: true,
			exactId: true
		});
		if (!result.success) throw Object.assign(new Error(result.error.message), {
			name: result.error.code,
			code: result.error.code
		});
		return result.data.item;
	}
	/**
	* Move an entry to Trash for a sandboxed plugin the way the REST API does,
	* running the `content:beforeDelete` hooks so they can stop it. Resolves
	* `false` when there is no such entry. `content:afterDelete` hooks don't run:
	* they act with other plugins' credentials, such as removing syndicated
	* copies, which `content:write` alone must not trigger. When the host started
	* the calling invocation for a content delete hook, no delete hooks run.
	*/
	async pluginContentDelete(pluginId, collection, id, invocationId) {
		if (!await this.pluginWriteTargetExists(collection, id)) return false;
		const skipHooks = isContentDeleteHook(this.pluginInvocationHook(pluginId, invocationId));
		const result = await this.withRoomHold({
			collection,
			id
		}, {}, () => this.trashEntry(collection, id, {
			skipHooks,
			skipAfterDelete: true,
			exactId: true
		}));
		if (result.success) return true;
		if (result.error.code === "NOT_FOUND") return false;
		throw Object.assign(new Error(result.error.message), {
			name: result.error.code,
			code: result.error.code
		});
	}
	async handleContentListTrashed(collection, params = {}) {
		return handleContentListTrashed(this.db, collection, params);
	}
	async handleContentRestore(collection, id, options = {}) {
		const result = await handleContentRestore(this.db, collection, id, { _rev: options._rev });
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		if (result.success) this.runAfterRestoreHooks(contentItemToRecord(result.data.item), collection, options.origin?.source === "plugin" ? options.origin.pluginId : void 0, options.pluginInvocationId, options.actor);
		return result;
	}
	async handleContentPermanentDelete(collection, id, actor) {
		const policyRejectionRevision = await this.getScheduledPolicyRejectionRevision(collection, id);
		const result = await handleContentPermanentDelete(this.db, collection, id);
		if (result.success) {
			await this.clearScheduledPolicyRejection(collection, result.data.id, policyRejectionRevision);
			await this.deleteContentUsageAfterSuccessfulPermanentDelete(collection, result.data.id);
		}
		if (result.success) this.runAfterDeleteHooks(id, collection, true, actor);
		return result;
	}
	async handleContentCountTrashed(collection, params = {}) {
		return handleContentCountTrashed(this.db, collection, params);
	}
	async handleContentDuplicate(collection, id, authorId) {
		const result = await handleContentDuplicate(this.db, collection, id, authorId);
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		return result;
	}
	pluginVersionedResult(result) {
		if (!result.success) throw Object.assign(new Error(result.error.message), { code: result.error.code });
		if (!result.data._rev) throw new Error("Content action returned no revision");
		return {
			item: toPluginContentItem(result.data.item),
			_rev: result.data._rev
		};
	}
	async runPluginContentAction(pluginId, action, collection, id, fn, invocationId, invalidateContentCache) {
		let invocationInvalidator;
		if (invocationId) {
			const invocationKey = this.pluginInvocationKey(pluginId, invocationId);
			if (!this.activePluginInvocations.has(invocationKey) && !this.releasedPluginInvocations.has(invocationKey)) throw Object.assign(/* @__PURE__ */ new Error("Plugin content action invocation has expired"), { code: "CONTENT_ACTION_INVOCATION_EXPIRED" });
			invocationInvalidator = this.pluginInvocationCacheInvalidators.get(invocationKey);
		}
		const recordWrite = await assertSiteWriteAllowed(this.db);
		const repo = new ContentRepository(this.db);
		const item = action === "restore" ? await repo.findByIdOrSlugIncludingTrashed(collection, id) : await repo.findByIdOrSlug(collection, id);
		if (action === "restore" && !(item && await repo.isTrashed(collection, item.id))) throw Object.assign(/* @__PURE__ */ new Error(`Trashed content item not found: ${id}`), { code: "NOT_FOUND" });
		const resolvedId = item?.id ?? id;
		const key = this.pluginContentActionKey(collection, resolvedId);
		if ((this.activePluginContentActions.get(key) ?? 0) > 0) throw Object.assign(/* @__PURE__ */ new Error("Plugin content action re-entered itself"), { code: "CONTENT_ACTION_REENTRANT" });
		this.retainPluginContentAction(key);
		try {
			const result = await fn(resolvedId);
			await recordWrite();
			const invalidator = invalidateContentCache ?? invocationInvalidator ?? this.pluginContentCacheInvalidator;
			if (invalidator) try {
				await invalidator([collection, resolvedId]);
			} catch (error) {
				console.error(`[plugin-content-action] Cache invalidation failed for ${collection}/${resolvedId}:`, error);
			}
			return result;
		} finally {
			this.releasePluginContentAction(key);
		}
	}
	pluginContentActionKey(collection, id) {
		return JSON.stringify([collection, id]);
	}
	retainPluginContentAction(key) {
		this.activePluginContentActions.set(key, (this.activePluginContentActions.get(key) ?? 0) + 1);
	}
	releasePluginContentAction(key) {
		const remaining = (this.activePluginContentActions.get(key) ?? 1) - 1;
		if (remaining > 0) this.activePluginContentActions.set(key, remaining);
		else this.activePluginContentActions.delete(key);
	}
	async pluginGetVersioned(_pluginId, collection, id) {
		const result = await this.handleContentGet(collection, id);
		if (!result.success) {
			if (result.error.code === "NOT_FOUND") return null;
			throw Object.assign(new Error(result.error.message), { code: result.error.code });
		}
		if (!result.data._rev) throw new Error("Content read returned no revision");
		return {
			item: toPluginContentItem(result.data.item),
			_rev: result.data._rev
		};
	}
	async pluginGetTrashedVersioned(_pluginId, collection, id) {
		const result = await this.handleContentGetIncludingTrashed(collection, id);
		if (!result.success) {
			if (result.error.code === "NOT_FOUND") return null;
			throw Object.assign(new Error(result.error.message), { code: result.error.code });
		}
		if (!await new ContentRepository(this.db).isTrashed(collection, result.data.item.id)) return null;
		if (!result.data._rev) throw new Error("Trashed content read returned no revision");
		return {
			item: toPluginContentItem(result.data.item),
			_rev: result.data._rev
		};
	}
	pluginPublish(pluginId, collection, id, options, invocationId, invalidateContentCache) {
		return this.runPluginContentAction(pluginId, "publish", collection, id, async (resolvedId) => this.pluginVersionedResult(await this.handleContentPublish(collection, resolvedId, {
			_rev: options._rev,
			origin: {
				source: "plugin",
				pluginId
			},
			pluginInvocationId: invocationId
		})), invocationId, invalidateContentCache);
	}
	pluginUnpublish(pluginId, collection, id, options, invocationId, invalidateContentCache) {
		return this.runPluginContentAction(pluginId, "unpublish", collection, id, async (resolvedId) => this.pluginVersionedResult(await this.handleContentUnpublish(collection, resolvedId, {
			_rev: options._rev,
			origin: {
				source: "plugin",
				pluginId
			},
			pluginInvocationId: invocationId
		})), invocationId, invalidateContentCache);
	}
	pluginSchedule(pluginId, collection, id, options, invocationId, invalidateContentCache) {
		return this.runPluginContentAction(pluginId, "schedule", collection, id, async (resolvedId) => this.pluginVersionedResult(await this.handleContentSchedule(collection, resolvedId, options.scheduledAt, {
			_rev: options._rev,
			origin: {
				source: "plugin",
				pluginId
			},
			pluginInvocationId: invocationId
		})), invocationId, invalidateContentCache);
	}
	pluginUnschedule(pluginId, collection, id, options, invocationId, invalidateContentCache) {
		return this.runPluginContentAction(pluginId, "unschedule", collection, id, async (resolvedId) => this.pluginVersionedResult(await this.handleContentUnschedule(collection, resolvedId, {
			_rev: options._rev,
			origin: {
				source: "plugin",
				pluginId
			},
			pluginInvocationId: invocationId
		})), invocationId, invalidateContentCache);
	}
	pluginRestore(pluginId, collection, id, options, invocationId, invalidateContentCache) {
		return this.runPluginContentAction(pluginId, "restore", collection, id, async (resolvedId) => this.pluginVersionedResult(await this.handleContentRestore(collection, resolvedId, {
			_rev: options._rev,
			origin: {
				source: "plugin",
				pluginId
			},
			pluginInvocationId: invocationId
		})), invocationId, invalidateContentCache);
	}
	/**
	* Runs a user's operation on an entry while the entry's room, if one is open in this process,
	* holds: the room saves a kept checkpoint as the actor first, and merges the entry once the
	* operation ends. `run` gets the caller's `_rev`, or else the checkpoint's. Operations that
	* replace the draft pass the values they write as `overwrite`: an open room refuses rich text
	* it can't represent, and afterwards writes the stored values over its document. Callers pass
	* the entry's ID: a slug finds no room.
	*/
	async withRoomHold(entry, options, run) {
		const rooms = this._rooms;
		const actorId = options.actor?.id;
		const source = options.origin?.source;
		if (!rooms || actorId === void 0 || source === "scheduler" || source === "plugin") return run(options._rev);
		const id = roomId(entry);
		if (options.overwrite && await rooms.isOpen(id)) {
			const values = await options.overwrite();
			const collection = await this.schemaRegistry.getCollectionWithFields(entry.collection);
			for (const field of collection?.fields ?? []) {
				const value = values?.[field.slug];
				if (field.type !== "portableText" || !Array.isArray(value)) continue;
				const marks = findUnsupportedPortableTextMarks(value);
				if (marks.length === 0) continue;
				return {
					success: false,
					error: {
						code: "ROOM_UNSUPPORTED_CONTENT",
						message: `The ${field.slug} field has formatting the editor can't show while the entry is open: ${marks.join(", ")}`
					}
				};
			}
		}
		let held;
		try {
			held = await rooms.save(id, actorId, options._rev);
		} catch (error) {
			if (error instanceof RoomSaveError) return roomSaveFailure(error);
			throw error;
		}
		if (held === null) return run(options._rev);
		if (held === "conflict") return {
			success: false,
			error: {
				code: "CONFLICT",
				message: "Revision precondition did not match"
			}
		};
		try {
			return await run(options._rev ?? held.rev);
		} finally {
			try {
				await rooms.release(id, held.hold, { overwrite: options.overwrite !== void 0 });
			} catch (error) {
				console.error(`[co-editing] room ${id} couldn't merge after an operation:`, error);
			}
		}
	}
	async checkContentPolicy(name, collection, id, options, rejectionCode, failureCode, scheduledAt) {
		let current = await handleContentGet(this.db, collection, id);
		if (!current.success) return {
			allowed: false,
			revision: options._rev ?? "",
			error: current.error
		};
		const revision = current.data._rev;
		if (!revision) return {
			allowed: false,
			revision: options._rev ?? "",
			error: {
				code: failureCode,
				message: "Failed to read content revision"
			}
		};
		if (options._rev !== void 0 && options._rev !== revision) return {
			allowed: false,
			revision,
			error: {
				code: "CONFLICT",
				message: "Revision precondition did not match"
			}
		};
		if (options.expectedScheduledAt !== void 0 && current.data.item.scheduledAt !== options.expectedScheduledAt) return {
			allowed: false,
			revision,
			error: {
				code: "NOT_DUE",
				message: "Content is no longer scheduled to publish"
			}
		};
		if (!this.hooks.hasHooks(name)) return {
			allowed: true,
			revision
		};
		if (name !== "content:beforeUnpublish") try {
			current = await this.hydrateDraftData(current, {
				includeStagedSlug: true,
				strict: true
			});
		} catch (error) {
			console.error(`[content-policy] ${name} draft hydration failed:`, error);
			return {
				allowed: false,
				revision,
				error: {
					code: failureCode,
					message: `Failed to read content for ${name} policy`
				}
			};
		}
		const origin = options.origin ?? { source: "system" };
		const actor = options.actor && (origin.source === "api" || origin.source === "mcp" || origin.source === "visual-editor") ? {
			...options.actor,
			source: origin.source
		} : void 0;
		try {
			const decision = await this.hooks.runContentPolicy(name, {
				content: contentItemToRecord(current.data.item),
				collection,
				origin,
				actor,
				...scheduledAt === void 0 ? {} : { scheduledAt }
			});
			if (decision.cancellation) return {
				allowed: false,
				revision,
				error: {
					code: rejectionCode,
					message: decision.cancellation.reason
				},
				cancellation: decision.cancellation
			};
			return {
				allowed: true,
				revision
			};
		} catch (error) {
			console.error(`[content-policy] ${name} failed:`, error);
			return {
				allowed: false,
				revision,
				error: {
					code: failureCode,
					message: `Failed to run ${name} policy`
				}
			};
		}
	}
	async getScheduledPolicyRejectionRevision(collection, id) {
		try {
			return (await new OptionsRepository(this.db).getVersioned(scheduledPolicyRejectionKey(collection, id)))?.revision;
		} catch (error) {
			console.error(`[content-policy] Failed to read scheduled rejection for ${collection}/${id}:`, error);
			return;
		}
	}
	async clearScheduledPolicyRejection(collection, id, expectedRevision) {
		if (expectedRevision === void 0) return;
		try {
			await new OptionsRepository(this.db).compareAndDelete(scheduledPolicyRejectionKey(collection, id), expectedRevision);
		} catch (error) {
			console.error(`[content-policy] Failed to clear scheduled rejection for ${collection}/${id}:`, error);
		}
	}
	createScheduledPolicyRejection(collection, id, cancellation) {
		return {
			collection,
			id,
			pluginId: cancellation.pluginId,
			reason: cancellation.reason,
			rejectedAt: (this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date()).toISOString()
		};
	}
	async unscheduleRefusedPublish(collection, id, revision, error) {
		if (!error?.code || !SCHEDULED_REFUSAL_CODES.has(error.code)) return;
		const reason = toScheduledRejectionReason(error.message);
		if (!reason || revision === void 0) return;
		const unscheduled = await handleScheduledPolicyRejection(this.db, collection, id, {
			_rev: revision,
			rejection: {
				collection,
				id,
				code: error.code,
				reason,
				rejectedAt: (this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date()).toISOString()
			}
		});
		if (!unscheduled.success) {
			console.error(`[scheduled-publish] Failed to unschedule refused ${collection}/${id}:`, unscheduled.error);
			return;
		}
		await this.refreshContentUsageAfterSuccessfulWrite(collection, [unscheduled.data.item.id]);
		this.runAfterUnscheduleHooks(contentItemToRecord(unscheduled.data.item), collection);
	}
	async handleContentPublish(collection, id, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, options, (_rev) => this.publishEntry(collection, id, {
			...options,
			_rev
		}));
	}
	async publishEntry(collection, id, options) {
		const policy = await this.checkContentPolicy("content:beforePublish", collection, id, options, "PUBLISH_REJECTED", "CONTENT_PUBLISH_ERROR");
		if (!policy.allowed) {
			if (policy.cancellation && options.origin?.source === "scheduler") {
				const unscheduled = await handleScheduledPolicyRejection(this.db, collection, id, {
					_rev: policy.revision,
					rejection: this.createScheduledPolicyRejection(collection, id, policy.cancellation)
				});
				if (!unscheduled.success) return unscheduled;
				await this.refreshContentUsageAfterSuccessfulWrite(collection, [unscheduled.data.item.id]);
				this.runAfterUnscheduleHooks(contentItemToRecord(unscheduled.data.item), collection, void 0, void 0, options.actor);
			}
			return {
				success: false,
				error: policy.error
			};
		}
		const policyRejectionRevision = await this.getScheduledPolicyRejectionRevision(collection, id);
		const { actor: _actor, origin: _origin, pluginInvocationId: _pluginInvocationId, ...handlerOptions } = options;
		const result = await handleContentPublish(this.db, collection, id, {
			...handlerOptions,
			_rev: policy.revision
		});
		if (!result.success && options.origin?.source === "scheduler") await this.unscheduleRefusedPublish(collection, id, policy.revision, result.error);
		if (result.success && result.data) {
			await this.clearScheduledPolicyRejection(collection, result.data.item.id, policyRejectionRevision);
			const { item } = result.data;
			await this.refreshContentUsageAfterSuccessfulWrite(collection, [item.id, ...await this.findSyncedSiblingsForUsageRefresh(collection, item.id, item.translationGroup, item.data, { absentAsCleared: true })]);
		}
		if (result.success && result.data) this.runAfterPublishHooks(contentItemToRecord(result.data.item), collection, options.origin?.source === "plugin" ? options.origin.pluginId : void 0, options.pluginInvocationId, options.actor);
		return result;
	}
	async handleContentUnpublish(collection, id, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, options, (_rev) => this.unpublishEntry(collection, id, {
			...options,
			_rev
		}));
	}
	async unpublishEntry(collection, id, options) {
		const policy = await this.checkContentPolicy("content:beforeUnpublish", collection, id, options, "UNPUBLISH_REJECTED", "CONTENT_UNPUBLISH_ERROR");
		if (!policy.allowed) return {
			success: false,
			error: policy.error
		};
		const result = await handleContentUnpublish(this.db, collection, id, { _rev: policy.revision });
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		if (result.success && result.data) this.runAfterUnpublishHooks(contentItemToRecord(result.data.item), collection, options.origin?.source === "plugin" ? options.origin.pluginId : void 0, options.pluginInvocationId, options.actor);
		return result;
	}
	async handleContentSchedule(collection, id, scheduledAt, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, options, (_rev) => this.scheduleEntry(collection, id, scheduledAt, {
			...options,
			_rev
		}));
	}
	async scheduleEntry(collection, id, scheduledAt, options) {
		const policy = await this.checkContentPolicy("content:beforeSchedule", collection, id, options, "SCHEDULE_REJECTED", "CONTENT_SCHEDULE_ERROR", scheduledAt);
		if (!policy.allowed) return {
			success: false,
			error: policy.error
		};
		const policyRejectionRevision = await this.getScheduledPolicyRejectionRevision(collection, id);
		const result = await handleContentSchedule(this.db, collection, id, scheduledAt, this.runtimeDeps.now?.() ?? /* @__PURE__ */ new Date(), policy.revision);
		if (result.success && result.data) {
			await this.clearScheduledPolicyRejection(collection, result.data.item.id, policyRejectionRevision);
			await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		}
		if (result.success && result.data) this.runAfterScheduleHooks(contentItemToRecord(result.data.item), collection, options.origin?.source === "plugin" ? options.origin.pluginId : void 0, options.pluginInvocationId, options.actor);
		return result;
	}
	async handleContentUnschedule(collection, id, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, options, (_rev) => this.unscheduleEntry(collection, id, {
			...options,
			_rev
		}));
	}
	async unscheduleEntry(collection, id, options) {
		const result = await handleContentUnschedule(this.db, collection, id, { _rev: options._rev });
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		if (result.success && result.data) this.runAfterUnscheduleHooks(contentItemToRecord(result.data.item), collection, options.origin?.source === "plugin" ? options.origin.pluginId : void 0, options.pluginInvocationId, options.actor);
		return result;
	}
	async handleContentCountScheduled(collection) {
		return handleContentCountScheduled(this.db, collection);
	}
	async handleContentDiscardDraft(collection, id, options = {}) {
		return this.withRoomHold({
			collection,
			id
		}, {
			...options,
			overwrite: async () => (await new ContentRepository(this.db).findById(collection, id))?.data
		}, (_rev) => this.discardEntryDraft(collection, id, { _rev }));
	}
	async discardEntryDraft(collection, id, options) {
		const result = await handleContentDiscardDraft(this.db, collection, id, options);
		if (result.success && result.data) await this.refreshContentUsageAfterSuccessfulWrite(collection, [result.data.item.id]);
		return result;
	}
	async handleContentCompare(collection, id) {
		return handleContentCompare(this.db, collection, id);
	}
	async handleContentTranslations(collection, id) {
		return handleContentTranslations(this.db, collection, id);
	}
	async handleMediaList(params) {
		return handleMediaList(this.db, params);
	}
	async handleMediaGet(id) {
		return handleMediaGet(this.db, id);
	}
	async handleMediaUpload(input, actor) {
		if (!this.storage) return {
			success: false,
			error: {
				code: "NO_STORAGE",
				message: "Storage not configured"
			}
		};
		const result = await handleMediaUpload(this.db, this.storage, {
			...input,
			placeholders: input.placeholders ?? this.config.imagePlaceholders ?? true
		}, { beforeUpload: async (file) => {
			if (!this.hooks.hasHooks("media:beforeUpload")) return file;
			return (await this.hooks.runMediaBeforeUpload(file)).file;
		} });
		if (result.success && !result.data.deduplicated && this.hooks.hasHooks("media:afterUpload")) {
			const item = result.data.item;
			await this.hooks.runMediaAfterUpload({
				id: item.id,
				filename: item.filename,
				mimeType: item.mimeType,
				size: item.size,
				url: item.url,
				createdAt: item.createdAt
			}, actor);
		}
		return result;
	}
	async handleMediaRegisterUpload(input, actor) {
		if (!this.storage) return {
			success: false,
			error: {
				code: "NO_STORAGE",
				message: "Storage not configured"
			}
		};
		const result = await handleMediaRegisterUpload(this.db, this.storage, input);
		if (result.success && this.hooks.hasHooks("media:afterUpload")) {
			const item = result.data.item;
			const mediaItem = {
				id: item.id,
				filename: item.filename,
				mimeType: item.mimeType,
				size: item.size,
				url: `/media/${item.id}/${item.filename}`,
				createdAt: item.createdAt
			};
			this.runMediaAfterUploadHook(mediaItem, actor);
		}
		return result;
	}
	async handleMediaCreate(input, actor) {
		let processedInput = input;
		if (this.hooks.hasHooks("media:beforeUpload")) {
			let hookResult;
			try {
				hookResult = await this.hooks.runMediaBeforeUpload({
					name: input.filename,
					type: input.mimeType,
					size: input.size || 0
				});
			} catch (error) {
				if (!(error instanceof HookResultError)) throw error;
				return {
					success: false,
					error: {
						code: "VALIDATION_ERROR",
						message: "Invalid media:beforeUpload result"
					}
				};
			}
			processedInput = {
				...input,
				filename: hookResult.file.name,
				mimeType: hookResult.file.type,
				size: hookResult.file.size
			};
		}
		const result = await handleMediaCreate(this.db, processedInput);
		if (result.success && this.hooks.hasHooks("media:afterUpload")) {
			const item = result.data.item;
			const mediaItem = {
				id: item.id,
				filename: item.filename,
				mimeType: item.mimeType,
				size: item.size,
				url: `/media/${item.id}/${item.filename}`,
				createdAt: item.createdAt
			};
			this.runMediaAfterUploadHook(mediaItem, actor);
		}
		return result;
	}
	async handleMediaUpdate(id, input) {
		const result = await handleMediaUpdate(this.db, id, input);
		if (result.success) invalidateSiteSettingsCache();
		return result;
	}
	async handlePluginMediaMetadataUpdate(id, patch) {
		return updatePluginMediaMetadata(this.db, id, patch);
	}
	async handleMediaReplaceMetadata(id, expectedStorageKey, input, actor) {
		const result = await handleMediaReplaceMetadata(this.db, id, expectedStorageKey, input);
		if (result.success) {
			invalidateSiteSettingsCache();
			if (this.hooks.hasHooks("media:afterUpload")) {
				const item = result.data.item;
				const mediaItem = {
					id: item.id,
					filename: item.filename,
					mimeType: item.mimeType,
					size: item.size,
					url: `/media/${item.id}/${item.filename}`,
					createdAt: item.createdAt
				};
				this.runMediaAfterUploadHook(mediaItem, actor);
			}
		}
		return result;
	}
	async handleMediaDelete(id) {
		const result = await handleMediaDelete(this.db, id, this.storage);
		if (result.success) invalidateSiteSettingsCache();
		return result;
	}
	commentHooks() {
		return {
			runBeforeCreate: (event) => this.hooks.runCommentBeforeCreate(event),
			runModerate: async (event) => {
				const result = await this.hooks.invokeExclusiveHook("comment:moderate", event);
				if (!result) return {
					status: "pending",
					reason: "No moderator configured"
				};
				if (result.error) {
					if (result.error instanceof HookResultError) return {
						status: "pending",
						reason: "Invalid moderation result"
					};
					console.error(`[comments] Moderation error (${result.pluginId}):`, result.error.message);
					return {
						status: "pending",
						reason: "Moderation error"
					};
				}
				if (!isModerationDecision(result.result)) return {
					status: "pending",
					reason: "Invalid moderation result"
				};
				return result.result;
			},
			fireAfterCreate: (event) => {
				after(() => this.hooks.runCommentAfterCreate(event).catch((error) => console.error("[comments] afterCreate error:", error instanceof Error ? error.message : error)));
			},
			fireAfterModerate: (event) => {
				return this.hooks.runCommentAfterModerate(event).catch((error) => console.error("[comments] afterModerate error:", error instanceof Error ? error.message : error));
			}
		};
	}
	async handleCommentCreate(input, settings, contentInfo) {
		return createComment(this.db, input, settings, this.commentHooks(), contentInfo);
	}
	async handlePublicCommentSubmission(collection, contentId, request, user) {
		return submitPublicComment(this, collection, contentId, request, user);
	}
	async sendCommentApproval(comment, request) {
		if (!comment || !this.email) return;
		try {
			const adminBaseUrl = await getSiteBaseUrl(this.db, request ?? new Request("https://plugin.invalid/"), this.config);
			const content = await lookupContentAuthor(this.db, comment.collection, comment.contentId);
			if (content?.author) await sendCommentNotification({
				email: this.email,
				comment,
				contentAuthor: content.author,
				adminBaseUrl
			});
		} catch (error) {
			console.error("[comments] notification error:", error instanceof Error ? error.message : error);
		}
	}
	async moderateCommentWithOrigin(id, status, expectedStatus, origin, request) {
		if (this.commentModerationInProgress.has(id)) {
			const current = await new CommentRepository(this.db).findById(id);
			if (current && current.status !== expectedStatus) throw new CommentStatusConflictError(current.status);
			throw Object.assign(/* @__PURE__ */ new Error("Comment moderation is already in progress"), { code: "COMMENT_MODERATION_IN_PROGRESS" });
		}
		this.commentModerationInProgress.add(id);
		try {
			return await moderateComment(this.db, id, status, expectedStatus, origin, this.commentHooks(), (comment) => this.sendCommentApproval(comment, request));
		} finally {
			this.commentModerationInProgress.delete(id);
		}
	}
	async handleCommentModerate(id, status, moderator, expectedStatus, request) {
		let expected = expectedStatus;
		if (!expected) {
			const current = await new CommentRepository(this.db).findById(id);
			if (!current || current.status === "trash") return null;
			expected = current.status;
		}
		return this.moderateCommentWithOrigin(id, status, expected, {
			source: "admin",
			userId: moderator.id,
			name: moderator.name
		}, request);
	}
	async handlePluginCommentModerate(pluginId, id, status, expectedStatus) {
		assertPluginCommentStatus(status, "status");
		assertPluginCommentStatus(expectedStatus, "expectedStatus");
		if (!await this.moderateCommentWithOrigin(id, status, expectedStatus, {
			source: "plugin",
			pluginId
		})) throw new Error(`Comment not found: ${id}`);
		const result = await createCommentAccess(this.db).get(id);
		if (!result) throw new Error(`Comment not found: ${id}`);
		return result;
	}
	async handleRevisionList(collection, entryId, params = {}) {
		return handleRevisionList(this.db, collection, entryId, params);
	}
	async handleRevisionEditors(collection, entryId, since) {
		return handleRevisionEditors(this.db, collection, entryId, since);
	}
	async handleRevisionGet(revisionId) {
		return handleRevisionGet(this.db, revisionId);
	}
	/** Without `role`, reads the caller's current role, which only a recovery revision needs. */
	async handleRevisionRestore(revisionId, callerUserId, role) {
		const revision = await new RevisionRepository(this.db).findDraftBase(revisionId);
		if (!revision) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Revision not found: ${revisionId}`
			}
		};
		return this.withRoomHold({
			collection: revision.collection,
			id: revision.entryId
		}, {
			actor: { id: callerUserId },
			overwrite: async () => revision.data
		}, () => this.restoreRevision(revisionId, revision, callerUserId, role));
	}
	async restoreRevision(revisionId, revision, callerUserId, role) {
		const revisionRepo = new RevisionRepository(this.db);
		if (revision.kind === "recovery") return this.restoreRecoveryRevision(revision, callerUserId, role);
		if (!((await this.schemaRegistry.getCollectionWithFields(revision.collection))?.supports?.includes("revisions") ?? false)) {
			const result = await handleRevisionRestore(this.db, revisionId, callerUserId);
			if (result.success) await this.refreshContentUsageAfterSuccessfulWrite(revision.collection, [revision.entryId]);
			return this.hydrateDraftData(result);
		}
		try {
			const contentRepo = new ContentRepository(this.db);
			const restoredData = { ...revision.data };
			delete restoredData[STAGED_REFERENCES_BASELINE_KEY];
			const newDraftId = await contentRepo.restoreDraftRevision(revision.collection, revision.entryId, restoredData, callerUserId);
			if (!newDraftId) return {
				success: false,
				error: {
					code: "NOT_FOUND",
					message: `Content item not found: ${revision.entryId}`
				}
			};
			after(async () => {
				try {
					await revisionRepo.pruneQueuedEntry(revision.collection, revision.entryId, newDraftId, 50);
				} catch (error) {
					console.error(`[revisions] Failed to prune revisions for ${revision.collection}/${revision.entryId}:`, error);
				}
			});
			const refetched = await handleContentGet(this.db, revision.collection, revision.entryId);
			const hydrated = await this.hydrateDraftData(refetched);
			if (hydrated.success) await this.refreshContentUsageAfterSuccessfulWrite(revision.collection, [revision.entryId]);
			return hydrated;
		} catch (error) {
			if (error instanceof ContentMutationConflictError) return {
				success: false,
				error: {
					code: "CONFLICT",
					message: error.message
				}
			};
			console.error("[emdash] revision restore failed:", error);
			return {
				success: false,
				error: {
					code: "REVISION_RESTORE_ERROR",
					message: "Failed to restore revision"
				}
			};
		}
	}
	/**
	* Recovery revisions are stored without validation or hooks, so restoring one saves its
	* fields and slug as the restoring user, as a kept save.
	*/
	async restoreRecoveryRevision(revision, callerUserId, role) {
		const user = role === void 0 ? await this.findEnabledUser(callerUserId) : {
			id: callerUserId,
			role
		};
		if (!user) return {
			success: false,
			error: {
				code: "FORBIDDEN",
				message: "Insufficient permissions"
			}
		};
		const slug = revision.data._slug;
		return saveContent(this, {
			collection: revision.collection,
			id: revision.entryId,
			user,
			body: {
				data: Object.fromEntries(Object.entries(revision.data).filter(([key]) => !key.startsWith("_"))),
				...typeof slug === "string" ? { slug } : {}
			}
		});
	}
	async findEnabledUser(id) {
		const row = await this.db.selectFrom("users").select(["role", "disabled"]).where("id", "=", id).executeTakeFirst();
		const role = row && !row.disabled ? toRoleLevel(row.role) : null;
		return role === null ? null : {
			id,
			role
		};
	}
	async findSyncedSiblingsForUsageRefresh(collection, contentId, translationGroup, data, options = {}) {
		try {
			return await findNonTranslatableSiblingContentIds(this.db, collection, contentId, translationGroup, data, options);
		} catch (error) {
			console.error(`[media-usage] Failed to discover synced i18n siblings for ${collection}/${contentId}:`, error);
			try {
				await markContentMediaUsageCollectionStale(this.db, collection, "CONTENT_USAGE_REFRESH_ERROR");
			} catch (staleError) {
				console.error(`[media-usage] Failed to mark ${collection} stale:`, staleError);
			}
			return [];
		}
	}
	async refreshContentUsageAfterSuccessfulWrite(collection, contentIds) {
		for (const contentId of new Set(contentIds)) try {
			if ((await processMediaUsageWorkAfterWrite(this.db, collection, contentId)).outcome !== "inactive") continue;
			await refreshContentMediaUsageAfterWrite(this.db, collection, contentId);
		} catch (error) {
			console.error(`[media-usage] Failed after content write ${collection}/${contentId}:`, error);
			continue;
		}
	}
	async deleteContentUsageAfterSuccessfulPermanentDelete(collection, contentId) {
		try {
			if ((await processMediaUsageWorkAfterWrite(this.db, collection, contentId)).outcome !== "inactive") return;
			const result = await deleteContentMediaUsage(this.db, collection, contentId);
			if (!result.success) console.error(`[media-usage] Usage delete for ${collection}/${contentId} finished with ${result.errorCode}`);
		} catch (error) {
			console.error(`[media-usage] Failed after permanent content delete ${collection}/${contentId}:`, error);
		}
	}
	getSandboxedAdminDefinition(pluginId) {
		const entry = this.sandboxedPluginEntries.find((candidate) => candidate.id === pluginId);
		if (entry) {
			const pages = (entry.adminPages ?? []).map((page) => normalizePluginPagePath(page.path));
			const imageHosts = allowedBrowserImageHosts(entry.capabilities, entry.allowedHosts);
			return {
				pages,
				widgets: (entry.adminWidgets ?? []).map((widget) => widget.id),
				policy: {
					pluginPagePaths: pages,
					allowedImageHosts: imageHosts
				}
			};
		}
		const manifest = marketplaceManifestCache.get(pluginId);
		if (!manifest) return null;
		const pages = (manifest.admin?.pages ?? []).map((page) => normalizePluginPagePath(page.path));
		const imageHosts = allowedBrowserImageHosts(manifest.capabilities ?? [], manifest.allowedHosts ?? []);
		return {
			pages,
			widgets: (manifest.admin?.widgets ?? []).map((widget) => widget.id),
			policy: {
				pluginPagePaths: pages,
				allowedImageHosts: imageHosts
			}
		};
	}
	resolvePluginUiContext(definition, body, request) {
		if (typeof body !== "object" || body === null || !("page" in body)) return {};
		const page = body.page;
		if (typeof page !== "string") return { error: {
			code: "INVALID_PLUGIN_UI_CONTEXT",
			message: "Plugin UI page must be a string"
		} };
		let surface;
		if (page.startsWith("widget:")) {
			if (!definition.widgets.includes(page.slice(7))) return { error: {
				code: "INVALID_PLUGIN_UI_CONTEXT",
				message: "Plugin dashboard widget is not declared"
			} };
			surface = "dashboard-widget";
		} else {
			if (!definition.pages.includes(normalizePluginPagePath(page))) return { error: {
				code: "INVALID_PLUGIN_UI_CONTEXT",
				message: "Plugin admin page is not declared"
			} };
			surface = "admin-page";
		}
		const locale = resolveLocale$1(request);
		return { context: {
			surface,
			locale,
			direction: getLocaleDir(locale)
		} };
	}
	/**
	* UI context for a configured plugin's Block Kit page or widget. An
	* undeclared surface yields no context and no error: configured plugins
	* are not held to their declarations, so rejecting here would break
	* configured plugins that serve undeclared pages.
	*/
	resolveTrustedUiContext(plugin, routeKey, body, request) {
		if (routeKey !== "admin") return void 0;
		const surfaces = {
			pages: (plugin.admin.pages ?? []).map((page) => normalizePluginPagePath(page.path)),
			widgets: (plugin.admin.widgets ?? []).map((widget) => widget.id)
		};
		return this.resolvePluginUiContext(surfaces, body, request).context;
	}
	validateSandboxedAdminResponse(pluginId, definition, result) {
		if (!result.success) return result;
		const validation = validateBlockResponse(result.data, definition.policy);
		if (validation.valid) return result;
		console.error(`EmDash: Sandboxed plugin ${pluginId} returned invalid Block Kit content:`, validation.errors);
		return {
			success: false,
			status: 502,
			error: {
				code: "INVALID_BLOCK_RESPONSE",
				message: "Plugin returned invalid Block Kit content"
			}
		};
	}
	getPluginEditorExtension(pluginId, kind, extensionId, collection) {
		if (!this.isPluginEnabled(pluginId)) return null;
		let panels;
		let actions;
		let pages = [];
		let capabilities = [];
		let allowedHosts = [];
		const configured = this.configuredPlugins.find((plugin) => plugin.id === pluginId);
		if (configured) {
			if (configured.admin.entry) return null;
			panels = configured.admin.editorPanels;
			actions = configured.admin.editorActions;
			pages = (configured.admin.pages ?? []).map((page) => page.path);
			capabilities = configured.capabilities;
			allowedHosts = configured.allowedHosts;
		} else {
			const entry = this.sandboxedPluginEntries.find((candidate) => candidate.id === pluginId);
			if (entry) {
				panels = entry.editorPanels;
				actions = entry.editorActions;
				pages = (entry.adminPages ?? []).map((page) => page.path);
				capabilities = entry.capabilities;
				allowedHosts = entry.allowedHosts;
			} else {
				const manifest = marketplaceManifestCache.get(pluginId);
				if (!manifest) return null;
				panels = manifest.admin?.editorPanels;
				actions = manifest.admin?.editorActions;
				pages = (manifest.admin?.pages ?? []).map((page) => page.path);
				capabilities = manifest.capabilities ?? [];
				allowedHosts = manifest.allowedHosts ?? [];
			}
		}
		const normalizedCapabilities = normalizePluginCapabilities(capabilities);
		const policy = {
			pluginPagePaths: pages,
			allowedImageHosts: allowedBrowserImageHosts(capabilities, allowedHosts)
		};
		if (kind === "panel") {
			const matches = panels?.filter((panel) => panel.id === extensionId) ?? [];
			const extension = matches[0];
			if (matches.length !== 1 || !extension || extension.collections && !extension.collections.includes(collection)) return null;
			return {
				kind,
				extension,
				policy,
				capabilities: normalizedCapabilities
			};
		}
		const matches = actions?.filter((action) => action.id === extensionId) ?? [];
		const extension = matches[0];
		if (matches.length !== 1 || !extension || extension.collections && !extension.collections.includes(collection) || extension.style === "danger" && !extension.confirm) return null;
		return {
			kind,
			extension,
			policy,
			capabilities: normalizedCapabilities
		};
	}
	async getPluginEditorDraftSchema(collection) {
		return this.schemaRegistry.getCollectionWithFields(collection);
	}
	validatePluginEditorExtensionResponse(pluginId, dispatch, result) {
		if (!result.success) return result;
		const validation = dispatch.kind === "panel" ? validateBlockResponse(result.data, dispatch.policy) : validateContentEditorActionResponse(result.data, dispatch.policy);
		if (validation.valid) return result;
		console.error(`EmDash: Plugin ${pluginId} returned an invalid content editor ${dispatch.kind} response:`, validation.errors);
		return {
			success: false,
			status: 502,
			error: {
				code: dispatch.kind === "panel" ? "INVALID_BLOCK_RESPONSE" : "INVALID_EDITOR_ACTION_RESPONSE",
				message: "Plugin returned an invalid editor extension response"
			}
		};
	}
	/**
	* Get route metadata for a plugin route without invoking the handler.
	* Used by the catch-all route to decide auth before dispatch.
	* Returns null if the plugin or route doesn't exist.
	*/
	getPluginRouteMeta(pluginId, path) {
		if (!this.isPluginEnabled(pluginId)) return null;
		const routeKey = path.replace(LEADING_SLASH_PATTERN, "");
		const trustedPlugin = this.configuredPlugins.find((p) => p.id === pluginId);
		if (trustedPlugin) {
			const route = trustedPlugin.routes[routeKey];
			if (!route) return null;
			return buildRouteMeta(route);
		}
		const meta = sandboxedRouteMetaCache.get(pluginId);
		if (meta) {
			const routeMeta = meta.get(routeKey);
			if (routeMeta) return routeMeta;
		}
		if (routeKey === "admin") {
			const manifestMeta = marketplaceManifestCache.get(pluginId);
			if (manifestMeta?.admin?.pages?.length || manifestMeta?.admin?.widgets?.length) return { public: false };
			const entry = this.sandboxedPluginEntries.find((e) => e.id === pluginId);
			if (entry?.adminPages?.length || entry?.adminWidgets?.length) return { public: false };
		}
		if (this.findSandboxedPlugin(pluginId)) return { public: false };
		return null;
	}
	/**
	* Resolve the settings schema for a runtime-installed (marketplace or
	* registry) plugin from its cached manifest. Returns `{}` for a known
	* plugin without a schema and `null` for unknown plugins, matching the
	* contract of `getPluginSettingsSchema` for build-time plugins.
	*/
	getRuntimePluginSettingsSchema(pluginId) {
		const meta = marketplaceManifestCache.get(pluginId);
		if (!meta) return null;
		return meta.admin?.settingsSchema ?? {};
	}
	async handlePluginApiRoute(pluginId, method, path, request, user, invalidateContentCache, editorDispatch) {
		if (!this.isPluginEnabled(pluginId)) return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Plugin not enabled: ${pluginId}`
			}
		};
		const normalizedMethod = method.toUpperCase();
		const routeMeta = this.getPluginRouteMeta(pluginId, path);
		if (routeMeta?.methods && !routeMeta.methods.some((allowed) => allowed === normalizedMethod)) return {
			success: false,
			status: 405,
			error: {
				code: "METHOD_NOT_ALLOWED",
				message: "Method not allowed"
			}
		};
		if (normalizedMethod !== "GET" && normalizedMethod !== "HEAD") {
			if (!await this.ensureStorageIndexesSynced(pluginId)) return {
				success: false,
				status: 503,
				error: {
					code: "STORAGE_INDEXES_NOT_READY",
					message: "Plugin storage indexes are not ready"
				}
			};
		}
		const caller = user ? toRouteCallerInfo(user) : void 0;
		let body;
		try {
			body = await parseRouteInput(request, routeMeta?.request);
		} catch (error) {
			if (error instanceof PluginRouteRequestError) return {
				success: false,
				status: error.status,
				error: {
					code: "INVALID_PLUGIN_REQUEST",
					message: error.message
				}
			};
			throw error;
		}
		const routeKey = path.replace(LEADING_SLASH_PATTERN, "");
		const adminDefinition = !editorDispatch && routeKey === "admin" ? this.getSandboxedAdminDefinition(pluginId) : null;
		const uiResult = adminDefinition ? this.resolvePluginUiContext(adminDefinition, body, request) : {};
		if (uiResult.error) return {
			success: false,
			status: 400,
			error: uiResult.error
		};
		const trustedPlugin = this.configuredPlugins.find((p) => p.id === pluginId);
		if (trustedPlugin && this.enabledPlugins.has(trustedPlugin.id)) {
			const routeRegistry = new PluginRouteRegistry({
				...this.pipelineFactoryOptions,
				contentActions: this.contentActionsWithInvalidator(invalidateContentCache),
				emailPipeline: this.email ?? void 0,
				cronReschedule: () => this.cronScheduler?.reschedule(),
				trustedProxyHeaders: getTrustedProxyHeaders(this.config)
			});
			routeRegistry.register(trustedPlugin);
			const result = await routeRegistry.invoke(pluginId, routeKey, {
				request,
				body,
				user: caller,
				ui: editorDispatch?.ui ?? uiResult.context ?? this.resolveTrustedUiContext(trustedPlugin, routeKey, body, request)
			});
			return editorDispatch ? this.validatePluginEditorExtensionResponse(pluginId, editorDispatch, result) : adminDefinition ? this.validateSandboxedAdminResponse(pluginId, adminDefinition, result) : result;
		}
		const sandboxedPlugin = this.findSandboxedPlugin(pluginId);
		if (sandboxedPlugin) {
			const result = await this.handleSandboxedRoute(sandboxedPlugin, path, request, body, routeMeta ?? { public: false }, caller, editorDispatch?.ui ?? uiResult.context, invalidateContentCache);
			return editorDispatch ? this.validatePluginEditorExtensionResponse(pluginId, editorDispatch, result) : adminDefinition ? this.validateSandboxedAdminResponse(pluginId, adminDefinition, result) : result;
		}
		return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `Plugin not found: ${pluginId}`
			}
		};
	}
	contentActionsWithInvalidator(invalidateContentCache) {
		const actions = this.pipelineFactoryOptions.contentActions;
		if (!actions || !invalidateContentCache) return actions;
		return {
			...actions,
			begin: (pluginId, invocationId, invocationInvalidator, hookName) => actions.begin?.(pluginId, invocationId, invocationInvalidator ?? invalidateContentCache, hookName),
			invalidateMedia: (pluginId, storageKey, invocationId) => actions.invalidateMedia?.(pluginId, storageKey, invocationId, invalidateContentCache) ?? Promise.resolve(),
			publish: (pluginId, collection, id, options, invocationId) => actions.publish(pluginId, collection, id, options, invocationId, invalidateContentCache),
			unpublish: (pluginId, collection, id, options, invocationId) => actions.unpublish(pluginId, collection, id, options, invocationId, invalidateContentCache),
			schedule: (pluginId, collection, id, options, invocationId) => actions.schedule(pluginId, collection, id, options, invocationId, invalidateContentCache),
			unschedule: (pluginId, collection, id, options, invocationId) => actions.unschedule(pluginId, collection, id, options, invocationId, invalidateContentCache),
			restore: (pluginId, collection, id, options, invocationId) => actions.restore(pluginId, collection, id, options, invocationId, invalidateContentCache)
		};
	}
	async getPluginMcpTools(pluginId) {
		const tools = [];
		const seen = /* @__PURE__ */ new Set();
		for (const plugin of this.configuredPlugins) {
			if (pluginId && plugin.id !== pluginId) continue;
			for (const [name, tool] of Object.entries(plugin.mcp?.tools ?? {})) {
				const route = plugin.routes[tool.route];
				if (!route || route.public || route.response === "raw" || !isJsonPostRouteContract(route) || !route.permission || !Object.hasOwn(Permissions, route.permission)) continue;
				const key = `${plugin.id}__${name}`;
				if (seen.has(key)) continue;
				seen.add(key);
				tools.push({
					pluginId: plugin.id,
					name,
					mcpName: pluginToolName(plugin.id, name),
					description: tool.description,
					route: tool.route,
					permission: route.permission,
					destructive: tool.destructive ?? false,
					inputSchema: tool.input,
					outputSchema: tool.output
				});
			}
		}
		const addManifestTools = (id, mcp) => {
			if (pluginId && id !== pluginId) return;
			for (const tool of mcp?.tools ?? []) {
				const key = `${id}__${tool.name}`;
				const routeMeta = this.getPluginRouteMeta(id, tool.route);
				if (seen.has(key) || !routeMeta || routeMeta.public || routeMeta.response === "raw" || !isJsonPostRouteContract(routeMeta) || routeMeta.permission !== tool.permission || !Object.hasOwn(Permissions, tool.permission)) continue;
				seen.add(key);
				tools.push({
					pluginId: id,
					name: tool.name,
					mcpName: pluginToolName(id, tool.name),
					description: tool.description,
					route: tool.route,
					permission: tool.permission,
					destructive: tool.destructive,
					inputSchema: safeJsonSchemaToZod({ ...tool.inputSchema }, `${id}/${tool.name}`, "input") ?? record$1(string$1(), unknown$1()),
					outputSchema: tool.outputSchema ? safeJsonSchemaToZod({ ...tool.outputSchema }, `${id}/${tool.name}`, "output") : void 0
				});
			}
		};
		for (const entry of this.sandboxedPluginEntries) addManifestTools(entry.id, entry.mcp);
		for (const [id, manifest] of marketplaceManifestCache) addManifestTools(id, manifest.mcp);
		return tools;
	}
	async getEnabledPluginMcpTools() {
		const [tools, states] = await Promise.all([this.getPluginMcpTools(), new PluginStateRepository(this.db).getAll()]);
		const stateByPlugin = new Map(states.map((state) => [state.pluginId, state]));
		return tools.filter((tool) => {
			const state = stateByPlugin.get(tool.pluginId);
			if (!state?.mcpToolsEnabled || state.status !== "active" || !this.isPluginEnabled(tool.pluginId)) return false;
			return state.mcpToolsConsent === this.serializePluginMcpConsent(tools, tool.pluginId);
		});
	}
	serializePluginMcpConsent(tools, pluginId) {
		return JSON.stringify(tools.filter((tool) => tool.pluginId === pluginId).map((tool) => ({
			name: tool.name,
			description: tool.description,
			route: tool.route,
			permission: tool.permission,
			destructive: tool.destructive,
			inputSchema: toJSONSchema(tool.inputSchema, { target: "draft-7" }),
			...tool.outputSchema ? { outputSchema: toJSONSchema(tool.outputSchema, { target: "draft-7" }) } : {}
		})).toSorted((a, b) => a.name.localeCompare(b.name)));
	}
	async handlePluginMcpTool(pluginId, toolName, route, input, actorId, request, caller, invalidateContentCache) {
		const requestMeta = extractRequestMeta(request, getTrustedProxyHeaders(this.config));
		const audit = new AuditRepository(this.db);
		const headers = new Headers(request.headers);
		headers.delete("content-length");
		headers.delete("content-encoding");
		const internalRequest = new Request(request, {
			method: "POST",
			headers,
			body: JSON.stringify(input)
		});
		const result = await this.handlePluginApiRoute(pluginId, "POST", route, internalRequest, caller, invalidateContentCache);
		await audit.log({
			actorId,
			actorIp: requestMeta.ip ?? void 0,
			action: "plugin_tool_invoke",
			resourceType: "plugin_mcp_tool",
			resourceId: `${pluginId}__${toolName}`,
			details: {
				pluginId,
				tool: toolName,
				route
			},
			status: result.success ? "success" : "failure"
		});
		return result;
	}
	async handlePluginMcpDenied(pluginId, toolName, route, actorId, request, reason) {
		const requestMeta = extractRequestMeta(request, getTrustedProxyHeaders(this.config));
		await new AuditRepository(this.db).log({
			actorId,
			actorIp: requestMeta.ip ?? void 0,
			action: "plugin_tool_invoke",
			resourceType: "plugin_mcp_tool",
			resourceId: `${pluginId}__${toolName}`,
			details: {
				pluginId,
				tool: toolName,
				route,
				reason
			},
			status: "denied"
		});
	}
	findSandboxedPlugin(pluginId) {
		for (const [key, plugin] of this.sandboxedPlugins) if (key.startsWith(pluginId + ":")) return plugin;
	}
	/**
	* Drop incoming keys that have no matching collection field when the entry
	* already stores them in its live data or current draft revision.
	*
	* Draft revisions keep the full `data` JSON, so deleting a field can strand
	* the old value; this lets a read-then-write save succeed without allowing
	* genuinely unknown keys.
	*/
	async dropUnknownKeysAlreadyStored(data, existing, knownFieldSlugs, loadDraft) {
		if (!existing) return data;
		let stored = existing.data ?? {};
		if (existing.draftRevisionId) {
			const draft = await loadDraft(existing.draftRevisionId).catch(() => null);
			if (draft?.data) stored = {
				...stored,
				...draft.data
			};
		}
		const stale = staleStoredKeys(data, stored, knownFieldSlugs);
		if (stale.length === 0) return data;
		const result = { ...data };
		for (const key of stale) delete result[key];
		return result;
	}
	/**
	* Normalize field values in content data before validation.
	* Turns a blank string in an array-valued field into `null`, fills
	* missing image/file dimensions, storageKey, mimeType, and filename from
	* providers, and links rich text media named by file URL to its media item.
	*/
	async normalizeFieldValues(collection, data, preloaded, preloadedBlockTypes, includeBlocks = true) {
		let collectionInfo = preloaded;
		if (collectionInfo === void 0) try {
			collectionInfo = await this.schemaRegistry.getCollectionWithFields(collection);
		} catch {
			return data;
		}
		if (!collectionInfo?.fields) return data;
		const result = { ...data };
		for (const field of collectionInfo.fields) {
			const value = result[field.slug];
			if (ARRAY_FIELD_TYPES.has(field.type) && typeof value === "string" && !value.trim()) result[field.slug] = null;
		}
		const imageFields = collectionInfo.fields.filter((f) => f.type === "image" || f.type === "file");
		const repeaterFields = collectionInfo.fields.filter((f) => f.type === "repeater" && Array.isArray(f.validation?.subFields));
		const blockFields = includeBlocks ? collectionInfo.fields.filter((field) => field.type === "blocks") : [];
		const portableTextValues = collectionInfo.fields.filter((field) => field.type === "portableText" && Array.isArray(result[field.slug])).map((field) => ({
			owner: result,
			slug: field.slug
		}));
		const linkPortableTextValues = async () => {
			if (portableTextValues.length === 0) return;
			try {
				const linked = await linkPortableTextFileUrls(portableTextValues.map(({ owner, slug }) => owner[slug]), (storageKeys) => new MediaRepository(this.db).findIdsByStorageKeys(storageKeys));
				for (const [index, { owner, slug }] of portableTextValues.entries()) owner[slug] = linked[index];
			} catch {}
		};
		if (imageFields.length === 0 && repeaterFields.length === 0 && blockFields.length === 0) {
			await linkPortableTextValues();
			return result;
		}
		const getProvider = (id) => this.getMediaProvider(id);
		for (const field of imageFields) {
			const value = result[field.slug];
			if (value == null) continue;
			try {
				const normalized = field.type === "image" ? await normalizeImageValue(value, getProvider) : await normalizeMediaValue(value, getProvider);
				if (normalized) result[field.slug] = normalized;
				else if (isBlankString(value)) result[field.slug] = null;
			} catch {}
		}
		for (const field of repeaterFields) {
			const value = result[field.slug];
			if (!Array.isArray(value)) continue;
			const mediaSubFieldSlugs = (field.validation?.subFields ?? []).filter((sub) => sub.type === "image").map((sub) => sub.slug);
			if (mediaSubFieldSlugs.length === 0) continue;
			const items = value;
			result[field.slug] = await Promise.all(items.map(async (item) => {
				if (!isRecord$4(item)) return item;
				const normalizedItem = { ...item };
				for (const slug of mediaSubFieldSlugs) {
					const subValue = normalizedItem[slug];
					if (subValue == null) continue;
					try {
						const normalized = await normalizeImageValue(subValue, getProvider);
						if (normalized) normalizedItem[slug] = normalized;
						else if (isBlankString(subValue)) normalizedItem[slug] = null;
					} catch {}
				}
				return normalizedItem;
			}));
		}
		if (blockFields.length > 0) {
			const blockTypes = preloadedBlockTypes ?? await resolveBlockTypes(this.db);
			for (const field of blockFields) {
				const value = result[field.slug];
				if (!Array.isArray(value)) continue;
				result[field.slug] = await Promise.all(value.map(async (block) => {
					if (!isRecord$4(block) || typeof block._type !== "string") return block;
					const version = blockTypes.get(block._type)?.versions.find((candidate) => candidate.version === block._version);
					if (!version || version.unsupportedTypes?.length) return block;
					const normalizedBlock = { ...block };
					for (const nestedField of version.fields) {
						const nestedValue = normalizedBlock[nestedField.slug];
						if (nestedValue == null) continue;
						try {
							if (nestedField.type === "image" || nestedField.type === "file") {
								const normalized = nestedField.type === "image" ? await normalizeImageValue(nestedValue, getProvider) : await normalizeMediaValue(nestedValue, getProvider);
								if (normalized) normalizedBlock[nestedField.slug] = normalized;
								else if (isBlankString(nestedValue)) normalizedBlock[nestedField.slug] = null;
							} else if (nestedField.type === "portableText" && Array.isArray(nestedValue)) portableTextValues.push({
								owner: normalizedBlock,
								slug: nestedField.slug
							});
							else if (nestedField.type === "repeater" && Array.isArray(nestedValue)) {
								const imageSlugs = (nestedField.validation?.subFields ?? []).filter((subField) => subField.type === "image").map((subField) => subField.slug);
								normalizedBlock[nestedField.slug] = await Promise.all(nestedValue.map(async (item) => {
									if (!isRecord$4(item)) return item;
									const normalizedItem = { ...item };
									for (const slug of imageSlugs) try {
										const normalized = await normalizeImageValue(normalizedItem[slug], getProvider);
										if (normalized) normalizedItem[slug] = normalized;
										else if (isBlankString(normalizedItem[slug])) normalizedItem[slug] = null;
									} catch {
										continue;
									}
									return normalizedItem;
								}));
							}
						} catch {
							continue;
						}
					}
					return normalizedBlock;
				}));
			}
		}
		await linkPortableTextValues();
		return result;
	}
	runAfterSaveHooks(content, collection, isNew, actor, excludePluginId, details) {
		after(async () => {
			if (this.hooks.hasHooks("content:afterSave")) try {
				await this.hooks.runContentAfterSave(content, collection, isNew, actor, excludePluginId, details);
			} catch (err) {
				console.error("EmDash afterSave hook error:", err);
			}
		});
	}
	runAfterDeleteHooks(id, collection, permanent, actor) {
		after(async () => {
			if (this.hooks.hasHooks("content:afterDelete")) try {
				await this.hooks.runContentAfterDelete(id, collection, permanent, actor);
			} catch (err) {
				console.error("EmDash afterDelete hook error:", err);
			}
		});
	}
	runMediaAfterUploadHook(mediaItem, actor) {
		after(async () => {
			try {
				await this.hooks.runMediaAfterUpload(mediaItem, actor);
			} catch (err) {
				console.error("EmDash afterUpload hook error:", err);
			}
		});
	}
	runDeferredContentHook(name, content, collection, afterPluginId, pluginInvocationId, actor) {
		const label = name.slice(8);
		const invoke = async () => {
			if (this.hooks.hasHooks(name)) try {
				switch (name) {
					case "content:afterPublish":
						await this.hooks.runContentAfterPublish(content, collection, actor);
						break;
					case "content:afterUnpublish":
						await this.hooks.runContentAfterUnpublish(content, collection, actor);
						break;
					case "content:afterRestore":
						await this.hooks.runContentAfterRestore(content, collection, actor);
						break;
					case "content:afterSchedule":
						await this.hooks.runContentAfterSchedule(content, collection, actor);
						break;
					case "content:afterUnschedule": await this.hooks.runContentAfterUnschedule(content, collection, actor);
				}
			} catch (err) {
				console.error(`EmDash ${label} hook error:`, err);
			}
		};
		const contentId = typeof content.id === "string" ? content.id : void 0;
		const guardKey = afterPluginId && contentId ? this.pluginContentActionKey(collection, contentId) : void 0;
		const invokeWithGuard = async () => {
			if (guardKey) this.retainPluginContentAction(guardKey);
			try {
				await invoke();
			} finally {
				if (guardKey) this.releasePluginContentAction(guardKey);
			}
		};
		if (afterPluginId && pluginInvocationId && this.findSandboxedPlugin(afterPluginId)) {
			const key = this.pluginInvocationKey(afterPluginId, pluginInvocationId);
			if (!this.activePluginInvocations.has(key) || this.releasedPluginInvocations.has(key)) {
				after(invokeWithGuard);
				return;
			}
			const pending = this.pendingPluginAfterHooks.get(key) ?? [];
			pending.push(invokeWithGuard);
			this.pendingPluginAfterHooks.set(key, pending);
			return;
		}
		after(invokeWithGuard);
	}
	pluginInvocationKey(pluginId, invocationId) {
		return JSON.stringify([pluginId, invocationId]);
	}
	async invalidatePluginMedia(pluginId, storageKey, invocationId, invalidateContentCache) {
		const key = invocationId ? this.pluginInvocationKey(pluginId, invocationId) : void 0;
		const invalidator = invalidateContentCache ?? (key ? this.pluginInvocationCacheInvalidators.get(key) : void 0) ?? this.pluginContentCacheInvalidator;
		if (!invalidator) return;
		const purge = async () => {
			try {
				await invalidator([mediaCacheTag(storageKey)]);
			} catch (error) {
				console.error(`[plugin-media] Cache invalidation failed for ${storageKey}:`, error);
			}
		};
		if (key && this.activePluginInvocations.has(key)) {
			const pending = this.pendingPluginAfterHooks.get(key) ?? [];
			pending.push(purge);
			this.pendingPluginAfterHooks.set(key, pending);
			return;
		}
		await purge();
	}
	beginPluginInvocation(pluginId, invocationId, invalidateContentCache, hookName) {
		const key = this.pluginInvocationKey(pluginId, invocationId);
		this.pendingPluginAfterHooks.delete(key);
		this.releasedPluginInvocations.delete(key);
		if (invalidateContentCache) this.pluginInvocationCacheInvalidators.set(key, invalidateContentCache);
		else this.pluginInvocationCacheInvalidators.delete(key);
		if (hookName) this.pluginInvocationHooks.set(key, hookName);
		else this.pluginInvocationHooks.delete(key);
		this.activePluginInvocations.add(key);
	}
	/**
	* The hook the host started a running sandbox invocation for. Undefined for
	* a route invocation, or an invocation ID the host did not start.
	*/
	pluginInvocationHook(pluginId, invocationId) {
		if (!invocationId) return void 0;
		const key = this.pluginInvocationKey(pluginId, invocationId);
		return this.activePluginInvocations.has(key) ? this.pluginInvocationHooks.get(key) : void 0;
	}
	flushPluginAfterHooks(pluginId, invocationId, final = true) {
		if (!invocationId) return Promise.resolve();
		const key = this.pluginInvocationKey(pluginId, invocationId);
		this.releasedPluginInvocations.add(key);
		const pending = this.pendingPluginAfterHooks.get(key) ?? [];
		this.pendingPluginAfterHooks.delete(key);
		for (const invoke of pending) after(invoke);
		if (final) {
			this.releasedPluginInvocations.delete(key);
			this.activePluginInvocations.delete(key);
			this.pluginInvocationCacheInvalidators.delete(key);
			this.pluginInvocationHooks.delete(key);
		} else {
			const timer = setTimeout(() => {
				const late = this.pendingPluginAfterHooks.get(key) ?? [];
				this.pendingPluginAfterHooks.delete(key);
				for (const invoke of late) after(invoke);
				this.releasedPluginInvocations.delete(key);
				this.activePluginInvocations.delete(key);
				this.pluginInvocationCacheInvalidators.delete(key);
				this.pluginInvocationHooks.delete(key);
			}, PLUGIN_INVOCATION_RELEASE_GRACE_MS);
			if (typeof timer === "object") timer.unref();
		}
		return Promise.resolve();
	}
	runAfterPublishHooks(content, collection, afterPluginId, pluginInvocationId, actor) {
		this.runDeferredContentHook("content:afterPublish", content, collection, afterPluginId, pluginInvocationId, actor);
	}
	runAfterUnpublishHooks(content, collection, afterPluginId, pluginInvocationId, actor) {
		this.runDeferredContentHook("content:afterUnpublish", content, collection, afterPluginId, pluginInvocationId, actor);
	}
	runAfterRestoreHooks(content, collection, afterPluginId, pluginInvocationId, actor) {
		this.runDeferredContentHook("content:afterRestore", content, collection, afterPluginId, pluginInvocationId, actor);
	}
	runAfterScheduleHooks(content, collection, afterPluginId, pluginInvocationId, actor) {
		this.runDeferredContentHook("content:afterSchedule", content, collection, afterPluginId, pluginInvocationId, actor);
	}
	runAfterUnscheduleHooks(content, collection, afterPluginId, pluginInvocationId, actor) {
		this.runDeferredContentHook("content:afterUnschedule", content, collection, afterPluginId, pluginInvocationId, actor);
	}
	async handleSandboxedRoute(plugin, path, request, body, routeMeta, user, ui, invalidateContentCache) {
		const routeName = path.replace(LEADING_SLASH_PATTERN, "");
		try {
			const declaredHeaders = routeMeta.request ? routeMeta.request.headers ?? [] : void 0;
			const headers = sanitizeHeadersForSandbox(request.headers, declaredHeaders);
			const meta = extractRequestMeta(request, this.config);
			return {
				success: true,
				data: await plugin.invokeRoute(routeName, body, {
					url: request.url,
					method: request.method,
					headers,
					meta,
					user,
					ui
				}, { invalidateContentCache })
			};
		} catch (error) {
			if (error instanceof PluginRouteRequestError) return {
				success: false,
				status: error.status,
				error: {
					code: "INVALID_PLUGIN_REQUEST",
					message: error.message
				}
			};
			console.error(`EmDash: Sandboxed plugin route error:`, error);
			const sandboxRouteError = getSandboxRouteErrorDetails(error);
			if (sandboxRouteError) return {
				success: false,
				status: sandboxRouteError.status,
				error: {
					code: sandboxRouteError.code,
					message: sandboxRouteError.message
				}
			};
			return {
				success: false,
				error: {
					code: "ROUTE_ERROR",
					message: error instanceof Error ? error.message : String(error)
				}
			};
		}
	}
	/**
	* Cache for page contributions. Uses a WeakMap keyed on the PublicPageContext
	* object so results are collected once per page context per request, even when
	* multiple render components (EmDashHead, EmDashBodyStart, EmDashBodyEnd)
	* request contributions from the same page.
	*/
	pageContributionCache = /* @__PURE__ */ new WeakMap();
	/**
	* Collect all page contributions (metadata + fragments) in a single pass.
	* Results are cached by page context object identity.
	*/
	async collectPageContributions(page) {
		const cached = this.pageContributionCache.get(page);
		if (cached) return cached;
		const promise = this.doCollectPageContributions(page);
		this.pageContributionCache.set(page, promise);
		return promise;
	}
	async doCollectPageContributions(page) {
		const metadata = [];
		const fragments = [];
		if (this.hooks.hasHooks("page:metadata")) {
			const results = await this.hooks.runPageMetadata({ page });
			for (const r of results) metadata.push(...r.contributions);
		}
		if (this.hooks.hasHooks("page:fragments")) {
			const results = await this.hooks.runPageFragments({ page });
			for (const r of results) fragments.push(...r.contributions);
		}
		return {
			metadata,
			fragments
		};
	}
	/**
	* Collect page metadata contributions from trusted and sandboxed plugins.
	* Delegates to the single-pass collector and returns the metadata portion.
	*/
	async collectPageMetadata(page) {
		const { metadata } = await this.collectPageContributions(page);
		return metadata;
	}
	/**
	* Collect page fragment contributions from trusted plugins only.
	* Delegates to the single-pass collector and returns the fragments portion.
	*/
	async collectPageFragments(page) {
		const { fragments } = await this.collectPageContributions(page);
		return fragments;
	}
	isPluginEnabled(pluginId) {
		const status = this.pluginStates.get(pluginId);
		return status === void 0 || status === "active";
	}
};
function isBlankString(value) {
	return typeof value === "string" && value.trim() === "";
}
/**
* Normalize an image field value together with its `darkVariant`. The media
* normalizer only keeps the media item's own keys, so the variant is normalized
* separately and reattached.
*/
async function normalizeImageValue(value, getProvider) {
	const primary = await normalizePrimaryImageValue(value, getProvider);
	if (!primary || !isRecord$4(value) || value.darkVariant == null) return primary;
	const darkVariant = await normalizeMediaValue(value.darkVariant, getProvider);
	return darkVariant ? {
		...primary,
		darkVariant
	} : primary;
}
/**
* Normalize the primary image of an image field value.
*
* A legacy string URL that the admin upgraded to `{ id: "", src: url }` so it
* can carry a dark variant still has to normalize as a string: as an object it
* counts as local media, which strips `src` and leaves nothing behind. The
* upgrade outlives the variant — an editor can add one and remove it again —
* so the shape decides, not the presence of `darkVariant`.
*/
async function normalizePrimaryImageValue(value, getProvider) {
	if (isRecord$4(value) && !value.id && typeof value.src === "string" && !value.provider) {
		const normalized = await normalizeMediaValue(value.src, getProvider);
		if (!normalized) return null;
		const focalPoint = normalizeFocalPoint(value.focalX, value.focalY) ?? normalizeFocalPoint(normalized.focalX, normalized.focalY);
		return normalizeMediaValue({
			...value,
			...focalPoint,
			provider: normalized.provider,
			id: normalized.id,
			src: normalized.src
		}, getProvider);
	}
	return normalizeMediaValue(value, getProvider);
}
/** A failed room save fails the operation, with the status its reason gives. */
function roomSaveFailure(error) {
	return {
		success: false,
		error: {
			code: error.code,
			message: error.message
		},
		status: roomSaveStatus(error)
	};
}
function roomSaveStatus({ reason, code }) {
	if (reason === "CONFLICT") return 409;
	if (reason === "FORBIDDEN") return 403;
	if (reason === "NOT_FOUND") return 404;
	if (code === "UNLOADED" || code === "SITE_UNAVAILABLE") return 503;
	return mapErrorStatus(code);
}
// node_modules/emdash/dist/response-headers-CEo8474l.mjs
/**
* Media files under `/_emdash/` keep the framing they have outside it: a
* headless front end on another origin embeds them in an `iframe` or `object`.
*/
var FRAMEABLE_EMDASH_PREFIXES = ["/_emdash/api/media/file/"];
var UNSHARED_CACHE_CONTROL = "private, no-store";
/** Cache-Control variants that only shared caches read; they override `Cache-Control` there. */
var SHARED_CACHE_ONLY_HEADERS = [
	"CDN-Cache-Control",
	"Cloudflare-CDN-Cache-Control",
	"Netlify-CDN-Cache-Control",
	"Vercel-CDN-Cache-Control",
	"Surrogate-Control"
];
/** An unqualified `private`; `private="Set-Cookie"` lets shared caches store the rest. */
var PRIVATE_RE = /(?:^|,)\s*private\s*(?:,|$)/i;
var NO_STORE_RE = /(?:^|,)\s*no-store\s*(?:,|$)/i;
var SANDBOX_DIRECTIVE_RE = /(?:^|[;,])\s*sandbox(?:\s|;|,|$)/i;
var FRAME_ANCESTORS_RE = /^frame-ancestors(?:\s|$)/i;
function isUnframeableEmDashPath(publicPath) {
	return (publicPath === "/_emdash" || publicPath.startsWith("/_emdash/")) && !FRAMEABLE_EMDASH_PREFIXES.some((prefix) => publicPath.startsWith(prefix));
}
/**
* Under `/_emdash/` nothing may frame the response: every `frame-ancestors`
* becomes `'none'` and `X-Frame-Options` is `DENY`. No route there sets a
* wider `frame-ancestors` on purpose.
*
* Everywhere else, including the media exception, framing is the site's: a
* response without a Content-Security-Policy gets `X-Frame-Options:
* SAMEORIGIN`, and nothing else is changed. Adding `frame-ancestors` to a
* site's own policy could block framing it allows, and browsers ignore
* `X-Frame-Options` once `frame-ancestors` is present.
*/
function applyFraming(headers, publicPath) {
	if (!isUnframeableEmDashPath(publicPath)) {
		if (!headers.has("Content-Security-Policy")) headers.set("X-Frame-Options", "SAMEORIGIN");
		return;
	}
	const policies = (headers.get("Content-Security-Policy") ?? "").split(",").map((policy) => [...policy.split(";").map((directive) => directive.trim()).filter((directive) => directive && !FRAME_ANCESTORS_RE.test(directive)), "frame-ancestors 'none'"].join("; "));
	headers.set("Content-Security-Policy", policies.join(", "));
	headers.set("X-Frame-Options", "DENY");
}
/** Already kept out of shared caches: `private` or `no-store`, and no shared-cache-only override. */
function isUnshared(headers) {
	const cacheControl = headers.get("Cache-Control") ?? "";
	if (!PRIVATE_RE.test(cacheControl) && !NO_STORE_RE.test(cacheControl)) return false;
	return SHARED_CACHE_ONLY_HEADERS.every((name) => !headers.has(name));
}
/**
* Whether the response must be sent `private, no-store`:
*
* - Rendered with draft access (edit mode, preview): always.
* - Setting or clearing an EmDash auth or session cookie: whenever a shared
*   cache could otherwise store it, whatever the path, because a cache would
*   replay the `Set-Cookie` to other visitors.
* - Signed in: only when the response could otherwise be stored by a shared
*   cache and can differ by viewer, such as HTML pages, feeds and other
*   site-rendered routes, and API JSON. Viewer-independent responses (see
*   {@link ResponseBaselineRequest.viewerIndependent}) keep their policy.
* - Anonymous, setting no EmDash cookie: never. Cookies the site sets itself,
*   such as a locale or A/B bucket, leave its caching alone.
*
* A response that is already `private` or `no-store` keeps its own policy
* (revalidation, a browser cache lifetime).
*/
function needsUnsharedPolicy(request, headers) {
	if (request.draftAccess) return true;
	if (request.setsAuthCookie) return !isUnshared(headers);
	if (!request.credentialed) return false;
	if (request.viewerIndependent === true) return false;
	return !isUnshared(headers);
}
/** Sends the response `private, no-store` and drops shared-cache-only headers. */
function keepOutOfSharedCaches(headers) {
	const cacheControl = headers.get("Cache-Control") ?? "";
	if (!PRIVATE_RE.test(cacheControl) || !NO_STORE_RE.test(cacheControl)) headers.set("Cache-Control", UNSHARED_CACHE_CONTROL);
	for (const name of SHARED_CACHE_ONLY_HEADERS) headers.delete(name);
}
/**
* Apply the baseline to a response in place. The response's headers must be
* mutable.
*/
function applyResponseBaseline(response, request) {
	const { headers } = response;
	if (headers.get("X-Content-Type-Options")?.trim().toLowerCase() !== "nosniff") headers.set("X-Content-Type-Options", "nosniff");
	if (!headers.has("Referrer-Policy")) headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	if (!headers.has("Permissions-Policy")) headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
	applyFraming(headers, request.publicPath);
	if (needsUnsharedPolicy(request, headers)) keepOutOfSharedCaches(headers);
}
/**
* Set EmDash's own Content-Security-Policy on an admin or API response. A
* response that sandboxes itself keeps its own policy: it cannot run script,
* so replacing it would only loosen it.
*/
function applyEmDashContentSecurityPolicy(headers, policy) {
	const existing = headers.get("Content-Security-Policy");
	if (existing !== null && SANDBOX_DIRECTIVE_RE.test(existing)) return;
	headers.set("Content-Security-Policy", policy);
}
var DRAFT_ACCESS = Symbol.for("emdash:draft-access");
/**
* Record on the request's locals that the response is rendered with draft
* access. Middleware further out reads it after the inner request context has
* ended.
*/
function markDraftAccess(locals) {
	Reflect.set(locals, DRAFT_ACCESS, true);
}
function hasDraftAccess(locals) {
	return Reflect.get(locals, DRAFT_ACCESS) === true;
}
// node_modules/emdash/dist/runtime-holder-BrYxJ1yP.mjs
var RUNTIME_HOLDER_KEY = Symbol.for("emdash:runtime-holder");
var store = globalThis;
function getRuntimeHolder() {
	let holder = store[RUNTIME_HOLDER_KEY];
	if (!holder) {
		holder = {
			instance: null,
			lock: createInitLock(),
			closed: false
		};
		store[RUNTIME_HOLDER_KEY] = holder;
	}
	return holder;
}
// node_modules/emdash/dist/public-plugin-api-routes-aptakJ1q.mjs
/**
* Request-scoped database lifecycle helpers.
*
* Extracted from middleware.ts so they can be unit-tested without pulling in
* the virtual:emdash/* module graph. The middleware imports these to settle a
* request-scoped db adapter's lifecycle around the response.
*/
/**
* Astro attaches AstroCookies to outgoing responses via a well-known global
* symbol. Cloning a Response (`new Response(body, init)`) drops non-header
* metadata, so any helper that wraps the response must explicitly forward this
* symbol or `cookies.set()` calls will be silently dropped. `Symbol.for`
* returns the same registry symbol everywhere, so this matches the copy in
* middleware.ts.
*/
var ASTRO_COOKIES_SYMBOL = Symbol.for("astro.cookies");
/**
* Whether the request ended authenticated, for the db adapter's `commit()`.
* `isAuthenticated` is captured before the route runs, so it misses
* login/signup/invite requests that create the Astro session mid-request;
* `session.set()` writes the session cookie into the jar synchronously,
* so scanning the outgoing cookies detects them. Only cookies the request
* issued count — a stale session cookie arriving on an anonymous render, or
* moved to its `__Host-` name, must not qualify, or its replica-read bookmark
* would overwrite a fresher one from an earlier authenticated write.
*/
function requestEndedAuthenticated(isAuthenticated, cookies, sessionCookieName = "astro-session", adoptedSessionId) {
	if (isAuthenticated) return true;
	const adopted = adoptedSessionId === void 0 ? void 0 : `${sessionCookieName}=${adoptedSessionId};`;
	for (const header of cookies.headers()) {
		if (!header.startsWith(`${sessionCookieName}=`)) continue;
		if (adopted !== void 0 && header.startsWith(adopted)) continue;
		return true;
	}
	return false;
}
/** Hold the real adapter close behind both response and deferred-task completion. */
function coordinateScopedDbLifecycle(scoped) {
	if (!scoped.close) return { lifecycle: scoped };
	const close = scoped.close;
	const deferredTasks = createDeferredTaskTracker(() => {
		try {
			close();
		} catch (error) {
			console.error("[emdash] request-scoped db close failed:", error);
		}
	});
	return {
		closed: deferredTasks.settled,
		deferredTasks,
		lifecycle: {
			commit: scoped.commit,
			close: deferredTasks.settle
		}
	};
}
/**
* Run a request-scoped db's `close()` once the response body has finished
* streaming. Astro streams HTML and components issue DB queries during that
* stream, so a connection-backed adapter (e.g. Postgres over Hyperdrive) must
* not be torn down until the body is flushed. Bodyless responses (redirects,
* 304s, errors) close immediately. A guard makes close idempotent and a stream
* `cancel` (client disconnect) still triggers it so connections never leak.
*
* No-op for adapters without a `close` (D1): the response passes through.
*/
function wrapResponseForScopedClose(response, close) {
	let closed = false;
	const runClose = () => {
		if (closed) return;
		closed = true;
		try {
			close();
		} catch (error) {
			console.error("[emdash] request-scoped db close failed:", error);
		}
	};
	if (!response.body) {
		runClose();
		return response;
	}
	const transformer = {
		flush: runClose,
		cancel: runClose
	};
	const transform = new TransformStream(transformer);
	const wrapped = new Response(response.body.pipeThrough(transform), response);
	const astroCookies = Reflect.get(response, ASTRO_COOKIES_SYMBOL);
	if (astroCookies !== void 0) Reflect.set(wrapped, ASTRO_COOKIES_SYMBOL, astroCookies);
	wrapped.headers.delete("Content-Length");
	return wrapped;
}
/**
* Run the request body under a request-scoped db, then settle its lifecycle:
* `commit()` runs before the response is returned (so per-request state like a
* D1 bookmark cookie is persisted in the headers, even if render throws), while
* `close()` (if any) is deferred to lifecycle settlement so a
* connection-backed adapter isn't torn down mid-render or mid-task. On error
* the lifecycle is settled before rethrowing so it never leaks.
*
* On the error path both `commit()` and `close()` are defended: a throw from
* either is logged and swallowed so it can't replace the propagating render
* error (which is the one the caller needs to see). On the success path
* `commit()` is guarded too — if it throws, the connection is closed before the
* failure is surfaced, so it never leaks. For the current adapters `commit()`
* is a no-op (Hyperdrive) or a cookie write (D1, no `close`) and `close()` is
* fire-and-forget, so these guards only matter for a future connection-backed
* adapter with throwing teardown, but the helper is generic and must not leak
* or mask.
*/
async function finishScoped(scoped, run) {
	let response;
	try {
		response = await run();
	} catch (error) {
		commitSafely(scoped.commit);
		closeSafely(scoped.close);
		throw error;
	}
	try {
		scoped.commit();
	} catch (error) {
		closeSafely(scoped.close);
		throw error;
	}
	return scoped.close ? wrapResponseForScopedClose(response, scoped.close) : response;
}
/**
* Run commit() swallowing any error. Used where an exception is already
* propagating (or about to be thrown) and a commit failure must neither mask it
* nor skip the subsequent close().
*/
function commitSafely(commit) {
	try {
		commit();
	} catch (error) {
		console.error("[emdash] request-scoped db commit failed during error handling:", error);
	}
}
/**
* Run close() swallowing any error. Used on the error/commit-failure paths
* where another exception is the one the caller must see; a throwing teardown
* must not replace it.
*/
function closeSafely(close) {
	if (!close) return;
	try {
		close();
	} catch (error) {
		console.error("[emdash] request-scoped db close failed during error handling:", error);
	}
}
/**
* Stream-end metrics
*
* Server-Timing db.* counters are snapshotted when middleware's next()
* returns — but at that point only the response *headers* are final.
* Astro streams the body afterwards, and components rendered during
* streaming issue further DB queries that the headers can never report.
*
* This module wraps the response body in an identity TransformStream and
* snapshots the request metrics in flush(), i.e. when the body actually
* finishes streaming. The metrics object lives on the request context
* (AsyncLocalStorage) and is mutated in-place by the Kysely log hook, so
* a reference captured before wrapping observes every post-header query.
* The snapshot is emitted as prefixed NDJSON on stdout (same transport as
* [emdash-query-log] — console.log works in both Node and workerd).
*
* Gated on isInstrumentationEnabled() (EMDASH_QUERY_LOG=1): zero overhead
* in normal production traffic.
*/
var STREAM_END_PREFIX = "[emdash-stream-end]";
/**
* Wrap a response body so the FINAL request metrics are emitted when the
* body finishes streaming. Returns the response unchanged when
* instrumentation is disabled, the body is null, or no request metrics
* are attached (e.g. outside the middleware's ALS context).
*/
function wrapBodyForStreamMetrics(response) {
	if (!isInstrumentationEnabled()) return response;
	if (!response.body) return response;
	const ctx = getRequestContext();
	const metrics = ctx?.metrics;
	if (!metrics) return response;
	const recorder = ctx?.queryRecorder;
	if (recorder) recorder.deferredFlush = true;
	const transform = new TransformStream({ flush() {
		const snapshot = {
			route: recorder?.route,
			method: recorder?.method,
			phase: recorder?.phase,
			totalMs: performance.now() - metrics.start,
			dbCount: metrics.dbCount,
			dbTotalMs: metrics.dbTotalMs,
			dbFirstOffset: metrics.dbFirstOffset,
			dbLastOffset: metrics.dbLastOffset,
			cacheHits: metrics.cacheHits,
			cacheMisses: metrics.cacheMisses
		};
		console.log(`${STREAM_END_PREFIX} ${JSON.stringify(snapshot)}`);
		if (recorder) flushRecorder(recorder);
	} });
	const wrapped = new Response(response.body.pipeThrough(transform), response);
	const astroCookies = Reflect.get(response, ASTRO_COOKIES_SYMBOL);
	if (astroCookies !== void 0) Reflect.set(wrapped, ASTRO_COOKIES_SYMBOL, astroCookies);
	wrapped.headers.delete("Content-Length");
	return wrapped;
}
/**
* Eager, transparent prefetch of site-global "chrome" data.
*
* On a public page render, the shared layout pulls the same site-global data on
* every request -- menus, widget areas, taxonomy definitions, site settings --
* but each is awaited inside a separately-rendered Astro component, so they
* execute as serial DB round trips. This fires them all CONCURRENTLY at the
* very start of the request, before `next()`:
*
*   - On remote backends whose adapter can overlap queries the round trips
*     overlap instead of serializing, collapsing ~N sequential RTTs into ~1
*     wall-clock RTT. On a coalescing backend they additionally batch into a
*     single round trip.
*   - The results land in the per-request `requestCached` store. On multilingual
*     sites, menus target the page locale, matching helpers
*     called with `{ locale: Astro.currentLocale }`. Implicit-locale calls can
*     resolve to the default locale instead and load separately.
*
* This warms the real helpers without changing their locale resolution. The
* caller gates this to the public-page path on a request-scoped (remote) backend
* that can overlap queries; it is a no-op-ish waste on synchronous local SQLite
* and only delays the page on a handle that runs one query at a time, so don't
* call it there.
*
* Taxonomy lists are loaded on demand: their size is unbounded and the layout
* may not render them.
*
* Fire-and-forget: never awaited by middleware, never throws (a prefetch failure
* must not affect the request -- the helpers will simply run on demand).
*/
/** Warm widget areas: one bulk load, primed under each per-area cache key. */
async function prefetchWidgetAreas() {
	const areas = await requestCached("widget-areas", getWidgetAreas);
	for (const area of areas) setRequestCacheEntry(`widget-area:${area.name}`, area);
}
/** Warm every menu via the real helper (primes `menu:${name}:${locale}`). */
async function prefetchMenus(locale) {
	const names = await cachedQuery({
		namespace: CacheNamespace.MENUS,
		key: "names",
		load: async () => {
			const rows = await (await getDb()).selectFrom("_emdash_menus").select("name").distinct().execute();
			return [...new Set(rows.map((r) => r.name))];
		}
	});
	await Promise.allSettled(names.map((name) => getMenu(name, { locale })));
}
/**
* Concurrently warm the site-global layout data for the current request.
* Safe to call only inside the request ALS frame that owns the (remote)
* request-scoped db. Never throws.
*/
async function prefetchLayoutData(pageLocale) {
	const locale = isI18nEnabled() ? pageLocale : void 0;
	try {
		await Promise.allSettled([
			getSiteSettings(),
			prefetchMenus(locale),
			prefetchWidgetAreas(),
			getTaxonomyDefs()
		]);
	} catch (error) {
		console.error("[emdash] layout prefetch failed (non-fatal):", error);
	}
}
function getPublicPluginRouteMeta(runtime, pluginId, path) {
	const meta = runtime.getPluginRouteMeta(pluginId, path);
	return meta?.public === true ? meta : null;
}
function pluginRouteNotFound() {
	return {
		success: false,
		error: {
			code: "NOT_FOUND",
			message: "Plugin route not found"
		}
	};
}
function createPublicPluginApiRouteHandler(runtime) {
	return async (pluginId, method, path, request) => {
		if (!getPublicPluginRouteMeta(runtime, pluginId, path)) return pluginRouteNotFound();
		return runtime.handlePluginApiRoute(pluginId, method, path, request);
	};
}
// \0virtual:emdash/build-time
var buildTime = 0x1a2bf20eb91;
// \0virtual:emdash/plugins
function plugins() {
	const key = Symbol.for("emdash:plugins");
	const cache = globalThis[key] ??= {};
	return cache["e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"] ??= [];
}
// \0virtual:emdash/sandbox-runner
var sandbox_runner_exports = /* @__PURE__ */ __exportAll({
	createSandboxRunner: () => createSandboxRunner,
	sandboxEnabled: () => false
});
var createSandboxRunner = createNoopSandboxRunner;
// \0virtual:emdash/sandboxed-plugins
var sandboxedPlugins = [];
// node_modules/@emdash-cms/cloudflare/dist/storage/r2.mjs
/**
* Cloudflare R2 Storage Implementation - RUNTIME ENTRY
*
* Uses R2 bindings directly when running on Cloudflare Workers.
* This avoids the AWS SDK overhead and works with the native R2 API.
*
* This module imports directly from cloudflare:workers to access R2 bindings.
* Do NOT import this at config time - use { r2 } from "@emdash-cms/cloudflare" instead.
*
* For Astro 6 / Cloudflare adapter v13+:
* - Bindings are accessed via `import { env } from 'cloudflare:workers'`
*/
/** Regex to remove trailing slashes from URLs */
var TRAILING_SLASH_REGEX = /\/$/;
/** The bytes of an object of `size` bytes that an R2 range covers */
function servedRange({ offset = 0, length, suffix }, size) {
	if (suffix !== void 0) {
		const tail = Math.min(suffix, size);
		return {
			offset: size - tail,
			length: tail
		};
	}
	return {
		offset,
		length: Math.min(length ?? size, size - offset)
	};
}
/**
* R2 Storage implementation using native bindings
*/
var R2Storage = class {
	bucket;
	publicUrl;
	constructor(bucket, publicUrl) {
		this.bucket = bucket;
		this.publicUrl = publicUrl;
	}
	async upload(options) {
		try {
			const result = await this.bucket.put(options.key, options.body, { httpMetadata: {
				contentType: options.contentType,
				cacheControl: options.cacheControl
			} });
			if (!result) throw new EmDashStorageError(`Failed to upload file: ${options.key}`, "UPLOAD_FAILED");
			return {
				key: options.key,
				url: this.getPublicUrl(options.key),
				size: result.size
			};
		} catch (error) {
			if (error instanceof EmDashStorageError) throw error;
			throw new EmDashStorageError(`Failed to upload file: ${options.key}`, "UPLOAD_FAILED", error);
		}
	}
	async download(key, options = {}) {
		const { range } = options;
		try {
			const ranged = range ? await this.getRange(key, range) : void 0;
			const object = ranged === void 0 ? await this.bucket.get(key) : ranged;
			if (!object) throw new EmDashStorageError(`File not found: ${key}`, "NOT_FOUND");
			if (!("body" in object) || !object.body) throw new EmDashStorageError(`File not found: ${key}`, "NOT_FOUND");
			return {
				body: object.body,
				contentType: object.httpMetadata?.contentType || "application/octet-stream",
				size: object.size,
				lastModified: object.uploaded,
				...range && ranged && { range: servedRange(ranged.range ?? range, ranged.size) }
			};
		} catch (error) {
			if (error instanceof EmDashStorageError) throw error;
			throw new EmDashStorageError(`Failed to download file: ${key}`, "DOWNLOAD_FAILED", error);
		}
	}
	/**
	* Resolves to undefined when the ranged read fails, so the caller reads the
	* whole object instead. A range past the end of the object doesn't always
	* fail with R2's invalid-range error, and a persistent failure fails the
	* whole read too.
	*/
	async getRange(key, range) {
		try {
			return await this.bucket.get(key, { range });
		} catch {
			return;
		}
	}
	async delete(key) {
		try {
			await this.bucket.delete(key);
		} catch (error) {
			throw new EmDashStorageError(`Failed to delete file: ${key}`, "DELETE_FAILED", error);
		}
	}
	async exists(key) {
		try {
			return await this.bucket.head(key) !== null;
		} catch (error) {
			throw new EmDashStorageError(`Failed to check file existence: ${key}`, "HEAD_FAILED", error);
		}
	}
	async list(options = {}) {
		try {
			const response = await this.bucket.list({
				prefix: options.prefix,
				limit: options.limit,
				cursor: options.cursor
			});
			return {
				files: response.objects.map((item) => ({
					key: item.key,
					size: item.size,
					lastModified: item.uploaded,
					etag: item.etag
				})),
				nextCursor: response.truncated ? response.cursor : void 0
			};
		} catch (error) {
			throw new EmDashStorageError("Failed to list files", "LIST_FAILED", error);
		}
	}
	async getSignedUploadUrl(_options) {
		throw new EmDashStorageError("R2 bindings do not support pre-signed upload URLs. Use the S3 API with R2 credentials for signed URL support, or upload through the Worker.", "NOT_SUPPORTED");
	}
	getPublicUrl(key) {
		if (this.publicUrl) return `${this.publicUrl.replace(TRAILING_SLASH_REGEX, "")}/${key}`;
		return `/_emdash/api/media/file/${key}`;
	}
};
/**
* Create R2 storage adapter
* This is the factory function called at runtime
*
* Uses cloudflare:workers to access bindings directly.
*/
function createStorage$1(config) {
	const binding = typeof config.binding === "string" ? config.binding : "";
	const publicUrl = typeof config.publicUrl === "string" ? config.publicUrl : void 0;
	if (!binding) throw new EmDashStorageError(`R2 binding name is required in storage config.`, "BINDING_NOT_FOUND");
	const bucket = env[binding];
	if (!bucket) throw new EmDashStorageError(`R2 binding "${binding}" not found. Make sure the binding is defined in wrangler.jsonc and you're running on Cloudflare Workers.\n\nExample wrangler.jsonc:\n{\n  "r2_buckets": [{\n    "binding": "${binding}",\n    "bucket_name": "my-bucket"\n  }]\n}`, "BINDING_NOT_FOUND");
	return new R2Storage(bucket, publicUrl);
}
// \0virtual:emdash/storage
var createStorage = createStorage$1;
// node_modules/emdash/dist/astro/middleware.mjs
/**
* Runtime init lock reclaim deadline. Must be strictly larger than the db
* init deadline: this lock wraps EmDashRuntime.create() → getDatabase() →
* the db init lock, and equal deadlines would let this outer lock reclaim
* (spawning a second cron scheduler and sandbox runner) while the inner db
* init is legitimately still working through a contended migration.
*/
var RUNTIME_INIT_DEADLINE_MS = DB_INIT_DEADLINE_MS + 15e3;
/**
* Throttle for the anonymous-path runtime-init failure log. While a site is
* stuck (e.g. a failing migration in its backoff window, #1744) every
* anonymous request lands in that catch; one line per interval per isolate
* keeps the failure visible without flooding logs on a busy site. Plain
* module state (not globalThis): a duplicated SSR chunk just means an extra
* log line, which is harmless.
*/
var RUNTIME_INIT_ERROR_LOG_INTERVAL_MS = 3e4;
var lastRuntimeInitErrorLogAt = 0;
/**
* Whether we've verified the database has been set up.
* On a fresh deployment the first request may hit a public page, bypassing
* runtime init. Without this check, template helpers like getSiteSettings()
* would query an empty database and crash. Once verified (or once the runtime
* has initialized via an admin/API request), this stays true for the worker's
* lifetime.
*
* Stored on globalThis behind a Symbol key so the flag is a true singleton
* even when the bundler duplicates this module across SSR chunks (same
* pattern as request-cache.ts). A plain module-scoped `let` becomes multiple
* independent variables, which would make the setup probe re-run far more
* often than intended — and every re-run is another chance for a transient
* DB error to be misread as "fresh install" and bounce visitors to setup.
*/
var SETUP_VERIFIED_KEY = Symbol.for("emdash:setup-verified");
var setupFlagStore = globalThis;
function isSetupVerified() {
	return setupFlagStore[SETUP_VERIFIED_KEY] === true;
}
function markSetupVerified() {
	setupFlagStore[SETUP_VERIFIED_KEY] = true;
}
/** Nested request contexts copy this one, so call it before creating them. */
function providePublicMediaUrl(storage) {
	const resolve = createPublicMediaUrlResolver(storage);
	const ctx = getRequestContext();
	if (ctx) ctx.publicMediaUrl = resolve;
	return resolve;
}
/** Whether i18n config has been initialized from the virtual module */
var i18nInitialized = false;
/**
* Get EmDash configuration from virtual module
*/
function getConfig() {
	if (config_default && typeof config_default === "object") {
		if (!i18nInitialized) {
			i18nInitialized = true;
			const config = config_default;
			if (config.i18n && typeof config.i18n === "object") setI18nConfig(config.i18n);
			else setI18nConfig(null);
		}
		return config_default;
	}
	return null;
}
/**
* Get plugins from virtual module
*/
function getPlugins() {
	const plugins$1 = plugins;
	return (typeof plugins$1 === "function" ? plugins$1() : plugins$1) || [];
}
/**
* Build runtime dependencies from virtual modules
*/
function buildDependencies(config, migrationMode) {
	const sandboxModule = sandbox_runner_exports;
	return {
		config,
		migrationMode,
		plugins: getPlugins(),
		createDialect,
		createCoalescingDialect,
		createStorage,
		createScheduler: null,
		createRoomHost: null,
		sandboxEnabled: sandboxModule.sandboxEnabled,
		sandboxBypassed: sandboxModule.sandboxBypassed ?? false,
		sandboxedPluginEntries: sandboxedPlugins || [],
		createSandboxRunner: sandboxModule.createSandboxRunner,
		mediaProviderEntries: mediaProviders || []
	};
}
/**
* Get or create the runtime instance.
*
* When `initTimings` is provided, any timing samples recorded during a
* genuine cold init are appended. Subsequent warm calls (hitting the
* cached instance) push nothing — callers should treat an empty array
* as "warm, nothing to report".
*/
async function getRuntime(config, migrationMode, initTimings, cache) {
	const holder = getRuntimeHolder();
	return await initWithLock(holder.lock, () => {
		if (holder.closed) throw new Error("EmDash dev server has closed");
		return holder.instance;
	}, async (isCurrentClaim) => {
		if (holder.closed) throw new Error("EmDash dev server has closed");
		const deps = buildDependencies(config, migrationMode);
		const runtime = await EmDashRuntime.create(deps, initTimings);
		if (holder.closed) {
			await runtime.shutdown();
			throw new Error("EmDash dev server has closed");
		}
		if (isCurrentClaim()) {
			holder.instance = runtime;
			runtime.rooms?.activate();
		} else {
			runtime.stopCron().catch((error) => {
				console.error("[emdash] failed to stop superseded runtime's cron:", error);
			});
			runtime.rooms?.shutdown().catch((error) => {
				console.error("[co-editing] failed to shut down superseded runtime's rooms:", error);
			});
		}
		return runtime;
	}, {
		deadlineMs: RUNTIME_INIT_DEADLINE_MS,
		anchor: (promise) => after(() => promise)
	});
}
/**
* Run scheduled maintenance (cron tasks, scheduled publishing, system cleanup)
* outside any request. Resolves the runtime from the build-time virtual config
* and the cached singleton — the same instance request handlers use.
*
* Wired into a platform heartbeat that is not a request: the Cloudflare Worker's
* `scheduled()` handler (Cron Trigger) calls this. On Node the runtime's own
* timer-based scheduler already drives the same work, so this isn't needed there.
*
* Returns the content promoted by the publishing sweep so the caller can purge
* edge-cache tags for it. `onPublished` (optional) is awaited after each
* collection's batch so the caller can invalidate edge-cache tags incrementally
* rather than only after the whole sweep. `publishUpcomingWithinMs` keeps the
* run open to publish content scheduled within that window at its exact time.
*/
async function runScheduledTasks(options = {}) {
	const config = getConfig();
	if (!config) return { published: [] };
	return runOutsideRequest(config, (runtime) => runtime.runScheduledTasks(options));
}
/**
* Run a callback against the EmDash runtime outside any HTTP request — from a
* Cloudflare Queue consumer, a `scheduled()` handler, or any other
* platform-event handler that has no request and therefore no `locals.emdash`.
*
* Resolves the same cached runtime singleton request handlers use, so hooks,
* plugin state, and storage all behave exactly as they do during a request.
* A typical queue consumer finishes a job by calling back into a plugin route:
*
* ```ts
* import { withEmDashRuntime } from "emdash/middleware";
*
* async function queue(batch: MessageBatch) {
* 	await withEmDashRuntime(async (runtime) => {
* 		for (const message of batch.messages) {
* 			await runtime.handlePluginApiRoute(
* 				"my-plugin",
* 				"POST",
* 				"/finishJob",
* 				new Request("https://internal/", {
* 					method: "POST",
* 					body: JSON.stringify(message.body),
* 				}),
* 			);
* 		}
* 	});
* }
* ```
*
* Server-only and fully trusted: the callback gets the raw runtime with no
* auth or CSRF checks, same trust level as plugin cron. Never expose it to
* user input without validating that input yourself.
*
* Throws when EmDash is not configured (no `emdash()` Astro integration).
*/
async function withEmDashRuntime(run) {
	const config = getConfig();
	if (!config) throw new Error("EmDash is not configured — withEmDashRuntime() requires the emdash() Astro integration.");
	return runOutsideRequest(config, async (runtime) => run(runtime));
}
/**
* Shared plumbing for request-free entry points (`runScheduledTasks`,
* `withEmDashRuntime`): resolve the runtime singleton, then run the callback
* under an event-scoped db when the adapter needs one.
*
* Connection-backed adapters (e.g. Postgres over Hyperdrive) cannot reuse
* the per-isolate singleton from a platform event: its socket belongs to the
* request that opened it, and workerd rejects cross-event I/O. Open an
* event-scoped connection and run the callback under it in ALS — the
* runtime's db getter, the cron executor, and plugin contexts all resolve
* the connection from ALS — then close it when required. Stateless adapters
* that need primary routing can return a close-less scope; adapters with no
* event scoping return null and keep using the singleton.
*/
async function runOutsideRequest(config, fn) {
	const migrationMode = resolveConfiguredMigrationMode(config);
	if (getRequestContext()) return runOutsideRequestWithRuntime(config, await getRuntime(config, migrationMode), fn);
	const deferredTasks = createDeferredTaskTracker(() => {});
	return runWithContext({
		editMode: false,
		metrics: createRequestMetrics(performance.now()),
		deferredTasks
	}, async () => {
		return runOutsideRequestWithRuntime(config, await (async () => {
			try {
				return await getRuntime(config, migrationMode);
			} finally {
				deferredTasks.settle();
				await deferredTasks.settled;
			}
		})(), fn);
	});
}
async function runOutsideRequestWithRuntime(config, runtime, fn) {
	const scoped = createRequestScopedDb$1({
		config: config.database?.config,
		isAuthenticated: false,
		isWrite: true,
		canUseCachedBinding: false,
		cookies: NOOP_COOKIE_JAR,
		url: CRON_EVENT_URL
	});
	if (!scoped) return fn(runtime);
	const { closed, deferredTasks, lifecycle } = coordinateScopedDbLifecycle(scoped);
	const parent = getRequestContext();
	const ctx = parent ? {
		...parent,
		db: scoped.db,
		deferredTasks
	} : {
		editMode: false,
		db: scoped.db,
		metrics: createRequestMetrics(performance.now()),
		deferredTasks
	};
	try {
		return await runWithContext(ctx, () => fn(runtime));
	} finally {
		try {
			lifecycle.commit();
		} catch (error) {
			console.error("[emdash] event-scoped db commit failed:", error);
		}
		try {
			lifecycle.close?.();
		} catch (error) {
			console.error("[emdash] event-scoped db close failed:", error);
		}
		await closed;
	}
}
/**
* A cookie jar that reads nothing and writes nothing, for request-scoped db
* adapters invoked outside an HTTP request (the Cron Trigger sweep). Connection
* adapters like Hyperdrive ignore cookies entirely; the D1 session adapter
* reads/writes a bookmark cookie, but cron never reaches that path (it has no
* `close()`), so the no-ops are never observed.
*/
var NOOP_COOKIE_JAR = {
	get: () => void 0,
	set: () => {}
};
/**
* Synthetic URL for the cron sweep's request-scoped db opts. Only the D1
* session adapter inspects `url` (for cookie `secure`), and cron doesn't take
* that path, so the value is never used — it exists to satisfy the contract.
*/
var CRON_EVENT_URL = new URL("https://cron.emdash.internal/");
function resolveConfiguredMigrationMode(config) {
	const processOverride = typeof process !== "undefined" && process.env ? process.env.EMDASH_MIGRATIONS_MODE : void 0;
	return resolveRuntimeMigrationMode(config.migrations, {
		dev: false,
		override: processOverride ?? void 0
	});
}
function pendingMigrationsResponse(error) {
	console.error("[emdash] database migrations are pending:", error.pending.join(", "));
	return migrationRequiredResponse();
}
function migrationRequiredErrorResponse(error) {
	if (error instanceof PendingMigrationsError) return pendingMigrationsResponse(error);
	if (Date.now() - lastRuntimeInitErrorLogAt >= RUNTIME_INIT_ERROR_LOG_INTERVAL_MS) {
		lastRuntimeInitErrorLogAt = Date.now();
		console.error("[emdash] database migrations are required:", error instanceof Error ? error.message : error);
	}
	return migrationRequiredResponse();
}
function migrationRequiredResponse() {
	return new Response("Database migrations are required. Apply the deployment migration manifest and retry.", {
		status: 503,
		headers: { "Retry-After": "60" }
	});
}
function unmigratedDatabaseResponse() {
	return new Response("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex\"><title>Site unavailable</title></head><body><p>This site's database has not been migrated yet. <a href=\"/_emdash/admin/setup\">Set up EmDash</a></p></body></html>", {
		status: 503,
		headers: {
			"Content-Type": "text/html; charset=utf-8",
			"Cache-Control": "no-store",
			"Retry-After": "60"
		}
	});
}
function runtimeConfigurationErrorResponse(error, pathname) {
	if (!pathname.startsWith("/_emdash/api/")) return null;
	if (error instanceof EmDashConfigurationError) return apiError(error.code, error.message, 500);
	if (error instanceof EmDashStorageError && error.code === "BINDING_NOT_FOUND") return apiError(error.code, error.message, 500);
	return null;
}
/**
* Copy the response so its headers can be changed, and add Server-Timing.
* The header baseline is applied once, in `onRequest`.
*/
function finalizeResponse(response, serverTimings) {
	const res = new Response(response.body, response);
	const astroCookies = Reflect.get(response, ASTRO_COOKIES_SYMBOL);
	if (astroCookies !== void 0) Reflect.set(res, ASTRO_COOKIES_SYMBOL, astroCookies);
	if (serverTimings && serverTimings.length > 0) res.headers.set("Server-Timing", serverTimings.map((t) => {
		const dur = Math.round(t.dur);
		return t.desc ? `${t.name};dur=${dur};desc="${t.desc}"` : `${t.name};dur=${dur}`;
	}).join(", "));
	return res;
}
/**
* Append always-on counters (db.*, cache.*) to the Server-Timing list.
*
* dur values for `count`, `hit`, `miss` are integer counts — Server-Timing
* spec only models milliseconds, but browsers show whatever number is given,
* which is the convention most projects use for non-time samples.
*/
function pushMetricsTimings(timings, metrics) {
	if (metrics.dbCount > 0) {
		timings.push({
			name: "db.total",
			dur: metrics.dbTotalMs,
			desc: "DB total"
		});
		timings.push({
			name: "db.count",
			dur: metrics.dbCount,
			desc: "Query count"
		});
		if (metrics.dbFirstOffset !== null) timings.push({
			name: "db.first",
			dur: metrics.dbFirstOffset,
			desc: "First query at"
		});
		if (metrics.dbLastOffset !== null) timings.push({
			name: "db.last",
			dur: metrics.dbLastOffset,
			desc: "Last query at"
		});
	}
	if (metrics.rpcCount > 0) timings.push({
		name: "rpc.count",
		dur: metrics.rpcCount,
		desc: "DB round trips"
	});
	if (metrics.cacheHits + metrics.cacheMisses > 0) {
		timings.push({
			name: "cache.hit",
			dur: metrics.cacheHits,
			desc: "Cache hits"
		});
		timings.push({
			name: "cache.miss",
			dur: metrics.cacheMisses,
			desc: "Cache misses"
		});
	}
}
/** Public routes that require the runtime (sitemap, robots.txt, etc.) */
var PUBLIC_RUNTIME_ROUTES = /* @__PURE__ */ new Set(["/sitemap.xml", "/robots.txt"]);
var SITEMAP_COLLECTION_RE = /^\/sitemap-([^/]+)\.xml$/;
/** Whether `pathname` is a per-collection sitemap a collection could have. */
function isCollectionSitemapPath(pathname) {
	const match = SITEMAP_COLLECTION_RE.exec(pathname);
	return match !== null && parseCollectionSitemapName(match[1]) !== null;
}
function isImageEndpointRequest(context) {
	const route = config_default?.imageEndpointRoute;
	return typeof route === "string" && context.routePattern === route;
}
function isImageRouteRequest(context) {
	const route = config_default?.imageRoute;
	return typeof route === "string" && context.routePattern === route;
}
/** The runtime's storage adapter, or null when none is configured or it cannot be created. */
function tryGetStorage(config, migrationMode) {
	try {
		return EmDashRuntime.getStorage(buildDependencies(config, migrationMode));
	} catch {
		return null;
	}
}
/**
* Run an image endpoint request on the adapter's request-scoped db. Anything
* on its path that queries (host middleware, the redirect middleware under a
* custom endpoint route) must not fall back to the per-isolate singleton: a
* request-bound connection (pg over Hyperdrive) reused by another request fails
* or hangs on workerd's cross-request I/O guard. A signed-in request also gets
* the db as `locals.emdash.db`, which the auth middleware resolves `locals.user`
* with.
*
* The adapter's `commit()` is skipped: on D1 it sets the bookmark cookie, and a
* response that sets a cookie is never stored by Workers Cache. This assumes
* nothing on the image path writes data the client must read back; the
* bookmark it sent still covers its earlier writes.
*/
async function runImageRequest(config, context, imageLocals, signedIn, metrics, next) {
	const scoped = createRequestScopedDb$1({
		config: config.database?.config,
		isAuthenticated: signedIn,
		isWrite: false,
		canUseCachedBinding: false,
		cookies: context.cookies,
		url: context.url
	});
	if (!scoped) {
		if (signedIn) try {
			const { getDb } = await import("./loader-tx8N9m3W_qOziZ6xV.mjs").then((n) => n.m);
			imageLocals.db = await getDb();
		} catch (error) {
			console.error("[emdash] image request could not open the database:", error);
		}
		return finalizeResponse(await next());
	}
	if (signedIn) imageLocals.db = scoped.db;
	const { deferredTasks, lifecycle } = coordinateScopedDbLifecycle({
		...scoped,
		commit: () => {}
	});
	const parent = getRequestContext();
	return runWithContext(parent ? {
		...parent,
		db: scoped.db,
		deferredTasks
	} : {
		editMode: false,
		db: scoped.db,
		metrics,
		deferredTasks
	}, () => finishScoped(lifecycle, async () => finalizeResponse(await next())));
}
/**
* Ask the configured database adapter for a per-request scoped Kysely. The
* adapter encapsulates any per-request semantics (D1 sessions, read-replica
* routing, bookmark cookies, etc.); core just forwards the cookie jar and
* request flags, registers the returned handle as a view of the configured
* database, and wraps next() in ALS if a scope was returned.
*/
function createRequestScopedDb$1(opts) {
	if (typeof createRequestScopedDb !== "function") return null;
	const scoped = createRequestScopedDb(opts);
	if (scoped) markRequestScopedDb(scoped.db);
	return scoped;
}
var buildDate = /* @__PURE__ */ new Date(buildTime);
/**
* Fold the build timestamp into the route cache validator.
*
* `CacheHint.lastModified` describes the content, but the response also depends
* on the build: `/_astro/*` names are content-hashed, and a deployment only
* serves its own. Without the build dimension a code-only deploy answers a
* returning visitor's conditional request with 304, leaving them on HTML whose
* assets 404.
*
* Only a route that set a content validator gets the build dimension. The build
* alone does not move when content is published, so as a page's only validator
* it would answer every returning visitor with 304 until the next deploy.
*
* Prerendered pages are served by the host's static layer, which manages its
* own validators — only on-demand responses need the build dimension.
*
* Only forward moves are covered. `Last-Modified` expresses newer, not
* different, so after a rollback the earlier build still answers a conditional
* request with 304 and the browser stays on the newer build's HTML.
*
* Must run after next(), once the route has set its hint. Astro keeps the later
* of two dates, so a route's own hint still wins when content is newer.
* `Astro.cache.set(false)` also clears `lastModified`, so for an opted-out
* route the guard skips the build `set()` below, which would re-enable caching.
*/
function applyBuildValidator(context) {
	if (context.isPrerendered || !buildDate || !context.cache?.enabled) return;
	if (!context.cache.options.lastModified) return;
	context.cache.set({ lastModified: buildDate });
}
var UNSHARED_CACHE_CONTROL_RE = /\b(?:private|no-store)\b/i;
/** EmDash set an auth cookie through its helper, or the session layer set the session cookie. */
function setsAuthCookie(cookies) {
	if (hasAuthCookieSet(cookies)) return true;
	const session = `${sessionCookieName()}=`;
	for (const header of cookies.headers()) if (header.startsWith(session)) return true;
	return false;
}
function isViewerIndependent(context, publicPath) {
	return isImageEndpointRequest(context) || publicPath.startsWith("/_emdash/api/media/file/") || publicPath === "/_emdash/oauth/authorize-guard";
}
/**
* Must run on the response after every inner middleware has finished, and
* before the route-cache decision, which reads the Cache-Control it sets.
*/
function withResponseBaseline(context, response) {
	const publicPath = stripBasePath(context.url.pathname);
	applyResponseBaseline(response, {
		publicPath,
		credentialed: !!context.locals.user,
		draftAccess: hasDraftAccess(context.locals),
		setsAuthCookie: !context.isPrerendered && setsAuthCookie(context.cookies),
		viewerIndependent: isViewerIndependent(context, publicPath)
	});
	return response;
}
/**
* Route rules match by path, so a rule can cover responses rendered for a
* signed-in user or marked private by the route itself. Opting them out of the
* route cache keeps the shared edge cache from serving them to anyone else.
*
* The route cache keys entries by URL alone and ignores request headers, so a
* 304, which answers the validator one request sent, would be replayed to
* visitors who hold no copy. The image endpoint's other non-200 answers (a
* missing source, a failed or refused transform) are not cached either,
* whichever endpoint serves the route.
*
* Must run after next(): the route and its layout call `cache.set()` while
* rendering, which turns caching back on.
*/
function keepUnsharedResponsesOutOfRouteCache(context, response) {
	if (!context.cache?.enabled) return;
	if (context.locals.user || response.status === 304 || response.status !== 200 && isImageRouteRequest(context) || UNSHARED_CACHE_CONTROL_RE.test(response.headers.get("Cache-Control") ?? "")) context.cache.set(false);
}
var ANONYMOUS_RENDER = Symbol.for("emdash:anonymous-render");
function sessionCookieName() {
	return config_default?.sessionCookieName ?? "astro-session";
}
function getPublicPageSignals(context) {
	const { url, cookies } = context;
	const publicPath = stripBasePath(url.pathname);
	return {
		publicPath,
		isEmDashRoute: publicPath.startsWith("/_emdash"),
		isPublicRuntimeRoute: PUBLIC_RUNTIME_ROUTES.has(publicPath) || isCollectionSitemapPath(publicPath),
		hasEditCookie: !context.isPrerendered && cookies.get("emdash-edit-mode")?.value === "true",
		hasPreviewToken: url.searchParams.has("_preview"),
		hasSessionCookie: !context.isPrerendered && cookies.get(sessionCookieName()) !== void 0,
		playgroundDb: context.locals.__playgroundDb
	};
}
function isAnonymousPublicPage(signals, hasSession) {
	return !signals.isEmDashRoute && !signals.isPublicRuntimeRoute && !signals.hasEditCookie && !signals.hasPreviewToken && !hasSession && !signals.playgroundDb;
}
function canReuseAnonymousRender(context) {
	const original = context.locals[ANONYMOUS_RENDER];
	const parent = getRequestContext();
	if (!original || !parent) return false;
	if (context.request.method !== original.method) return false;
	if (context.locals.user || parent.editMode || parent.preview) return false;
	if (parent.db !== original.db || parent.metrics !== original.metrics) return false;
	if (context.request.headers.has("authorization")) return false;
	const signals = getPublicPageSignals(context);
	if (!isAnonymousPublicPage(signals, signals.hasSessionCookie)) return false;
	if (isImageEndpointRequest(context)) return false;
	if (config_default?.objectCacheEnabled && context.cache?.enabled && !parent.routeCacheFill) return false;
	return true;
}
/**
* The per-request lifetime extender on `locals`: Netlify's
* `locals.netlify.context`, or `locals.waitUntil` set by a site's own
* middleware.
*/
function localsWaitUntil(locals) {
	const host = locals;
	const netlify = host.netlify?.context;
	if (typeof netlify?.waitUntil === "function") return netlify.waitUntil.bind(netlify);
	if (typeof host.waitUntil === "function") return host.waitUntil.bind(locals);
}
var onRequest = defineMiddleware(async (context, next) => {
	const { request, locals, cookies } = context;
	const url = context.url;
	if (!url.pathname.startsWith("/_emdash") && config_default?.authProviders) {
		if (config_default.authProviders.some((p) => p.routes?.some((r) => r.pattern && url.pathname === r.pattern))) return withResponseBaseline(context, finalizeResponse(await next()));
	}
	if (canReuseAnonymousRender(context)) return next();
	const queryRecorder = isInstrumentationEnabled() ? createRecorder(url.pathname, request.method, request.headers.get("x-perf-phase") ?? "default") : void 0;
	const metrics = createRequestMetrics(performance.now());
	const run = async () => {
		const config = getConfig();
		const migrationMode = config ? resolveConfiguredMigrationMode(config) : "auto";
		const adoptedSessionId = context.isPrerendered ? void 0 : adoptUnprefixedSessionCookie(cookies, sessionCookieName(), config_default?.sessionCookieCarryOver);
		const pageSignals = getPublicPageSignals(context);
		const { publicPath, isEmDashRoute, hasEditCookie, hasPreviewToken, hasSessionCookie, playgroundDb } = pageSignals;
		const sessionUser = context.isPrerendered || !hasSessionCookie ? null : await resolveSessionUser(context.session);
		const imageStorage = config && !playgroundDb && isImageEndpointRequest(context) ? tryGetStorage(config, migrationMode) : null;
		if (config && imageStorage) {
			const imageLocals = { storage: imageStorage };
			locals.emdash = imageLocals;
			return runImageRequest(config, context, imageLocals, !!sessionUser, metrics, next);
		}
		const hasBearerAuth = !context.isPrerendered && (request.headers.get("authorization") ?? "").toLowerCase().startsWith("bearer ");
		const isWrite = request.method !== "GET" && request.method !== "HEAD";
		const isAuthenticated = !!sessionUser || hasBearerAuth;
		const endedAuthenticated = () => requestEndedAuthenticated(!!sessionUser || !!locals.user, cookies, sessionCookieName(), adoptedSessionId);
		const canUseCachedBinding = !isAuthenticated && !isWrite && !playgroundDb && !isEmDashRoute && !hasEditCookie && !hasPreviewToken;
		if (isAnonymousPublicPage(pageSignals, !!sessionUser)) {
			const timings = [];
			const mwStart = performance.now();
			const initSubTimings = [];
			const runtimeInitStart = performance.now();
			const runtimeInit = config ? getRuntime(config, migrationMode, initSubTimings, context.isPrerendered ? void 0 : context.cache) : void 0;
			runtimeInit?.catch(() => {});
			let unmigrated = false;
			let probeFailed = false;
			if (migrationMode === "auto" && !isSetupVerified() && !context.isPrerendered) {
				const t0 = performance.now();
				try {
					const { getDb } = await import("./loader-tx8N9m3W_qOziZ6xV.mjs").then((n) => n.m);
					await (await getDb()).selectFrom("_emdash_migrations").selectAll().limit(1).execute();
					markSetupVerified();
				} catch (error) {
					if (isMissingTableError(error)) unmigrated = true;
					else {
						probeFailed = !getRuntimeHolder().instance;
						console.error("Setup probe failed (non-fatal):", error);
					}
				}
				timings.push({
					name: "setup",
					dur: performance.now() - t0,
					desc: "Setup probe"
				});
			}
			if (runtimeInit && !probeFailed) {
				try {
					const runtime = await runtimeInit;
					markSetupVerified();
					const handlePublicPluginApiRoute = createPublicPluginApiRouteHandler(runtime);
					const getPublicMediaUrl = providePublicMediaUrl(runtime.storage);
					locals.emdash = {
						handlePublicPluginApiRoute,
						getPublicPluginRouteMeta: (pluginId, path) => getPublicPluginRouteMeta(runtime, pluginId, path),
						collectPageMetadata: runtime.collectPageMetadata.bind(runtime),
						collectPageFragments: runtime.collectPageFragments.bind(runtime),
						getPublicMediaUrl,
						storage: runtime.storage
					};
				} catch (error) {
					if (isMigrationRequiredError(error)) return migrationRequiredErrorResponse(error);
					if (migrationMode === "manual" && isMissingTableError(error)) {
						console.error("[emdash] database schema is unavailable in manual migration mode:", error);
						return migrationRequiredResponse();
					}
					if (Date.now() - lastRuntimeInitErrorLogAt >= RUNTIME_INIT_ERROR_LOG_INTERVAL_MS) {
						lastRuntimeInitErrorLogAt = Date.now();
						console.error("[emdash] runtime init failed (page renders without CMS data):", error);
					}
				}
				timings.push({
					name: "rt",
					dur: performance.now() - runtimeInitStart,
					desc: "Runtime init"
				});
				for (const sub of initSubTimings) timings.push(sub);
			}
			if (unmigrated && !locals.emdash) return finalizeResponse(unmigratedDatabaseResponse(), timings);
			const lastContentWriteAt = canUseCachedBinding && config?.database?.needsLastContentWriteAt ? await getLastContentWriteAt() : void 0;
			const anonScoped = createRequestScopedDb$1({
				config: config?.database?.config,
				isAuthenticated,
				endedAuthenticated,
				isWrite,
				canUseCachedBinding,
				cookies,
				url,
				lastContentWriteAt
			});
			const runAnon = async () => {
				const t0 = performance.now();
				const renderLocals = locals;
				const previous = renderLocals[ANONYMOUS_RENDER];
				const scope = getRequestContext();
				renderLocals[ANONYMOUS_RENDER] = {
					method: request.method,
					db: scope?.db,
					metrics: scope?.metrics
				};
				let response;
				try {
					response = await next();
				} finally {
					if (previous) renderLocals[ANONYMOUS_RENDER] = previous;
					else delete renderLocals[ANONYMOUS_RENDER];
				}
				timings.push({
					name: "render",
					dur: performance.now() - t0,
					desc: "Page render"
				});
				timings.push({
					name: "mw",
					dur: performance.now() - mwStart,
					desc: "Total middleware"
				});
				pushMetricsTimings(timings, metrics);
				return wrapBodyForStreamMetrics(finalizeResponse(response, timings));
			};
			if (anonScoped) {
				const { deferredTasks, lifecycle } = coordinateScopedDbLifecycle(anonScoped);
				const parent = getRequestContext();
				const ctx = parent ? {
					...parent,
					db: anonScoped.db,
					deferredTasks
				} : {
					editMode: false,
					db: anonScoped.db,
					metrics,
					deferredTasks
				};
				if (config_default?.objectCacheEnabled && context.cache?.enabled) ctx.routeCacheFill = true;
				const acceptsHtml = (request.headers.get("accept") ?? "").split(",", 1)[0].trim().startsWith("text/html");
				return runWithContext(ctx, async () => {
					if (acceptsHtml && anonScoped.db.getExecutor().adapter.supportsMultipleConnections !== false) after(() => prefetchLayoutData(context.currentLocale));
					return finishScoped(lifecycle, runAnon);
				});
			}
			return runAnon();
		}
		if (!config) {
			console.error("EmDash: No configuration found");
			return finalizeResponse(await next());
		}
		const doInit = async () => {
			let refreshPluginRoutes;
			const timings = [];
			const mwStart = performance.now();
			try {
				const initSubTimings = [];
				let t0 = performance.now();
				const runtime = await getRuntime(config, migrationMode, initSubTimings, context.isPrerendered ? void 0 : context.cache);
				const installedPluginId = publicPath.startsWith("/_emdash/api/plugins/") ? publicPath.slice(21).split("/")[0] : void 0;
				if (installedPluginId && runtime.mayNeedInstalledPluginRefresh(installedPluginId)) refreshPluginRoutes = () => runtime.refreshInstalledPluginRoute(installedPluginId);
				timings.push({
					name: "rt",
					dur: performance.now() - t0,
					desc: "Runtime init"
				});
				for (const sub of initSubTimings) timings.push(sub);
				markSetupVerified();
				locals.emdash = {
					handleContentList: runtime.handleContentList.bind(runtime),
					handleContentGet: runtime.handleContentGet.bind(runtime),
					handleContentAuthors: runtime.handleContentAuthors.bind(runtime),
					handleContentCreate: runtime.handleContentCreate.bind(runtime),
					handleContentUpdate: runtime.handleContentUpdate.bind(runtime),
					handleContentDelete: runtime.handleContentDelete.bind(runtime),
					handleContentListTrashed: runtime.handleContentListTrashed.bind(runtime),
					handleContentRestore: runtime.handleContentRestore.bind(runtime),
					handleContentPermanentDelete: runtime.handleContentPermanentDelete.bind(runtime),
					handleContentCountTrashed: runtime.handleContentCountTrashed.bind(runtime),
					handleContentGetIncludingTrashed: runtime.handleContentGetIncludingTrashed.bind(runtime),
					handleContentGetForWrite: runtime.handleContentGetForWrite.bind(runtime),
					handleContentGetById: runtime.handleContentGetById.bind(runtime),
					handleContentDuplicate: runtime.handleContentDuplicate.bind(runtime),
					handleContentPublish: runtime.handleContentPublish.bind(runtime),
					handleContentUnpublish: runtime.handleContentUnpublish.bind(runtime),
					handleContentSchedule: runtime.handleContentSchedule.bind(runtime),
					handleContentUnschedule: runtime.handleContentUnschedule.bind(runtime),
					handleContentCountScheduled: runtime.handleContentCountScheduled.bind(runtime),
					handleContentDiscardDraft: runtime.handleContentDiscardDraft.bind(runtime),
					handleContentCompare: runtime.handleContentCompare.bind(runtime),
					handleContentTranslations: runtime.handleContentTranslations.bind(runtime),
					handleMediaList: runtime.handleMediaList.bind(runtime),
					handleMediaGet: runtime.handleMediaGet.bind(runtime),
					handleMediaUpload: runtime.handleMediaUpload.bind(runtime),
					handleMediaCreate: runtime.handleMediaCreate.bind(runtime),
					handleMediaRegisterUpload: runtime.handleMediaRegisterUpload.bind(runtime),
					handleMediaUpdate: runtime.handleMediaUpdate.bind(runtime),
					...runtime.handleMediaReplaceMetadata ? { handleMediaReplaceMetadata: runtime.handleMediaReplaceMetadata.bind(runtime) } : {},
					handleMediaDelete: runtime.handleMediaDelete.bind(runtime),
					...runtime.handleCommentModerate ? { handleCommentModerate: runtime.handleCommentModerate.bind(runtime) } : {},
					handleRevisionList: runtime.handleRevisionList.bind(runtime),
					handleRevisionEditors: runtime.handleRevisionEditors.bind(runtime),
					handleRevisionGet: runtime.handleRevisionGet.bind(runtime),
					handleRevisionRestore: runtime.handleRevisionRestore.bind(runtime),
					handlePluginApiRoute: runtime.handlePluginApiRoute.bind(runtime),
					getPluginEditorExtension: runtime.getPluginEditorExtension.bind(runtime),
					getPluginEditorDraftSchema: runtime.getPluginEditorDraftSchema.bind(runtime),
					handlePublicPluginApiRoute: createPublicPluginApiRouteHandler(runtime),
					getPublicPluginRouteMeta: (pluginId, path) => getPublicPluginRouteMeta(runtime, pluginId, path),
					getPluginRouteMeta: runtime.getPluginRouteMeta.bind(runtime),
					getPluginMcpTools: runtime.getPluginMcpTools.bind(runtime),
					getEnabledPluginMcpTools: runtime.getEnabledPluginMcpTools.bind(runtime),
					serializePluginMcpConsent: runtime.serializePluginMcpConsent.bind(runtime),
					handlePluginMcpTool: runtime.handlePluginMcpTool.bind(runtime),
					handlePluginMcpDenied: runtime.handlePluginMcpDenied.bind(runtime),
					getMediaProvider: runtime.getMediaProvider.bind(runtime),
					getMediaProviderList: runtime.getMediaProviderList.bind(runtime),
					collectPageMetadata: runtime.collectPageMetadata.bind(runtime),
					collectPageFragments: runtime.collectPageFragments.bind(runtime),
					ensureSearchHealthy: runtime.ensureSearchHealthy.bind(runtime),
					storage: runtime.storage,
					get db() {
						return runtime.db;
					},
					getPublicMediaUrl: providePublicMediaUrl(runtime.storage),
					hooks: runtime.hooks,
					email: runtime.email,
					configuredPlugins: runtime.configuredPlugins,
					sandboxedPluginEntries: runtime.sandboxedPluginEntries,
					config,
					getManifest: runtime.getManifest.bind(runtime),
					rooms: runtime.rooms,
					invalidateUrlPatternCache,
					getSandboxRunner: runtime.getSandboxRunner.bind(runtime),
					isSandboxBypassed: runtime.isSandboxBypassed.bind(runtime),
					syncMarketplacePlugins: runtime.syncMarketplacePlugins.bind(runtime),
					syncRegistryPlugins: runtime.syncRegistryPlugins.bind(runtime),
					runPluginInstallLifecycle: runtime.runPluginInstallLifecycle.bind(runtime),
					runPluginActivateLifecycle: runtime.runPluginActivateLifecycle.bind(runtime),
					runPluginUninstallLifecycle: runtime.runPluginUninstallLifecycle.bind(runtime),
					getRuntimePluginSettingsSchema: runtime.getRuntimePluginSettingsSchema.bind(runtime),
					setPluginStatus: runtime.setPluginStatus.bind(runtime)
				};
			} catch (error) {
				if (isMigrationRequiredError(error)) return migrationRequiredErrorResponse(error);
				if (migrationMode === "manual" && isMissingTableError(error)) {
					console.error("[emdash] database schema is unavailable in manual migration mode:", error);
					return migrationRequiredResponse();
				}
				console.error("EmDash middleware error:", error);
				const configurationError = runtimeConfigurationErrorResponse(error, publicPath);
				if (configurationError) return configurationError;
			}
			const lastContentWriteAt = canUseCachedBinding && config?.database?.needsLastContentWriteAt ? await getLastContentWriteAt() : void 0;
			const scoped = createRequestScopedDb$1({
				config: config?.database?.config,
				isAuthenticated,
				endedAuthenticated,
				isWrite,
				canUseCachedBinding,
				cookies: context.cookies,
				url,
				lastContentWriteAt
			});
			const renderAndFinalize = async () => {
				if (refreshPluginRoutes && publicPath.startsWith("/_emdash/api/plugins/")) try {
					await refreshPluginRoutes();
				} catch (error) {
					console.error("EmDash: Failed to refresh installed plugin routes:", error);
					return finalizeResponse(apiError("PLUGIN_SYNC_ERROR", "Plugin routes are temporarily unavailable", 503));
				}
				const t0 = performance.now();
				const response = await next();
				timings.push({
					name: "render",
					dur: performance.now() - t0,
					desc: "Page render"
				});
				timings.push({
					name: "mw",
					dur: performance.now() - mwStart,
					desc: "Total middleware"
				});
				pushMetricsTimings(timings, metrics);
				return wrapBodyForStreamMetrics(finalizeResponse(response, !publicPath.startsWith("/_emdash/api") ? timings : void 0));
			};
			if (scoped) {
				const { deferredTasks, lifecycle } = coordinateScopedDbLifecycle(scoped);
				const parent = getRequestContext();
				return runWithContext(parent ? {
					...parent,
					db: scoped.db,
					deferredTasks
				} : {
					editMode: false,
					db: scoped.db,
					metrics,
					deferredTasks
				}, () => finishScoped(lifecycle, renderAndFinalize));
			}
			return renderAndFinalize();
		};
		if (playgroundDb) {
			const editMode = context.cookies.get("emdash-edit-mode")?.value === "true";
			const parent = getRequestContext();
			return runWithContext(parent ? {
				...parent,
				editMode,
				db: playgroundDb,
				dbIsIsolated: true
			} : {
				editMode,
				db: playgroundDb,
				dbIsIsolated: true,
				metrics
			}, doInit);
		}
		return doInit();
	};
	try {
		const response = withResponseBaseline(context, await runWithContext({
			editMode: false,
			queryRecorder,
			metrics,
			hostWaitUntil: () => localsWaitUntil(locals)
		}, run));
		applyBuildValidator(context);
		keepUnsharedResponsesOutOfRouteCache(context, response);
		return response;
	} finally {
		if (queryRecorder && !queryRecorder.deferredFlush) flushRecorder(queryRecorder);
	}
});
export { markDraftAccess as a, applyEmDashContentSecurityPolicy as i, runScheduledTasks as n, withEmDashRuntime as r, onRequest as t };
