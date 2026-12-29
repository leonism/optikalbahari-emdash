globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate, x as unescapeHTML, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { r as search } from "./search-DBez97OE_CGdNToJO.mjs";
import { t as SearchUnavailableError } from "./errors-C2d2Q963_BrWrb0in.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
// src/pages/search.astro
var search_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Search,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Search = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Search;
	const query = Astro.url.searchParams.get("q")?.trim() || "";
	let searchResponse = { items: [] };
	let searchUnavailable = false;
	if (query) try {
		searchResponse = await search(query, {
			collections: ["posts"],
			limit: 30
		});
	} catch (error) {
		if (!(error instanceof SearchUnavailableError)) throw error;
		searchUnavailable = true;
	}
	const { items: results, nextCursor } = searchResponse;
	function escapeHtml(text) {
		return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
	}
	const rows = results.map((result) => {
		const title = result.title ?? "Untitled";
		const snippetIsTitle = result.snippet?.replaceAll("<mark>", "").replaceAll("</mark>", "") === escapeHtml(title);
		return {
			path: `/${result.slug ?? result.id}/`,
			title,
			titleHtml: snippetIsTitle ? result.snippet : void 0,
			snippet: snippetIsTitle ? void 0 : result.snippet
		};
	});
	const countLabel = nextCursor ? `Top ${rows.length} results` : `${rows.length} ${rows.length === 1 ? "result" : "results"}`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": query ? `Search: ${query}` : "Search",
		"description": "Search blog posts",
		"mastheadTitle": "Cari",
		"mastheadSubtitle": "Cari artikel, produk, dan informasi lainnya"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"><div class="row"><div class="col-lg-10 col-md-10 mx-auto"> <div class="card shadow p-4 mb-4 rounded"><div class="card-body"> <form method="get" action="/search" role="search" aria-label="Posts"> <label for="search-query" class="sr-only">Search posts</label> <div class="d-flex gap-2"> <input id="search-query" class="form-control" type="search" name="q"${addAttribute(query, "value")} placeholder="Cari artikel..."${addAttribute(!query, "autofocus")}> <button type="submit" class="btn btn-primary rounded-pill text-white">Cari</button> </div> </form> ${!query && renderTemplate`<p class="card-text mt-3">Cari judul dan isi artikel. Atau <a href="/posts/">lihat semua artikel</a>.</p>`} </div></div> ${query && (searchUnavailable ? renderTemplate`<div class="card shadow p-4 mb-5 rounded"><div class="card-body"><p class="card-text">Pencarian sedang tidak tersedia. Coba lagi nanti.</p></div></div>` : rows.length > 0 ? renderTemplate`<div class="card shadow p-4 mb-5 rounded"><div class="card-body"> <p class="card-text"><strong>${countLabel}</strong> untuk “${query}”</p> <div class="list-group list-group-flush"> ${rows.map((r) => renderTemplate`<a class="list-group-item list-group-item-action"${addAttribute(r.path, "href")}> <h3 class="h5 mb-1">${unescapeHTML(r.titleHtml || escapeHtml(r.title))}</h3> ${r.snippet && renderTemplate`<p class="mb-0 text-muted">${unescapeHTML(r.snippet)}</p>`} </a>`)} </div> </div></div>` : renderTemplate`<div class="card shadow p-4 mb-5 rounded"><div class="card-body"><p class="card-text">Tidak ada hasil untuk “${query}”.</p></div></div>`)} </div></div></div> ` })}`;
}, "/src/pages/search.astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/search.astro";
var $$url = "/search";
// \0virtual:astro:page:src/pages/search@_@astro
var page = () => search_exports;
export { page };
