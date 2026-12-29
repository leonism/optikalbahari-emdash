globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getI18nConfig } from "./config_DV0ghPXI.mjs";
import { a as resolveSecretsCached } from "./secrets-DD0Q8LdL_mgIcdn5C.mjs";
import { a as withBase } from "./public-url-CSExTYxe_C0VpJ1xJ.mjs";
import { n as interpolateUrlPattern, r as localizePath } from "./resolve_B9dSocWH.mjs";
import { u as SchemaRegistry } from "./registry-Dg5xaqhx_BsJjXlnZ.mjs";
import { i as unwrapResult, n as apiSuccess, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { O as contentPreviewUrlBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { t as generatePreviewToken } from "./tokens-CtoMDKOS_v-1JZSZp.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { n as requireScope } from "./scopes-dOzLn7Ns_CC5-Qxwe.mjs";
// node_modules/emdash/dist/schema/query.mjs
/**
* Get collection metadata with an explicit db handle.
*
* @internal Use `getCollectionInfo()` in templates. This variant is for
* routes that already have a database handle.
*/
async function getCollectionInfoWithDb(db, slug) {
	return new SchemaRegistry(db).getCollection(slug);
}
// node_modules/emdash/dist/urls-BmbNd2we.mjs
/**
* Preview URL generation
*
* Creates preview URLs that include a signed token for accessing draft content.
*/
var REPEATED_SLASHES = /\/{2,}/g;
/**
* Resolve a path pattern to the path of a preview URL.
*
* `id` only fills the `{id}` placeholder. The entry a preview token
* authorizes comes from the token's content ID, not from this path.
*/
function resolvePreviewPath(options) {
	const { collection, id, pathPattern, locale } = options;
	let path = pathPattern.replace("{collection}", collection).replace("{id}", id).replace("{locale}", locale);
	path = path.replace(REPEATED_SLASHES, "/");
	if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
	return path;
}
/**
* Build a preview URL from a token (when you already have the token)
*
* @example
* ```ts
* const url = buildPreviewUrl({
*   path: "/posts/hello-world",
*   token: existingToken,
* });
* ```
*/
function buildPreviewUrl(options) {
	const { path, token, baseUrl } = options;
	const url = new URL(path, baseUrl || "http://placeholder");
	url.searchParams.set("_preview", token);
	if (!baseUrl) return `${url.pathname}${url.search}`;
	return url.toString();
}
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/preview-url.mjs
var preview_url_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var DURATION_PATTERN = /^(\d+)([smhdw])$/;
var MAX_EXPIRES_IN_SECONDS = 604800;
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read_drafts");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "content:read");
	if (scopeDenied) return scopeDenied;
	const collection = params.collection;
	const id = params.id;
	const { previewSecret } = await resolveSecretsCached(emdash.db);
	let entryLocale = null;
	let entrySlug = null;
	let entryId = id;
	if (emdash?.handleContentGet) {
		const result = await emdash.handleContentGet(collection, id, void 0, void 0, { includeStagedSlug: true });
		if (!result.success) return unwrapResult(result);
		entryLocale = result.data?.item?.locale ?? null;
		entrySlug = result.data?.item?.slug ?? null;
		entryId = result.data?.item?.id ?? id;
	}
	const body = await parseOptionalBody(request, contentPreviewUrlBody, {});
	if (isParseError(body)) return body;
	const expiresIn = body.expiresIn ?? "1h";
	const explicitPattern = body.pathPattern || null;
	const i18n = getI18nConfig();
	let localeSegment = "";
	if (entryLocale && i18n) localeSegment = entryLocale === i18n.defaultLocale && !i18n.prefixDefaultLocale ? "" : entryLocale;
	else if (entryLocale) localeSegment = entryLocale;
	const expiresInSeconds = typeof expiresIn === "number" ? expiresIn : parseExpiresIn(expiresIn);
	if (expiresInSeconds === null || !Number.isInteger(expiresInSeconds) || expiresInSeconds <= 0 || expiresInSeconds > MAX_EXPIRES_IN_SECONDS) return apiError("VALIDATION_ERROR", "expiresIn must be a duration such as \"1h\" or a whole number of seconds, up to 7 days", 400);
	const expiresAt = Math.floor(Date.now() / 1e3) + expiresInSeconds;
	try {
		const token = await generatePreviewToken({
			contentId: `${collection}:${entryId}`,
			expiresIn: expiresInSeconds,
			secret: previewSecret
		});
		if (!explicitPattern) {
			let collectionInfo;
			try {
				collectionInfo = await getCollectionInfoWithDb(emdash.db, collection);
			} catch (error) {
				return handleError(error, "Failed to resolve the collection URL pattern", "PREVIEW_URL_ERROR");
			}
			if (collectionInfo?.urlPattern) {
				const path = interpolateUrlPattern({
					pattern: collectionInfo.urlPattern,
					collection,
					slug: entrySlug || id,
					id
				});
				return apiSuccess({
					url: buildPreviewUrl({
						path: withBase(await localizePath(path, entryLocale ?? "") ?? path),
						token
					}),
					expiresAt
				});
			}
		}
		const path = resolvePreviewPath({
			collection,
			id,
			pathPattern: explicitPattern || "/{collection}/{id}",
			locale: localeSegment
		});
		return apiSuccess({
			url: buildPreviewUrl({
				path: explicitPattern ? path : withBase(path),
				token
			}),
			expiresAt
		});
	} catch (error) {
		return handleError(error, "Failed to generate preview URL", "TOKEN_ERROR");
	}
};
/**
* Parse duration string to seconds
*/
function parseExpiresIn(duration) {
	const match = duration.match(DURATION_PATTERN);
	if (!match) return null;
	const value = parseInt(match[1], 10);
	switch (match[2]) {
		case "s": return value;
		case "m": return value * 60;
		case "h": return value * 60 * 60;
		case "d": return value * 60 * 60 * 24;
		case "w": return value * 60 * 60 * 24 * 7;
		default: return 3600;
	}
}
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/preview-url@_@mjs
var page = () => preview_url_exports;
export { page };
