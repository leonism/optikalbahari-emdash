globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { t as decodeSlug } from "./slugify-Dtb-uML2_Bj89SNJD.mjs";
// src/pages/posts/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = decodeSlug(Astro.params.slug);
	if (!slug) return Astro.rewrite("/404");
	return Astro.redirect(`/${slug}/`, 301);
}, "/src/pages/posts/[slug].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/posts/[slug].astro";
var $$url = "/posts/[slug]";
// \0virtual:astro:page:src/pages/posts/[slug]@_@astro
var page = () => _slug__exports;
export { page };
