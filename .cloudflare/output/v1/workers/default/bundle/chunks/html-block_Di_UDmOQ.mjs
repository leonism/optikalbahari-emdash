globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@emdash-cms/internal-utils/dist/html-block.mjs
/**
* HTML block fields and the document an isolated HTML block renders in.
*
* Server-safe: the site renderer, the core converters and the admin editor
* all import this module, so isolated blocks look the same everywhere.
*/
var HTML_BLOCK_FRAME_MESSAGE = "emdash:html-block-frame";
/** Never add `allow-same-origin`: it would give author scripts the site's origin. */
var HTML_BLOCK_FRAME_SANDBOX = "allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation";
/**
* Read an HTML block's fields, keeping `css` and `js` only when non-empty and
* `isolated` only when true, so blocks saved before these fields existed
* round-trip to identical JSON.
*/
function htmlBlockFields(source) {
	const { html, css, js, isolated } = source;
	const fields = { html: typeof html === "string" ? html : "" };
	if (typeof css === "string" && css) fields.css = css;
	if (typeof js === "string" && js) fields.js = js;
	if (isolated === true) fields.isolated = true;
	return fields;
}
/**
* What the site's sanitizer keeps in inline HTML blocks: sanitize-html's
* default tags plus `img`, `span` and `iframe`. Changing it changes how
* existing inline blocks render. The admin's inline preview removes the same
* things, so it shows what the site renders.
*/
var SITE_HTML_ALLOWED_TAGS = [
	"address",
	"article",
	"aside",
	"footer",
	"header",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"hgroup",
	"main",
	"nav",
	"section",
	"blockquote",
	"dd",
	"div",
	"dl",
	"dt",
	"figcaption",
	"figure",
	"hr",
	"li",
	"menu",
	"ol",
	"p",
	"pre",
	"ul",
	"a",
	"abbr",
	"b",
	"bdi",
	"bdo",
	"br",
	"cite",
	"code",
	"data",
	"dfn",
	"em",
	"i",
	"kbd",
	"mark",
	"q",
	"rb",
	"rp",
	"rt",
	"rtc",
	"ruby",
	"s",
	"samp",
	"small",
	"span",
	"strong",
	"sub",
	"sup",
	"time",
	"u",
	"var",
	"wbr",
	"caption",
	"col",
	"colgroup",
	"table",
	"tbody",
	"td",
	"tfoot",
	"th",
	"thead",
	"tr",
	"img",
	"iframe"
];
var SITE_HTML_ALLOWED_ATTRIBUTES = {
	"*": [
		"class",
		"id",
		"data-*"
	],
	a: [
		"href",
		"name",
		"target"
	],
	img: [
		"src",
		"srcset",
		"alt",
		"title",
		"width",
		"height",
		"loading"
	],
	iframe: [
		"src",
		"width",
		"height",
		"frameborder",
		"allow",
		"allowfullscreen"
	]
};
/** URL schemes allowed in `href`, `src` and `cite`. Relative URLs are always allowed. */
var SITE_HTML_ALLOWED_SCHEMES = [
	"http",
	"https",
	"ftp",
	"mailto",
	"tel"
];
/** Hosts whose iframes keep their `src`; other iframes lose it. */
var SITE_HTML_IFRAME_HOSTS = ["www.youtube.com", "player.vimeo.com"];
var BASE_STYLE = "body{margin:0;font-family:system-ui,sans-serif;line-height:1.5}";
var BASE = "<base href=\"/\" target=\"_top\">";
var SHELL_STYLE = "html,body{height:100%;margin:0}iframe{display:block;width:100%;height:100%;border:0}";
var SHELL_SCRIPT = `if (document.baseURI !== new URL("/", document.baseURI).href) stop();
addEventListener("message", (event) => {
	const inner = frames[0];
	if (event.source === inner) parent.postMessage(event.data, "*", [...event.ports]);
	else if (event.source === parent) inner?.postMessage(event.data, "*", [...event.ports]);
});`;
var FRAME_SCRIPT = `(() => {
	const type = ${JSON.stringify(HTML_BLOCK_FRAME_MESSAGE)};
	const root = document.documentElement;
	const report = () => {
		const overflow = root.scrollHeight > root.clientHeight ? root.scrollHeight : 0;
		const height = Math.max(root.getBoundingClientRect().height, overflow);
		parent.postMessage({ type, height: Math.ceil(height + innerHeight - root.clientHeight) }, "*");
	};
	const observer = new ResizeObserver(report);
	observer.observe(root);
	addEventListener("DOMContentLoaded", () => observer.observe(document.body));
	addEventListener("message", (event) => {
		if (event.source === parent && event.data?.type === type) report();
	});
	addEventListener(
		"securitypolicyviolation",
		() => parent.postMessage({ type, blocked: true }, "*"),
		{ once: true },
	);
})();`;
var STYLE_END_RE = /<\/(style)/gi;
var SCRIPT_TAG_RE = /<(?=\/?script[\t\n\f\r />])/gi;
var ATTRIBUTE_RE = /[&"<>]/g;
var ENTITIES = {
	"&": "&amp;",
	"\"": "&quot;",
	"<": "&lt;",
	">": "&gt;"
};
function escapeAttribute(value) {
	return value.replace(ATTRIBUTE_RE, (char) => ENTITIES[char] ?? char);
}
/**
* The document for an isolated HTML block's frame. The block's own document is
* a sandboxed frame inside it, titled `title`, which should match the outer
* frame's title.
*/
function buildHtmlBlockFrame({ html, css = "", js = "", title = "" }) {
	const content = `<!doctype html><html><head><meta charset="utf-8">${BASE}<style>${BASE_STYLE}</style><script>${FRAME_SCRIPT}<\/script>${css.trim() ? `<style>${css.replace(STYLE_END_RE, "<\\/$1")}</style>` : ""}</head><body>${html}${js.trim() ? `<script>${js.replace(SCRIPT_TAG_RE, "\\x3c")}<\/script>` : ""}</body></html>`;
	return `<!doctype html><html><head><meta charset="utf-8">${BASE}<style>${SHELL_STYLE}</style><script>${SHELL_SCRIPT}<\/script></head><body marginwidth="0" marginheight="0"><iframe sandbox="${HTML_BLOCK_FRAME_SANDBOX}" title="${escapeAttribute(title)}" width="100%" frameborder="0" align="top" srcdoc="${escapeAttribute(content)}"></iframe></body></html>`;
}
export { SITE_HTML_IFRAME_HOSTS as a, SITE_HTML_ALLOWED_TAGS as i, SITE_HTML_ALLOWED_ATTRIBUTES as n, buildHtmlBlockFrame as o, SITE_HTML_ALLOWED_SCHEMES as r, htmlBlockFields as s, HTML_BLOCK_FRAME_SANDBOX as t };
