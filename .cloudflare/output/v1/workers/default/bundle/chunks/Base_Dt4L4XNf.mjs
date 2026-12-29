globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as Fragment, h as renderHead, i as renderComponent, p as renderTemplate, u as renderSlot, x as unescapeHTML, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { n as getSiteSettings, r as getSiteSettingsWithCacheHint } from "./settings_DgZQMRUJ.mjs";
import { r as getSiteOrigin } from "./site-origin_bUPFBCB4.mjs";
import { b as peekSeoPanel } from "./loader-tx8N9m3W_BLHKH3Br.mjs";
import { n as resolveSeoCanonicalUrl, t as buildSeoImageUrl } from "./media-url-c2UxLlKH_DRnvLZGU.mjs";
import { t as config_default } from "./config_Ddj08dox.mjs";
import { n as getSiteLocale } from "./locale_ClBhJEP9.mjs";
import { t as resolveBlogSiteIdentity } from "./site-identity_CJQgmOaJ.mjs";
import { t as SITE } from "./seo_B-27a50y.mjs";
// node_modules/emdash/dist/page/metadata.mjs
var HTML_ESCAPE_MAP = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
var HTML_ESCAPE_RE = /[&<>"']/g;
/** Escape a string for safe use in an HTML attribute value */
function escapeHtmlAttr(value) {
	return value.replace(HTML_ESCAPE_RE, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}
// node_modules/emdash/dist/page/fragments.mjs
/** Escape sequences that would break out of a script tag */
var SCRIPT_CLOSE_RE = /<\//g;
/**
* Filter contributions to a specific placement and deduplicate.
* - Contributions with the same `key + placement` are deduped (first wins).
* - External scripts with the same `src + placement` are deduped.
*/
function resolveFragments(contributions, placement) {
	const filtered = contributions.filter((c) => c.placement === placement);
	const seen = /* @__PURE__ */ new Set();
	const result = [];
	for (const c of filtered) {
		if (c.key) {
			const dedupeKey = `key:${c.key}`;
			if (seen.has(dedupeKey)) continue;
			seen.add(dedupeKey);
		} else if (c.kind === "external-script") {
			const dedupeKey = `src:${c.src}`;
			if (seen.has(dedupeKey)) continue;
			seen.add(dedupeKey);
		}
		result.push(c);
	}
	return result;
}
var EVENT_HANDLER_RE = /^on/i;
function renderAttributes(attrs) {
	return Object.entries(attrs).filter(([k]) => !EVENT_HANDLER_RE.test(k)).map(([k, v]) => ` ${escapeHtmlAttr(k)}="${escapeHtmlAttr(v)}"`).join("");
}
/** Render a single fragment contribution to HTML */
function renderFragment(c) {
	switch (c.kind) {
		case "external-script": {
			let tag = `<script src="${escapeHtmlAttr(c.src)}"`;
			if (c.async) tag += " async";
			if (c.defer) tag += " defer";
			if (c.attributes) tag += renderAttributes(c.attributes);
			tag += "><\/script>";
			return tag;
		}
		case "inline-script": {
			let tag = "<script";
			if (c.attributes) tag += renderAttributes(c.attributes);
			tag += `>${c.code.replace(SCRIPT_CLOSE_RE, "<\\/")}<\/script>`;
			return tag;
		}
		case "html": return c.html;
	}
}
/** Render a list of fragment contributions to an HTML string */
function renderFragments(contributions, placement) {
	return resolveFragments(contributions, placement).map(renderFragment).join("\n");
}
// node_modules/emdash/dist/page/seo-contributions.mjs
var OVERLAYS_KEY = Symbol.for("emdash:seo-panel-overlays");
var g = globalThis;
var seoPanelOverlays = g[OVERLAYS_KEY] ?? (() => {
	const cache = /* @__PURE__ */ new WeakMap();
	g[OVERLAYS_KEY] = cache;
	return cache;
})();
/**
* Resolve the page context for rendering: overlay the entry's SEO panel
* values when they were primed for this request.
*
* Used by `<EmDashHead>`, `<EmDashBodyStart>`, and `<EmDashBodyEnd>` so
* head tags, JSON-LD, and every plugin hook — head and body fragments
* alike — see the same overlaid context. Returns the context unchanged
* for non-content pages or when nothing was primed. The peek is a
* request-cache read; site settings are only consulted when a panel
* exists (and are request-cached themselves), so this adds no queries.
*
* @param config - The EmDash config, for its `siteUrl`.
*/
async function resolveSeoPanelPage(page, siteUrl, config) {
	if (!page.content) return page;
	const seo = await peekSeoPanel(page.content.collection, page.content.id);
	if (!seo) return page;
	const resolvedSiteUrl = siteUrl || page.siteUrl || (await getSiteSettings()).url || (URL.canParse(page.url) ? getSiteOrigin(new URL(page.url), config) : "");
	const cached = seoPanelOverlays.get(page);
	if (cached?.seo === seo && cached.siteUrl === resolvedSiteUrl) return cached.page;
	const resolved = applySeoPanelToPageContext(page, seo, { siteUrl: resolvedSiteUrl });
	seoPanelOverlays.set(page, {
		seo,
		siteUrl: resolvedSiteUrl,
		page: resolved
	});
	return resolved;
}
/**
* Overlay a content entry's SEO panel data onto the page context.
*
* `<EmDashHead>` applies this overlay before anything consumes the context:
* editor-set panel values override whatever the template passed in, and
* because the overlaid context feeds plugin hooks, the base contributions,
* and the JSON-LD builders alike, structured data and head tags always
* agree. Plugins still override the rendered output via first-wins dedup.
*
* The `<title>` element itself stays the template's responsibility —
* head components can't replace it — so `seo.title` feeds
* `og:title` / `twitter:title` / the JSON-LD headline only. Templates that
* want the panel title in `<title>` keep using `getSeoMeta()`.
*
* Unset panel fields fall back to the template-provided values, so pages
* without SEO data are unaffected.
*/
function applySeoPanelToPageContext(page, seo, options = {}) {
	const siteUrl = options.siteUrl ?? void 0;
	const image = seo.image ? buildSeoImageUrl(seo.image, siteUrl) : null;
	const canonical = seo.canonical ? resolveSeoCanonicalUrl(seo.canonical, siteUrl) : null;
	return {
		...page,
		description: seo.description || page.description,
		canonical: canonical || page.canonical,
		image: image || page.image,
		seo: {
			...page.seo,
			ogTitle: seo.title || page.seo?.ogTitle,
			ogDescription: seo.description || page.seo?.ogDescription,
			ogImage: image || page.seo?.ogImage,
			robots: seo.noIndex ? "noindex, nofollow" : page.seo?.robots
		}
	};
}
// node_modules/emdash/dist/page/index.mjs
function isAstroInput(input) {
	return "Astro" in input;
}
/**
* Build a PublicPageContext from template input.
*/
function createPublicPageContext(input) {
	let url;
	let path;
	let locale;
	if (isAstroInput(input)) {
		url = input.Astro.url.href;
		path = input.Astro.url.pathname;
		locale = input.Astro.currentLocale ?? null;
	} else {
		const parsed = typeof input.url === "string" ? new URL(input.url) : input.url;
		url = parsed.href;
		path = parsed.pathname;
		locale = input.locale ?? null;
	}
	return {
		url,
		path,
		locale,
		kind: input.kind,
		pageType: input.pageType ?? (input.kind === "content" ? "article" : "website"),
		title: input.title ?? null,
		pageTitle: input.pageTitle ?? null,
		description: input.description ?? null,
		canonical: input.canonical ?? null,
		image: input.image ?? null,
		content: input.content ? {
			collection: input.content.collection,
			id: input.content.id,
			slug: input.content.slug ?? null
		} : void 0,
		seo: input.seo,
		articleMeta: input.articleMeta,
		siteName: input.siteName,
		breadcrumbs: input.breadcrumbs,
		siteUrl: input.siteUrl
	};
}
/**
* Get the page runtime from Astro locals. Returns undefined when
* EmDash is not initialized (components render nothing in that case).
*/
function getPageRuntime(locals) {
	const emdash = locals.emdash;
	if (emdash && typeof emdash === "object" && "collectPageMetadata" in emdash && "collectPageFragments" in emdash) return emdash;
}
// node_modules/emdash/src/components/EmDashBodyStart.astro
createAstro("https://astro.build");
var $$EmDashBodyStart = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashBodyStart;
	const { page } = Astro.props;
	const runtime = getPageRuntime(Astro.locals);
	let html = "";
	if (runtime) html = renderFragments(await runtime.collectPageFragments(await resolveSeoPanelPage(page, void 0, config_default)), "body:start");
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(html)}` })}`;
}, "/node_modules/emdash/src/components/EmDashBodyStart.astro", void 0);
// node_modules/emdash/src/components/EmDashBodyEnd.astro
createAstro("https://astro.build");
var $$EmDashBodyEnd = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashBodyEnd;
	const { page } = Astro.props;
	const runtime = getPageRuntime(Astro.locals);
	let html = "";
	if (runtime) html = renderFragments(await runtime.collectPageFragments(await resolveSeoPanelPage(page, void 0, config_default)), "body:end");
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(html)}` })}`;
}, "/node_modules/emdash/src/components/EmDashBodyEnd.astro", void 0);
// src/components/seo/OpenGraph.astro
createAstro("https://astro.build");
var $$OpenGraph = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OpenGraph;
	const p = Astro.props;
	const desc = p.description ?? void 0;
	const twDesc = p.twitterDescription ?? desc;
	const img = p.image ?? void 0;
	const twImg = p.twitterImage ?? img;
	const card = p.twitterCard ?? "summary_large_image";
	const imageType = p.imageType ?? (img ? "image/jpeg" : void 0);
	return renderTemplate`<link rel="canonical"${addAttribute(p.canonical, "href")}> <meta property="og:site_name"${addAttribute(p.siteName, "content")}> <meta property="og:type"${addAttribute(p.type ?? "website", "content")}> <meta property="og:title"${addAttribute(p.title, "content")}> ${desc && renderTemplate`<meta property="og:description"${addAttribute(desc, "content")}>`} <meta property="og:url"${addAttribute(p.canonical, "content")}> ${img && renderTemplate`<meta property="og:image"${addAttribute(img, "content")}>`} ${img && renderTemplate`<meta property="og:image:secure_url"${addAttribute(img, "content")}>`} ${img && imageType && renderTemplate`<meta property="og:image:type"${addAttribute(imageType, "content")}>`} ${img && p.imageWidth && renderTemplate`<meta property="og:image:width"${addAttribute(String(p.imageWidth), "content")}>`} ${img && p.imageHeight && renderTemplate`<meta property="og:image:height"${addAttribute(String(p.imageHeight), "content")}>`} ${img && p.imageAlt && renderTemplate`<meta property="og:image:alt"${addAttribute(p.imageAlt, "content")}>`} <meta property="og:locale"${addAttribute(p.locale ?? "id_ID", "content")}> ${p.publishedTime && renderTemplate`<meta property="article:published_time"${addAttribute(p.publishedTime, "content")}>`} ${p.modifiedTime && renderTemplate`<meta property="article:modified_time"${addAttribute(p.modifiedTime, "content")}>`} ${p.author && renderTemplate`<meta property="article:author"${addAttribute(p.author, "content")}>`} <meta name="twitter:card"${addAttribute(card, "content")}> ${p.twitterSite && renderTemplate`<meta name="twitter:site"${addAttribute(p.twitterSite, "content")}>`} ${p.twitterCreator && renderTemplate`<meta name="twitter:creator"${addAttribute(p.twitterCreator, "content")}>`} <meta name="twitter:title"${addAttribute(p.title, "content")}> ${twDesc && renderTemplate`<meta name="twitter:description"${addAttribute(twDesc, "content")}>`} ${twImg && renderTemplate`<meta name="twitter:image"${addAttribute(twImg, "content")}>`} ${twImg && p.imageAlt && renderTemplate`<meta name="twitter:image:alt"${addAttribute(p.imageAlt, "content")}>`}`;
}, "/src/components/seo/OpenGraph.astro", void 0);
// src/components/seo/JsonLd.astro
createAstro("https://astro.build");
var $$JsonLd = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JsonLd;
	const items = Array.isArray(Astro.props.data) ? Astro.props.data : [Astro.props.data];
	return renderTemplate`${items.filter(Boolean).map((item) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(item))}<\/script>`)}`;
}, "/src/components/seo/JsonLd.astro", void 0);
// src/layouts/Base.astro
createAstro("https://astro.build");
var $$Base = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Base;
	const { title, pageTitle, description, ogDescription, twitterDescription, image, twitterImage, imageAlt, canonical, robots, keywords, type = "website", publishedTime, modifiedTime, author, jsonLd, content, mastheadTitle, mastheadSubtitle, mastheadImage = "https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,f_avif,g_auto,h_700,q_auto:eco,w_1400/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-014?_a=BACJ3SGT", mastheadImageAlt, mastheadCenter = true } = Astro.props;
	let settingsResult = {
		data: void 0,
		cacheHint: void 0
	};
	try {
		[settingsResult] = await Promise.all([getSiteSettingsWithCacheHint()]);
	} catch (e) {
		console.error("[Base] settings load failed", e);
	}
	if (Astro.cache?.enabled && settingsResult?.cacheHint) Astro.cache.set(settingsResult.cacheHint);
	const { siteTitle } = resolveBlogSiteIdentity(settingsResult?.data);
	const fullTitle = title === siteTitle || title.endsWith(` | ${siteTitle}`) || title.endsWith(` — ${siteTitle}`) || title.endsWith(` - ${siteTitle}`) ? title : `${title} - ${siteTitle}`;
	const pageCtx = createPublicPageContext({
		Astro,
		kind: content ? "content" : "custom",
		pageType: type,
		title: fullTitle,
		pageTitle: pageTitle ?? title,
		content,
		siteName: siteTitle
	});
	const lang = getSiteLocale() ?? SITE.lang;
	const canonicalUrl = canonical ?? (Astro.url ? new URL(Astro.url.pathname, SITE.url).toString() : SITE.url);
	const ogDesc = ogDescription ?? description ?? void 0;
	const twDesc = twitterDescription ?? description ?? void 0;
	const heroTitle = mastheadTitle ?? pageTitle ?? title;
	const heroAlt = mastheadImageAlt ?? heroTitle;
	return renderTemplate`<html${addAttribute(lang, "lang")}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>
	const getThemePreference = () => {
		if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
			return localStorage.getItem('theme');
		}
		return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	};
	const isDark = getThemePreference() === 'dark';
	document.documentElement.classList[isDark ? 'add' : 'remove']('dark');
	document.documentElement[isDark ? 'setAttribute' : 'removeAttribute']('data-bs-theme', 'dark');
	document.addEventListener('DOMContentLoaded', () => {
		document.body.classList[isDark ? 'add' : 'remove']('dark-mode');
		const t = document.getElementById('themeToggle');
		if (t instanceof HTMLInputElement) t.checked = isDark;
	});
	if (typeof localStorage !== 'undefined') {
		const observer = new MutationObserver(() => {
			const isDarkNow = document.documentElement.classList.contains('dark');
			localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');
		});
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
	}
