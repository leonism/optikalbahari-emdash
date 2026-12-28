import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

const SITE = (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "");
function esc(s: string) { return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function imgUrl(img: any): string | undefined {
  if (!img) return undefined;
  if (typeof img === "string") return img;
  if (img.src) return img.src;
  return undefined;
}

export const GET: APIRoute = async () => {
  const [posts, pages] = await Promise.all([
    getEmDashCollection("posts", { orderBy: { published_at: "desc" }, limit: 500 }),
    getEmDashCollection("pages", { limit: 500 }),
  ]);
  const entries = [...pages.entries.map((e:any)=>({e, kind:"pages"})), ...posts.entries.map((e:any)=>({e, kind:"posts"}))];
  const items: string[] = [];
  for (const {e} of entries) {
    const slug = e.id; if (!slug) continue;
    const loc = `${SITE}/${slug}/`;
    const images: string[] = [];
    const featured = imgUrl(e.data?.featured_image);
    if (featured) images.push(featured);
    for (const b of (e.data?.content || [])) {
      if (b?._type === "image") { const u = imgUrl(b); if (u) images.push(u); }
    }
    const uniq = [...new Set(images)].filter(Boolean);
    if (uniq.length === 0) continue;
    items.push(`  <url><loc>${esc(loc)}</loc>${uniq.map(u=>`<image:image><image:loc>${esc(u)}</image:loc></image:image>`).join("")}</url>`);
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${items.join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
