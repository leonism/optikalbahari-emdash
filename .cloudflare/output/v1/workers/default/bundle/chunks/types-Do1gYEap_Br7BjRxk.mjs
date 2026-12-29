globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/types-Do1gYEap.mjs
/** The room's ID on Node.js: `{collection}:{entry ID}`. Collection slugs can't contain `:`. */
function roomId(entry) {
	return `${entry.collection}:${entry.id}`;
}
var ROOM_PATH = /\/_emdash\/api\/content\/([^/]+)\/([^/]+)\/room$/;
/**
* The room ID a room upgrade path is for, `/_emdash/api/content/{collection}/{id}/room` under any
* base path, or null when it isn't one.
*/
function roomIdFromPath(pathname) {
	const match = ROOM_PATH.exec(pathname);
	if (!match) return null;
	try {
		return roomId({
			collection: decodeURIComponent(match[1] ?? ""),
			id: decodeURIComponent(match[2] ?? "")
		});
	} catch {
		return null;
	}
}
/** The entry a room ID names, or null when it isn't one. */
function parseRoomId(id) {
	const colon = id.indexOf(":");
	if (colon <= 0 || colon === id.length - 1) return null;
	return {
		collection: id.slice(0, colon),
		id: id.slice(colon + 1)
	};
}
var ROOM_TOKEN_LENGTH = Math.ceil(128 / 3);
var BASE64URL = /^[\w-]*$/;
/** Whether a string has the shape of a token a room issues. */
function isRoomToken(token) {
	return token.length === ROOM_TOKEN_LENGTH && BASE64URL.test(token);
}
/** An operation's save failed. `reason` and `code` are the site's, `INVALID_CONTENT` or `UNLOADED`. */
var RoomSaveError = class extends Error {
	reason;
	code;
	constructor(reason, code, message) {
		super(message);
		this.name = "RoomSaveError";
		this.reason = reason;
		this.code = code;
	}
};
export { roomIdFromPath as a, roomId as i, isRoomToken as n, parseRoomId as r, RoomSaveError as t };
