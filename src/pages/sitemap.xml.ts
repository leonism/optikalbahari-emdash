import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

const SITE = (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "");

function esc(s: string) { return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

export const GET: APIRoute = async () => {
  const [posts, pages] = await Promise.all([
    getEmDashCollection("posts", { orderBy: { published_at: "desc" }, limit: 500 }),
    getEmDashCollection("pages", { limit: 500 }),
  ]);
  const urls: Array<{loc:string; lastmod?:string}> = [
    { loc: `${SITE}/` },
    { loc: `${SITE}/posts/` },
  ];
  for (const e of pages.entries) {
    const slug = e.id;
    if (!slug) continue;
    urls.push({ loc: `${SITE}/${slug}/`, lastmod: e.data.updatedAt?.toISOString?.() });
  }
  for (const e of posts.entries) {
    const slug = e.id;
    if (!slug) continue;
    urls.push({ loc: `${SITE}/${slug}/`, lastmod: e.data.updatedAt?.toISOString?.() });
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod?`<lastmod>${u.lastmod}</lastmod>`:""}</url>`).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
