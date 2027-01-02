import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";
import { CLOUDINARY_CLOUD_NAME } from "./config.js";
import { buildCloudinarySearchExpression, escapeCloudinarySearchTerm } from "../../../src/media/cloudinary-query.js";

export interface CloudinaryMediaToolsOptions {
  cloudName: string;
}

const PLUGIN_ID = "cloudinary-media-tools";
const PLUGIN_VERSION = "1.1.0";
const ADMIN_ENTRY = "@optikalbahari/cloudinary-media-tools/admin";
const COMPONENTS_ENTRY = "@optikalbahari/cloudinary-media-tools/astro";
const CLOUDINARY_API = "https://api.cloudinary.com/v1_1/" + CLOUDINARY_CLOUD_NAME;

type CloudinaryResponse = {
  error?: { message?: string };
  resources?: Array<Record<string, unknown>>;
  folders?: Array<Record<string, unknown>>;
  tags?: string[];
  next_cursor?: string;
  total_count?: number;
  context?: Record<string, unknown>;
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

function isGoogleReviewsAsset(asset: Record<string, unknown>): boolean {
  const folder = String(asset.asset_folder ?? asset.folder ?? "").toLowerCase();
  const publicId = String(asset.public_id ?? "").toLowerCase();
  return folder === "google-reviews" || folder.startsWith("google-reviews/") || publicId.startsWith("google-reviews/");
}

function buildAssetExpression(input: Record<string, unknown>): string {
  const filters: string[] = [];
  const folder = typeof input.folder === "string" ? input.folder.trim() : "";
  const tag = typeof input.tag === "string" ? input.tag.trim() : "";
  const search = typeof input.search === "string" ? input.search.trim() : "";
  const metadataField = typeof input.metadataField === "string" ? input.metadataField.trim() : "";
  const metadataValue = typeof input.metadataValue === "string" ? input.metadataValue.trim() : "";
  const recent = input.recent === true;

  if (folder) {
    const safe = escapeCloudinarySearchTerm(folder);
    filters.push("(asset_folder:" + safe + " OR asset_folder:" + safe + "/*)");
  }
  if (tag) filters.push("tags=" + escapeCloudinarySearchTerm(tag));
  if (metadataField && metadataValue && /^[a-zA-Z0-9_-]+$/.test(metadataField)) {
    filters.push("metadata." + metadataField + "=" + escapeCloudinarySearchTerm(metadataValue));
  }
  if (recent) filters.push("created_at>30d");
  if (search) {
    const safe = escapeCloudinarySearchTerm(search);
    filters.push("(public_id:" + safe + "* OR display_name:" + safe + "* OR filename:" + safe + "*)");
  }
  return buildCloudinarySearchExpression("image", filters);
}

export function cloudinaryMediaTools(): PluginDescriptor<CloudinaryMediaToolsOptions> {
  return {
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    format: "native",
    entrypoint: "@optikalbahari/cloudinary-media-tools",
    adminEntry: ADMIN_ENTRY,
    componentsEntry: COMPONENTS_ENTRY,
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
    capabilities: ["network:request", "content:read", "content:write"],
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
      portableTextBlocks: [
        {
          type: "cloudinaryImage",
          label: "Cloudinary Image",
          icon: "image",
          description: "Insert an image from the connected Cloudinary media source without leaving the article editor.",
          placeholder: "Choose a Cloudinary image…",
          fields: [
            { type: "media_picker", action_id: "id", label: "Image" },
            { type: "text_input", action_id: "alt", label: "Alternative text", placeholder: "Describe the image" },
            { type: "text_input", action_id: "caption", label: "Caption", placeholder: "Optional caption" },
          ],
        },
      ],
    },
    routes: {
      folders: {
        permission: "content:read",
        methods: ["GET"],
        handler: async (ctx) => {
          try {
            const body = await cloudinaryRequest(ctx, "/folders/search?max_results=500");
            return { ok: true, folders: (body.folders ?? []).filter((folder) => { const path = String(folder.path ?? ""); return path !== "google-reviews" && !path.startsWith("google-reviews/"); }), nextCursor: body.next_cursor };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary folder listing failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      createFolder: {
        permission: "content:write",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const name = typeof input.name === "string" ? input.name.trim().replace(/^\/+|\/+$/g, "") : "";
            if (!name || name.length > 255 || name.split("/").some((part) => !part || part === "." || part === "..")) {
              return { ok: false, error: "Enter a valid folder path." };
            }
            if (name.toLowerCase() === "google-reviews" || name.toLowerCase().startsWith("google-reviews/")) {
              return { ok: false, error: "The Google Reviews folder is managed separately and cannot be changed here." };
            }
            const result = await cloudinaryRequest(ctx, "/folders", {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({ name }).toString(),
            });
            return { ok: true, folder: result };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary folder creation failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      tags: {
        permission: "content:read",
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
      asset: {
        permission: "content:read",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const assetId = typeof input.assetId === "string" ? input.assetId.trim() : "";
            if (!assetId || !/^[a-f0-9]{32}$/i.test(assetId)) return { ok: false, error: "A valid Cloudinary asset ID is required." };
            const body = await cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(assetId) + "?related=true");
            if (isGoogleReviewsAsset(body as Record<string, unknown>)) return { ok: false, error: "Google Reviews assets are managed separately." };
            return {
              ok: true,
              asset: {
                ...body,
                related: Array.isArray((body as Record<string, unknown>).related_assets)
                  ? (body as Record<string, unknown>).related_assets
                  : [],
              },
            };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset detail lookup failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      updateAsset: {
        permission: "content:write",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const assetId = typeof input.assetId === "string" ? input.assetId : "";
            if (!/^[a-f0-9]{32}$/i.test(assetId)) return { ok: false, error: "A valid Cloudinary asset ID is required." };
            const current = await cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(assetId));
            if (isGoogleReviewsAsset(current as Record<string, unknown>)) return { ok: false, error: "Google Reviews assets are managed separately." };
            const body: Record<string, unknown> = {};
            if (typeof input.displayName === "string") {
              const displayName = input.displayName.trim().slice(0, 255);
              if (displayName.includes("/")) return { ok: false, error: "Display names cannot contain a forward slash." };
              body.display_name = displayName;
            }
            if (typeof input.folder === "string") {
              const targetFolder = input.folder.trim().replace(/^\/+|\/+$/g, "");
              if (targetFolder.toLowerCase() === "google-reviews" || targetFolder.toLowerCase().startsWith("google-reviews/")) {
                return { ok: false, error: "The Google Reviews folder is managed separately and cannot be used here." };
              }
              body.asset_folder = targetFolder;
            }
            if (Array.isArray(input.tags)) body.tags = input.tags.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean).join(",");
            if (typeof input.alt === "string" || typeof input.caption === "string") {
              const currentContext = current.context ?? {};
              const customContext = currentContext.custom && typeof currentContext.custom === "object"
                ? currentContext.custom as Record<string, unknown>
                : currentContext;
              const context = { ...customContext };
              if (typeof input.alt === "string") {
                if (input.alt.trim()) context.alt = input.alt.trim().replace(/[|=]/g, " ");
                else delete context.alt;
              }
              if (typeof input.caption === "string") {
                if (input.caption.trim()) context.caption = input.caption.trim().replace(/[|=]/g, " ");
                else delete context.caption;
              }
              body.context = Object.entries(context)
                .filter(([, value]) => typeof value === "string" || typeof value === "number" || typeof value === "boolean")
                .map(([key, value]) => key.replace(/[|=]/g, " ") + "=" + String(value).replace(/[|=]/g, " "))
                .join("|");
            }
            if (!Object.keys(body).length) return { ok: false, error: "No supported asset changes were provided." };
            const params = new URLSearchParams();
            for (const [key, value] of Object.entries(body)) params.set(key, String(value));
            const result = await cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(assetId), {
              method: "PUT",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: params.toString(),
            });
            return { ok: true, asset: result };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset update failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      deleteAsset: {
        permission: "content:write",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const assetId = typeof input.assetId === "string" ? input.assetId : "";
            if (!/^[a-f0-9]{32}$/i.test(assetId)) return { ok: false, error: "A valid Cloudinary asset ID is required." };
            const current = await cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(assetId));
            if (isGoogleReviewsAsset(current as Record<string, unknown>)) return { ok: false, error: "Google Reviews assets are managed separately." };
            const params = new URLSearchParams();
            params.append("asset_ids[]", assetId);
            const result = await cloudinaryRequest(ctx, "/resources/", {
              method: "DELETE",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: params.toString(),
            });
            return { ok: true, result };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset deletion failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      relateAssets: {
        permission: "content:write",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const assetId = typeof input.assetId === "string" ? input.assetId : "";
            const assetIds = Array.isArray(input.assetIds) ? input.assetIds.filter((item): item is string => typeof item === "string") : [];
            if (!/^[a-f0-9]{32}$/i.test(assetId) || assetIds.length < 1 || assetIds.length > 10 || assetIds.some((id) => !/^[a-f0-9]{32}$/i.test(id) || id === assetId)) {
              return { ok: false, error: "Choose one anchor asset and between one and ten different related assets." };
            }
            const related = await Promise.all([assetId, ...assetIds].map((id) => cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(id))));
            if (related.some((asset) => isGoogleReviewsAsset(asset as Record<string, unknown>))) {
              return { ok: false, error: "Google Reviews assets cannot be added to general Cloudinary collections." };
            }
            const result = await cloudinaryRequest(ctx, "/resources/related_assets/" + encodeURIComponent(assetId), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ assets_to_relate: assetIds }),
            });
            return { ok: true, result };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset relation creation failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      unrelateAssets: {
        permission: "content:write",
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const input = ctx.input && typeof ctx.input === "object" ? ctx.input as Record<string, unknown> : {};
            const assetId = typeof input.assetId === "string" ? input.assetId : "";
            const assetIds = Array.isArray(input.assetIds) ? input.assetIds.filter((item): item is string => typeof item === "string") : [];
            if (!/^[a-f0-9]{32}$/i.test(assetId) || assetIds.length < 1 || assetIds.length > 10 || assetIds.some((id) => !/^[a-f0-9]{32}$/i.test(id) || id === assetId)) {
              return { ok: false, error: "A valid anchor asset and related asset IDs are required." };
            }
            const related = await Promise.all([assetId, ...assetIds].map((id) => cloudinaryRequest(ctx, "/resources/" + encodeURIComponent(id))));
            if (related.some((asset) => isGoogleReviewsAsset(asset as Record<string, unknown>))) {
              return { ok: false, error: "Google Reviews asset relationships are managed separately." };
            }
            const result = await cloudinaryRequest(ctx, "/resources/related_assets/" + encodeURIComponent(assetId), {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ assets_to_unrelate: assetIds }),
            });
            return { ok: true, result };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "Cloudinary asset relation removal failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      assets: {
        permission: "content:read",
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
