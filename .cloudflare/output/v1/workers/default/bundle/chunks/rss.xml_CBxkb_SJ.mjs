globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getEmDashCollection } from "./query_10-vWKdV.mjs";
import { n as getSiteSettings } from "./settings_DgZQMRUJ.mjs";
import { n as getSiteLocale } from "./locale_ClBhJEP9.mjs";
import { t as resolveBlogSiteIdentity } from "./site-identity_CJQgmOaJ.mjs";
// src/pages/rss.xml.ts
var rss_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ site, url }) => {
	const siteUrl = site ?? new URL(url.origin);
	let settings = void 0;
	try {
		settings = await getSiteSettings();
	} catch (e) {
		console.error("[rss] getSiteSettings failed", e);
	}
	const { siteTitle, siteTagline } = resolveBlogSiteIdentity(settings);
	const { entries: posts } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 20
	});
	const items = posts.map((post) => {
		if (!post.data.publishedAt) return null;
		const pubDate = post.data.publishedAt.toUTCString();
		const postUrl = new URL(`/${post.id}/`, siteUrl).href;
		return `    <item>
      <title>${escapeXml(post.data.title || "Untitled")}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.data.excerpt || "")}</description>
    </item>`;
	}).filter(Boolean).join("\n");
	const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <description>${escapeXml(siteTagline)}</description>
	<link>${siteUrl.href}</link>
	<atom:link href="${new URL("/rss.xml", siteUrl).href}" rel="self" type="application/rss+xml"/>
    <language>${getSiteLocale() ?? "en-us"}</language>
    <lastBuildDate>${(/* @__PURE__ */ new Date()).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;
	return new Response(rss, { headers: {
		"Content-Type": "application/rss+xml; charset=utf-8",
		"Cache-Control": "public, max-age=3600"
	} });
};
var XML_ESCAPE_PATTERNS = [
	[/&/g, "&amp;"],
	[/</g, "&lt;"],
	[/>/g, "&gt;"],
	[/"/g, "&quot;"],
	[/'/g, "&apos;"]
];
function escapeXml(str) {
	let result = str;
	for (const [pattern, replacement] of XML_ESCAPE_PATTERNS) result = result.replace(pattern, replacement);
	return result;
}
export { rss_xml_exports as n, GET as t };
