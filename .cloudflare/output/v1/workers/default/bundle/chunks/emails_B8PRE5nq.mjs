globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as resolveLocale, r as matchLocale } from "./config_BqPv5fCy.mjs";
import { n as loadServerMessages, t as setupI18n } from "./dist_BRBvHOcm.mjs";
// node_modules/emdash/dist/email-locale-Dmv1xlNE.mjs
/**
* Resolve the locale for outbound system emails (invite, magic link,
* recovery). Only resolves the locale string: callers pass in the
* `emdash:locale` option value (batched with their other options
* reads) and use the returned locale to load localized copy from the
* admin catalogs.
*
* Priority: the site-wide `emdash:locale` option (explicit site
* language) -> the requesting user's admin locale (cookie /
* Accept-Language, i.e. the language the inviter works in) -> English.
*/
function resolveEmailLocale(siteLocale, request) {
	if (typeof siteLocale === "string" && siteLocale) {
		const matched = matchLocale(siteLocale);
		if (matched) return matched;
	}
	return resolveLocale(request);
}
// node_modules/@emdash-cms/admin/dist/locales/emails.js
/**
* Localized copy for system emails (invite, magic link / recovery, domain move).
*
* The email builders live in `@emdash-cms/auth`, which has no i18n
* machinery — they take final display strings and fall back to English.
* This module resolves those strings from the admin's Lingui catalogs
* so the emails follow the site locale like the rest of the admin. It
* is server-side only (called from EmDash core API routes).
*
* The return shapes mirror `InviteEmailStrings` / `MagicLinkEmailStrings`
* in `@emdash-cms/auth` structurally; the types are duplicated here so
* the admin package doesn't need a dependency on the auth package.
*/
var INVITE = {
	subject: {
		id: "+TdjxB",
		message: "You've been invited to {siteName}"
	},
	textIntro: {
		id: "Zn6MK5",
		message: "You've been invited to join {siteName}."
	},
	textLinkInstruction: {
		id: "zZdNdu",
		message: "Click this link to create your account:"
	},
	htmlInstruction: {
		id: "+JzqYq",
		message: "Click the button below to create your account:"
	},
	buttonLabel: {
		id: "Y3SBaw",
		message: "Accept Invite"
	},
	expiryNote: {
		id: "JXIruj",
		message: "This link expires in 7 days."
	}
};
var MAGIC_LINK = {
	subject: {
		id: "oMUUWP",
		message: "Sign in to {siteName}"
	},
	textLinkInstruction: {
		id: "+Z5TTh",
		message: "Click this link to sign in to {siteName}:"
	},
	htmlInstruction: {
		id: "hRwNme",
		message: "Click the button below to sign in:"
	},
	buttonLabel: {
		id: "5lWFkC",
		message: "Sign in"
	},
	expiryNote: {
		id: "lLhYZw",
		message: "This link expires in 15 minutes."
	},
	ignoreNote: {
		id: "rLxH/7",
		message: "If you didn't request this, you can safely ignore this email."
	}
};
var DOMAIN_MOVE = {
	subject: {
		id: "WofJni",
		message: "{siteName} has moved to {siteHost}"
	},
	intro: {
		id: "IInVIL",
		message: "{siteName} is now at {siteHost}. Sign in there from now on."
	},
	instruction: {
		id: "fi++Jz",
		message: "Open the sign-in page at the new address:"
	},
	buttonLabel: {
		id: "K4sp1K",
		message: "Go to sign-in"
	},
	passkeyNote: {
		id: "mbwlvg",
		message: "Passkeys from the old address don't work there. Sign in with an email link, then add a passkey in Security settings."
	}
};
/**
* Build a standalone i18n instance for one resolution. The shared `i18n`
* singleton holds the admin SPA's active locale; activating a different
* locale on it server-side would race with the UI.
*/
async function i18nFor(locale) {
	const messages = await loadServerMessages(locale);
	return setupI18n({
		locale,
		messages: { [locale]: messages }
	});
}
function resolver(i18n, values) {
	return (descriptor) => i18n._(descriptor.id, values, { message: descriptor.message });
}
/** Localized copy for the invite email, in the given locale. */
async function getInviteEmailStrings(locale, siteName) {
	const resolve = resolver(await i18nFor(locale), { siteName });
	return {
		subject: resolve(INVITE.subject),
		textIntro: resolve(INVITE.textIntro),
		textLinkInstruction: resolve(INVITE.textLinkInstruction),
		htmlInstruction: resolve(INVITE.htmlInstruction),
		buttonLabel: resolve(INVITE.buttonLabel),
		expiryNote: resolve(INVITE.expiryNote)
	};
}
/** Localized copy for the sign-in (magic link / recovery) email. */
async function getMagicLinkEmailStrings(locale, siteName) {
	const resolve = resolver(await i18nFor(locale), { siteName });
	return {
		subject: resolve(MAGIC_LINK.subject),
		textLinkInstruction: resolve(MAGIC_LINK.textLinkInstruction),
		htmlInstruction: resolve(MAGIC_LINK.htmlInstruction),
		buttonLabel: resolve(MAGIC_LINK.buttonLabel),
		expiryNote: resolve(MAGIC_LINK.expiryNote),
		ignoreNote: resolve(MAGIC_LINK.ignoreNote)
	};
}
/** Localized copy for the email announcing a move to `siteHost`. */
async function getDomainMoveEmailStrings(locale, siteName, siteHost) {
	const resolve = resolver(await i18nFor(locale), {
		siteName,
		siteHost
	});
	return {
		subject: resolve(DOMAIN_MOVE.subject),
		intro: resolve(DOMAIN_MOVE.intro),
		instruction: resolve(DOMAIN_MOVE.instruction),
		buttonLabel: resolve(DOMAIN_MOVE.buttonLabel),
		passkeyNote: resolve(DOMAIN_MOVE.passkeyNote)
	};
}
export { resolveEmailLocale as i, getInviteEmailStrings as n, getMagicLinkEmailStrings as r, getDomainMoveEmailStrings as t };
