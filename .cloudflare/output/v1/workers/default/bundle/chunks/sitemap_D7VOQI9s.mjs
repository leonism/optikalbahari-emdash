globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getEmDashCollection } from "./query_10-vWKdV.mjs";
// src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var SITE = "https://v2.optikalbahari.com".replace(/\/$/, "");
function esc(s) {
	return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var GET = async () => {
	const [posts, pages] = await Promise.all([getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 500
	}), getEmDashCollection("pages", { limit: 500 })]);
	const urls = [{ loc: `${SITE}/` }, { loc: `${SITE}/posts/` }];
	for (const e of pages.entries) {
		const slug = e.id;
		if (!slug) continue;
		urls.push({
			loc: `${SITE}/${slug}/`,
			lastmod: e.data.updatedAt?.toISOString?.()
		});
	}
	for (const e of posts.entries) {
		const slug = e.id;
		if (!slug) continue;
		urls.push({
			loc: `${SITE}/${slug}/`,
			lastmod: e.data.updatedAt?.toISOString?.()
		});
	}
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`;
	return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
export { page };
