globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { h as renderHead, i as renderComponent, p as renderTemplate } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { o as requireEditorialPerm } from "./authorize_BQGU7YzA.mjs";
// node_modules/emdash/src/astro/routes/visual-editing-comments.astro
var visual_editing_comments_exports = /* @__PURE__ */ __exportAll({
	default: () => $$VisualEditingComments,
	file: () => $$file,
	prerender: () => false,
	url: () => void 0
});
createAstro("https://astro.build");
var $$VisualEditingComments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$VisualEditingComments;
	Astro.response.headers.set("Cache-Control", "private, no-store");
	const denied = requireEditorialPerm(Astro.locals.user);
	if (denied) {
		denied.headers.set("Cache-Control", "private, no-store");
		return denied;
	}
	return renderTemplate`<html> <head><meta charset="utf-8"><meta name="robots" content="noindex"><title>EmDash</title>${renderHead($$result)}</head> <body> ${renderComponent($$result, "EditorialCommentsHost", null, {
		"client:only": "react",
		"client:component-hydration": "only",
		"client:component-path": "/node_modules/emdash/src/components/EditorialCommentsPopover.tsx",
		"client:component-export": "EditorialCommentsHost"
	})} </body> </html>`;
}, "/node_modules/emdash/src/astro/routes/visual-editing-comments.astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/node_modules/emdash/src/astro/routes/visual-editing-comments.astro";
// \0virtual:astro:page:node_modules/emdash/src/astro/routes/visual-editing-comments@_@astro
var page = () => visual_editing_comments_exports;
export { page };
