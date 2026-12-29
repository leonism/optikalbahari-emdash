globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getEmDashCollection } from "./query_10-vWKdV.mjs";
// src/pages/sitemap-images.xml.ts
var sitemap_images_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var SITE = "https://v2.optikalbahari.com".replace(/\/$/, "");
function esc(s) {
	return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function imgUrl(img) {
	if (!img) return void 0;
	if (typeof img === "string") return img;
	if (img.src) return img.src;
}
var GET = async () => {
	const [posts, pages] = await Promise.all([getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 500
	}), getEmDashCollection("pages", { limit: 500 })]);
	const entries = [...pages.entries.map((e) => ({
		e,
		kind: "pages"
	})), ...posts.entries.map((e) => ({
		e,
		kind: "posts"
	}))];
	const items = [];
	for (const { e } of entries) {
		const slug = e.id;
		if (!slug) continue;
		const loc = `${SITE}/${slug}/`;
		const images = [];
		const featured = imgUrl(e.data?.featured_image);
		if (featured) images.push(featured);
		for (const b of e.data?.content || []) if (b?._type === "image") {
			const u = imgUrl(b);
			if (u) images.push(u);
		}
		const uniq = [...new Set(images)].filter(Boolean);
		if (uniq.length === 0) continue;
		items.push(`  <url><loc>${esc(loc)}</loc>${uniq.map((u) => `<image:image><image:loc>${esc(u)}</image:loc></image:image>`).join("")}</url>`);
	}
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${items.join("\n")}\n</urlset>\n`;
	return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/sitemap-images.xml@_@ts
var page = () => sitemap_images_xml_exports;
export { page };
