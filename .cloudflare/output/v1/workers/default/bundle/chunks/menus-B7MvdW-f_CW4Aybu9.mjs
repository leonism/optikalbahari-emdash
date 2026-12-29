globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, S as number, f as array, k as string, l as _enum } from "./schemas_BUx4pITq.mjs";
import { t as isSafeHref } from "./url_Dw6wfsRP.mjs";
import { a as localeCode } from "./common-a70HOPj8_BKyoTd0W.mjs";
// node_modules/emdash/dist/menus-B7MvdW-f.mjs
/**
* Allowed menu item types. `custom` uses `customUrl`; the others resolve a URL
* from `referenceCollection` + `referenceId` (a translation_group id).
*/
var menuItemTypeEnum = _enum([
	"custom",
	"page",
	"post",
	"taxonomy",
	"collection"
]);
var safeHref = string().trim().refine(isSafeHref, "URL must use http, https, mailto, tel, a relative path, or a fragment identifier");
var createMenuBody = object({
	name: string().min(1),
	label: string().min(1),
	locale: localeCode.optional(),
	translationOf: string().min(1).optional()
}).strict().meta({ id: "CreateMenuBody" });
var updateMenuBody = object({ label: string().min(1).optional() }).strict().meta({ id: "UpdateMenuBody" });
var createMenuItemBody = object({
	type: menuItemTypeEnum,
	label: string().min(1),
	referenceCollection: string().optional(),
	referenceId: string().optional(),
	customUrl: safeHref.optional(),
	target: string().optional(),
	titleAttr: string().optional(),
	cssClasses: string().optional(),
	parentId: string().optional(),
	sortOrder: number().int().min(0).optional()
}).strict().meta({ id: "CreateMenuItemBody" });
var updateMenuItemBody = object({
	label: string().min(1).optional(),
	type: menuItemTypeEnum.optional(),
	referenceCollection: string().min(1).nullish(),
	referenceId: string().min(1).nullish(),
	customUrl: safeHref.nullish(),
	target: string().optional(),
	titleAttr: string().optional(),
	cssClasses: string().optional(),
	parentId: string().nullish(),
	sortOrder: number().int().min(0).optional()
}).strict().superRefine((body, ctx) => {
	if (body.type === void 0) {
		for (const field of ["referenceCollection", "referenceId"]) if (body[field] !== void 0) ctx.addIssue({
			code: "custom",
			path: ["type"],
			message: `type is required when ${field} is sent`
		});
		return;
	}
	if (body.type === "custom") return;
	const field = body.type === "collection" ? "referenceCollection" : "referenceId";
	if (!body[field]) ctx.addIssue({
		code: "custom",
		path: [field],
		message: `${field} is required when type is "${body.type}"`
	});
}).meta({ id: "UpdateMenuItemBody" });
var reorderMenuItemsBody = object({ items: array(object({
	id: string().min(1),
	parentId: string().nullable(),
	sortOrder: number().int().min(0)
})) }).meta({ id: "ReorderMenuItemsBody" });
var menuSchema = object({
	id: string(),
	name: string(),
	label: string(),
	createdAt: string(),
	updatedAt: string(),
	locale: string(),
	translationGroup: string().nullable()
}).meta({ id: "Menu" });
var menuItemSchema = object({
	id: string(),
	menuId: string(),
	parentId: string().nullable(),
	sortOrder: number().int(),
	type: string(),
	referenceCollection: string().nullable(),
	referenceId: string().nullable(),
	customUrl: string().nullable(),
	label: string(),
	titleAttr: string().nullable(),
	target: string().nullable(),
	cssClasses: string().nullable(),
	createdAt: string(),
	locale: string(),
	translationGroup: string().nullable()
}).meta({ id: "MenuItem" });
object({
	translationGroup: string().nullable(),
	translations: array(object({
		id: string(),
		name: string(),
		label: string(),
		locale: string(),
		updatedAt: string()
	}))
}).meta({ id: "MenuTranslations" });
var menuListItemSchema = menuSchema.extend({ itemCount: number().int() }).meta({ id: "MenuListItem" });
var menuWithItemsSchema = menuSchema.extend({ items: array(menuItemSchema) }).meta({ id: "MenuWithItems" });
export { menuWithItemsSchema as a, updateMenuBody as c, menuListItemSchema as i, updateMenuItemBody as l, createMenuItemBody as n, reorderMenuItemsBody as o, menuItemSchema as r, safeHref as s, createMenuBody as t };
