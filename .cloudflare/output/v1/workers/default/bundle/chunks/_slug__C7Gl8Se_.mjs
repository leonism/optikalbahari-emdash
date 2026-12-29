globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as getEmDashEntry } from "./query_10-vWKdV.mjs";
import { t as decodeSlug } from "./slugify-Dtb-uML2_Bj89SNJD.mjs";
// src/pages/[slug]/index.md.ts
var index_md_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
function ptToMd(blocks = []) {
	const out = [];
	for (const b of blocks) if (b?._type === "block") {
		const text = (b.children || []).map((c) => c.text || "").join("");
		if (!text.trim()) continue;
		if (b.style === "h2") out.push(`## ${text}`);
		else if (b.style === "h3") out.push(`### ${text}`);
		else if (b.style === "h4") out.push(`#### ${text}`);
		else if (b.style === "blockquote") out.push(`> ${text}`);
		else out.push(text);
	} else if (b?._type === "image") {
		const alt = b.alt || "";
		const src = b.src || (b.id ? `/_emdash/api/media/file/${b.id}` : "");
		if (src) out.push(`![${alt}](${src})`);
	}
	return out.join("\n\n");
}
var GET = async ({ params }) => {
	const slug = decodeSlug(params.slug);
	if (!slug) return new Response("Not found", { status: 404 });
	let entry = null;
	let r = await getEmDashEntry("pages", slug);
	entry = r.entry;
	if (!entry) {
		r = await getEmDashEntry("posts", slug);
		entry = r.entry;
	}
	if (!entry) return new Response("Not found", { status: 404 });
	const d = entry.data || {};
	const fm = [
		"---",
		`title: ${JSON.stringify(d.title || "")}`,
		d.description || d.seo_description ? `description: ${JSON.stringify(d.seo_description || d.description || "")}` : null,
		d.subtitle ? `subtitle: ${JSON.stringify(d.subtitle)}` : null,
		d.lang ? `lang: ${JSON.stringify(d.lang)}` : null,
		`url: ${"https://v2.optikalbahari.com".replace(/\/$/, "")}/${slug}/`,
		"---"
	].filter(Boolean).join("\n");
	const body = ptToMd(d.content || []);
	return new Response(`${fm}\n\n# ${d.title || ""}\n\n${body}\n`, { headers: {
		"Content-Type": "text/markdown; charset=utf-8",
		"X-Markdown-Tokens": "true",
		"Vary": "Accept"
	} });
};
// \0virtual:astro:page:src/pages/[slug]/index.md@_@ts
var page = () => index_md_exports;
export { page };
