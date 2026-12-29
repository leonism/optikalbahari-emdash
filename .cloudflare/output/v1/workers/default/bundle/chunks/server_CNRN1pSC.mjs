globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as resolveLocale, t as DEFAULT_LOCALE } from "./config_BqPv5fCy.mjs";
import { n as loadServerMessages, t as setupI18n } from "./dist_BRBvHOcm.mjs";
// node_modules/@emdash-cms/admin/dist/locales/server.js
var ADMIN_SHELL_MESSAGES = {
	pageTitle: {
		id: "adminShell.pageTitle",
		message: "{siteName} Admin"
	},
	loading: {
		id: "adminShell.loading",
		message: "Loading {siteName}..."
	},
	loadFailed: {
		id: "adminShell.loadFailed",
		message: "Could not load {siteName}. Reload the page to try again."
	},
	reload: {
		id: "adminShell.reload",
		message: "Reload"
	}
};
var ADMIN_SHELL_DEFAULTS = {
	[ADMIN_SHELL_MESSAGES.pageTitle.id]: [["siteName"], " Admin"],
	[ADMIN_SHELL_MESSAGES.loading.id]: [
		"Loading ",
		["siteName"],
		"..."
	],
	[ADMIN_SHELL_MESSAGES.loadFailed.id]: [
		"Could not load ",
		["siteName"],
		". Reload the page to try again."
	],
	[ADMIN_SHELL_MESSAGES.reload.id]: ["Reload"]
};
function translateAdminShellStrings(locale, messages, siteName) {
	const brand = siteName?.trim() || "EmDash";
	const catalog = { ...ADMIN_SHELL_DEFAULTS };
	for (const key of Object.keys(ADMIN_SHELL_DEFAULTS)) {
		const entry = messages[key];
		if (entry !== void 0 && entry !== "" && (!Array.isArray(entry) || entry.length > 0)) catalog[key] = entry;
	}
	const i18n = setupI18n({
		locale,
		messages: { [locale]: catalog }
	});
	return {
		pageTitle: i18n._(ADMIN_SHELL_MESSAGES.pageTitle.id, { siteName: brand }),
		loading: i18n._(ADMIN_SHELL_MESSAGES.loading.id, { siteName: brand }),
		loadFailed: i18n._(ADMIN_SHELL_MESSAGES.loadFailed.id, { siteName: brand }),
		reload: i18n._(ADMIN_SHELL_MESSAGES.reload.id)
	};
}
var TOOLBAR_MESSAGES = {
	publish: {
		id: "visualEditing.publish",
		message: "Publish"
	},
	publishing: {
		id: "visualEditing.publishing",
		message: "Publishing…"
	},
	sessionExpired: {
		id: "visualEditing.sessionExpired",
		message: "Editing session expired. Refresh the page to continue."
	},
	refreshPage: {
		id: "visualEditing.refreshPage",
		message: "Refresh page"
	},
	publishFailed: {
		id: "visualEditing.publishFailed",
		message: "Publish failed. Check your permissions and try again."
	},
	editMode: {
		id: "visualEditing.editMode",
		message: "Edit mode"
	},
	openInAdmin: {
		id: "visualEditing.openInAdmin",
		message: "Open in admin"
	},
	hideToolbar: {
		id: "visualEditing.hideToolbar",
		message: "Hide toolbar"
	},
	draft: {
		id: "visualEditing.draft",
		message: "Draft"
	},
	published: {
		id: "visualEditing.published",
		message: "Published"
	},
	unpublishedChanges: {
		id: "visualEditing.unpublishedChanges",
		message: "Unpublished changes"
	},
	unsaved: {
		id: "visualEditing.unsaved",
		message: "Unsaved"
	},
	saving: {
		id: "visualEditing.saving",
		message: "Saving…"
	},
	saved: {
		id: "visualEditing.saved",
		message: "Saved"
	},
	saveFailed: {
		id: "visualEditing.saveFailed",
		message: "Save failed"
	},
	image: {
		id: "visualEditing.image",
		message: "Image"
	},
	noImageSelected: {
		id: "visualEditing.noImageSelected",
		message: "No image selected"
	},
	altText: {
		id: "visualEditing.altText",
		message: "Alt text"
	},
	altTextPlaceholder: {
		id: "visualEditing.altTextPlaceholder",
		message: "Describe the image"
	},
	replaceImage: {
		id: "visualEditing.replaceImage",
		message: "Replace"
	},
	uploadImage: {
		id: "visualEditing.uploadImage",
		message: "Upload"
	},
	removeImage: {
		id: "visualEditing.removeImage",
		message: "Remove"
	},
	mediaLibrary: {
		id: "visualEditing.mediaLibrary",
		message: "Media Library"
	},
	back: {
		id: "visualEditing.back",
		message: "Back"
	},
	loading: {
		id: "visualEditing.loading",
		message: "Loading…"
	},
	noImagesFound: {
		id: "visualEditing.noImagesFound",
		message: "No images found"
	},
	mediaLoadFailed: {
		id: "visualEditing.mediaLoadFailed",
		message: "Failed to load media"
	},
	uploadingFile: {
		id: "visualEditing.uploadingFile",
		message: "Uploading {filename}…"
	},
	commentOnEntry: {
		id: "visualEditing.commentOnEntry",
		message: "Comment on this entry"
	},
	commentOnField: {
		id: "visualEditing.commentOnField",
		message: "Comment on {field}"
	},
	commentsOnEntryCount: {
		id: "visualEditing.commentsOnEntryCount",
		message: "Comments on this entry: {count} open"
	},
	commentsOnFieldCount: {
		id: "visualEditing.commentsOnFieldCount",
		message: "Comments on {field}: {count} open"
	},
	commentsOnEntry: {
		id: "visualEditing.commentsOnEntry",
		message: "Comments on this entry"
	},
	commentsOnField: {
		id: "visualEditing.commentsOnField",
		message: "Comments on {field}"
	},
	noOpenComments: {
		id: "visualEditing.noOpenComments",
		message: "No open comments"
	},
	newComment: {
		id: "visualEditing.newComment",
		message: "Write a comment"
	},
	comment: {
		id: "visualEditing.comment",
		message: "Comment"
	},
	writeReply: {
		id: "visualEditing.writeReply",
		message: "Write a reply"
	},
	reply: {
		id: "visualEditing.reply",
		message: "Reply"
	},
	resolve: {
		id: "visualEditing.resolve",
		message: "Resolve"
	},
	close: {
		id: "visualEditing.close",
		message: "Close"
	},
	commentDeleted: {
		id: "visualEditing.commentDeleted",
		message: "Comment deleted"
	},
	deletedUser: {
		id: "visualEditing.deletedUser",
		message: "Deleted user"
	},
	unknownUser: {
		id: "visualEditing.unknownUser",
		message: "Unknown user"
	},
	unnamedUser: {
		id: "visualEditing.unnamedUser",
		message: "Unnamed user"
	},
	onField: {
		id: "visualEditing.onField",
		message: "On {field}"
	},
	onBlock: {
		id: "visualEditing.onBlock",
		message: "On a block"
	},
	commentsLoadFailed: {
		id: "visualEditing.commentsLoadFailedReload",
		message: "Couldn’t load comments. Reload the page to try again."
	},
	commentActionFailed: {
		id: "visualEditing.commentActionFailed",
		message: "Couldn't save. Try again."
	},
	showMoreReplies: {
		id: "visualEditing.showMoreReplies",
		message: "{count, plural, one {Show # more reply} other {Show # more replies}}"
	},
	commentOnSelection: {
		id: "visualEditing.commentOnSelection",
		message: "Comment on the selection"
	},
	selectionTooLong: {
		id: "visualEditing.selectionTooLong",
		message: "That selection is too long to comment on"
	},
	selectionOneParagraph: {
		id: "visualEditing.selectionOneParagraph",
		message: "Select text within one paragraph to comment on it"
	},
	selectionUnsupported: {
		id: "visualEditing.selectionUnsupported",
		message: "Text here can’t take a comment. Comment on the whole field instead."
	},
	selectionUnkeyed: {
		id: "visualEditing.selectionUnkeyed",
		message: "This block can’t take a comment yet. Save the entry, then try again."
	}
};
function resolveToolbarMessage(messages, descriptor) {
	const translated = descriptor.id ? messages[descriptor.id] : void 0;
	if (typeof translated === "string") return translated;
	if (Array.isArray(translated) && translated.every((token) => typeof token === "string" || token.length === 1)) return translated.map((token) => typeof token === "string" ? token : `{${token[0]}}`).join("");
	return descriptor.message ?? "";
}
var ICU_PLURAL_RE = /^\{\s*\w+\s*,\s*plural\s*,(.*)\}$/s;
var EXACT_COUNT_RE = /^\d+$/;
/** The forms of an ICU plural message whose forms hold only text and `#`. */
function icuCountForms(message) {
	const [, cases = ""] = ICU_PLURAL_RE.exec(message) ?? [];
	const forms = {};
	let at = 0;
	while (cases.slice(at).trim()) {
		const open = cases.indexOf("{", at);
		const close = cases.indexOf("}", open);
		const key = cases.slice(at, open).trim();
		const text = cases.slice(open + 1, close);
		if (open === -1 || close === -1 || !key || text.includes("{")) return {};
		forms[key] = text.replaceAll("#", "{count}");
		at = close + 1;
	}
	return forms;
}
/** The forms of a compiled plural message, or `null` if it has anything the toolbar can't fill in. */
function compiledCountForms(message) {
	if (!Array.isArray(message)) return null;
	const parts = message;
	const at = parts.findIndex((part) => Array.isArray(part) && part[1] === "plural");
	const plural = parts[at];
	if (!Array.isArray(plural) || parts.some((part, index) => index !== at && typeof part !== "string")) return null;
	const before = parts.slice(0, at).join("");
	const after = parts.slice(at + 1).join("");
	const [count, , cases] = plural;
	if (typeof cases !== "object" || cases === null) return null;
	const forms = {};
	for (const [key, tokens] of Object.entries(cases)) {
		if (!Array.isArray(tokens)) continue;
		let text = before;
		for (const token of tokens) if (typeof token === "string") text += token === "#" ? "{count}" : token;
		else if (Array.isArray(token) && token.length === 1 && typeof token[0] === "string") text += token[0] === count ? "{count}" : `{${token[0]}}`;
		else return null;
		forms[EXACT_COUNT_RE.test(key) ? `=${key}` : key] = text + after;
	}
	return forms;
}
function sameForms(a, b) {
	const keys = Object.keys(a);
	return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]);
}
function resolveToolbarCountMessage(messages, descriptor, locale) {
	const source = icuCountForms(descriptor.message ?? "");
	const translated = descriptor.id ? messages[descriptor.id] : void 0;
	const forms = typeof translated === "string" ? icuCountForms(translated) : compiledCountForms(translated);
	if (forms?.other === void 0 || sameForms(forms, source)) return {
		locale: DEFAULT_LOCALE,
		forms: source
	};
	return {
		locale,
		forms
	};
}
function translateVisualEditingToolbarLabels(messages, locale = DEFAULT_LOCALE) {
	return {
		publish: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.publish),
		publishing: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.publishing),
		sessionExpired: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.sessionExpired),
		refreshPage: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.refreshPage),
		publishFailed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.publishFailed),
		editMode: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.editMode),
		openInAdmin: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.openInAdmin),
		hideToolbar: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.hideToolbar),
		draft: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.draft),
		published: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.published),
		unpublishedChanges: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.unpublishedChanges),
		unsaved: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.unsaved),
		saving: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.saving),
		saved: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.saved),
		saveFailed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.saveFailed),
		image: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.image),
		noImageSelected: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.noImageSelected),
		altText: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.altText),
		altTextPlaceholder: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.altTextPlaceholder),
		replaceImage: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.replaceImage),
		uploadImage: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.uploadImage),
		removeImage: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.removeImage),
		mediaLibrary: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.mediaLibrary),
		back: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.back),
		loading: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.loading),
		noImagesFound: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.noImagesFound),
		mediaLoadFailed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.mediaLoadFailed),
		uploadingFile: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.uploadingFile),
		commentOnEntry: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentOnEntry),
		commentOnField: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentOnField),
		commentsOnEntryCount: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentsOnEntryCount),
		commentsOnFieldCount: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentsOnFieldCount),
		commentsOnEntry: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentsOnEntry),
		commentsOnField: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentsOnField),
		noOpenComments: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.noOpenComments),
		newComment: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.newComment),
		comment: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.comment),
		writeReply: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.writeReply),
		reply: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.reply),
		resolve: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.resolve),
		close: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.close),
		commentDeleted: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentDeleted),
		deletedUser: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.deletedUser),
		unknownUser: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.unknownUser),
		unnamedUser: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.unnamedUser),
		onField: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.onField),
		onBlock: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.onBlock),
		commentsLoadFailed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentsLoadFailed),
		commentActionFailed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentActionFailed),
		showMoreReplies: resolveToolbarCountMessage(messages, TOOLBAR_MESSAGES.showMoreReplies, locale),
		commentOnSelection: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.commentOnSelection),
		selectionTooLong: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.selectionTooLong),
		selectionOneParagraph: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.selectionOneParagraph),
		selectionUnsupported: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.selectionUnsupported),
		selectionUnkeyed: resolveToolbarMessage(messages, TOOLBAR_MESSAGES.selectionUnkeyed)
	};
}
async function loadVisualEditingToolbarLabels(request) {
	const locale = resolveLocale(request);
	return translateVisualEditingToolbarLabels(await loadServerMessages(locale), locale);
}
export { translateAdminShellStrings as n, translateVisualEditingToolbarLabels as r, loadVisualEditingToolbarLabels as t };
