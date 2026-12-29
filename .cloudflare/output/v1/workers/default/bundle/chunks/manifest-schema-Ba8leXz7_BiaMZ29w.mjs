globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, E as record, M as unknown, S as number, f as array, h as discriminatedUnion, j as union, k as string, l as _enum, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { i as Permissions } from "./dist_D1hTyQAw.mjs";
import { c as declaredAccessToCapabilities, h as normalizeManifestRoute, p as manifestRouteEntrySchema, s as capabilitiesToDeclaredAccess, u as isJsonPostRouteContract, v as routeNameSchema } from "./dist_B5FOJ6ui.mjs";
// node_modules/emdash/dist/manifest-schema-Ba8leXz7.mjs
/**
* Zod schema for PluginManifest validation
*
* Used to validate manifest.json from plugin bundles at every parse site:
* - Client-side download (marketplace.ts extractBundle)
* - R2 load (api/handlers/marketplace.ts loadBundleFromR2)
* - marketplace and registry bundle validation
* - Marketplace ingest extends this with publishing-specific fields
*/
/**
* Current capability names — the ones authors should use going forward.
* See `PluginCapability` in `types.ts` for documentation of each.
*/
var CURRENT_PLUGIN_CAPABILITIES = [
	"network:request",
	"network:request:unrestricted",
	"content:read",
	"content:revisions:read",
	"content:write",
	"content:publish",
	"content:restore",
	"comments:read",
	"comments:moderate",
	"schema:read",
	"admin.editor-draft:read",
	"admin.editor-draft:patch",
	"hooks.content-policy:register",
	"taxonomies:read",
	"taxonomies:write",
	"bylines:read",
	"redirects:read",
	"redirects:write",
	"media:read",
	"media:bytes:read",
	"media:metadata:write",
	"media:write",
	"users:read",
	"email:send",
	"hooks.email-transport:register",
	"hooks.email-events:register",
	"hooks.page-fragments:register"
];
/**
* Legacy capability names accepted during the deprecation window.
* Normalized to current names via `normalizeCapability()` in types.ts
* before reaching the runtime. Plugin authors are warned at bundle/validate
* and hard-failed at publish.
*/
var DEPRECATED_PLUGIN_CAPABILITIES = [
	"network:fetch",
	"network:fetch:any",
	"read:content",
	"write:content",
	"read:media",
	"write:media",
	"read:users",
	"email:provide",
	"email:intercept",
	"page:inject"
];
/**
* Full set of accepted capability strings — current + deprecated.
*
* The manifest schema accepts both during the transition. The runtime only
* ever sees current names because `normalizeCapability()` rewrites legacy
* names at every external boundary (definePlugin, adaptSandboxEntry).
*/
var PLUGIN_CAPABILITIES$1 = [...CURRENT_PLUGIN_CAPABILITIES, ...DEPRECATED_PLUGIN_CAPABILITIES];
/** Must stay in sync with FieldType in schema/types.ts */
var FIELD_TYPES = [
	"string",
	"text",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect",
	"portableText",
	"image",
	"file",
	"reference",
	"json",
	"slug",
	"repeater",
	"blocks"
];
var HOOK_NAMES = [
	"plugin:install",
	"plugin:activate",
	"plugin:deactivate",
	"plugin:uninstall",
	"content:beforeSave",
	"content:afterSave",
	"content:beforeDelete",
	"content:afterDelete",
	"content:beforePublish",
	"content:beforeSchedule",
	"content:beforeUnpublish",
	"content:afterPublish",
	"content:afterUnpublish",
	"content:afterRestore",
	"content:afterSchedule",
	"content:afterUnschedule",
	"media:beforeUpload",
	"media:afterUpload",
	"cron",
	"email:beforeSend",
	"email:deliver",
	"email:afterSend",
	"comment:beforeCreate",
	"comment:moderate",
	"comment:afterCreate",
	"comment:afterModerate",
	"byline:afterSave",
	"byline:afterDelete",
	"page:metadata",
	"page:fragments"
];
/**
* Structured hook entry for manifest — name plus optional metadata.
* During a transition period, both plain strings and objects are accepted.
*/
var manifestHookEntrySchema = object({
	name: _enum(HOOK_NAMES),
	exclusive: boolean().optional(),
	priority: number().int().optional(),
	timeout: number().int().positive().optional(),
	dependencies: array(string().min(1)).optional(),
	errorPolicy: _enum(["continue", "abort"]).optional()
});
/**
* Structured route entry for manifest — name plus optional metadata.
* Both plain strings and objects are accepted; strings are normalized
* to `{ name }` objects via `normalizeManifestRoute()`.
*/
var manifestRouteEntrySchema$1 = manifestRouteEntrySchema.safeExtend({ permission: string().refine((permission) => Object.hasOwn(Permissions, permission)).optional() });
var pluginJsonSchema = record(string(), unknown());
var pluginMcpConfigSchema = object({ tools: array(object({
	name: string().min(1).max(64).regex(/^[a-zA-Z0-9_-]+$/, "Invalid MCP tool name"),
	description: string().min(1),
	route: routeNameSchema,
	permission: string().refine((permission) => Object.hasOwn(Permissions, permission)),
	destructive: boolean(),
	inputSchema: pluginJsonSchema,
	outputSchema: pluginJsonSchema.optional()
})) });
/** Index field names must be valid identifiers to prevent SQL injection via JSON path expressions */
var indexFieldName = string().regex(/^[a-zA-Z][a-zA-Z0-9_]*$/);
var storageCollectionSchema = object({
	indexes: array(union([indexFieldName, array(indexFieldName)])),
	uniqueIndexes: array(union([indexFieldName, array(indexFieldName)])).optional()
});
var baseSettingFields = {
	label: string(),
	description: string().optional()
};
var settingFieldSchema = discriminatedUnion("type", [
	object({
		...baseSettingFields,
		type: literal("string"),
		default: string().optional(),
		multiline: boolean().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("number"),
		default: number().optional(),
		min: number().optional(),
		max: number().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("boolean"),
		default: boolean().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("select"),
		options: array(object({
			value: string(),
			label: string()
		})),
		default: string().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("secret")
	}),
	object({
		...baseSettingFields,
		type: literal("url"),
		default: string().optional(),
		placeholder: string().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("email"),
		default: string().optional(),
		placeholder: string().optional()
	})
]);
var adminPageSchema = object({
	path: string(),
	label: string(),
	icon: string().optional(),
	group: string().trim().min(1).max(100).optional()
});
var dashboardWidgetSchema = object({
	id: string(),
	size: _enum([
		"full",
		"half",
		"third"
	]).optional(),
	title: string().optional()
});
var editorExtensionIdPattern = /^[a-z][a-z0-9_-]*$/;
var collectionSlugPattern = /^[a-z][a-z0-9_]*$/;
var editorCollectionsSchema = array(string().max(63).regex(collectionSlugPattern, "Invalid collection slug")).max(64).refine((collections) => new Set(collections).size === collections.length, { message: "Editor extension collections must be unique" });
var editorDraftFieldSelectorSchema = object({
	fields: array(string().max(63).regex(collectionSlugPattern, "Invalid field slug")).max(32).refine((fields) => new Set(fields).size === fields.length, { message: "Editor draft fields must be unique" }).optional(),
	translatable: literal(true).optional()
}).refine((selector) => (selector.fields?.length ?? 0) > 0 || selector.translatable === true, { message: "Editor draft selector must include fields or translatable" });
var editorDraftAccessSchema = object({
	read: editorDraftFieldSelectorSchema.optional(),
	patch: editorDraftFieldSelectorSchema.optional()
}).refine((access) => access.read !== void 0 || access.patch !== void 0, { message: "Editor draft access must include read or patch" });
var editorPanelSchema = object({
	id: string().min(1).max(64).regex(editorExtensionIdPattern, "Invalid editor panel id"),
	title: string().min(1).max(128),
	route: routeNameSchema.max(128),
	collections: editorCollectionsSchema.optional(),
	order: number().int().min(-1e3).max(1e3).optional(),
	draft: editorDraftAccessSchema.optional()
}).refine((extension) => extension.draft === void 0 || (extension.collections?.length ?? 0) > 0, {
	message: "Editor draft access requires explicit collection scope",
	path: ["collections"]
});
var editorActionConfirmSchema = object({
	title: string().min(1).max(128),
	text: string().min(1).max(1024),
	confirm: string().min(1).max(64),
	deny: string().min(1).max(64),
	style: literal("danger").optional()
});
var editorActionSchema = object({
	id: string().min(1).max(64).regex(editorExtensionIdPattern, "Invalid editor action id"),
	label: string().min(1).max(128),
	route: routeNameSchema.max(128),
	placement: _enum(["toolbar", "overflow"]),
	collections: editorCollectionsSchema.optional(),
	style: _enum(["default", "danger"]).optional(),
	confirm: editorActionConfirmSchema.optional(),
	draft: editorDraftAccessSchema.optional()
}).refine((action) => action.style !== "danger" || action.confirm !== void 0, {
	message: "Danger editor actions require confirmation",
	path: ["confirm"]
}).refine((extension) => extension.draft === void 0 || (extension.collections?.length ?? 0) > 0, {
	message: "Editor draft access requires explicit collection scope",
	path: ["collections"]
});
function uniqueExtensionIds(items, ctx, path) {
	const seen = /* @__PURE__ */ new Set();
	for (const [index, item] of (items ?? []).entries()) {
		if (seen.has(item.id)) ctx.addIssue({
			code: "custom",
			message: `Duplicate ${path} id`,
			path: [
				path,
				index,
				"id"
			]
		});
		seen.add(item.id);
	}
}
var pluginAdminConfigSchema = object({
	entry: string().optional(),
	settingsSchema: record(string(), settingFieldSchema).optional(),
	pages: array(adminPageSchema).optional(),
	widgets: array(dashboardWidgetSchema).optional(),
	editorPanels: array(editorPanelSchema).max(32).optional(),
	editorActions: array(editorActionSchema).max(32).optional(),
	fieldWidgets: array(object({
		name: string().min(1),
		label: string().min(1),
		fieldTypes: array(_enum(FIELD_TYPES)),
		elements: array(object({
			type: string(),
			action_id: string(),
			label: string().optional()
		}).loose()).optional()
	})).optional()
}).superRefine((admin, ctx) => {
	uniqueExtensionIds(admin.editorPanels, ctx, "editorPanels");
	uniqueExtensionIds(admin.editorActions, ctx, "editorActions");
});
/**
* An operation's constraint object. Open vocabulary: keys the runtime
* recognises are enforced, others are advisory. The bundler emits `{}` for a
* granted operation; presence (not value) signals the grant.
*/
var accessConstraints = record(string(), unknown());
/**
* Structured trust contract embedded in the bundle manifest. Mirrors
* `DeclaredAccess` in `@emdash-cms/plugin-types`. Categories are host
* subsystems; operations are modes of participation.
*/
var declaredAccessSchema = object({
	content: object({
		read: accessConstraints.optional(),
		revisionsRead: accessConstraints.optional(),
		write: accessConstraints.optional(),
		publish: accessConstraints.optional(),
		restore: accessConstraints.optional(),
		policy: accessConstraints.optional()
	}).optional(),
	schema: object({ read: accessConstraints.optional() }).optional(),
	admin: object({
		editorDraftRead: accessConstraints.optional(),
		editorDraftPatch: accessConstraints.optional()
	}).optional(),
	taxonomies: object({
		read: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	bylines: object({ read: accessConstraints.optional() }).optional(),
	redirects: object({
		read: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	comments: object({
		read: accessConstraints.optional(),
		moderate: accessConstraints.optional()
	}).optional(),
	media: object({
		read: accessConstraints.optional(),
		bytesRead: accessConstraints.optional(),
		metadataWrite: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	network: object({ request: object({ allowedHosts: array(string()).min(1).optional() }).optional() }).optional(),
	email: object({
		send: accessConstraints.optional(),
		events: accessConstraints.optional(),
		transport: accessConstraints.optional()
	}).optional(),
	page: object({ fragments: accessConstraints.optional() }).optional(),
	users: object({ read: accessConstraints.optional() }).optional()
});
function validateEditorExtensionRoutes(manifest, ctx) {
	for (const [kind, extensions] of [["editorPanels", manifest.admin.editorPanels], ["editorActions", manifest.admin.editorActions]]) for (const [index, extension] of (extensions ?? []).entries()) {
		const matches = manifest.routes.filter((route) => (typeof route === "string" ? route : route.name) === extension.route);
		if (matches.length !== 1) {
			ctx.addIssue({
				code: "custom",
				message: matches.length === 0 ? "Editor extension route is not declared" : "Editor extension route must be declared exactly once",
				path: [
					"admin",
					kind,
					index,
					"route"
				]
			});
			continue;
		}
		const route = matches[0];
		if (!route) continue;
		if (typeof route !== "string" && route.public === true) ctx.addIssue({
			code: "custom",
			message: "Editor extension routes must be private",
			path: [
				"admin",
				kind,
				index,
				"route"
			]
		});
		if (typeof route !== "string" && !isJsonPostRouteContract(route)) ctx.addIssue({
			code: "custom",
			message: "Editor extension routes must accept POST JSON requests and return JSON",
			path: [
				"admin",
				kind,
				index,
				"route"
			]
		});
	}
}
function validateUniqueRoutes(manifest, ctx) {
	const seen = /* @__PURE__ */ new Set();
	for (const [index, route] of manifest.routes.entries()) {
		const name = typeof route === "string" ? route : route.name;
		if (seen.has(name)) ctx.addIssue({
			code: "custom",
			message: `Route "${name}" must be declared exactly once`,
			path: ["routes", index]
		});
		seen.add(name);
	}
}
function validateMcpToolRoutes(manifest, ctx) {
	for (const [index, tool] of (manifest.mcp?.tools ?? []).entries()) {
		const route = manifest.routes.find((candidate) => (typeof candidate === "string" ? candidate : candidate.name) === tool.route);
		if (typeof route === "string" || route === void 0 || route.public === true || route.permission !== tool.permission || !isJsonPostRouteContract(route)) ctx.addIssue({
			code: "custom",
			message: "MCP tools must reference a private POST-compatible JSON route",
			path: [
				"mcp",
				"tools",
				index,
				"route"
			]
		});
	}
}
function validateBlockKitAdminRoute(manifest, ctx) {
	if ((manifest.admin.pages?.length ?? 0) === 0 && (manifest.admin.widgets?.length ?? 0) === 0) return;
	const routeIndex = manifest.routes.findIndex((route) => (typeof route === "string" ? route : route.name) === "admin");
	if (routeIndex < 0) return;
	const route = manifest.routes[routeIndex];
	if (!route) return;
	if (typeof route !== "string" && (route.public === true || !isJsonPostRouteContract(route))) ctx.addIssue({
		code: "custom",
		message: "Block Kit admin routes must be private POST-compatible JSON routes",
		path: ["routes", routeIndex]
	});
}
var pluginManifestSchema$1 = object({
	id: string().min(1),
	version: string().min(1),
	declaredAccess: declaredAccessSchema.optional(),
	capabilities: array(_enum(PLUGIN_CAPABILITIES$1)),
	allowedHosts: array(string()),
	storage: record(string(), storageCollectionSchema),
	hooks: array(union([_enum(HOOK_NAMES), manifestHookEntrySchema])),
	routes: array(union([routeNameSchema, manifestRouteEntrySchema$1])),
	mcp: pluginMcpConfigSchema.optional(),
	admin: pluginAdminConfigSchema
}).superRefine((manifest, ctx) => {
	validateUniqueRoutes(manifest, ctx);
	validateEditorExtensionRoutes(manifest, ctx);
	validateMcpToolRoutes(manifest, ctx);
	validateBlockKitAdminRoute(manifest, ctx);
});
/**
* Reconcile a parsed manifest's trust contract with its enforcement currency.
* `declaredAccess` is authoritative: when present, `capabilities`/`allowedHosts`
* are re-derived from it so what the runtime enforces always matches what was
* recorded and consented to. A pre-migration bundle without `declaredAccess`
* has it derived from the legacy capability list instead. The result always
* carries both, mutually consistent. Apply this at every bundle-parse site.
*/
function reconcileManifestAccess$1(manifest) {
	return manifest.declaredAccess ? {
		...manifest,
		...declaredAccessToCapabilities(manifest.declaredAccess)
	} : {
		...manifest,
		declaredAccess: capabilitiesToDeclaredAccess(manifest.capabilities, manifest.allowedHosts)
	};
}
/**
* Normalize a manifest hook entry — plain strings become `{ name }` objects.
*/
function normalizeManifestHook(entry) {
	if (typeof entry === "string") return { name: entry };
	return entry;
}
/**
* Normalize a manifest route entry — plain strings become `{ name }` objects.
*/
function normalizeManifestRoute$1(entry) {
	return normalizeManifestRoute(entry);
}
export { pluginManifestSchema$1 as a, normalizeManifestRoute$1 as i, PLUGIN_CAPABILITIES$1 as n, reconcileManifestAccess$1 as o, normalizeManifestHook as r, HOOK_NAMES as t };