<\/script><meta name="google-site-verification" content="S78mNAZQFqN0fjs9uj0jlw53fp_JUq1gR7KZry7NoNs"><meta name="facebook-domain-verification" content="okvg0cr9ei1ai8ubn3xjild1y38oyr"><meta name="p:domain_verify" content="8742998c66c600725ea8758b3d48ca40"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/dist/styles.min.c6dc16cd79.css"><link rel="stylesheet" href="/assets/dist/critical.min.css"><title>${fullTitle}</title>${description && renderTemplate`<meta name="description"${addAttribute(description, "content")}>`}${keywords && renderTemplate`<meta name="keywords" itemprop="keywords"${addAttribute(keywords, "content")}>`}${robots && renderTemplate`<meta name="robots"${addAttribute(robots, "content")}>`}${renderComponent($$result, "OpenGraph", $$OpenGraph, {
		"title": pageTitle ?? title,
		"description": ogDesc,
		"twitterDescription": twDesc,
		"canonical": canonicalUrl,
		"image": image,
		"twitterImage": twitterImage ?? void 0,
		"imageAlt": imageAlt,
		"type": type,
		"siteName": siteTitle,
		"locale": SITE.locale,
		"publishedTime": publishedTime,
		"modifiedTime": modifiedTime,
		"author": author,
		"twitterSite": "@optikalbahari",
		"twitterCreator": "@optikalbahari",
		"imageWidth": image ? 1200 : void 0,
		"imageHeight": image ? 630 : void 0
	})}${renderComponent($$result, "JsonLd", $$JsonLd, { "data": jsonLd })}<link rel="alternate" type="application/rss+xml"${addAttribute(`${siteTitle} RSS Feed`, "title")} href="/rss.xml">${renderSlot($$result, $$slots["head"])}${renderHead($$result)}</head> <body> ${renderComponent($$result, "EmDashBodyStart", $$EmDashBodyStart, { "page": pageCtx })} <main id="main-content" class="loading-skeleton"> <nav class="navbar navbar-expand-lg navbar-light fixed-top shadow-sm loading-skeleton" id="mainNav" aria-label="Global Navigation"><div class="container d-flex justify-content-between align-items-center"><div class="navbar-logo-area"><a class="navbar-brand" href="/" title="Optikal Bahari"><picture><source srcset="https://assets.optikalbahari.com/image/upload/dpr_auto,f_avif,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT, https://assets.optikalbahari.com/image/upload/dpr_auto,f_avif,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT 2x" type="image/avif"><source srcset="https://assets.optikalbahari.com/image/upload/dpr_auto,f_webp,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT, https://assets.optikalbahari.com/image/upload/dpr_auto,f_webp,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT 2x" type="image/webp"><img src="https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT" alt="Optikal Bahari" width="30" height="30" loading="eager" fetchpriority="high" class="d-inline-block align-top"></picture>Optikal Bahari</a></div><div class="navbar-actions-group d-flex align-items-center mx-1 order-lg-3" role="group" aria-label="Site Actions"><div class="form-check form-switch mb-0"><input class="form-check-input visually-hidden" type="checkbox" id="themeToggle" aria-label="Toggle between light and dark mode"> <label class="form-check-label p-0 m-0 cursor-pointer" for="themeToggle"><span class="icon-stack toggle-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="icon-stack-fg light-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M178.2-10.1c7.4-3.1 15.8-2.2 22.5 2.2l87.8 58.2 87.8-58.2c6.7-4.4 15.1-5.2 22.5-2.2S411.4-.5 413 7.3l20.9 103.2 103.2 20.9c7.8 1.6 14.4 7 17.4 14.3s2.2 15.8-2.2 22.5l-58.2 87.8 58.2 87.8c4.4 6.7 5.2 15.1 2.2 22.5s-9.6 12.8-17.4 14.3L433.8 401.4 413 504.7c-1.6 7.8-7 14.4-14.3 17.4s-15.8 2.2-22.5-2.2l-87.8-58.2-87.8 58.2c-6.7 4.4-15.1 5.2-22.5 2.2s-12.8-9.6-14.3-17.4L143 401.4 39.7 380.5c-7.8-1.6-14.4-7-17.4-14.3s-2.2-15.8 2.2-22.5L82.7 256 24.5 168.2c-4.4-6.7-5.2-15.1-2.2-22.5s9.6-12.8 17.4-14.3L143 110.6 163.9 7.3c1.6-7.8 7-14.4 14.3-17.4zM207.6 256a80.4 80.4 0 1 1 160.8 0 80.4 80.4 0 1 1 -160.8 0zm208.8 0a128.4 128.4 0 1 0 -256.8 0 128.4 128.4 0 1 0 256.8 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-fg dark-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z"></path></svg></span></label></div><button type="button" id="algolia-search-trigger" class="btn-search-trigger" aria-label="Open Search" aria-haspopup="dialog" title="Search (Cmd/Ctrl + K)"><span class="icon-stack toggle-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-fg search-icon-inner" aria-hidden="true" focusable="false"><path fill="currentColor" d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path></svg></span></button> <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button></div><div class="collapse navbar-collapse order-lg-2" id="navbarResponsive"><ul class="navbar-nav mx-auto align-items-center clearfix">${[
		{
			href: "/posts/",
			label: "Berita",
			aria: "Berita Optikal Bahari"
		},
		{
			href: "/periksa-mata-gratis/",
			label: "Periksa Mata",
			aria: "Periksa Mata Gratis"
		},
		{
			href: "/tips-trik-kacamata/",
			label: "Tips & Trik",
			aria: "Tips & Trik Kacamata"
		},
		{
			href: "/testimoni/",
			label: "Testimoni",
			aria: "Testimoni Optikal Bahari",
			badge: true
		},
		{
			href: "/lokasi/",
			label: "Lokasi",
			aria: "Lokasi Optikal Bahari"
		}
	].map((item) => renderTemplate`<li class="nav-item"><a class="nav-link"${addAttribute(item.href, "href")}${addAttribute(item.aria, "aria-label")}>${item.label}${item.badge && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${" "}<span class="badge badge-pill badge-danger light-icon">New</span> <span class="badge badge-pill badge-danger dark-icon">New</span>` })}`}</a></li>`)}</ul></div></div></nav> ${renderSlot($$result, $$slots["masthead"], renderTemplate` <header class="masthead responsive-bg dreamy-load loading-skeleton" id="masthead-hdr"${addAttribute(mastheadImage ? `background-image: linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)), url('${mastheadImage}')` : void 0, "style")}><img${addAttribute(mastheadImage, "src")} fetchpriority="high" decoding="sync" style="display:none"${addAttribute(heroAlt, "alt")} onload="document.getElementById(&quot;masthead-hdr&quot;).classList.add(&quot;is-loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"><div class="container"><div class="row"><div${addAttribute(mastheadCenter ? "col-lg-8 col-md-10 mx-auto" : "col-lg-10 col-md-10 mx-auto", "class")}><div class="page-heading d-grid gap-3"><h1>${heroTitle}</h1>${mastheadSubtitle && renderTemplate`<p class="subheading lead text-capitalize">${mastheadSubtitle}</p>`}</div></div></div></div></header> `)} ${renderSlot($$result, $$slots["default"])} </main> <a href="https://api.whatsapp.com/send?phone=6281932235445&amp;text=Hallo%2C+saya+butuh+informasi+lebih+lanjut+mengenai+Optikal+Bahari" class="floatingWhatsApp" id="floatingWhatsApp" target="_blank" rel="noopener" title="Hubungi Optikal Bahari Melalui WhatsApp" aria-label="Hubungi Optikal Bahari melalui WhatsApp"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="icon" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path></svg> <span class="ripple" aria-hidden="true"></span> <span class="ripple" aria-hidden="true"></span> <span class="ripple" aria-hidden="true"></span></a> <footer><div class="container"><div class="row"><div class="col-lg-8 col-md-8 mx-auto mb-0 footer-sm-text"><ul class="list-inline text-center footer-social"><li class="list-inline-item"><a href="https://instagram.com/optikalbahari" title="optikalbahari's Instagram"><span class="icon-stack"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="icon-stack-fg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path></svg></span></a></li><li class="list-inline-item"><a href="https://id.pinterest.com/optikalbahari" title="optikalbahari's Pinterest"><span class="icon-stack"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-fg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M504 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3 .8-3.4 5-20.3 6.9-28.1 .6-2.5 .3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2C161.5 437.2 163.5 467.4 165.6 487 73.4 450.9 8 361.1 8 256 8 119 119 8 256 8S504 119 504 256z"></path></svg></span></a></li><li class="list-inline-item"><a href="https://x.com/optikalbahari" title="optikalbahari's X (Twitter)"><span class="icon-stack"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="icon-stack-fg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z"></path></svg></span></a></li><li class="list-inline-item"><a href="https://www.facebook.com/optikalbahari" title="optikalbahari's Facebook"><span class="icon-stack"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" class="icon-stack-fg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M80 299.3l0 212.7 116 0 0-212.7 86.5 0 18-97.8-104.5 0 0-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2l0-88.7C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4l0 42.1-66 0 0 97.8 66 0z"></path></svg></span></a></li><li class="list-inline-item"><a href="https://www.youtube.com/@optikalbahari" title="Optikal Bahari's YouTube"><span class="icon-stack"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-stack-bg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"></path></svg> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="icon-stack-fg" aria-hidden="true" focusable="false"><path fill="currentColor" d="M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"></path></svg></span></a></li></ul><ul class="copyright text-muted list-unstyled footer-nav"><li><a href="/profil/" title="Profil Optikal Bahari">Profil</a> ·</li><li><a href="/testimoni/" title="Testimoni">Testimoni <span class="badge badge-pill badge-danger light-icon">New</span> <span class="badge badge-pill badge-danger dark-icon">New</span> </a>·</li><li><a href="/kacamata-cicilan/" title="Kacamata Cicilan">Cicilan</a> ·</li><li><a href="/optikal-bahari-kjp-kartu-jakarta-pintar/" title="Kartu Jakarta Pintar">KJP</a> ·</li><li><a href="/lokasi/" title="Lokasi Optikal Bahari">Lokasi</a> ·</li><li><a href="/kontak/" title="Kontak Optikal Bahari">Kontak</a> ·</li><li><a href="/kebijakan-situs/" title="Kebijakan Situs">Kebijakan Situs</a> ·</li><li><a href="/kenapa-optikal-bahari/" title="Kenapa Optikal Bahari">Kenapa Optikal Bahari</a></li></ul><ul class="copyright text-muted list-unstyled footer-review"><li><a href="http://bit.ly/3VchsB7" title="Check out Optikal Bahari on Google!">Check out Optikal Bahari ⭐⭐⭐⭐⭐ (SEJAK 1978) OPTIK TERDEKAT REKOMENDASI on Google!</a></li></ul><p class="copyright text-muted text-center">Hak Cipta © Optikal Bahari ${(/* @__PURE__ */ new Date()).getFullYear()}</p></div></div></div></footer> <div id="algolia-search-overlay" class="algolia-search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-title" aria-hidden="true"><div class="algolia-search-container"><div class="algolia-search-header"><div class="search-input-wrapper"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="search-input-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path></svg> <input type="search" id="algolia-search-input" class="algolia-search-input" placeholder="Cari artikel, produk, dan informasi lainnya..." aria-label="Search" autocomplete="on" spellcheck="false" autocapitalize="none" autocorrect="on"> <button id="algolia-clear-input" class="search-clear-btn" aria-label="Clear search" type="button" style="display:none"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="icon-inline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button></div><button id="algolia-close-search" class="search-close-btn" aria-label="Close search" type="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="icon-inline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button></div><div class="algolia-search-controls"><button id="algolia-filter-toggle" class="filter-toggle-btn" type="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"></path></svg> <span>Filter &amp; Sort</span></button><div id="algolia-filters-container" class="search-filters-container"><div class="search-filters"><div id="algolia-categories-filter" class="filter-group"></div><div id="algolia-tags-filter" class="filter-group"></div><div class="filter-group"><h4 class="facet-header">Urutkan</h4><div id="algolia-sort-select"></div></div></div></div></div><div class="algolia-search-body"><div id="algolia-stats" class="search-stats"></div><div id="algolia-hits" class="search-results"></div><div id="algolia-pagination" class="search-pagination"></div></div><div class="algolia-search-footer"><a href="https://www.algolia.com/?utm_source=jekyll&amp;utm_medium=website&amp;utm_content=optikalbahari" class="powered-by" target="_blank" rel="noopener noreferrer" aria-label="Search powered by Algolia"><span>Search by</span> <strong class="algolia-logo-text">Algolia</strong></a></div></div></div> <script>
	(function () {
		function wireThemeToggle() {
			const t = document.getElementById('themeToggle');
			if (!(t instanceof HTMLInputElement)) return;
			const next = t.cloneNode(true);
			t.parentNode.replaceChild(next, t);
			next.checked = document.documentElement.classList.contains('dark');
			next.addEventListener('change', () => {
				const dark = next.checked;
				document.documentElement.classList[dark ? 'add' : 'remove']('dark');
				document.documentElement[dark ? 'setAttribute' : 'removeAttribute']('data-bs-theme', 'dark');
				document.body.classList[dark ? 'add' : 'remove']('dark-mode');
				localStorage.setItem('theme', dark ? 'dark' : 'light');
			});
		}
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', () => { wireThemeToggle(); setTimeout(wireThemeToggle, 0); });
		} else {
			wireThemeToggle(); setTimeout(wireThemeToggle, 0);
		}
	})();
<\/script> <script defer src="/assets/dist/scripts.min.0269bb68fc.js"><\/script> <script data-cfasync="false">window.ALGOLIA_CONFIG={appId:"UWA3AQQKJK",apiKey:"eb94f493bf5806e0348677836f46bfd1",indexName:"prod_optikalbahari",hitsPerPage:Number("10")}<\/script> <script defer data-merge="false" data-cfasync="false" src="/assets/vendor/startbootstrap-clean-blog/js/algoliasearch-lite.umd.js?v=1779245699"><\/script> <script defer data-merge="false" data-cfasync="false" src="/assets/vendor/startbootstrap-clean-blog/js/instantsearch.js?v=1779245699"><\/script> <script defer data-merge="false" data-cfasync="false" src="/assets/js/algolia-search.js?v=1779245699"><\/script> ${renderComponent($$result, "EmDashBodyEnd", $$EmDashBodyEnd, { "page": pageCtx })} </body></html>`;
}, "/src/layouts/Base.astro", void 0);
export { $$Base as t };
