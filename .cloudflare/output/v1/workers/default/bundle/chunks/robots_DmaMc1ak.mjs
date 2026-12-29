globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { env } from "cloudflare:workers";
// migration/robots-production.txt?raw
var robots_production_default = "# ==========================================\n# ROBOTS.TXT for https://www.optikalbahari.com\n# Strategy: Open Access (Except System Folders)\n# ==========================================\n\nUser-agent: *\nAllow: /\n\n# Block the specific folder\nDisallow: /cgi-bin/\n\n# Block Cloudflare's system folder\nDisallow: /cdn-cgi/\n\nUser-agent: *\nDisallow: /api/reviews/\n\n# ==========================================\n# SITEMAPS\n# ==========================================\nSitemap: https://www.optikalbahari.com/sitemap.xml\nSitemap: https://www.optikalbahari.com/sitemap-images.xml\n\n\n# As a condition of accessing this website, you agree to abide by the following\n# content signals:\n\n# (a)  If a Content-Signal = yes, you may collect content for the corresponding\n#      use.\n# (b)  If a Content-Signal = no, you may not collect content for the\n#      corresponding use.\n# (c)  If the website operator does not include a Content-Signal for a\n#      corresponding use, the website operator neither grants nor restricts\n#      permission via Content-Signal with respect to the corresponding use.\n\n# The content signals and their meanings are:\n\n# search:   building a search index and providing search results (e.g., returning\n#           hyperlinks and short excerpts from your website's contents). Search does not\n#           include providing AI-generated search summaries.\n# ai-input: inputting content into one or more AI models (e.g., retrieval\n#           augmented generation, grounding, or other real-time taking of content for\n#           generative AI search answers).\n# ai-train: training or fine-tuning AI models.\n\n# ANY RESTRICTIONS EXPRESSED VIA CONTENT SIGNALS ARE EXPRESS RESERVATIONS OF\n# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT\n# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.\n\n# BEGIN Cloudflare Managed content\n\nUser-agent: *\nContent-Signal: search=yes,ai-train=no\nAllow: /\n\nUser-agent: Amazonbot\nAllow: /\n\nUser-agent: Applebot-Extended\nAllow: /\n\nUser-agent: Bytespider\nAllow: /\n\nUser-agent: CCBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: CloudflareBrowserRenderingCrawler\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: meta-externalagent\nAllow: /\n\n# END Cloudflare Managed Content\n";
// src/pages/robots.txt.ts
var robots_txt_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const runtimeEnv = env;
	const body = typeof runtimeEnv.EMDASH_SITE_URL === "string" && runtimeEnv.EMDASH_SITE_URL.length > 0 ? "User-agent: *\nDisallow: /\n" : robots_production_default;
	return new Response(body.endsWith("\n") ? body : body + "\n", { headers: {
		"Content-Type": "text/plain; charset=utf-8",
		"Cache-Control": "public, max-age=0, must-revalidate"
	} });
};
// \0virtual:astro:page:src/pages/robots.txt@_@ts
var page = () => robots_txt_exports;
export { page };
