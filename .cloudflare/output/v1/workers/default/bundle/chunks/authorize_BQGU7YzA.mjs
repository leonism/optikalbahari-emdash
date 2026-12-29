globalThis.process ??= {};
globalThis.process.env ??= {};
import { f as hasScope } from "./passkey_DgeaDMq_.mjs";
import { t as isRecord } from "./plugin-utils_D4bSOedz.mjs";
import { t as apiError } from "./error-Cg2g6bA0_MsZasuB-.mjs";
import { h as hasPermission, i as Permissions, o as canActOnOwn } from "./dist_D1hTyQAw.mjs";
// node_modules/emdash/dist/api/authorize.mjs
/**
* A content item as a caller without `content:read_drafts` may see it: the
* published values, without the fields that change when a draft is saved or
* discarded. Single-entry responses must also drop `_rev`, which encodes
* `version`.
*/
function toPublishedView(item) {
	const { liveData, draftRevisionId: _draftRevisionId, version: _version, ...published } = item;
	return {
		...published,
		data: liveData ?? item.data
	};
}
/** {@link toPublishedView} for every item of a content list response. */
function toPublishedListView(data) {
	if (!isRecord(data) || !Array.isArray(data.items)) return data;
	return {
		...data,
		items: data.items.map((item) => isRecord(item) ? toPublishedView(item) : item)
	};
}
function canReadMediaUsageCount(user, tokenScopes) {
	return hasPermission(user, "content:read_drafts") && (!tokenScopes || hasScope(tokenScopes, "admin"));
}
/**
* Whether a response may carry account email addresses. They are account
* data, so the caller needs `users:read`, and a token needs the `admin` scope
* that `/admin/users` requires.
*/
function canReadUserEmails(user, tokenScopes) {
	return hasPermission(user, "users:read") && (!tokenScopes || hasScope(tokenScopes, "admin"));
}
/**
* Check if user has a permission. Returns a 401/403 Response if not, or null if authorized.
*
* Usage:
* ```ts
* const denied = requirePerm(user, "schema:manage");
* if (denied) return denied;
* ```
*/
function requirePerm(user, permission, resource) {
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	if (!hasPermission(user, permission, resource)) return apiError("FORBIDDEN", "Insufficient permissions", 403);
	return null;
}
/**
* Check if user can act on a resource, considering ownership.
* Returns a 401/403 Response if not, or null if authorized.
*
* Usage:
* ```ts
* const denied = requireOwnerPerm(user, item.authorId, "content:edit_own", "content:edit_any");
* if (denied) return denied;
* ```
*/
function requireOwnerPerm(user, ownerId, ownPermission, anyPermission, resource) {
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	if (!canActOnOwn(user, ownerId, ownPermission, anyPermission, resource)) return apiError("FORBIDDEN", "Insufficient permissions", 403);
	return null;
}
/**
* How `user` may edit an entry: `"full"` through `content:edit_own` or
* `content:edit_any`, `"draft"` through `content:edit_own_drafts` only, or
* `null` when they can't edit it.
*
* A `"draft"` grant holds only while the entry is still a draft, so the caller
* must make its write fail if the entry changes after this check, for example
* by conditioning the update on the `_rev` it checked.
*/
function entryEditAccess(user, entry, resource) {
	if (canActOnOwn(user, entry.authorId, "content:edit_own", "content:edit_any", resource)) return "full";
	if (entry.status === "draft" && canActOnOwn(user, entry.authorId, "content:edit_own_drafts", "content:edit_any", resource)) return "draft";
	return null;
}
/**
* Check if user can edit an entry, including an owner editing their own draft
* through `content:edit_own_drafts`. Returns a 401/403 Response if not, or null
* if authorized. See {@link entryEditAccess} for what a draft-only grant requires
* of the caller.
*/
function requireEntryEditPerm(user, entry, resource) {
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	if (!entryEditAccess(user, entry, resource)) return apiError("FORBIDDEN", "Insufficient permissions", 403);
	return null;
}
/**
* Like {@link requirePerm}, but authorized when the user has any of
* `permissions`.
*/
function requireAnyPerm(user, permissions, resource) {
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	if (!permissions.some((permission) => hasPermission(user, permission, resource))) return apiError("FORBIDDEN", "Insufficient permissions", 403);
	return null;
}
var EDITORIAL_PERMISSIONS = ["content:read_drafts", "editorial:comment"];
/** The lowest role that holds every permission editorial threads need. */
function editorialMinRole() {
	return Math.max(...EDITORIAL_PERMISSIONS.map((permission) => Permissions[permission]));
}
/**
* Editorial threads discuss unpublished content, so every editorial route needs
* `content:read_drafts` as well as `editorial:comment`.
*/
function requireEditorialPerm(user) {
	for (const permission of EDITORIAL_PERMISSIONS) {
		const denied = requirePerm(user, permission);
		if (denied) return denied;
	}
	return null;
}
export { requireAnyPerm as a, requireOwnerPerm as c, toPublishedView as d, entryEditAccess as i, requirePerm as l, canReadUserEmails as n, requireEditorialPerm as o, editorialMinRole as r, requireEntryEditPerm as s, canReadMediaUsageCount as t, toPublishedListView as u };
