import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";
import { CLOUDINARY_CLOUD_NAME } from "./config.js";

export interface CloudinaryMediaToolsOptions {
  cloudName: string;
}

const PLUGIN_ID = "cloudinary-media-tools";
const PLUGIN_VERSION = "1.1.0";
const ADMIN_ENTRY = "@optikalbahari/cloudinary-media-tools/admin";
const API_BASE = "https://api.cloudinary.com/v1_1";

type ResourceType = "image" | "video" | "raw";
type RouteContext = { input?: unknown; user?: { id?: string } };

function inputObject(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function textValue(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function safeResourceType(value: unknown): ResourceType {
  return value === "video" || value === "raw" ? value : "image";
}

function cloudinaryCredentials() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (cloudName !== CLOUDINARY_CLOUD_NAME || !apiKey || !apiSecret) {
    throw new Error("Cloudinary server credentials are not configured for this product environment.");
  }
  return {
    cloudName,
    apiKey,
    apiSecret,
    base: API_BASE + "/" + cloudName,
    authorization: "Basic " + btoa(apiKey + ":" + apiSecret),
  };
}

async function cloudinaryAdmin(path: string, init: RequestInit = {}) {
  const credentials = cloudinaryCredentials();
  const response = await fetch(credentials.base + path, {
    ...init,
    headers: {
      Authorization: credentials.authorization,
      ...(init.headers ?? {}),
    },
  });
  const payload = await response.json().catch(() => ({})) as {
    error?: { message?: string };
    [key: string]: unknown;
  };
  if (!response.ok) {
    throw new Error(payload.error?.message || "Cloudinary request failed (" + response.status + ").");
  }
  return payload;
}

function signedUploadParams(params: Record<string, string>, apiSecret: string): Promise<string> {
  const canonical = Object.keys(params).sort().map((key) => key + "=" + params[key]).join("&") + apiSecret;
  return crypto.subtle.digest("SHA-1", new TextEncoder().encode(canonical)).then((digest) =>
    Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join(""),
  );
}

async function signedUpload(resourceType: ResourceType, endpoint: "rename" | "destroy", params: Record<string, string>) {
  const { base, apiKey, apiSecret } = cloudinaryCredentials();
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signed = { ...params, timestamp };
  const signature = await signedUploadParams(signed, apiSecret);
  const form = new FormData();
  for (const [key, value] of Object.entries(signed)) form.append(key, value);
  form.append("api_key", apiKey);
  form.append("signature", signature);
  const response = await fetch(base + "/" + resourceType + "/" + endpoint, { method: "POST", body: form });
  const payload = await response.json().catch(() => ({})) as {
    result?: string;
    error?: { message?: string };
    [key: string]: unknown;
  };
  if (!response.ok || (endpoint === "destroy" && !["ok", "not found"].includes(payload.result ?? ""))) {
    throw new Error(payload.error?.message || "Cloudinary " + endpoint + " failed (" + response.status + ").");
  }
  return payload;
}

function searchExpression(input: Record<string, unknown>): string {
  const resource = input.resourceType;
  const typeClause = resource === "image" || resource === "video" || resource === "raw"
    ? "resource_type:" + resource
    : "(resource_type:image OR resource_type:video OR resource_type:raw)";
  const clauses = [typeClause, "type:upload"];
  const folder = textValue(input.folder, 240).replace(/^\/+|\/+$/g, "");
  const query = textValue(input.query, 120);
  const tag = textValue(input.tag, 100);
  const format = textValue(input.format, 20).toLowerCase();
  const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  if (folder) clauses.push('asset_folder:"' + escape(folder) + '"');
  if (tag) clauses.push('tags="' + escape(tag) + '"');
  if (format) clauses.push("format:" + escape(format));
  if (query) {
    const term = escape(query);
    clauses.push('(public_id:' + term + '* OR filename:' + term + '* OR display_name:' + term + '*)');
  }
  return clauses.join(" AND ");
}

function sortSpec(input: Record<string, unknown>) {
  const allowed = new Set(["created_at", "public_id", "bytes", "width", "height"]);
  const field = textValue(input.sort, 30);
  const direction = input.direction === "asc" ? "asc" : "desc";
  return [{ [allowed.has(field) ? field : "created_at"]: direction }];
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
    routes: {
      assets: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const limit = Math.max(1, Math.min(100, Number(input.limit) || 48));
          const body = {
            expression: searchExpression(input),
            max_results: limit,
            sort_by: sortSpec(input),
            with_field: ["tags", "context", "metadata", "image_analysis"],
            ...(textValue(input.cursor, 2048) ? { next_cursor: textValue(input.cursor, 2048) } : {}),
          };
          const result = await cloudinaryAdmin("/resources/search", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          return {
            resources: Array.isArray(result.resources) ? result.resources : [],
            next_cursor: result.next_cursor ?? null,
            total_count: result.total_count ?? null,
          };
        },
      },
      folders: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const folder = textValue(input.folder, 240).replace(/^\/+|\/+$/g, "");
          const cursor = textValue(input.cursor, 2048);
          const limit = Math.max(1, Math.min(500, Number(input.limit) || 200));
          const path = folder
            ? "/folders/" + folder.split("/").map(encodeURIComponent).join("/")
            : "/folders";
          const query = new URLSearchParams({ max_results: String(limit) });
          if (cursor) query.set("next_cursor", cursor);
          const result = await cloudinaryAdmin(path + "?" + query.toString());
          return { folders: Array.isArray(result.folders) ? result.folders : [], next_cursor: result.next_cursor ?? null };
        },
      },
      update: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const publicId = textValue(input.publicId, 500);
          if (!publicId) throw new Error("An asset public ID is required.");
          const resourceType = safeResourceType(input.resourceType);
          const form = new FormData();
          form.append("public_id", publicId);
          if (typeof input.tags === "string") form.append("tags", input.tags.slice(0, 2000));
          if (typeof input.context === "string") form.append("context", input.context.slice(0, 4000));
          if (typeof input.assetFolder === "string") form.append("asset_folder", input.assetFolder.slice(0, 500));
          if (typeof input.displayName === "string") form.append("display_name", input.displayName.slice(0, 255));
          return cloudinaryAdmin("/resources/" + resourceType + "/upload", { method: "POST", body: form });
        },
      },
      rename: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const from = textValue(input.publicId, 500);
          const to = textValue(input.newPublicId, 500);
          if (!from || !to || from === to) throw new Error("Provide a different, valid destination public ID.");
          if (to.startsWith("/") || to.endsWith("/") || to.includes("..")) throw new Error("The new public ID is invalid.");
          return signedUpload(safeResourceType(input.resourceType), "rename", {
            from_public_id: from,
            to_public_id: to,
            invalidate: "true",
            overwrite: "false",
          });
        },
      },
      delete: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const publicId = textValue(input.publicId, 500);
          if (!publicId || input.confirm !== true) throw new Error("Confirm the asset deletion before continuing.");
          return signedUpload(safeResourceType(input.resourceType), "destroy", {
            public_id: publicId,
            invalidate: "true",
          });
        },
      },
      folderCreate: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const folder = textValue(inputObject(ctx.input).folder, 240).replace(/^\/+|\/+$/g, "");
          if (!folder || folder.split("/").some((part) => !part || part === "." || part === "..")) {
            throw new Error("Provide a valid folder path.");
          }
          return cloudinaryAdmin("/folders/" + folder.split("/").map(encodeURIComponent).join("/"), { method: "POST" });
        },
      },
      folderMove: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const folder = textValue(input.folder, 240).replace(/^\/+|\/+$/g, "");
          const toFolder = textValue(input.toFolder, 240).replace(/^\/+|\/+$/g, "");
          if (!folder || !toFolder || folder === toFolder || toFolder.startsWith(folder + "/")) {
            throw new Error("Provide a valid destination folder.");
          }
          const path = "/folders/" + folder.split("/").map(encodeURIComponent).join("/");
          const body = new URLSearchParams({ to_folder: toFolder });
          return cloudinaryAdmin(path, { method: "PUT", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
        },
      },
      folderDelete: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const folder = textValue(input.folder, 240).replace(/^\/+|\/+$/g, "");
          if (!folder || input.confirm !== true) throw new Error("Confirm the folder deletion before continuing.");
          const path = "/folders/" + folder.split("/").map(encodeURIComponent).join("/");
          return cloudinaryAdmin(path, { method: "DELETE" });
        },
      },
      archive: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async (ctx: RouteContext) => {
          const input = inputObject(ctx.input);
          const publicIds = Array.isArray(input.publicIds)
            ? input.publicIds.filter((value): value is string => typeof value === "string" && value.length > 0).slice(0, 100)
            : [];
          if (!publicIds.length) throw new Error("Select at least one asset to download.");
          const resourceType = input.resourceType === "image" || input.resourceType === "video" || input.resourceType === "raw"
            ? input.resourceType
            : "all";
          const body = new URLSearchParams();
          body.set("public_ids", publicIds.join(","));
          body.set("resource_type", resourceType);
          body.set("target_format", "zip");
          body.set("mode", "create");
          body.set("use_original_filename", "true");
          return cloudinaryAdmin("/generate_archive", {
            method: "POST",
            body,
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          });
        },
      },
      usage: {
        permission: "plugins:manage",
        methods: ["POST"],
        handler: async () => cloudinaryAdmin("/usage"),
      },
    },
    admin: {
      entry: ADMIN_ENTRY,
      pages: [
        {
          path: "/workspace",
          label: "Cloudinary Workspace",
          icon: "image",
          group: "Media Tools",
        },
      ],
    },
  });
}
