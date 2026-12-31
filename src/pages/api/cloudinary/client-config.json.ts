import { env } from "cloudflare:workers";
import { CLOUDINARY_CLOUD_NAME } from "../../../../plugins/cloudinary-media-tools/src/config.js";

export const prerender = false;

/**
 * Cloudinary's API key is a client identifier, not an API secret.
 * Studio requires it in the browser. The API secret is never returned here.
 */
export function GET() {
  const workerEnv = env as Record<string, string | undefined>;
  const workerKey = workerEnv.CLOUDINARY_API_KEY;
  const nodeKey = typeof process !== "undefined" ? process.env?.CLOUDINARY_API_KEY : undefined;
  const apiKey = workerKey ?? nodeKey;

  if (!apiKey || !/^[a-zA-Z0-9_-]{4,128}$/.test(apiKey)) {
    return new Response(JSON.stringify({ error: "Cloudinary Studio is not configured." }), {
      status: 503,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  return new Response(JSON.stringify({ cloudName: CLOUDINARY_CLOUD_NAME, apiKey }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
