import type { APIRoute } from "astro";

export const GET: APIRoute = () => new Response("Not found", { status: 404 });
