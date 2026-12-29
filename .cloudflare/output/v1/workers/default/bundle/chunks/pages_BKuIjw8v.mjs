globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { n as getSiteSettings } from "./settings_DgZQMRUJ.mjs";
import { t as resolveBlogSiteIdentity } from "./site-identity_CJQgmOaJ.mjs";
import { t as SITE } from "./seo_B-27a50y.mjs";
// src/pages/index.md.ts
var index_md_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var services = [
	["Periksa Mata Gratis", "/periksa-mata-gratis/"],
	["Kacamata Cicilan", "/kacamata-cicilan/"],
	["Koleksi Frame dan Lensa", "/kacamata-murah/"],
	["Lokasi Optikal Bahari", "/lokasi/"]
];
var GET = async () => {
	let settings;
	try {
		settings = await getSiteSettings();
	} catch (error) {
		console.error("[index.md] site settings lookup failed", error);
	}
	const identity = resolveBlogSiteIdentity(settings);
	const title = identity.siteTitle || SITE.name;
	const description = identity.siteTagline || "Optikal Bahari menyediakan pemeriksaan mata gratis, kacamata cicilan 0%, serta pilihan frame dan lensa di Kemayoran, Jakarta Pusat.";
	const serviceLinks = services.map(([label, href]) => "- [" + label + "](" + "https://v2.optikalbahari.com".replace(/\/$/, "") + href + ")").join("\n");
	const markdown = [
		"---",
		"title: " + JSON.stringify(title),
		"description: " + JSON.stringify(description),
		"lang: id-ID",
		"url: " + "https://v2.optikalbahari.com".replace(/\/$/, "") + "/",
		"---",
		"",
		"# " + title,
		"",
		description,
		"",
		"## Layanan",
		"",
		serviceLinks,
		"",
		"## Informasi lokasi",
		"",
		"Jl. Bend. Jago No.447, Kemayoran, Jakarta Pusat.",
		"Telepon/WhatsApp: +62 819-3223-5445.",
		"Jam operasional: setiap hari, 09.00–21.00 WIB.",
		"",
		"Website: " + "https://v2.optikalbahari.com".replace(/\/$/, "") + "/",
		""
	].join("\n");
	return new Response(markdown, { headers: {
		"Content-Type": "text/markdown; charset=utf-8",
		"X-Markdown-Tokens": "true",
		"Vary": "Accept"
	} });
};
// \0virtual:astro:page:src/pages/index.md@_@ts
var page = () => index_md_exports;
export { page };
