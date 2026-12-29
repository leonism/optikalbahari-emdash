import type { APIRoute } from "astro";
import { getEmDashEntry, decodeSlug } from "emdash";
import { SITE } from "@/utils/seo";
import { ptToMd } from "@/utils/content/markdown";

export const GET: APIRoute = async ({ params }) => {
  const slug = decodeSlug(params.slug);
  if (!slug) return new Response("Not found", { status: 404 });
  let entry: any = null;
  let r = await getEmDashEntry("pages", slug);
  entry = r.entry;
  if (!entry) { r = await getEmDashEntry("posts", slug); entry = r.entry; }
  if (!entry) return new Response("Not found", { status: 404 });
  const d: any = entry.data || {};
  const fm = [
    "---",
    `title: ${JSON.stringify(d.title || "")}`,
    d.description || d.seo_description ? `description: ${JSON.stringify(d.seo_description || d.description || "")}` : null,
    d.subtitle ? `subtitle: ${JSON.stringify(d.subtitle)}` : null,
    d.lang ? `lang: ${JSON.stringify(d.lang)}` : null,
    `url: ${SITE.url}/${slug}/`,
    "---",
  ].filter(Boolean).join("\n");
  const body = ptToMd(d.content || []);
  return new Response(`${fm}\n\n# ${d.title || ""}\n\n${body}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Markdown-Tokens": "true",
      "Vary": "Accept",
    },
  });
};
