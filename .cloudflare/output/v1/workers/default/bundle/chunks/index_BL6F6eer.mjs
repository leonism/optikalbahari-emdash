globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as mapErrorStatus } from "./errors-B99EtKJE_BMl1-PWX.mjs";
import { i as unwrapResult, n as apiSuccess, t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-dslzyhn9_DUCIM8Ao.mjs";
import { E as contentListQuery, w as contentCreateBody } from "./entry-lock-BIH1AI48_BQVgeNRr.mjs";
import { c as requireOwnerPerm, l as requirePerm, u as toPublishedListView } from "./authorize_BQGU7YzA.mjs";
import { h as hasPermission } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/index.mjs
var _collection__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.handleContentList) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:read");
	if (denied) return denied;
	const collection = params.collection;
	const query = parseQuery(url, contentListQuery);
	if (isParseError(query)) return query;
	const readDrafts = hasPermission(user, "content:read_drafts");
	const result = await emdash.handleContentList(collection, readDrafts ? query : {
		...query,
		status: "published"
	});
	if (result.success && !readDrafts) return apiSuccess(toPublishedListView(result.data));
	return unwrapResult(result);
};
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.handleContentCreate || !emdash?.handleContentGetById) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "content:create");
	if (denied) return denied;
	const collection = params.collection;
	const body = await parseBody(request, contentCreateBody);
	if (isParseError(body)) return body;
	if (body.translationOf) {
		const source = await emdash.handleContentGetById(collection, body.translationOf);
		if (!source.success) return apiError(source.error?.code ?? "NOT_FOUND", source.error?.message ?? "Translation source not found", mapErrorStatus(source.error?.code));
		const translationDenied = requireOwnerPerm(user, source.data.item.authorId ?? "", "content:edit_own", "content:edit_any");
		if (translationDenied) return translationDenied;
	}
	if ((body.publishedAt !== void 0 || body.createdAt !== void 0) && !hasPermission(user, "content:publish_any")) return apiError("FORBIDDEN", "Writing publishedAt or createdAt requires content:publish_any permission", 403);
	const actor = user ? {
		id: user.id,
		role: user.role
	} : void 0;
	return unwrapResult(await emdash.handleContentCreate(collection, {
		...body,
		authorId: user?.id,
		locale: body.locale,
		translationOf: body.translationOf,
		actor
	}), 201);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/index@_@mjs
var page = () => _collection__exports;
export { page };
