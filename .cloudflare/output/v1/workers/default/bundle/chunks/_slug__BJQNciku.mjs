globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { a as Fragment, i as renderComponent, m as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { a as getTaxonomyTermsWithCacheHint, o as getTermsForEntries } from "./taxonomies_DyJ0FTeZ.mjs";
import { r as getEmDashCollection } from "./query_10-vWKdV.mjs";
import { t as decodeSlug } from "./slugify-Dtb-uML2_Bj89SNJD.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
// src/components/Pagination.astro
createAstro("https://astro.build");
var $$Pagination = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Pagination;
	const { basePath, cursor, nextCursor, nextUrl } = Astro.props;
	const next = nextUrl ?? (nextCursor ? `${basePath}${basePath.includes("?") ? "&" : "?"}cursor=${encodeURIComponent(nextCursor)}` : void 0);
	return renderTemplate`${(cursor || next) && renderTemplate`${maybeRenderHead($$result)}<nav class="pagination-root" aria-label="Pagination"> <ul class="pagination-content"> <li> ${cursor ? renderTemplate`<a${addAttribute(basePath, "href")} class="pagination-link pagination-prev" aria-label="Ke halaman pertama"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg><span>Halaman pertama</span></a>` : renderTemplate`<span class="pagination-link pagination-prev is-disabled" aria-disabled="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg><span>Halaman pertama</span></span>`} </li> <li> ${next ? renderTemplate`<a${addAttribute(next, "href")} class="pagination-link pagination-next" aria-label="Posting lebih lama"><span>Lebih lama</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></a>` : renderTemplate`<span class="pagination-link pagination-next is-disabled" aria-disabled="true"><span>Lebih lama</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></span>`} </li> </ul> </nav>`}`;
}, "/src/components/Pagination.astro", void 0);
// src/pages/tag/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = decodeSlug(Astro.params.slug);
	const termsResult = await getTaxonomyTermsWithCacheHint("tag", { includeCounts: false });
	const term = slug ? termsResult.data.find((item) => item.slug === slug) : null;
	if (!term) return Astro.rewrite("/404");
	const cursor = Astro.url.searchParams.get("cursor") || void 0;
	const { entries: posts, cacheHint, nextCursor } = await getEmDashCollection("posts", {
		where: { tag: term.slug },
		orderBy: { published_at: "desc" },
		limit: 20,
		cursor
	});
	if (Astro.cache?.enabled) {
		Astro.cache.set(termsResult.cacheHint);
		Astro.cache.set(cacheHint);
	}
	const tagsByEntry = await getTermsForEntries("posts", posts.map((p) => p.data.id), "tag");
	const filteredPosts = posts.map((post) => ({
		post,
		tags: (tagsByEntry.get(post.data.id) ?? []).filter((t) => t.slug !== term.slug)
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": `Posts tagged "${term.label}"`,
		"description": `All posts tagged with ${term.label}`,
		"mastheadTitle": term.label,
		"mastheadSubtitle": term.description || `Tag: ${term.label}`
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"><div class="row"><div class="col-lg-10 col-md-10 mx-auto"> ${filteredPosts.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` <div class="card-deck mb-3"><div class="row"> ${filteredPosts.map(({ post }) => {
		const d = post.data;
		const img = d.featured_image?.src;
		const href = `/${post.id}/`;
		return renderTemplate`<div class="col-12 col-md-6 col-lg-4 mb-5"> <div class="card shadow p-0 rounded hover-zoomin loading-skeleton h-100"> ${img && renderTemplate`<a${addAttribute(href, "href")}${addAttribute(d.title, "title")} role="button"><div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container"><img${addAttribute(img, "src")}${addAttribute(d.featured_image?.alt || d.title || "", "alt")} class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div></a>`} <div class="card-body"> <h3 class="card-title">${d.title}</h3> ${d.excerpt && renderTemplate`<p class="card-text">${d.excerpt}</p>`} <a class="btn btn-primary rounded-pill text-white mt-2 align-text-bottom text-decoration-none"${addAttribute(href, "href")}${addAttribute(d.title, "title")}>Lebih Lanjut</a> </div> </div> </div>`;
	})} </div></div> ${renderComponent($$result, "Pagination", $$Pagination, {
		"nextCursor": nextCursor,
		"basePath": `/tag/${term.slug}`,
		"cursor": cursor
	})} ` })}` : renderTemplate`<div class="card shadow p-4 mb-5 rounded"><div class="card-body"><p class="card-text">Belum ada posting.</p><a class="btn btn-primary rounded-pill text-white" href="/posts/">Lihat semua posting</a></div></div>`} </div></div></div> ` })}`;
}, "/src/pages/tag/[slug].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/tag/[slug].astro";
var $$url = "/tag/[slug]";
// \0virtual:astro:page:src/pages/tag/[slug]@_@astro
var page = () => _slug__exports;
export { page };
