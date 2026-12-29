globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { r as getEmDashCollection } from "./query_10-vWKdV.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
// src/pages/posts/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const pageNum = Number(Astro.params.page || "1");
	if (!Number.isFinite(pageNum) || pageNum < 1) return Astro.redirect("/posts/");
	if (pageNum === 1) return Astro.redirect("/posts/");
	const limit = 20;
	const { entries: all, cacheHint } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 200
	});
	if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
	const totalPages = Math.max(1, Math.ceil(all.length / limit));
	const start = (pageNum - 1) * limit;
	const posts = all.slice(start, start + limit);
	if (posts.length === 0) return Astro.rewrite("/404");
	const hasPrev = pageNum > 1;
	const hasNext = pageNum < totalPages;
	const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 6);
	function fmtDate(d) {
		const dt = d?.published_at || d?.updated_at;
		if (!dt) return "";
		try {
			return new Date(dt).toLocaleDateString("en-US", {
				month: "short",
				day: "2-digit",
				year: "numeric"
			});
		} catch {
			return "";
		}
	}
	function readingMins(post) {
		const blocks = post?.data?.content || [];
		const words = (Array.isArray(blocks) ? blocks.map((b) => (b?.children || []).map((c) => c?.text || "").join(" ")).join(" ") : "").trim().split(/\s+/).filter(Boolean).length;
		return Math.max(1, Math.round(words / 200));
	}
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": `Seputaran Trend Kacamata Beserta Tips & Triks - Page ${pageNum}`,
		"description": "Artikel Terdini & Terkini Seputaran Info, Trend Kacamata, Kesehatan Mata, Tips & Trik Hanya Untuk Anda",
		"mastheadTitle": "Seputaran Trend Kacamata Beserta Tips & Triks",
		"mastheadSubtitle": "Artikel Terdini & Terkini Seputaran Info, Trend Kacamata, Kesehatan Mata, Tips & Trik Hanya Untuk Anda"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap"> <div class="row"> <section class="col-lg-10 col-md-10 mx-auto" aria-label="Artikel Optikal Bahari"> <section${addAttribute(`posts-category-section-${pageNum}`, "id")}><div class="row"> ${posts.map((post, idx) => {
		const d = post.data;
		const contentBlocks = Array.isArray(d.content) ? d.content : [];
		const firstContentImg = contentBlocks.find((b) => b?._type === "image")?.asset?.url || contentBlocks.find((b) => b?._type === "image")?.url || contentBlocks.find((b) => b?._type === "image")?.src;
		const slugFallbacks = { "kacamata-cicilan": "https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_450,q_auto:eco,w_800/v1/posts/malay-hijab-01/malay-hijab-01?_a=BACJ3SGT" };
		const img = d.featured_image?.src || d.featured_image?.url || d.featured_image?.asset?.url || (typeof d.featured_image === "string" ? d.featured_image : "") || d.background?.src || d.background?.asset?.url || d.background || firstContentImg || slugFallbacks[post.id] || (String(post.id || "").includes("cicilan") ? slugFallbacks["kacamata-cicilan"] : "");
		const href = `/${post.id}/`;
		const author = d.author_name || "Optikal Bahari";
		const date = fmtDate(d);
		const mins = readingMins(post);
		return renderTemplate`<div${addAttribute(idx === 0 ? "col-12 col-md-12 col-lg-4 mb-5" : "col-12 col-md-6 col-lg-4 mb-5", "class")}> <div class="card shadow p-0 rounded hover-zoomin"> ${(() => {
			const imgSrc = img || (String(post.id || "").includes("cicilan") ? "https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_450,q_auto:eco,w_800/v1/posts/malay-hijab-01/malay-hijab-01?_a=BACJ3SGT" : "") || "https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_450,q_auto:eco,w_800/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-014?_a=BACJ3SGT";
			return renderTemplate`<a${addAttribute(href, "href")}${addAttribute(d.title, "title")}><div class="image-ratio-wrapper ratio-16x9 loading-skeleton blur-up-container"><img${addAttribute(imgSrc, "src")}${addAttribute(d.featured_image?.alt || d.title || "", "alt")} class="card-img-top img-fluid blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div></a>`;
		})()} <div class="card-body"> <h3 class="card-title">${d.title}</h3> ${d.excerpt && renderTemplate`<p class="card-text">${d.excerpt}</p>`} <a class="btn btn-primary rounded-pill mt-3 text-white"${addAttribute(href, "href")}>Lebih Lanjut</a> </div> <div class="card-footer"><small class="text-muted">Posted by ${author}${date ? `, on ${date}` : ""} · <span class="reading-time" title="Estimated read time">${mins} mins read</span></small></div> </div> </div>`;
	})} </div></section> ${totalPages > 1 && renderTemplate`<nav aria-label="Page Navigation" class="mt-5"> <ul class="pagination justify-content-center"> <li${addAttribute(`page-item ${!hasPrev ? "disabled" : ""}`, "class")}> ${hasPrev ? renderTemplate`<a class="btn btn-primary rounded-pill mx-1 text-white"${addAttribute(pageNum === 2 ? "/posts/" : `/posts/page/${pageNum - 1}/`, "href")} aria-label="Prev">« Prev</a>` : renderTemplate`<span class="btn btn-primary rounded-pill mx-1 disabled text-white">« Prev</span>`} </li> ${pages.map((p) => renderTemplate`<li${addAttribute(`page-item ${p === pageNum ? "active" : ""}`, "class")}> ${p === pageNum ? renderTemplate`<span class="btn btn-primary rounded-pill mx-1 active text-white">${p}</span>` : renderTemplate`<a class="btn btn-primary rounded-pill mx-1 text-white"${addAttribute(p === 1 ? "/posts/" : `/posts/page/${p}/`, "href")}${addAttribute(`Navigate to page ${p}`, "title")}>${p}</a>`} </li>`)} <li${addAttribute(`page-item ${!hasNext ? "disabled" : ""}`, "class")}> ${hasNext ? renderTemplate`<a class="btn btn-primary rounded-pill mx-1 text-white"${addAttribute(`/posts/page/${pageNum + 1}/`, "href")} title="Navigate to next page" aria-label="Next">Next »</a>` : renderTemplate`<span class="btn btn-primary rounded-pill mx-1 disabled text-white">Next »</span>`} </li> </ul> </nav>`} </section> </div> </div> ` })}`;
}, "/src/pages/posts/page/[page].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/posts/page/[page].astro";
var $$url = "/posts/page/[page]";
// \0virtual:astro:page:src/pages/posts/page/[page]@_@astro
var page = () => _page__exports;
export { page };
