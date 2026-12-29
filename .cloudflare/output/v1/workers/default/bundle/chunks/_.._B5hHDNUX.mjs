globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate, t as spreadAttributes } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { i as getEmDashEntry } from "./query_10-vWKdV.mjs";
import { t as decodeSlug } from "./slugify-Dtb-uML2_Bj89SNJD.mjs";
import { t as $$PortableText } from "./components_C4QlJxHD.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
import { a as legacyDescription, c as legacyPageSchemas, i as cloudinaryTwitterImage, l as legacyTitle, n as absoluteUrl, r as cloudinaryOgImage, s as legacyOgDescription, t as SITE, u as normalizeImageSrc } from "./seo_B-27a50y.mjs";
// src/pages/pages/[...slug].astro
var ____slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Component,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Component = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Component;
	const slugRaw = Astro.params.slug;
	const slug = decodeSlug(Array.isArray(slugRaw) ? slugRaw.join("/") : slugRaw);
	if (!slug) return Astro.rewrite("/404");
	const { entry: page, error, cacheHint } = await getEmDashEntry("pages", slug);
	if (error) throw error;
	if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
	if (!page) return Astro.rewrite("/404");
	const d = page.data;
	const rawTitle = d.seo_title || d.og_title || d.title || "";
	const { ogTitle, fullTitle } = legacyTitle(rawTitle);
	const description = legacyDescription(d.seo_description || d.excerpt, d.seo_description);
	const ogDescription = legacyOgDescription(d.seo_description || d.excerpt, d.seo_description);
	const canonical = d.canonical_url || absoluteUrl(Astro.url.pathname);
	const robots = d.robots || void 0;
	const sourceImage = normalizeImageSrc(d.og_image, Astro.url.origin) || normalizeImageSrc(d.featured_image, Astro.url.origin) || void 0;
	const ogImage = cloudinaryOgImage(sourceImage) || void 0;
	const twitterImage = cloudinaryTwitterImage(sourceImage) || void 0;
	const imageAlt = d.og_image?.alt || d.featured_image?.alt || d.title || ogTitle;
	const dateCreated = d.published_at_override || d.publishedAt?.toISOString?.() || null;
	const ld = legacyPageSchemas({
		title: ogTitle,
		description,
		ogDescription,
		canonical,
		image: sourceImage || void 0,
		dateCreated,
		breadcrumbs: [{
			name: "Optikal Bahari",
			url: `${SITE.url}/`
		}, {
			name: `${ogTitle}`,
			url: `${SITE.url}${new URL(canonical).pathname}`
		}]
	});
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": fullTitle,
		"pageTitle": ogTitle,
		"description": description,
		"ogDescription": ogDescription,
		"twitterDescription": description,
		"image": ogImage,
		"twitterImage": twitterImage,
		"imageAlt": imageAlt,
		"canonical": canonical,
		"robots": robots,
		"keywords": d.seo_keywords || void 0,
		"jsonLd": ld,
		"content": {
			collection: "pages",
			id: page.data.id,
			slug
		},
		"mastheadTitle": ogTitle,
		"mastheadSubtitle": description,
		"mastheadImage": cloudinaryOgImage(sourceImage) || void 0,
		"mastheadImageAlt": imageAlt,
		"data-astro-cid-3qalwgli": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap" data-astro-cid-3qalwgli><div class="row" data-astro-cid-3qalwgli><article class="col-lg-10 col-md-10 mx-auto" data-astro-cid-3qalwgli> <div class="card-deck mb-3" data-astro-cid-3qalwgli><div class="card shadow p-3 mb-5 rounded" data-astro-cid-3qalwgli> <div class="card-body" data-astro-cid-3qalwgli> <h3 class="card-title"${spreadAttributes(page.edit.title)} data-astro-cid-3qalwgli>${page.data.title}</h3> <div class="card-text text-start typeset typeset-docs"${spreadAttributes(page.edit.content)} data-astro-cid-3qalwgli>${renderComponent($$result, "PortableText", $$PortableText, {
		"value": page.data.content,
		"data-astro-cid-3qalwgli": true
	})}</div> </div> </div></div> </article></div></div> ` })}`;
}, "/src/pages/pages/[...slug].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/pages/[...slug].astro";
var $$url = "/pages/[...slug]";
// \0virtual:astro:page:src/pages/pages/[...slug]@_@astro
var page = () => ____slug__exports;
export { page };
