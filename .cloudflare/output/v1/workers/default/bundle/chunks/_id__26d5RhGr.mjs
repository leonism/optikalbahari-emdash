globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { a as handleMenuItemDelete, s as handleMenuItemUpdate } from "./menus-Bs1n1ano_CdyHqVs1.mjs";
import { t as menuTag } from "./chrome-tags-DhJ6fKq-_Cp3m7Yuw.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { o as localeFilterQuery } from "./common-a70HOPj8_BKyoTd0W.mjs";
import { l as updateMenuItemBody } from "./menus-B7MvdW-f_CW4Aybu9.mjs";
import { l as requirePerm } from "./authorize_BQGU7YzA.mjs";
import { t as invalidateRouteCache } from "./route-cache-DZzoUWSE_C9xvEV66.mjs";
// node_modules/emdash/dist/astro/routes/api/menus/_name_/items/_id_.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	PUT: () => PUT,
	prerender: () => false
});
var PUT = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const name = params.name;
	const itemId = params.id;
	const denied = requirePerm(user, "menus:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!itemId) return apiError("VALIDATION_ERROR", "id is required", 400);
	const localeQ = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(localeQ)) return localeQ;
	try {
		const body = await parseBody(request, updateMenuItemBody);
		if (isParseError(body)) return body;
		const result = await handleMenuItemUpdate(emdash.db, name, itemId, body, { locale: localeQ.locale });
		if (!result.success) return unwrapResult(result);
		await invalidateRouteCache(cache, [menuTag(name)]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to update menu item", "MENU_ITEM_UPDATE_ERROR");
	}
};
var DELETE = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const name = params.name;
	const itemId = params.id;
	const denied = requirePerm(user, "menus:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!itemId) return apiError("VALIDATION_ERROR", "id is required", 400);
	const localeQ = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(localeQ)) return localeQ;
	try {
		const result = await handleMenuItemDelete(emdash.db, name, itemId, { locale: localeQ.locale });
		if (!result.success) return unwrapResult(result);
		await invalidateRouteCache(cache, [menuTag(name)]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to delete menu item", "MENU_ITEM_DELETE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/menus/_name_/items/_id_@_@mjs
var page = () => _id__exports;
export { page };
