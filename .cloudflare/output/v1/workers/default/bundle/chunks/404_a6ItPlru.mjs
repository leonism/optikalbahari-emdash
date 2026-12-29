globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
import { l as legacyTitle, n as absoluteUrl, o as legacyNotFoundSchemas } from "./seo_B-27a50y.mjs";
// src/pages/404.html.astro
var _404_html_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$404 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$404;
	if (Astro.url.pathname === "/404.html") Astro.response.status = 200;
	const { ogTitle, fullTitle } = legacyTitle("404 -- Halaman yang anda cari tidak ditemukan.");
	const description = "Pencarian anda terhenti disini, balik lagi ke halaman utama di Optikal Bahari";
	const canonical = absoluteUrl("/404.html");
	const ld = legacyNotFoundSchemas({
		title: ogTitle,
		description,
		canonical
	});
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": fullTitle,
		"pageTitle": ogTitle,
		"description": description,
		"ogDescription": description,
		"twitterDescription": description,
		"canonical": canonical,
		"image": null,
		"imageAlt": "",
		"jsonLd": ld,
		"mastheadTitle": "404",
		"mastheadSubtitle": "Pencarian anda terhenti disini, balik lagi ke halaman utama di Optikal Bahari"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"><div class="row"><div class="col-lg-10 col-md-10 mx-auto"> <div class="card shadow p-4 mb-5 rounded"><div class="card-body text-center"> <p class="card-text">Halaman tidak ditemukan.</p> <div class="d-flex justify-content-center gap-3 flex-wrap mt-3"> <a class="btn btn-primary rounded-pill text-white m-1" href="/">Beranda</a> <a class="btn btn-primary rounded-pill text-white m-1" href="/periksa-mata-gratis/">Periksa Mata Gratis</a> <a class="btn btn-primary rounded-pill text-white m-1" href="/kontak/">Kontak</a> </div> </div></div> </div></div></div> ` })}`;
}, "/src/pages/404.html.astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/404.html.astro";
var $$url = "/404.html";
// \0virtual:astro:page:src/pages/404.html@_@astro
var page = () => _404_html_exports;
export { page };
