export const prerender = false;

import type { APIRoute } from "astro";
import { search, SearchUnavailableError } from "emdash";

export const GET: APIRoute = async ({ url }) => {
  const q = url.searchParams.get("q")?.trim() ?? "";
  if (!q) {
    return Response.json({ q, items: [], unavailable: false }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const result = await search(q, { collections: ["posts"], limit: 20 });
    const items = (result.items ?? []).map((item) => {
      const title = item.title ?? "Untitled";
      const snippet = item.snippet?.replaceAll("<mark>", "").replaceAll("</mark>", "") === title ? undefined : item.snippet;
      return {
        title,
        snippet,
        url: `/${item.slug ?? item.id}/`,
      };
    });
    return Response.json({ q, items, unavailable: false }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof SearchUnavailableError) {
      return Response.json({ q, items: [], unavailable: true }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    console.error("[search] query failed", error);
    return Response.json({ q, items: [], unavailable: true }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
};
