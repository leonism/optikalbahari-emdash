import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";
import { CLOUDINARY_CLOUD_NAME } from "./config.js";

export interface CloudinaryMediaToolsOptions {
  cloudName: string;
}

const PLUGIN_ID = "cloudinary-media-tools";
const PLUGIN_VERSION = "1.1.0";
const ADMIN_ENTRY = "@optikalbahari/cloudinary-media-tools/admin";
const CLOUDINARY_API = "https://api.cloudinary.com/v1_1/" + CLOUDINARY_CLOUD_NAME;

type CloudinaryResponse = {
  error?: { message?: string };
  resources?: Array<Record<string, unknown>>;
  folders?: Array<Record<string, unknown>>;
  tags?: string[];
  next_cursor?: string;
  total_count?: number;
};

async function getEnv(name: string): Promise<string | undefined> {
  const nodeValue = typeof process !== "undefined"
    ? (process.env as Record<string, string | undefined>)?.[name]
    : undefined;
  if (nodeValue) return nodeValue;
  try {
    const mod = await import("cloudflare:workers");
    const workerEnv = (mod as { env?: Record<string, unknown> }).env;
    const value = workerEnv?.[name];
    return typeof value === "string" && value ? value : undefined;
  } catch {
    return undefined;
  }
}

async function cloudinaryRequest(ctx: any, path: string, init: RequestInit = {}): Promise<CloudinaryResponse> {
  const [apiKey, apiSecret] = await Promise.all([
    getEnv("CLOUDINARY_API_KEY"),
    getEnv("CLOUDINARY_API_SECRET"),
  ]);
  if (!apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are missing from the Worker runtime. Configure CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET as Worker secrets.");
  }
  const response = await ctx.http.fetch(CLOUDINARY_API + path, {
    ...init,
    headers: {
      Authorization: "Basic " + btoa(apiKey + ":" + apiSecret),
      ...(init.headers ?? {}),
    },
  });
  const body = await response.json().catch(() => ({})) as CloudinaryResponse;
  if (!response.ok) {
    throw new Error(body.error?.message || "Cloudinary API request failed (" + response.status + ").");
  }
  return body;
}

function escapeExpression(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function buildAssetExpression(input: Record<string, unknown>): string {
  const parts = ["resource_type:image", "type:upload", "-asset_folder:google-reviews/*", "-folder:google-reviews/*"];
  const folder = typeof input.folder === "string" ? input.folder.trim() : "";
  const tag = typeof input.tag === "string" ? input.tag.trim() : "";
  const search = typeof input.search === "string" ? input.search.trim() : "";
  const metadataField = typeof input.metadataField === "string" ? input.metadataField.trim() : "";
  const metadataValue = typeof input.metadataValue === "string" ? input.metadataValue.trim() : "";

  if (folder) {
    const safe = escapeExpression(folder);
    parts.push("(asset_folder:" + safe + " OR asset_folder:" + safe + "/* OR folder:" + safe + "/*)");
  }
  if (tag) parts.push("tags=" + escapeExpression(tag));
  if (metadataField && metadataValue && /^[a-zA-Z0-9_-]+$/.test(metadataField)) {
    parts.push("metadata." + metadataField + "=" + escapeExpression(metadataValue));
  }
  if (search) {
    const safe = escapeExpression(search);
    parts.push("(public_id:" + safe + "* OR display_name:" + safe + "* OR filename:" + safe + "*)");
  }
  return parts.join(" AND ");
}

export function cloudinaryMediaTools(): PluginDescriptor<CloudinaryMediaToolsOptions> {
  return {
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    format: "native",
    entrypoint: "@optikalbahari/cloudinary-media-tools",
    adminEntry: ADMIN_ENTRY,
    options: { cloudName: CLOUDINARY_CLOUD_NAME },
  };
}

export function createPlugin(options: CloudinaryMediaToolsOptions = {
  cloudName: CLOUDINARY_CLOUD_NAME,
}) {
  if (options.cloudName !== CLOUDINARY_CLOUD_NAME) {
    throw new Error("Cloudinary Media Tools is configured for an unexpected product environment.");
  }

  return definePlugin({
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    capabilities: ["network:request"],
    allowedHosts: ["api.cloudinary.com"],
    admin: {
      entry: ADMIN_ENTRY,
      pages: [
        {
          path: "/workspace",
          label: "Cloudinary",
          icon: "image",
          group: "Media Tools",
        },
      ],
    },
    routes: {
      folders: {
        methods: ["GET"],
        handler: async (ctx) => {
          try {
            const body = await cloudinaryRequest(ctx, "/folders/search", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ max_results: 500 }),
            });
            return { ok: true, folders: (body.folders ?? []).filter((folder) => { const path = String(folder.path ?? ""); return path !== "google-reviews" && !path.startsWith("google-reviews/"); }), nextCursor: body.next_cursor };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary folder listing failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      tags: {
        methods: ["GET"],
        handler: async (ctx) => {
          try {
            const body = await cloudinaryRequest(ctx, "/tags/image?max_results=500");
            return { ok: true, tags: body.tags ?? [] };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary tag listing failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      assets: {
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object"
              ? ctx.input as Record<string, unknown>
              : {};
            const limit = Math.max(1, Math.min(100, Number(input.limit) || 48));
            const cursor = typeof input.cursor === "string" ? input.cursor : "";
            const body = await cloudinaryRequest(ctx, "/resources/search", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                expression: buildAssetExpression(input),
                max_results: limit,
                sort_by: [{ created_at: "desc" }],
                with_field: ["tags", "context", "metadata"],
                ...(cursor ? { next_cursor: cursor } : {}),
              }),
            });
            return {
              ok: true,
              assets: body.resources ?? [],
              nextCursor: body.next_cursor ?? null,
              totalCount: body.total_count ?? null,
            };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset search failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
    },
  });
}
