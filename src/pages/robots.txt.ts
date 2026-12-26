import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import productionRobots from "../../migration/robots-production.txt?raw";

export const GET: APIRoute = ({ locals }) => {
  const runtimeEnv = env as unknown as { EMDASH_SITE_URL?: string };
  const isPreview =
    typeof runtimeEnv.EMDASH_SITE_URL === "string" &&
    runtimeEnv.EMDASH_SITE_URL.length > 0;
  const body = isPreview
    ? "User-agent: *\nDisallow: /\n"
    : productionRobots;

  return new Response(body.endsWith("\n") ? body : body + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};
