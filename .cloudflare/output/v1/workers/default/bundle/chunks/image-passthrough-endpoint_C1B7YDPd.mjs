globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as imageConfig } from "./_astro_assets_BRMV-Eae.mjs";
import { c as isRemotePath } from "./path_DalsKbQd.mjs";
import { t as isRemoteAllowed } from "./remote_Bki6EQbR.mjs";
import { env } from "cloudflare:workers";
import { r as fetchWithRedirects } from "./assets_ia9WgAgL.mjs";
// node_modules/@astrojs/cloudflare/dist/utils/etag.js
/** If-None-Match uses weak comparison for GET/HEAD (RFC 9110, section 13.1.2). */
function matchesIfNoneMatch(value, etag) {
	if (value === null) return false;
	if (value.trim() === "*") return true;
	if (!etag) return false;
	const current = etag.replace(/^W\//, "");
	const tag = /(?:W\/)?"[\x21\x23-\x7e\x80-\xff]*"/y;
	let position = 0;
	let matches = false;
	while (position < value.length) {
		while (position < value.length && /[\t ,]/.test(value[position])) position++;
		if (position === value.length) break;
		tag.lastIndex = position;
		const match = tag.exec(value);
		if (!match) return false;
		matches ||= match[0].replace(/^W\//, "") === current;
		position = tag.lastIndex;
		while (position < value.length && /[\t ]/.test(value[position])) position++;
		if (position < value.length && value[position++] !== ",") return false;
	}
	return matches;
}
// node_modules/@astrojs/cloudflare/dist/entrypoints/image-passthrough-endpoint.js
var image_passthrough_endpoint_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ request }) => {
	try {
		const url = new URL(request.url);
		const href = url.searchParams.get("href");
		if (!href) return new Response("Bad Request", { status: 400 });
		const isRemote = isRemotePath(href);
		let response;
		if (isRemote) {
			if (!isRemoteAllowed(href, imageConfig)) return new Response("Forbidden", { status: 403 });
			response = await fetchWithRedirects({
				url: href,
				imageConfig
			});
		} else {
			const sourceUrl = new URL(href, url.origin);
			if (sourceUrl.origin !== url.origin) return new Response("Forbidden", { status: 403 });
			response = await env.ASSETS.fetch(sourceUrl);
		}
		if (response.status >= 300 && response.status < 400) return new Response("Not Found", { status: 404 });
		if (!response.ok) return new Response("Not Found", { status: 404 });
		const contentType = response.headers.get("Content-Type") ?? "";
		if (!contentType.startsWith("image/")) return new Response("Forbidden", { status: 403 });
		const headers = new Headers();
		headers.set("Content-Type", contentType);
		headers.set("Cache-Control", "public, max-age=31536000");
		headers.set("Date", (/* @__PURE__ */ new Date()).toUTCString());
		const etag = response.headers.get("ETag");
		if (etag) headers.set("ETag", etag);
		if (matchesIfNoneMatch(request.headers.get("If-None-Match"), etag)) {
			await response.body?.cancel();
			return new Response(null, {
				status: 304,
				headers
			});
		}
		return new Response(response.body, {
			status: 200,
			headers
		});
	} catch (_err) {
		return new Response("Internal Server Error", { status: 500 });
	}
};
// \0virtual:astro:page:node_modules/@astrojs/cloudflare/dist/entrypoints/image-passthrough-endpoint@_@js
var page = () => image_passthrough_endpoint_exports;
export { page };
