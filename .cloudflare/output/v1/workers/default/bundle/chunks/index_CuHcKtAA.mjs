globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { a as getTaxonomyTermsWithCacheHint } from "./taxonomies_DyJ0FTeZ.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
// src/pages/category/index.astro
var category_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const termsResult = await getTaxonomyTermsWithCacheHint("category", { includeCounts: true });
	if (Astro.cache?.enabled) Astro.cache.set(termsResult.cacheHint);
	const terms = termsResult.data ?? [];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Kategori",
		"description": "Kategori artikel Optikal Bahari",
		"mastheadTitle": "Kategori",
		"mastheadSubtitle": "Kategori artikel Optikal Bahari"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"><div class="row"><div class="col-lg-10 col-md-10 mx-auto"> <div class="card shadow p-4 mb-5 rounded"><div class="card-body"> ${terms.length === 0 ? renderTemplate`<p class="card-text">Belum ada kategori.</p>` : renderTemplate`<ul class="list-group list-group-flush"> ${terms.map((t) => renderTemplate`<li class="list-group-item d-flex justify-content-between align-items-center"> <a${addAttribute(`/category/${t.slug}/`, "href")}>${t.label}</a> ${typeof t.count === "number" && renderTemplate`<span class="badge badge-pill badge-primary">${t.count}</span>`} </li>`)} </ul>`} </div></div> </div></div></div> ` })}`;
}, "/src/pages/category/index.astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/category/index.astro";
var $$url = "/category";
// \0virtual:astro:page:src/pages/category/index@_@astro
var page = () => category_exports;
export { page };
