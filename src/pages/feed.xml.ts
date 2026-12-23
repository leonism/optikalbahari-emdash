import type { APIRoute } from "astro";
import { GET as rssGET } from "./rss.xml";

export const GET: APIRoute = (ctx) => rssGET(ctx);
