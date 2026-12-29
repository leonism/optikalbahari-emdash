globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { a as Fragment, i as renderComponent, m as maybeRenderHead, p as renderTemplate, t as spreadAttributes, x as unescapeHTML, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { t as renderScript } from "./script_lEKD3qE1.mjs";
import { i as getEmDashEntry, r as getEmDashCollection } from "./query_10-vWKdV.mjs";
import { t as decodeSlug } from "./slugify-Dtb-uML2_Bj89SNJD.mjs";
import { t as $$Base } from "./Base_Dt4L4XNf.mjs";
import { a as legacyDescription, c as legacyPageSchemas, i as cloudinaryTwitterImage, l as legacyTitle, n as absoluteUrl, r as cloudinaryOgImage, s as legacyOgDescription, t as SITE, u as normalizeImageSrc } from "./seo_B-27a50y.mjs";
import { t as formatDate } from "./locale_ClBhJEP9.mjs";
// src/components/PortableText.astro
createAstro("https://astro.build");
var $$PortableText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText;
	const { value } = Astro.props;
	function normalizeUrl(href = "") {
		if (href.startsWith("//")) return `https:${href}`;
		if (href.startsWith("http://")) return `https://${href.slice(7)}`;
		return href;
	}
	function isSafeHref(href = "") {
		return /^(https?:\/\/|mailto:|tel:|\/|#)/.test(href);
	}
	const components = {
		type: {
			image: ({ node }) => {
				const src = node?.asset?.url || node?.url || node?.src;
				if (!src) return null;
				const alt = node?.alt || "";
				const href = node?.link && isSafeHref(node.link) ? normalizeUrl(node.link) : null;
				const img = `<div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container"><img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" class="card-img-top img-fluid blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50;border-radius:0.25rem 0.25rem 0 0" loading="lazy" decoding="async" onload='this.style.opacity="1",this.classList.remove("loading"),this.classList.add("loaded"),this.parentElement.classList.remove("loading-skeleton")' /></div>`;
				return { html: href ? `<a href="${href}" class="d-block">${img}</a>` : img };
			},
			embed: ({ node }) => {
				const url = normalizeUrl(node?.url || "");
				if (!url) return null;
				if (/youtube\.com|youtu\.be/.test(url)) {
					const id = url.match(/(?:v=|youtu\.be\/)([^&?/]+)/)?.[1];
					if (id) return { html: `<div class="ratio ratio-16x9 my-4"><iframe src="https://www.youtube.com/embed/${id}" title="${node?.title || "Video"}" loading="lazy" allowfullscreen></iframe></div>` };
				}
				return { html: `<p><a href="${url}" rel="noopener noreferrer">${node?.title || url}</a></p>` };
			},
			htmlBlock: ({ node }) => ({ html: node?.html || "" }),
			table: ({ node }) => {
				const rows = node?.rows || [];
				if (!rows.length) return null;
				const head = rows[0]?.cells || [];
				const body = rows.slice(1);
				return { html: `<div class="table-responsive my-3"><table class="table table-bordered"><thead><tr>${head.map((c) => `<th>${c ?? ""}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${(r?.cells || []).map((c) => `<td>${c ?? ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` };
			},
			snippet: () => null
		},
		block: {
			h1: ({ node, children }) => ({ html: `<h1>${children}</h1>` }),
			h2: ({ node, children }) => ({ html: `<h2>${children}</h2>` }),
			h3: ({ node, children }) => ({ html: `<h3>${children}</h3>` }),
			h4: ({ node, children }) => ({ html: `<h4>${children}</h4>` }),
			blockquote: ({ node, children }) => ({ html: `<blockquote class="blockquote"><p>${children}</p></blockquote>` }),
			normal: ({ node, children }) => ({ html: `<p>${children}</p>` })
		},
		mark: {
			strong: ({ children }) => ({ html: `<strong>${children}</strong>` }),
			em: ({ children }) => ({ html: `<em>${children}</em>` }),
			code: ({ children }) => ({ html: `<code>${children}</code>` }),
			underline: ({ children }) => ({ html: `<u>${children}</u>` }),
			"strike-through": ({ children }) => ({ html: `<del>${children}</del>` }),
			link: ({ value: v, children }) => {
				const href = v?.href && isSafeHref(v.href) ? normalizeUrl(v.href) : "#";
				return { html: `<a href="${href}"${href.startsWith("http") ? " target=\"_blank\" rel=\"noopener noreferrer\"" : ""}>${children}</a>` };
			}
		}
	};
	function esc(s = "") {
		return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	}
	function renderChildren(node) {
		return (node.children || []).map((c) => {
			let t = esc(c.text || "");
			const marks = c.marks || [];
			for (const m of marks) if (m === "strong") t = `<strong>${t}</strong>`;
			else if (m === "em") t = `<em>${t}</em>`;
			else if (m === "code") t = `<code>${t}</code>`;
			else if (m === "underline") t = `<u>${t}</u>`;
			else if (m === "strike-through") t = `<del>${t}</del>`;
			else {
				const def = (node.markDefs || []).find((d) => d._key === m);
				if (def?._type === "link") {
					const href = def.href && isSafeHref(def.href) ? normalizeUrl(def.href) : "#";
					t = `<a href="${href}"${href.startsWith("http") ? " target=\"_blank\" rel=\"noopener noreferrer\"" : ""}>${t}</a>`;
				}
			}
			return t;
		}).join("");
	}
	function renderBlock(node) {
		if (!node) return "";
		if (node._type === "image") return components.type.image({ node })?.html || "";
		if (node._type === "embed") return components.type.embed({ node })?.html || "";
		if (node._type === "htmlBlock") return node.html || "";
		if (node._type === "table") return components.type.table({ node })?.html || "";
		if (node._type === "snippet") return "";
		if (node._type === "block") {
			const children = renderChildren(node);
			if (node.listItem || node.list_item) return `<li>${children}</li>`;
			const style = node.style || "normal";
			if (style === "h1") return `<h1>${children}</h1>`;
			if (style === "h2") return `<h2>${children}</h2>`;
			if (style === "h3") return `<h3>${children}</h3>`;
			if (style === "h4") return `<h4>${children}</h4>`;
			if (style === "blockquote") return `<blockquote class="blockquote"><p>${children}</p></blockquote>`;
			if (!children.trim()) return "";
			return `<p>${children}</p>`;
		}
		return "";
	}
	const blocks = Array.isArray(value) ? value : value ? [value] : [];
	let html = "";
	for (let i = 0; i < blocks.length; i++) {
		const b = blocks[i];
		try {
			const li = b?._type === "block" && (b.listItem || b.list_item);
			if (li) {
				const tag = li === "number" ? "ol" : "ul";
				html += `<${tag}>`;
				while (i < blocks.length && blocks[i]?._type === "block" && (blocks[i].listItem || blocks[i].list_item) === li) {
					html += renderBlock(blocks[i]);
					i++;
				}
				i--;
				html += `</${tag}>`;
			} else html += renderNodeSafe(b);
		} catch {}
	}
	function renderNodeSafe(node) {
		return renderBlock(node);
	}
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(html)}` })}`;
}, "/src/components/PortableText.astro", void 0);
// src/utils/reading-time.ts
var WORDS_PER_MINUTE = 200;
var CJK_CHARACTERS_PER_MINUTE = 500;
var WHITESPACE_REGEX = /\s+/;
var CJK_CHARACTER_REGEX = /\p{Script=Han}|\p{Script=Hangul}|\p{Script=Hiragana}|\p{Script=Katakana}/gu;
function isTextBlock(block) {
	return block._type === "block" && Array.isArray(block.children);
}
function countWords(text) {
	return text.split(WHITESPACE_REGEX).filter(Boolean).length;
}
function countCjkCharacters(text) {
	return text.match(CJK_CHARACTER_REGEX)?.length ?? 0;
}
/**
* Extract plain text from Portable Text blocks
*/
function extractText(blocks) {
	if (!blocks || !Array.isArray(blocks)) return "";
	return blocks.filter(isTextBlock).map((block) => block.children.filter((child) => child._type === "span" && typeof child.text === "string").map((span) => span.text).join("")).join(" ");
}
/**
* Calculate reading time in minutes from Portable Text content
*/
function getReadingTime(content) {
	const text = extractText(content);
	const cjkCharacterCount = countCjkCharacters(text);
	const wordCount = countWords(text.replace(CJK_CHARACTER_REGEX, " "));
	const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE + cjkCharacterCount / CJK_CHARACTERS_PER_MINUTE);
	return Math.max(1, minutes);
}
var reviews_summary_default = {
	ratingValue: 4.99,
	reviewCount: 515,
	reviews: [
		{
			"author": "Hina Nanda",
			"rating": 5,
			"text": "Andri is a nice person a very dedicated and helpful person he helped us for free though we were not knowing Bhasha being foreigner . He’s a wonderful human being .Thankyou Andri god bless you !🙌🏻👍🏻",
			"date": "2026-05-16T12:27:07.170Z"
		},
		{
			"author": "Syaifullatif Latip",
			"rating": 5,
			"text": "",
			"date": "2026-04-25T12:34:32.526Z"
		},
		{
			"author": "Reza",
			"rating": 5,
			"text": "pelayanan sangat baik, ibunya ramah juga, recommended bangett 👍",
			"date": "2026-04-14T04:32:32.943Z"
		},
		{
			"author": "Aida Agustina",
			"rating": 5,
			"text": "Pelayanan baik & mantul, kualitas sangat bagus.",
			"date": "2026-03-07T04:31:40.012Z"
		},
		{
			"author": "Fitriatun Zubaria",
			"rating": 5,
			"text": "sangat membantu bgt ibunyaaa🫶🏻",
			"date": "2026-01-11T18:43:24.041Z"
		},
		{
			"author": "rafi andzar",
			"rating": 5,
			"text": "",
			"date": "2026-01-04T06:16:28.807Z"
		},
		{
			"author": "Omar Saleh balahmar",
			"rating": 5,
			"text": "bagus sekali recomend",
			"date": "2025-12-16T10:31:33.168Z"
		},
		{
			"author": "viola Sadira",
			"rating": 5,
			"text": "Sangat baik dan ramah",
			"date": "2025-11-04T13:00:51.138Z"
		},
		{
			"author": "Jesri 2903",
			"rating": 5,
			"text": "Orang nya baik dan ramah, pengerjaan nya juga cepat....",
			"date": "2025-10-25T05:17:28.377Z"
		},
		{
			"author": "Puguh Fikri",
			"rating": 5,
			"text": "Saya akui untuk pelayanan di optik ini sungguh luar biasa. Ramah banget, Ibunya juga sabar pas saya lagi milih2 frame, dikasih rekomendasi juga yg cocok buat saya yg mana. Ownernya juga murah senyum. Harga bisalah diadu sama optik2 terkenal lainnya. Pokoknya the best kata saya mah. Mungkin satu satu",
			"date": "2025-08-21T11:43:59.507Z"
		}
	]
};
// src/components/KenapaOptikalBahari.astro
var $$KenapaOptikalBahari = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="KenapaOptikalBahari"> <div class="card-deck mb-3"> <div class="row"> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/periksa-mata-gratis/" title="Periksa Mata Gratis" role="button"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/bg-about?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/bg-about?_a=BACJ3SGT" alt="Periksa Mata Gratis" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="200" height="120" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Periksa Mata Gratis</h3> <p class="card-text">Lakukan pemeriksaan mata secara teratur untuk penglihatan yang optimal.</p> <a href="/periksa-mata-gratis/" title="Periksa Mata Gratis" class="btn btn-primary rounded-pill text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/kacamata-cicilan/" title="Kacamata Cicilan 0%" role="button"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/bg-index-arch-1?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/bg-index-arch-1?_a=BACJ3SGT" alt="Kacamata Cicilan 0%" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="200" height="120" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Kacamata Cicilan 0%</h3> <p class="card-text">Beli Kacamata nyicil tanpa DP, tanpa bunga, aman denda, tanpa riba.</p> <a href="/kacamata-cicilan/" title="Kacamata Cicilan 0%" class="btn btn-primary rounded-pill text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/optikal-bahari-kjp-kartu-jakarta-pintar/" role="button" title="Menerima Pembayaran KJP"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/bg-kjp?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/bg-kjp?_a=BACJ3SGT" alt="Terima Pembayaran KJP" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="200" height="120" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Terima Pembayaran KJP</h3> <p class="card-text">Kami menerima pembayaran kacamata dengan Kartu Jakarta Pintar.</p> <a href="/optikal-bahari-kjp-kartu-jakarta-pintar/" title="Menerima Pembayaran KJP" class="btn btn-primary rounded-pill text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> </div> </div> </section>`;
}, "/src/components/KenapaOptikalBahari.astro", void 0);
// src/components/HomeCardsBenefit.astro
var $$HomeCardsBenefit = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="KenapaOptikalBahari-benefit"> <div class="card-deck mb-3"> <div class="row"> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/testimoni/" role="button" title="Testimoni Pelanggan"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-010?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-010?_a=BACJ3SGT" alt="Testimoni Pelanggan" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Testimoni Pelanggan</h3> <p class="card-text">Testimoni Pelanggan dan Konsumen Kami: Bukti Kepercayaan dan Kepuasan</p> <a href="/testimoni/" class="btn btn-primary rounded-pill text-white text-white" title="Testimoni Pelanggan"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-6 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/kenapa-optikal-bahari/" role="button" title="Kenapa Optikal Bahari"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-012?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-012?_a=BACJ3SGT" alt="Kenapa Optikal Bahari" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Kenapa Optikal Bahari</h3> <p class="card-text">Tempat Jual Kacamata Keren, Terbaik, Tanpa Ribet dan Gak Pake Lama</p> <a href="/kenapa-optikal-bahari/" class="btn btn-primary rounded-pill text-white text-white" title="Kenapa Optikal Bahari"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-6 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/lokasi/" role="button" title="Lokasi Optikal Bahari"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-013?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-013?_a=BACJ3SGT" alt="Lokasi Optikal Bahari" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Lokasi Optikal Bahari</h3> <p class="card-text">Segera rencanakan kunjungan anda ke Optikal Bahari.</p> <a href="/lokasi/" class="btn btn-primary rounded-pill text-white text-white" title="Lokasi Optikal Bahari"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> </div> </div> </section>`;
}, "/src/components/HomeCardsBenefit.astro", void 0);
// src/components/HomeCardsGlasses.astro
var $$HomeCardsGlasses = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="TipsKacamata"> <div class="card-deck mb-3"> <div class="row"> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/tips-kacamata/" role="button" title="Tips Memilih Kacamata Sesuai Wajah"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/kpop-female-01/kpop-female-sunglasses-00?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/kpop-female-01/kpop-female-sunglasses-00?_a=BACJ3SGT" alt="Tips Memilih Kacamata Sesuai Wajah" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Tips Memilih Kacamata Sesuai Wajah</h3> <p class="card-text">Pentingnya mengenali bentuk wajah dalam memilih kacamata, baca lengkapnya disini.</p> <a class="btn btn-primary rounded-pill text-decoration-none text-white" href="/tips-kacamata/" role="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/tips-kacamata-pemula-nyaman-dipakai/" role="button" title="Tips Memilih Kacamata Bagi Pemula"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/tips-kacamata-kpop/tips-kacamata-pemula-nyaman-dipakai-02?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/tips-kacamata-kpop/tips-kacamata-pemula-nyaman-dipakai-02?_a=BACJ3SGT" alt="Tips Memilih Kacamata Bagi Pemula" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Tips Memilih Kacamata Bagi Pemula</h3> <p class="card-text">Baca tips &amp; trik untuk memilih kacamata yang sesuai dengan karakteristik fisik kamu.</p> <a class="btn btn-primary rounded-pill text-decoration-none text-white" href="/tips-kacamata-pemula-nyaman-dipakai/" role="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> <div class="col-12 col-md-12 col-lg-4 mb-5"> <div class="card shadow h-100 p-0 rounded hover-zoomin loading-skeleton"> <a href="/tips-kacamata-gaya-rambut/" role="button" title="Tips kacamata berdasarkan gaya rambut"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container" style="background-image:url('https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_blur:1000,f_avif,q_auto:low,w_50/v1/posts/french-girl/french-girl-02-min?_a=BACJ3SGT');background-size:cover;background-position:center"> <img src="https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_225,q_auto:eco,w_400/v1/posts/french-girl/french-girl-02-min?_a=BACJ3SGT" alt="Tips Memilih Kacamata Berdasarkan Gaya Rambut" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"> </div> </a> <div class="card-body"> <h3 class="card-title"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-green" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"></path></svg> Tips Memilih Kacamata Berdasarkan Rambut</h3> <p class="card-text">Sedang milih kacamata berdasarkan gaya rambut kamu? Baca dulu detail lengkapnya disini.</p> <a href="/tips-kacamata-gaya-rambut/" class="btn btn-primary rounded-pill text-white text-decoration-none" role="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-inline text-white" aria-hidden="true" focusable="false"><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm41-159c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l39-39-150.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l150.1 0-39-39c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l80 80c9.4 9.4 9.4 24.6 0 33.9l-80 80z"></path></svg> Lebih Lanjut</a> </div> </div> </div> </div> </div> </section>`;
}, "/src/components/HomeCardsGlasses.astro", void 0);
// src/components/SnippetBlock.astro
createAstro("https://astro.build");
var $$SnippetBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SnippetBlock;
	const { name } = Astro.props;
	return renderTemplate`${name === "home-cards-main" ? renderTemplate`${renderComponent($$result, "KenapaOptikalBahari", $$KenapaOptikalBahari, {})}` : name === "home-cards-benefit" ? renderTemplate`${renderComponent($$result, "HomeCardsBenefit", $$HomeCardsBenefit, {})}` : name === "home-cards-glasses" ? renderTemplate`${renderComponent($$result, "HomeCardsGlasses", $$HomeCardsGlasses, {})}` : null}`;
}, "/src/components/SnippetBlock.astro", void 0);
// src/components/LokasiBody.astro
var $$LokasiBody = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="card-deck mb-3"> <div class="card shadow p-3 mb-5 rounded"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container dark-mode-dim"><img src="https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,e_sharpen:100,f_auto,g_auto:subject,q_auto:good/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-07?_a=BACJ3SGT,w_768,h_432" alt="Bendungan Jago 447, Kemayoran Jakarta Pusat" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="768" height="432" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div> <div class="card-body"> <h3 class="card-title">Biarkan Mata Anda Bersinar Bersama Optikal Bahari!</h3> <p class="card-text text-start">
Ingin kembali melihat dunia dengan jernih dan penuh warna? Bosan dengan kacamata yang berat dan memburam? Optikal Bahari ada untuk Anda! <strong>Bukan cuma pemeriksaan mata gratis</strong>, kami menawarkan pengalaman lebih dari itu, bayangkan :
</p> <ul> <li><strong>Senyum hangat</strong> dari staf kami yang siap menyambut dan membantu Anda dengan sepenuh hati.</li> <li><strong>Pemeriksaan mata yang cepat dan akurat</strong> menggunakan teknologi terdini, tanpa antrean panjang yang membosankan.</li> <li><strong>Pilihan kacamata yang beragam dari brand ternama</strong>, sesuai dengan gaya dan kebutuhan Anda.</li> <li><strong>Program cicilan ringan yang tak memberatkan</strong>, serta pembayaran melalui KJP untuk kemudahan Anda</li> <li><strong>Garansi 1 Tahun</strong>, setiap pembeli kacamata di Optikal Bahari mendapatkan garansi selama satu tahun dari pembelian.</li> <li><strong>Goodie Bag Exclusive</strong>, berisi hardcase untuk melindungi kacamata, cairan pembersih kacamata dan lap microfiber, melengkapi pembelian anda.</li> <li><strong>Service kacamata profesional gratis</strong> untuk menjaga kacamata Anda tetap awet dan nyaman.</li> </ul> <p class="card-text text-start">
Tak hanya itu, kami juga ingin menjadi teman Anda dalam menjaga kesehatan mata. Tim kami yang ramah dan profesional siap menjawab segala pertanyaan Anda seputar kesehatan mata, membantu Anda memilih kacamata yang tepat, dan memberikan tips-tips bermanfaat. Jangan biarkan penglihatan yang kabur menghalangi Anda menikmati indahnya dunia. Optikal Bahari, lebih dari sekadar optik kacamata, kami adalah mitra Anda untuk penglihatan yang jernih dan masa depan yang cerah.
</p> <p class="card-text text-start">
Segera rencanakan kunjungan anda ke Optikal Bahari untuk pemeriksaan mata dan staff ramah kami siap untuk melayani anda. Kami berlokasi di Jl. Bend. Jago No.447, RW.1, Utan Panjang, Kec. Kemayoran, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10650. Kami memberikan layanan <a href="/periksa-mata-gratis/" title="pemeriksaan mata gratis">pemeriksaan mata gratis</a>, proses cepat dan akurat dengan alat komputerisasi digital, ada <a href="/kacamata-cicilan/" title="kacamata cicilan">program cicilan ringan</a> dan tidak memberatkan, bisa melakukan <a href="/optikal-bahari-kjp-kartu-jakarta-pintar/" title="bayar kacamata bayar dengan KJP">pembayaran melalui KJP</a> dan juga service kacamata.Untuk respond yang lebih cepat, silahkan menghubungi kami di nomor HP/WA ini
<a href="https://api.whatsapp.com/send?phone=6281932235445&text=Hallo%2C+saya+butuh+informasi+lebih+lanjut+mengenai+Optikal+Bahari" id="WhatsAppClick" class="WhatsAppCall" title="Call WhatsApp">+6281932235445</a>
atau kunjungi
<a href="https://www.facebook.com/optikalbahari" id="FBClick" title="Facebook Page Optikal Bahari" class="FacebookPage">Facebook Fan</a>
Page kami.
<em>(Optikal Bahari)</em> </p> <h3 class="card-title">Lokasi Kami</h3> <div class="container-fluid"> <div class="map-responsive"> <iframe title="Peta Lokasi Optikal Bahari - Jl. Bend. Jago No.447, Kemayoran, Jakarta Pusat" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.7666623127143!2d106.85569731476888!3d-6.161996895538745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5a43786850d%3A0x9802c727c074ae8c!2sBahari%20Optical!5e0!3m2!1sen!2sid!4v1671236028422!5m2!1sen!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
          </iframe> </div> </div> </div> </div> </div>`;
}, "/src/components/LokasiBody.astro", void 0);
// src/components/KontakBody.astro
var $$KontakBody = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="card-deck mb-3"> <div class="card shadow p-3 mb-5 rounded"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container dark-mode-dim"><img src="https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,e_sharpen:100,f_auto,g_auto:subject,q_auto:good/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-6?_a=BACJ3SGT,w_768,h_432" alt="Hubungi Optikal Bahari" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="768" height="432" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div> <div class="card-body"> <h3 class="card-title">Hubungi Optikal Bahari</h3> <p class="card-text text-start">
Merasa bingung tentang kacamata dan pemeriksaan mata? Anda tidak sendirian, baik itu untuk pertama kali menggunakan kacamata, mengganti kacamata lama, atau sekadar melakukan pemeriksaan rutin, wajar jika Anda memiliki banyak pertanyaan. Di Optikal Bahari, kami memahami kekhawatiran dan kebingungan Anda. Itulah mengapa kami hadir sebagai mitra terpercaya untuk memberikan solusi kacamata dan kesehatan mata Anda.
</p> <p class="card-text text-start">
Dengan pengalaman lebih dari 40 tahun, kami telah membantu banyak pelanggan mendapatkan kacamata yang tepat dan pemeriksaan mata yang menyeluruh. Staff Optikal Bahari yang ramah dan profesional siap menjawab segala pertanyaan Anda dengan jelas dan informatif. Kami akan membantu Anda memahami jenis kacamata yang sesuai dengan kebutuhan dan gaya hidup Anda, serta menjelaskan berbagai pilihan lensa yang tersedia. Selain itu, kami juga menyediakan layanan pemeriksaan mata komprehensif oleh Optimetri yang berpengalaman.
</p> <div class="contact-form-container my-4 p-4 p-md-5"> <h3 class="card-title">Kirim Pesan via WhatsApp</h3> <form id="whatsapp-form" aria-label="Formulir Kontak via WhatsApp"> <div class="form-floating mb-3"> <input type="text" id="wa-name" class="form-control" placeholder="Nama Lengkap Anda" required aria-required="true"> <label for="wa-name">Nama Lengkap</label> </div> <div class="form-floating mb-3"> <select id="wa-needs" class="form-select" required aria-required="true" aria-label="Pilih Kebutuhan Pelayanan"> <option value="" disabled selected>Pilih salah satu...</option> <option value="Tanya Kacamata">Tanya Frame Kacamata</option> <option value="Ganti Lensa">Ganti Lensa / Resep</option> <option value="Periksa Mata">Jadwal Periksa Mata</option> <option value="Lainnya">Lainnya</option> </select> <label for="wa-needs">Kebutuhan Pelayanan</label> </div> <div class="form-floating mb-4"> <textarea id="wa-message" class="form-control" placeholder="Tulis detail pertanyaan di sini..." style="height: 130px" required aria-required="true"></textarea> <label for="wa-message">Tulis Detail Pesan / Pertanyaan</label> </div> <div class="d-grid gap-2"> <button type="submit" class="mt-3 btn btn-primary btn-lg py-3 rounded-pill fw-semibold shadow-sm text-uppercase d-flex justify-content-center align-items-center text-white"> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-whatsapp me-2" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.53a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path></svg>
Kirim via WhatsApp
</button> </div> </form> </div> <p class="card-text text-start">
Proses mendapatkan kacamata baru di Optikal Bahari terasa mudah dan menyenangkan. Kami menyediakan berbagai pilihan kacamata dari brand ternama dengan kualitas terbaik. Anda dapat dengan bebas mencoba berbagai model dan berkonsultasi dengan staf kami untuk mendapatkan rekomendasi. Kami juga menawarkan harga yang kompetitif dan proses pemeriksaan & service kacamata secara gratis. Tim kami yang berpengalaman siap menjawab pertanyaan Anda dengan jelas dan informatif. Kami juga akan membantu Anda memilih kacamata yang tepat sesuai dengan kebutuhan, gaya dan seputar kebubutuhan anda dalam pemakaian kacamata, atau pemeriksaan mata. Segera hubungi kami melalui pengisian kontak dibawah ini. Untuk respond yang lebih cepat, silahkan menghubungi kami di nomor HP/WA ini
<a href="https://api.whatsapp.com/send?phone=6281932235445&text=Hallo%2C+saya+butuh+informasi+lebih+lanjut+mengenai+Optikal+Bahari" id="WhatsAppClick" class="WhatsAppCall" title="Call WhatsApp">+6281932235445</a>
atau kunjungi
<a href="https://www.facebook.com/optikalbahari" id="FBClick" title="Facebook Page Optikal Bahari" class="FacebookPage">Facebook Fan</a>
Page kami.
<em>(Optikal Bahari)</em> </p> </div> </div> </div>${renderScript($$result, "/src/components/KontakBody.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/KontakBody.astro", void 0);
// src/components/TestimoniIntro.astro
var $$TestimoniIntro = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="card-deck mb-3"> <div class="card p-3 mb-5"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container dark-mode-dim"><img src="https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,e_sharpen:100,f_auto,g_auto:subject,q_auto:good/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-4?_a=BACJ3SGT,w_768,h_432" alt="Periksakan Mata Anda Secara Rutin" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="768" height="432" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div> <div class="card-body"> <h3 class="card-title">Testimoni Pelanggan dan Konsumen Kami: Bukti Kepercayaan dan Kepuasan</h3> <p class="card-text text-start">
Di tengah perubahan zaman dan derasnya arus informasi di era digital ini, menjaga konsistensi layanan dan kualitas bukan perkara mudah. Namun, dengan pengalaman lebih dari 40+ tahun di bisnis optik & kacamata, kami telah mempelajari banyak hal berharga dalam mewujudkannya. Namun, dengan pengalaman dan strategi yang tepat, Optikal Bahari berkomitmen untuk terus memberikan layanan dan kualitas terbaik bagi pelanggan.
</p> <p class="card-text text-start">
Testimoni-testimoni ini merupakan bukti nyata dari kepercayaan dan kepuasan pelanggan terhadap Optikal Bahari. Kami berkomitmen untuk selalu memberikan pelayanan terbaik dan produk berkualitas tinggi kepada seluruh pelanggan. Berikut adalah beberapa testimoni dari pelanggan setia kami, yang juga dapat Anda lihat secara online di
<a href="https://search.google.com/local/reviews?placeid=ChIJDYWGN6T1aS4RjK50wCfHApg" title="Optikal Bahari Google My Busiess Review Page" class="GoogleMyBusiness" id="OptikalBahariGMB">Google My Business Optikal Bahari</a>
dengan hasil 5 bintang dari 514 ulasan konsumen:
</p> </div> </div> </div>`;
}, "/src/components/TestimoniIntro.astro", void 0);
// src/components/TestimoniBottom.astro
var $$TestimoniBottom = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="card p-3 mb-5"> <div class="image-ratio-wrapper 16x9 loading-skeleton blur-up-container dark-mode-dim"><img src="https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,e_sharpen:100,f_auto,g_auto:subject,q_auto:good/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-5?_a=BACJ3SGT,w_768,h_432" alt="Testimoni Konsumen Optikal Bahari" class="card-img-top blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="768" height="432" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)"></div> <div class="card-body"> <h3 class="card-title">Bukti Nyata Kepercayaan dan Kepuasan: Suara Pelanggan Optikal Bahari</h3> <p class="card-text text-start">
Bagi Optikal Bahari, testimoni-testimoni ini bukan sekadar pujian, melainkan amanah dan tanggung jawab untuk terus memberikan yang terbaik. Kami berkomitmen untuk selalu menjaga kualitas layanan dan produk, serta meningkatkannya dari waktu ke waktu. Komitmen ini didasari oleh keyakinan kami bahwa setiap pelanggan berhak mendapatkan pengalaman terbaik dalam memenuhi kebutuhan kacamata mereka. Kami percaya bahwa kepuasan pelanggan adalah kunci utama dalam membangun bisnis yang berkelanjutan dan terpercaya.
</p> <p class="card-text text-start">
Oleh karena itu, kami ingin mengucapkan terima kasih kepada seluruh pelanggan yang telah memberikan testimoni dan kepercayaannya kepada Optikal Bahari. Kami akan terus berusaha keras untuk memberikan pelayanan dan produk terbaik, demi menghadirkan senyuman dan kebahagiaan bagi setiap pelanggan yang datang kepada kami.
</p> </div> </div>`;
}, "/src/components/TestimoniBottom.astro", void 0);
// src/pages/[slug].astro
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
	if (!slug || (/* @__PURE__ */ new Set([
		"posts",
		"pages",
		"category",
		"tag",
		"search",
		"api",
		"rss.xml",
		"404",
		"404.html",
		"sitemap.xml",
		"sitemap-images.xml",
		"robots.txt",
		"llms.txt",
		"llms-full.txt"
	])).has(slug)) return Astro.rewrite("/404");
	let entry = null;
	let collection = "pages";
	let err = null;
	let cacheHint = void 0;
	{
		const r = await getEmDashEntry("pages", slug);
		err = r.error;
		cacheHint = r.cacheHint;
		entry = r.entry;
	}
	if (err) throw err;
	if (!entry) {
		const r = await getEmDashEntry("posts", slug);
		if (r.error) throw r.error;
		cacheHint = r.cacheHint;
		entry = r.entry;
		collection = "posts";
	}
	const isTestimonials = slug === "testimoni";
	const isTipsTrik = slug === "tips-trik-kacamata";
	const isLokasi = slug === "lokasi";
	const isKontak = slug === "kontak";
	const reviewCursor = Astro.url.searchParams.get("reviews_cursor") ?? void 0;
	let reviewEntries = [];
	let reviewNextCursor;
	let tipsSections = [];
	if (isTipsTrik) for (const c of [
		{
			id: "posts-category-lensa",
			slug: "lensa"
		},
		{
			id: "posts-category-info",
			slug: "info"
		},
		{
			id: "posts-category-trend",
			slug: "trend"
		}
	]) try {
		const r = await getEmDashCollection("posts", {
			where: { category: c.slug },
			orderBy: { published_at: "desc" },
			limit: 3
		});
		tipsSections.push({
			id: c.id,
			posts: r.entries || []
		});
	} catch {
		tipsSections.push({
			id: c.id,
			posts: []
		});
	}
	if (isTestimonials) try {
		const result = await getEmDashCollection("reviews", {
			limit: 12,
			cursor: reviewCursor,
			orderBy: { published_at_source: "desc" }
		});
		if (result.error) console.warn("Reviews collection is not ready yet:", result.error);
		else {
			reviewEntries = result.entries ?? [];
			reviewNextCursor = result.nextCursor;
		}
	} catch (error) {
		console.warn("Reviews collection is not ready yet:", error);
	}
	if (Astro.cache?.enabled && cacheHint) Astro.cache.set(cacheHint);
	if (!entry) return Astro.rewrite("/404");
	const d = entry.data;
	const rawTitle = d.seo_title || d.og_title || d.title || "";
	const { ogTitle, fullTitle } = legacyTitle(rawTitle);
	const description = legacyDescription(d.seo_description || d.excerpt, d.seo_description);
	const ogDescription = legacyOgDescription(d.seo_description || d.excerpt, d.seo_description);
	const canonical = d.canonical_url || absoluteUrl(`/${slug}/`);
	const robots = d.robots || void 0;
	const sourceImage = normalizeImageSrc(d.og_image, Astro.url.origin) || normalizeImageSrc(d.featured_image, Astro.url.origin) || void 0;
	const ogImage = cloudinaryOgImage(sourceImage) || void 0;
	const twitterImage = cloudinaryTwitterImage(sourceImage) || void 0;
	const imageAlt = d.og_image?.alt || d.featured_image?.alt || d.title || ogTitle;
	const publishedAt = entry.data.publishedAt ?? null;
	collection === "posts" && getReadingTime(entry.data.content);
	publishedAt && formatDate(publishedAt, "long");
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
			url: `${SITE.url}/${slug}/`
		}]
	});
	const rawBlocks = Array.isArray(entry.data.content) ? [...entry.data.content] : [];
	const hasSnippets = rawBlocks.some((b) => b?._type === "snippet" && b.name);
	const groups = [];
	let _buf = [];
	const _flush = () => {
		if (_buf.length) {
			groups.push({
				kind: "pt",
				blocks: _buf
			});
			_buf = [];
		}
	};
	for (const b of rawBlocks) if (b?._type === "snippet" && b.name) {
		_flush();
		groups.push({
			kind: "snippet",
			name: String(b.name)
		});
	} else if (b?._type === "image" && _buf.length > 0) {
		_flush();
		_buf.push(b);
	} else _buf.push(b);
	_flush();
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
		"type": collection === "posts" ? "article" : "website",
		"publishedTime": publishedAt?.toISOString?.() ?? null,
		"modifiedTime": entry.data.updatedAt?.toISOString?.() ?? null,
		"jsonLd": ld,
		"content": {
			collection,
			id: entry.data.id,
			slug
		},
		"mastheadTitle": ogTitle,
		"mastheadSubtitle": d.subtitle || description,
		"mastheadImage": cloudinaryOgImage(normalizeImageSrc(d.featured_image, Astro.url.origin) || sourceImage) || void 0,
		"mastheadImageAlt": imageAlt,
		"data-astro-cid-z7xolria": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<div class="container container-overlap" data-astro-cid-z7xolria> <div class="row" data-astro-cid-z7xolria> <article class="col-lg-10 col-md-10 mx-auto" data-astro-cid-z7xolria> ${isLokasi ? renderTemplate`${renderComponent($$result, "LokasiBody", $$LokasiBody, { "data-astro-cid-z7xolria": true })}` : isKontak ? renderTemplate`${renderComponent($$result, "KontakBody", $$KontakBody, { "data-astro-cid-z7xolria": true })}` : isTestimonials ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` ${renderComponent($$result, "TestimoniIntro", $$TestimoniIntro, { "data-astro-cid-z7xolria": true })} <section class="card shadow p-4 mb-5 rounded" aria-labelledby="reviews-title" data-astro-cid-z7xolria> <div class="card-body" data-astro-cid-z7xolria> <h3 id="reviews-title" class="card-title" data-astro-cid-z7xolria>Ulasan pelanggan Optikal Bahari</h3> <p class="card-text" data-astro-cid-z7xolria>Rating ${reviews_summary_default.ratingValue}/5 dari ${reviews_summary_default.reviewCount} ulasan Google.</p> <div class="reviews__list row" data-astro-cid-z7xolria> ${reviewEntries.map((review) => renderTemplate`<div class="col-12 col-md-6 mb-4" data-astro-cid-z7xolria> <article class="review-card card shadow-sm h-100 p-3 border-0" data-astro-cid-z7xolria> <div class="d-flex align-items-center gap-3 mb-2" data-astro-cid-z7xolria> ${review.data.reviewer_photo_url ? renderTemplate`<img${addAttribute(review.data.reviewer_photo_url, "src")} alt="" loading="lazy" width="48" height="48" style="border-radius:50%;object-fit:cover" data-astro-cid-z7xolria>` : renderTemplate`<div style="width:48px;height:48px;border-radius:50%;background:#e9ecef;display:flex;align-items:center;justify-content:center;font-weight:700;color:#555" data-astro-cid-z7xolria>${(review.data.reviewer_name || "P").slice(0, 1)}</div>`} <div data-astro-cid-z7xolria> <p class="mb-0 fw-bold" data-astro-cid-z7xolria>${review.data.reviewer_name || "Pelanggan"}</p> <p class="mb-0 text-warning small" data-astro-cid-z7xolria>${"★".repeat(Math.max(0, Math.min(5, Number(review.data.stars) || 5)))}${"☆".repeat(Math.max(0, 5 - Math.max(0, Math.min(5, Number(review.data.stars) || 5))))}</p> </div> </div> ${review.data.review_date && renderTemplate`<p class="mb-2 text-muted small" data-astro-cid-z7xolria>${review.data.review_date}</p>`} <p class="mb-0 card-text" data-astro-cid-z7xolria>${review.data.review_text || ""}</p> </article> </div>`)} </div> ${reviewNextCursor && renderTemplate`<a class="btn btn-primary rounded-pill text-white"${addAttribute(`/testimoni/?reviews_cursor=${encodeURIComponent(reviewNextCursor)}`, "href")} data-astro-cid-z7xolria>Ulasan berikutnya</a>`} </div> </section> ${renderComponent($$result, "TestimoniBottom", $$TestimoniBottom, { "data-astro-cid-z7xolria": true })} ` })}` : isTipsTrik ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` ${tipsSections.map((sec) => renderTemplate`<section${addAttribute(sec.id, "id")} data-astro-cid-z7xolria><div class="card-deck mb-3" data-astro-cid-z7xolria><div class="row" data-astro-cid-z7xolria> ${sec.posts.map((post, idx) => {
		const d = post.data || {};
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
		return renderTemplate`<div${addAttribute(idx === 0 ? "col-12 col-md-12 col-lg-4 mb-5" : "col-12 col-md-6 col-lg-4 mb-5", "class")} data-astro-cid-z7xolria> <div class="card shadow p-0 rounded hover-zoomin" data-astro-cid-z7xolria> ${img && renderTemplate`<a${addAttribute(href, "href")}${addAttribute(d.title, "title")} data-astro-cid-z7xolria><div class="image-ratio-wrapper ratio-16x9 loading-skeleton blur-up-container" data-astro-cid-z7xolria><img${addAttribute(img, "src")}${addAttribute(d.featured_image?.alt || d.title || "", "alt")} class="card-img-top img-fluid blur-target transition-opacity loading" style="object-fit:cover;object-position:center;width:100%;height:100%;opacity:50" loading="lazy" decoding="async" width="400" height="225" onload="this.style.opacity=&quot;1&quot;,this.classList.remove(&quot;loading&quot;),this.classList.add(&quot;loaded&quot;),this.parentElement.classList.remove(&quot;loading-skeleton&quot;)" data-astro-cid-z7xolria></div></a>`} <div class="card-body" data-astro-cid-z7xolria> <h3 class="card-title" data-astro-cid-z7xolria>${d.title}</h3> ${d.excerpt && renderTemplate`<p class="card-text" data-astro-cid-z7xolria>${d.excerpt}</p>`} <a class="btn btn-primary rounded-pill mt-3 text-white"${addAttribute(href, "href")} data-astro-cid-z7xolria>Lebih Lanjut</a> </div> <div class="card-footer" data-astro-cid-z7xolria><small class="text-muted" data-astro-cid-z7xolria>Posted by ${author}${date ? `, on ${date}` : ""} · <span class="reading-time" title="Estimated read time" data-astro-cid-z7xolria>${mins} mins read</span></small></div> </div> </div>`;
	})} </div></div></section>`)} ` })}` : groups.map((g, i) => g.kind === "snippet" ? renderTemplate`${renderComponent($$result, "SnippetBlock", $$SnippetBlock, {
		"name": g.name,
		"data-astro-cid-z7xolria": true
	})}` : renderTemplate`<div class="card-deck mb-3" data-astro-cid-z7xolria> <div class="card shadow p-3 mb-5 rounded" data-astro-cid-z7xolria> ${g.blocks[0]?._type === "image" && renderTemplate`${renderComponent($$result, "PortableText", $$PortableText, {
		"value": [g.blocks[0]],
		"data-astro-cid-z7xolria": true
	})}`} <div class="card-body" data-astro-cid-z7xolria>  <div class="card-text text-start typeset typeset-docs"${spreadAttributes(i === 0 ? entry.edit.content : {})} data-astro-cid-z7xolria> ${renderComponent($$result, "PortableText", $$PortableText, {
		"value": g.blocks[0]?._type === "image" ? g.blocks.slice(1) : g.blocks,
		"data-astro-cid-z7xolria": true
	})} </div> </div> </div> </div>`)} ${!hasSnippets && !isTipsTrik && !isLokasi && !isKontak && !isTestimonials && renderTemplate`${renderComponent($$result, "KenapaOptikalBahari", $$KenapaOptikalBahari, { "data-astro-cid-z7xolria": true })}`} </article> </div> </div> ` })}`;
}, "/src/pages/[slug].astro", void 0);
var $$file = "/Volumes/DATA/emdash/optikalbahari/src/pages/[slug].astro";
var $$url = "/[slug]";
// \0virtual:astro:page:src/pages/[slug]@_@astro
var page = () => _slug__exports;
export { page };
