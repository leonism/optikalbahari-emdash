globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as object, E as record, M as unknown, O as strictObject, S as number, b as looseObject, f as array, g as email, k as string, l as _enum, p as boolean, y as literal } from "./schemas_BUx4pITq.mjs";
import { a as RESERVED_BYLINE_FIELD_SLUGS } from "./types-BmBK2cqf_YT9lei7X.mjs";
import { c as roleLevel, i as httpUrl } from "./common-a70HOPj8_BKyoTd0W.mjs";
// node_modules/emdash/dist/rooms-C29MERC6.mjs
var authenticatorTransport$1 = _enum([
	"usb",
	"nfc",
	"ble",
	"internal",
	"hybrid"
]);
/** New transports keep being added, so ignore ones we don't know instead of throwing. */
var transports$1 = array(string()).optional().transform((values) => values?.filter((value) => authenticatorTransport$1.safeParse(value).success));
/** RegistrationResponse — sent by the browser after navigator.credentials.create() */
var registrationCredential$1 = object({
	id: string(),
	rawId: string(),
	type: literal("public-key"),
	response: object({
		clientDataJSON: string(),
		attestationObject: string(),
		transports: transports$1
	}),
	authenticatorAttachment: _enum(["platform", "cross-platform"]).optional()
});
/** AuthenticationResponse — sent by the browser after navigator.credentials.get() */
var authenticationCredential = object({
	id: string(),
	rawId: string(),
	type: literal("public-key"),
	response: object({
		clientDataJSON: string(),
		authenticatorData: string(),
		signature: string(),
		userHandle: string().optional()
	}),
	authenticatorAttachment: _enum(["platform", "cross-platform"]).optional()
});
var signupRequestBody = object({ email: email() }).meta({ id: "SignupRequestBody" });
var signupRegisterOptionsBody = object({
	token: string().min(1),
	name: string().optional()
}).meta({ id: "SignupRegisterOptionsBody" });
var signupCompleteBody = object({
	token: string().min(1),
	credential: registrationCredential$1,
	name: string().optional()
}).meta({ id: "SignupCompleteBody" });
var inviteCreateBody = object({
	email: email(),
	role: roleLevel.optional()
}).meta({ id: "InviteCreateBody" });
var inviteRegisterOptionsBody = object({
	token: string().min(1),
	name: string().optional()
}).meta({ id: "InviteRegisterOptionsBody" });
var inviteCompleteBody = object({
	token: string().min(1),
	credential: registrationCredential$1,
	name: string().optional()
}).meta({ id: "InviteCompleteBody" });
var magicLinkSendBody = object({ email: email() }).meta({ id: "MagicLinkSendBody" });
var magicLinkVerifyBody = object({ token: string().min(1) }).meta({ id: "MagicLinkVerifyBody" });
var passkeyOptionsBody = object({ email: email().optional().describe("Ignored. Accepted for compatibility with older clients.") }).meta({ id: "PasskeyOptionsBody" });
var passkeyVerifyBody = object({ credential: authenticationCredential }).meta({ id: "PasskeyVerifyBody" });
var passkeyRegisterOptionsBody = object({ name: string().optional() }).meta({ id: "PasskeyRegisterOptionsBody" });
var passkeyRegisterVerifyBody = object({
	credential: registrationCredential$1,
	name: string().optional()
}).meta({ id: "PasskeyRegisterVerifyBody" });
var passkeyRenameBody = object({ name: string().min(1) }).meta({ id: "PasskeyRenameBody" });
var ADMIN_LAYOUT_MAX_IDS = 200;
var ADMIN_LAYOUT_MAX_BYTES = 16384;
var LONE_SURROGATE = /\p{Cs}/u;
var adminLayoutId = string().min(1).refine((id) => !id.includes("\0") && !LONE_SURROGATE.test(id), { message: "IDs must not contain U+0000 or lone UTF-16 surrogates" });
var adminLayoutIds = array(adminLayoutId).max(ADMIN_LAYOUT_MAX_IDS);
var adminLayoutList = strictObject({
	order: adminLayoutIds,
	hidden: adminLayoutIds
});
/**
* A user's personal sidebar layout, stored at `users.data.adminLayout`.
*
* Validates both writes and reads, so a stored value this schema rejects is
* served as `null`. The byte cap matters because the auth middleware parses
* `users.data` on every authenticated request.
*/
var adminLayoutSchema = strictObject({
	version: literal(1),
	nav: adminLayoutList,
	editor: adminLayoutList
}).refine((layout) => new TextEncoder().encode(JSON.stringify(layout)).byteLength <= ADMIN_LAYOUT_MAX_BYTES, { message: "Admin layout must be 16 KB or smaller" }).meta({ id: "AdminLayout" });
/**
* Envelope for `POST /auth/me`. The route dispatches on `action` and validates
* the rest with that action's schema, so an unknown action answers
* `UNKNOWN_ACTION` rather than a union `VALIDATION_ERROR`.
*/
var authMeActionBody = looseObject({ action: string().min(1) }).meta({ id: "AuthMeActionBody" });
/** `null` removes the stored layout. */
var setAdminLayoutBody = strictObject({
	action: literal("setAdminLayout"),
	adminLayout: adminLayoutSchema.nullable()
}).meta({ id: "SetAdminLayoutBody" });
var importProbeBody = object({ url: httpUrl });
var wpPluginAnalyzeBody = object({
	url: httpUrl,
	token: string().min(1)
});
var wpPluginExecuteBody = object({
	url: httpUrl,
	token: string().min(1),
	config: record(string(), unknown()),
	phase: _enum([
		"content",
		"comments",
		"finalize"
	]).optional(),
	cursor: object({
		postTypeIndex: number().int().min(0).default(0),
		page: number().int().min(1).default(1)
	}).optional(),
	idMap: record(string(), object({
		id: string().min(1),
		collection: string().min(1)
	})).optional(),
	translationGroups: record(string(), string().min(1)).optional(),
	commentRoots: record(string(), string().min(1)).optional()
});
var wxrImportConfig = object({
	postTypeMappings: record(string(), object({
		collection: string().min(1),
		enabled: boolean()
	})),
	skipExisting: boolean().default(false),
	importSections: boolean().optional(),
	authorMappings: record(string(), string().min(1).nullable()).optional(),
	locale: string().min(1).optional(),
	importMenus: boolean().optional()
});
var wxrChunkCursor = object({
	offset: number().int().min(0).max(1e7),
	source: string().regex(/^[a-f0-9]{64}$/),
	taxonomiesReady: literal(true)
});
var wxrChunkState = object({
	translationGroups: record(string().max(1024), string().min(1).max(256)).refine((groups) => Object.keys(groups).length <= 1e5, "Too many translation groups"),
	bylines: record(string().max(2048), string().min(1).max(256)).refine((bylines) => Object.keys(bylines).length <= 1e5, "Too many bylines").optional()
});
var wpPrepareField = object({
	slug: string().min(1),
	label: string().min(1),
	type: string().min(1),
	required: boolean(),
	searchable: boolean().optional()
});
var wpPrepareBody = object({ postTypes: array(object({
	name: string().min(1),
	collection: string().min(1).optional(),
	suggestedCollection: string().min(1).optional(),
	fields: array(wpPrepareField).optional(),
	requiredFields: array(wpPrepareField).optional()
}).refine((pt) => pt.collection || pt.suggestedCollection, {
	message: "collection or suggestedCollection is required",
	path: ["collection"]
}).transform((pt) => ({
	name: pt.name,
	collection: pt.collection ?? pt.suggestedCollection,
	fields: pt.fields ?? pt.requiredFields ?? []
}))) });
var wpMediaImportBody = object({
	attachments: array(record(string(), unknown())),
	stream: boolean().optional()
});
var wpRewriteUrlsBody = object({
	urlMap: record(string(), string()),
	collections: array(string()).optional()
});
/** Registration credential — duplicated reference for setup flow.
*  The canonical definition lives in auth.ts but setup needs it independently
*  because setup runs before auth is configured. */
var authenticatorTransport = _enum([
	"usb",
	"nfc",
	"ble",
	"internal",
	"hybrid"
]);
/** New transports keep being added, so ignore ones we don't know instead of throwing. */
var transports = array(string()).optional().transform((values) => values?.filter((value) => authenticatorTransport.safeParse(value).success));
var registrationCredential = object({
	id: string(),
	rawId: string(),
	type: literal("public-key"),
	response: object({
		clientDataJSON: string(),
		attestationObject: string(),
		transports
	}),
	authenticatorAttachment: _enum(["platform", "cross-platform"]).optional()
});
var setupBody = object({
	title: string().min(1),
	tagline: string().optional(),
	includeContent: boolean()
});
var setupAdminBody = object({
	email: email(),
	name: string().optional()
});
var setupAdminVerifyBody = object({ credential: registrationCredential });
object({ handle: string().trim().min(1) });
object({ handle: string().trim().min(1) });
/**
* Zod schemas for the byline-fields admin API (Discussion #1174, Phase 4).
*
* Reserved-slug + identifier validation runs at the zod layer so the
* route returns a clean 400 (`VALIDATION_ERROR` from `parseBody`) rather
* than bubbling a registry-level `BylineSchemaError` ("RESERVED_SLUG" /
* "INVALID_SLUG"). The registry repeats the same checks for non-HTTP
* callers (seeds, scripts) — see `BylineSchemaRegistry.validateSlug`.
*
* Field types are constrained to the v1 subset declared in
* `BYLINE_FIELD_TYPES`. Adding a type to the union there will require a
* corresponding update to this enum.
*/
/**
* Slug pattern for byline field definitions — matches the identifier rule
* used by `validateIdentifier` (and `slugPattern` in `common.ts`).
* Lowercase letters, digits, and underscores; must start with a letter.
*/
var bylineFieldSlugPattern = /^[a-z][a-z0-9_]*$/;
/** Hard cap on a slug — mirrors `BylineSchemaRegistry.MAX_SLUG_LENGTH`. */
var MAX_SLUG_LENGTH = 63;
/** Hard cap on a label — mirrors `BylineSchemaRegistry.MAX_LABEL_LENGTH`. */
var MAX_LABEL_LENGTH = 200;
/** Hard cap on a select field's `options` list. */
var MAX_SELECT_OPTIONS = 200;
var RESERVED_SET = new Set(RESERVED_BYLINE_FIELD_SLUGS);
var bylineFieldTypeValues = _enum([
	"string",
	"text",
	"url",
	"boolean",
	"select"
]);
/**
* Validation payload for a byline custom field. v1 only exposes
* `options` (used by `select`-type fields). Empty/duplicate options are
* rejected at the registry layer; the zod layer only enforces shape and
* caps. Future field types may add keys here.
*/
var bylineFieldValidationSchema = object({ options: array(string().min(1)).min(1, "select options must contain at least one entry").max(MAX_SELECT_OPTIONS, `select options cannot exceed ${MAX_SELECT_OPTIONS} entries`).optional() }).strict().nullable();
/**
* Slug validation chain shared by create + reorder bodies. Centralised so
* the reserved-slug message and pattern are identical everywhere.
*/
var bylineFieldSlug = string().min(1, "Byline field slug is required").max(MAX_SLUG_LENGTH, `Byline field slug must be ${MAX_SLUG_LENGTH} characters or less`).regex(bylineFieldSlugPattern, "Byline field slug must contain only lowercase letters, digits, and underscores, and start with a letter").refine((slug) => !RESERVED_SET.has(slug), { message: "Byline field slug is reserved" });
var bylineFieldLabel = string().min(1, "Byline field label is required").max(MAX_LABEL_LENGTH, `Byline field label must be ${MAX_LABEL_LENGTH} characters or less`);
var bylineFieldCreateBody = object({
	slug: bylineFieldSlug,
	label: bylineFieldLabel,
	type: bylineFieldTypeValues,
	required: boolean().optional(),
	translatable: boolean().optional(),
	validation: bylineFieldValidationSchema.optional(),
	sortOrder: number().int().min(0).optional()
}).strict().meta({ id: "BylineFieldCreateBody" });
/**
* Update body. `slug` and `type` are intentionally absent — both are
* immutable post-create (changing them would invalidate stored values).
* `translatable` flips are gated at the registry layer when value rows
* exist (`TRANSLATABLE_LOCKED`).
*/
var bylineFieldUpdateBody = object({
	label: bylineFieldLabel.optional(),
	required: boolean().optional(),
	translatable: boolean().optional(),
	validation: bylineFieldValidationSchema.optional(),
	sortOrder: number().int().min(0).optional()
}).strict().meta({ id: "BylineFieldUpdateBody" });
var bylineFieldReorderBody = object({ slugs: array(bylineFieldSlug) }).strict().meta({ id: "BylineFieldReorderBody" });
var bylineFieldDefinitionSchema = object({
	id: string(),
	slug: string(),
	label: string(),
	type: bylineFieldTypeValues,
	required: boolean(),
	translatable: boolean(),
	validation: object({ options: array(string()).optional() }).nullable(),
	sortOrder: number().int(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "BylineFieldDefinition" });
object({ items: array(bylineFieldDefinitionSchema) }).meta({ id: "BylineFieldListResponse" });
object({
	translatableValueCount: number().int().nonnegative(),
	groupValueCount: number().int().nonnegative(),
	totalAffectedRows: number().int().nonnegative()
}).meta({ id: "BylineFieldUsageResponse" });
var roomJoinBody = object({
	fingerprint: object({
		version: string(),
		commit: string(),
		hash: string()
	}).meta({ description: "The `version` and `commit` the client's admin was built with, and the manifest `hash` its editor was built from" }),
	singleEditor: boolean().optional().meta({ description: "Join in single-editor mode, for a client whose WebSockets can't open. The room forgets the caller's unused tokens." }),
	takeover: boolean().optional().meta({ description: "Delete another user's edit lock on the entry and join. Needs edit access to the entry." })
}).meta({ id: "RoomJoinBody" });
var recoveryRevisionBody = object({
	data: record(string(), unknown()),
	slug: string().nullable()
}).meta({ id: "RecoveryRevisionBody" });
export { wpRewriteUrlsBody as A, signupCompleteBody as C, wpPluginAnalyzeBody as D, wpMediaImportBody as E, wxrChunkState as M, wxrImportConfig as N, wpPluginExecuteBody as O, setupBody as S, signupRequestBody as T, recoveryRevisionBody as _, bylineFieldUpdateBody as a, setupAdminBody as b, inviteCreateBody as c, magicLinkVerifyBody as d, passkeyOptionsBody as f, passkeyVerifyBody as g, passkeyRenameBody as h, bylineFieldReorderBody as i, wxrChunkCursor as j, wpPrepareBody as k, inviteRegisterOptionsBody as l, passkeyRegisterVerifyBody as m, authMeActionBody as n, importProbeBody as o, passkeyRegisterOptionsBody as p, bylineFieldCreateBody as r, inviteCompleteBody as s, adminLayoutSchema as t, magicLinkSendBody as u, roomJoinBody as v, signupRegisterOptionsBody as w, setupAdminVerifyBody as x, setAdminLayoutBody as y };
