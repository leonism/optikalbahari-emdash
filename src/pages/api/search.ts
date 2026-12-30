import type { APIRoute } from "astro";
import { parseSearchParams } from "@/utils/search/params";
import { getSearchDeps } from "@/utils/search/runtime";
import { searchPosts } from "@/utils/search/service";
import { MAX_QUERY_LENGTH } from "@/utils/search/constants";

export const prerender = false;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

export const GET: APIRoute = async ({ url, request }) => {
  try {
    const params = parseSearchParams(url.searchParams);
    if (params.q.length > MAX_QUERY_LENGTH) {
      return json({ error: `Query too long (max ${MAX_QUERY_LENGTH} characters)` }, 400);
    }
    const deps = await getSearchDeps(request.headers);
    const result = await searchPosts(params, deps);
    return json(result, 200);
  } catch (err) {
    console.error("[search] api error", err);
    return json({ error: "Pencarian tidak tersedia" }, 500);
  }
};

export const ALL: APIRoute = async () => json({ error: "Method not allowed" }, 405);
