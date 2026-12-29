import type { APIRoute } from "astro";
import { GET as rssGET } from "@/pages/rss.xml";

export const GET: APIRoute = (ctx) => rssGET(ctx);
