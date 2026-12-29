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
// src/pages/category/[slug].astro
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
	const termsResult = await getTaxonomyTermsWithCacheHint("category", { includeCounts: false });
	const term = slug ? termsResult.data.find((item) => item.slug === slug) : null;
	if (!term) return Astro.rewrite("/404");
	const cursor = Astro.url.searchParams.get("cursor") || void 0;
	const { entries: posts, cacheHint, nextCursor } = await getEmDashCollection("posts", {
		where: { category: term.slug },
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
		tags: tagsByEntry.get(post.data.id) ?? []
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": `${term.label} posts`,
		"description": `All posts in ${term.label}`,
		"mastheadTitle": term.label,
		"mastheadSubtitle": term.description || `Kategori: ${term.label}`
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"><div class="row"><div class="col-lg-10 col-md-10 mx-auto"> ${filteredPosts.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` <div class="card-deck mb-3"><div class="row"> ${filteredPosts.map(({ post }, idx) => {
		const d = post.data;
		const img = d.featured_image?.src;
		const href = `/${post.id}/`;
		const author = d.author_name || "Optikal Bahari";
		const dt = d.published_at || d.updated_at;
		let date = "";
		try {
			date = dt ? new Date(dt).toLocaleDateString("en-US", {
				month: "short",
				day: "2-digit",
				year: "numeric"
			}) : "";
		} catch {}
		const blocks = d.content || [];
		const text = Array.isArray(blocks) ? blocks.map((b) => (b?.children || []).map((c) => c?.text || "").join(" ")).join(" ") : "";
		const mins = Math.max(1, Math.round(text.trim().split(/\s+/).filter(Boolean).length / 200));
		return renderTemplate`<div${addAttribute(idx === 0 ? "col-12 col-md-12 col-lg-4 mb-5" : "col-12 col-md-6 col-lg-4 mb-5", "class")}> <div class="card shadow p-0 rounded hover-zoomin"> ${img && renderTemplate`<a${addAttribute(href, "href")}${addAttribute(d.title, "title")} role="button"><div class="image-ratio-wrapper ratio-16x9 loading-skeleton blur-up-container"><img${addAttribute(img, "src")}${addAttribute(d.featured_image?.alt || d.title || "", "alt")} class="card-img-top img-fluid blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div></a>`} <div class="card-body"> <h3 class="card-title">${d.title}</h3> ${d.excerpt && renderTemplate`<p class="card-text">${d.excerpt}</p>`} <a class="btn btn-primary rounded-pill text-white mt-3 align-text-bottom text-decoration-none"${addAttribute(href, "href")}${addAttribute(d.title, "title")}>Lebih Lanjut</a> </div> <div class="card-footer"><small class="text-muted">Posted by ${author}${date ? `, on ${date}` : ""} · <span class="reading-time" title="Estimated read time">${mins} mins read</span></small></div> </div> </div>`;
	})} </div></div> <nav aria-label="Page Navigation" class="mt-5"><ul class="pagination justify-content-center"> ${cursor ? renderTemplate`<li class="page-item"><a class="btn btn-primary rounded-pill mx-1 text-white"${addAttribute(`/category/${term.slug}/`, "href")}>« Prev</a></li>` : renderTemplate`<li class="page-item disabled"><span class="btn btn-primary rounded-pill mx-1 disabled text-white">« Prev</span></li>`} <li class="page-item active"><span class="btn btn-primary rounded-pill mx-1 active text-white">1</span></li> ${nextCursor && renderTemplate`<li class="page-item"><a class="btn btn-primary rounded-pill mx-1 text-white"${addAttribute(`/category/${term.slug}/?cursor=${encodeURIComponent(nextCursor)}`, "href")}>Next »</a></li>`} </ul></nav> ` })}` : renderTemplate`<div class="card shadow p-4 mb-5 rounded"><div class="card-body"><p class="card-text">Belum ada posting.</p><a class="btn btn-primary rounded-pill text-white" href="/posts/">Lihat semua posting</a></div></div>`} </div></div></div> ` })}`;
}, "/src/pages/category/[slug].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/category/[slug].astro";
var $$url = "/category/[slug]";
// \0virtual:astro:page:src/pages/category/[slug]@_@astro
var page = () => _slug__exports;
export { page };
