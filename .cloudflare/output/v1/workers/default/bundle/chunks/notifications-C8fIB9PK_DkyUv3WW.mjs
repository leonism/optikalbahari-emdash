globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as after } from "./after-C3fg9Hyh_DqZAfp96.mjs";
import { t as ContentRepository } from "./content-CncwGA63_Cy75Sqf_.mjs";
import { n as RevisionRepository } from "./revision-CK-9ueq5_R3z8PH_O.mjs";
import { t as EditorialThreadRepository } from "./editorial-threads-BUV34fhI_BK6EpVyT.mjs";
import { n as getSiteBaseUrl } from "./site-url-enes-MbI_DbW4-zar.mjs";
import { i as withQuery, t as apiPath } from "./api-path_t4TRpQls.mjs";
import { t as escapeHtml } from "./escape-Dqc0-mV6_Cd89lsNg.mjs";
import { t as overlayDraft } from "./content-save-D5iQwAk6_DQUSLHbF.mjs";
import { f as renderMentions, n as findEditorialUsers, t as extractMentions } from "./editorial-comments-DEUvVi3k_Bd2dL8As.mjs";
// node_modules/emdash/dist/notifications-C8fIB9PK.mjs
var NOTIFICATION_SOURCE = "emdash-editorial";
var MAX_EXCERPT_LENGTH = 500;
var CRLF_RE = /[\r\n]+/g;
/** Cuts `text` to `max` characters, counting code points so a pair is never split. */
function shorten(text, max) {
	let count = 0;
	let end = 0;
	for (const character of text) {
		if (count === max) return `${text.slice(0, end)}…`;
		count += 1;
		end += character.length;
	}
	return text;
}
function buildEditorialNotificationEmail(data) {
	const subject = (data.mentioned ? `${data.authorName} mentioned you on "${data.entryTitle}"` : `${data.authorName} commented on "${data.entryTitle}"`).replace(CRLF_RE, " ");
	const excerpt = shorten(data.excerpt, MAX_EXCERPT_LENGTH);
	const action = data.mentioned ? "mentioned you in a comment on" : "commented on";
	const text = [
		`${data.authorName} ${action} "${data.entryTitle}":`,
		"",
		excerpt,
		"",
		`View the thread: ${data.link}`
	].join("\n");
	const html = [
		`<p><strong>${escapeHtml(data.authorName)}</strong> ${action} &ldquo;${escapeHtml(data.entryTitle)}&rdquo;:</p>`,
		`<blockquote style="border-left:3px solid #ccc;padding-left:12px;margin:12px 0;color:#555;white-space:pre-wrap">${escapeHtml(excerpt)}</blockquote>`,
		`<p><a href="${escapeHtml(data.link)}">View the thread</a></p>`
	].join("\n");
	return {
		to: data.to,
		subject,
		text,
		html
	};
}
async function entryTitle(db, collection, entryId) {
	const collectionRow = await db.selectFrom("_emdash_collections").select(["title_field", "label_singular"]).where("slug", "=", collection).executeTakeFirst();
	const item = await new ContentRepository(db).findByIdOrSlugIncludingTrashed(collection, entryId);
	const draft = item?.draftRevisionId ? await new RevisionRepository(db).findById(item.draftRevisionId) : null;
	const { data, slug } = item ? overlayDraft(item, draft?.data) : {
		data: {},
		slug: null
	};
	for (const key of [
		collectionRow?.title_field,
		"title",
		"name"
	]) {
		const value = key ? data[key] : void 0;
		if (typeof value === "string" && value.trim()) return value.trim();
	}
	return slug || `${collectionRow?.label_singular ?? collection} entry`;
}
/**
* Emails the people a new comment concerns: users it mentions and earlier
* participants in its thread, except its author and anyone who can no longer
* comment. For an edit, only the users it newly mentions. Returns the number
* of emails sent.
*/
async function sendEditorialCommentNotifications(db, email, input) {
	if (!email.isAvailable()) return 0;
	const thread = await new EditorialThreadRepository(db).getThread(input.threadId);
	const comment = thread?.comments.find((candidate) => candidate.id === input.commentId);
	if (!thread || !comment?.author || comment.deletedAt !== null) return 0;
	const authorId = comment.author.id;
	const mentioned = new Set(extractMentions(comment.body));
	let recipientIds;
	if (input.addedMentions) recipientIds = new Set(input.addedMentions.filter((id) => mentioned.has(id)));
	else {
		recipientIds = new Set(mentioned);
		if (thread.createdBy) recipientIds.add(thread.createdBy);
		for (const earlier of thread.comments) {
			if (earlier.id === comment.id) break;
			if (earlier.author && earlier.deletedAt === null) recipientIds.add(earlier.author.id);
		}
	}
	recipientIds.delete(authorId);
	if (recipientIds.size === 0) return 0;
	const users = await findEditorialUsers(db, [
		...recipientIds,
		...mentioned,
		authorId
	]);
	const recipients = [];
	for (const id of recipientIds) {
		const user = users.get(id);
		if (user?.canComment && user.emailVerified && user.email) recipients.push(user);
	}
	if (recipients.length === 0) return 0;
	const names = /* @__PURE__ */ new Map();
	for (const user of users.values()) names.set(user.id, user.name?.trim() || "a teammate");
	const authorName = names.get(authorId) ?? "Someone";
	const title = await entryTitle(db, thread.collection, thread.entryId);
	const link = `${input.adminBaseUrl}${String(withQuery(apiPath`/admin/content/${thread.collection}/${thread.entryId}`, { thread: thread.id }))}`;
	const excerpt = renderMentions(comment.body, names);
	let sent = 0;
	for (const user of recipients) try {
		await email.send(buildEditorialNotificationEmail({
			to: user.email,
			authorName,
			mentioned: mentioned.has(user.id),
			entryTitle: title,
			excerpt,
			link
		}), NOTIFICATION_SOURCE);
		sent += 1;
	} catch (error) {
		console.error("[editorial] notification email failed:", error);
	}
	return sent;
}
/** Sends a new comment's notifications after the response, when the site can send email. */
function queueEditorialCommentNotifications(context, created) {
	const { db, email, request, config } = context;
	if (!email?.isAvailable()) return;
	after(async () => {
		try {
			const adminBaseUrl = await getSiteBaseUrl(db, request, config);
			await sendEditorialCommentNotifications(db, email, {
				...created,
				adminBaseUrl
			});
		} catch (error) {
			console.error("[editorial] notifications failed:", error);
		}
	});
}
export { queueEditorialCommentNotifications as t };
