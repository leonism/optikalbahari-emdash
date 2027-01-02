import { env } from "cloudflare:workers";
import type {
  CreateMediaProviderFn,
  EmbedOptions,
  EmbedResult,
  MediaListOptions,
  MediaProvider,
  MediaProviderItem,
  MediaValue,
} from "emdash/media";
import type { CloudinaryMediaConfig } from "./cloudinary";

type ResourceType = "image" | "video";
type CloudinaryResource = {
  asset_id: string;
  public_id: string;
  resource_type: ResourceType;
  type?: string;
  format?: string;
  version?: number;
  bytes?: number;
  width?: number;
  height?: number;
  duration?: number;
  asset_folder?: string;
  display_name?: string;
  filename?: string;
  created_at?: string;
  secure_url?: string;
  tags?: string[];
  context?: Record<string, string> | { custom?: Record<string, string> };
  metadata?: Record<string, unknown>;
};

type SearchResponse = {
  resources?: CloudinaryResource[];
  next_cursor?: string;
  error?: { message?: string };
};

function optionalEnv(name: string): string | undefined {
  const workerValue = (env as Record<string, string | undefined> | undefined)?.[name];
  const nodeValue = typeof process !== "undefined" ? process.env?.[name] : undefined;
  return workerValue ?? nodeValue;
}

function resolveEnv(name: string): string {
  const workerValue = (env as Record<string, string | undefined> | undefined)?.[name];
  const nodeValue = typeof process !== "undefined" ? process.env?.[name] : undefined;
  const value = workerValue ?? nodeValue;
  if (!value) throw new Error(`Cloudinary media provider: missing ${name}`);
  return value;
}

function safeCloudName(value: string): string {
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(value)) {
    throw new Error("Cloudinary media provider: invalid cloud name");
  }
  return value;
}

function escapeExpression(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function buildExpression(resourceType: ResourceType | "all", query?: string): string {
  const parts = [resourceType === "all" ? "(resource_type:image OR resource_type:video)" : `resource_type:${resourceType}`, "type:upload", "-asset_folder=google-reviews", "-asset_folder:google-reviews/*", "-folder=google-reviews", "-folder:google-reviews/*"];
  const raw = query?.trim();
  if (raw) {
    const filters: string[] = [];
    const terms = raw.split(/\s+/);
    const freeText: string[] = [];
    for (const term of terms) {
      if (term.startsWith("folder:") && term.length > 7) {
        const folder = escapeExpression(term.slice(7));
        filters.push(`(asset_folder:${folder}/* OR folder:${folder}/*)`);
      } else if (term.startsWith("asset_id=") && term.length > 9) {
        filters.push(`asset_id=${escapeExpression(term.slice(9))}`);
      } else if (term.startsWith("tag:") && term.length > 4) {
        filters.push(`tags=${escapeExpression(term.slice(4))}`);
      } else if (term.startsWith("type:") && ["image", "video"].includes(term.slice(5))) {
        // The resource type is selected by the caller's query.
      } else {
        freeText.push(term);
      }
    }
    if (freeText.length) {
      const text = escapeExpression(freeText.join(" "));
      filters.push(`(public_id:${text}* OR filename:${text}*)`);
    }
    parts.push(...filters);
  }
  return parts.join(" AND ");
}

function assetId(assetId: string, publicId: string, resourceType: ResourceType): string {
  return `${assetId}:${resourceType}:${encodeURIComponent(publicId)}`;
}

function parseAssetId(value: string): { assetId: string; resourceType: ResourceType; publicId: string } {
  const first = value.indexOf(":");
  const second = value.indexOf(":", first + 1);
  if (first < 1 || second < 0) throw new Error("Cloudinary media provider: invalid asset identifier");
  const resourceType = value.slice(first + 1, second);
  if (resourceType !== "image" && resourceType !== "video") {
    throw new Error("Cloudinary media provider: unsupported asset type");
  }
  return {
    assetId: value.slice(0, first),
    resourceType,
    publicId: decodeURIComponent(value.slice(second + 1)),
  };
}

type DeliveryOptions = { width?: number; height?: number; format?: string; quality?: number | string };

function transformedUrl(
  resource: CloudinaryResource,
  options: DeliveryOptions = {},
  quality: CloudinaryMediaConfig["deliveryQuality"] = "auto",
  format: CloudinaryMediaConfig["deliveryFormat"] = "auto",
): string {
  const original = resource.secure_url;
  if (!original) return "";
  const width = options.width ?? 1600;
  const height = options.height;
  const transforms = [
    (options.format ?? format) === "auto" ? "f_auto" : `f_${(options.format ?? format) === "jpeg" ? "jpg" : options.format ?? format}`,
    `q_${options.quality ?? quality ?? "auto"}`,
    "c_limit",
    `w_${Math.max(1, Math.min(4000, Math.round(width)))}`,
  ];
  if (height) transforms.push(`h_${Math.max(1, Math.min(4000, Math.round(height)))}`);
  return original.replace("/upload/", `/upload/${transforms.join(",")}/`);
}

function readContext(context?: CloudinaryResource["context"]): Record<string, string> {
  if (!context) return {};
  const nested = (context as { custom?: unknown }).custom;
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return nested as Record<string, string>;
  }
  return context as Record<string, string>;
}

function toItem(resource: CloudinaryResource, cloudName: string): MediaProviderItem {
  const isVideo = resource.resource_type === "video";
  const publicId = resource.public_id;
  const base = resource.secure_url ?? `https://res.cloudinary.com/${cloudName}/${resource.resource_type}/upload/${publicId}`;
  const previewUrl = isVideo
    ? base.replace("/video/upload/", "/video/upload/so_0,f_jpg,w_480/").replace(/\.[^/.]+$/, ".jpg")
    : base.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,w_480/");
  const context = readContext(resource.context);
  const alt = context.alt;
  const caption = context.caption;
  return {
    id: assetId(resource.asset_id, publicId, resource.resource_type),
    filename: resource.display_name || resource.filename || publicId.split("/").at(-1) || publicId,
    mimeType: `${resource.resource_type}/${resource.format || (isVideo ? "mp4" : "jpeg")}`,
    size: resource.bytes,
    width: resource.width,
    height: resource.height,
    alt,
    caption,
    previewUrl,
    meta: {
      assetId: resource.asset_id,
      publicId,
      resourceType: resource.resource_type,
      deliveryType: resource.type ?? "upload",
      format: resource.format,
      version: resource.version,
      secureUrl: base,
      assetFolder: resource.asset_folder ?? "",
      createdAt: resource.created_at,
      duration: resource.duration,
      tags: resource.tags ?? [],
      context,
      metadata: resource.metadata ?? {},
    },
  };
}

function readMeta(value: MediaValue): Record<string, unknown> {
  return value.meta && typeof value.meta === "object" ? value.meta : {};
}

function signParameters(params: Record<string, string>, apiSecret: string): Promise<string> {
  const canonical = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&") + apiSecret;
  return crypto.subtle.digest("SHA-1", new TextEncoder().encode(canonical)).then((digest) =>
    Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join(""),
  );
}

export const createMediaProvider: CreateMediaProviderFn<CloudinaryMediaConfig> = (config) => {
  const cloudName = safeCloudName(config.cloudName ?? resolveEnv(config.cloudNameEnvVar ?? "CLOUDINARY_CLOUD_NAME"));
  const apiKey = optionalEnv(config.apiKeyEnvVar ?? "CLOUDINARY_API_KEY") ?? "";
  const apiSecret = optionalEnv(config.apiSecretEnvVar ?? "CLOUDINARY_API_SECRET") ?? "";
  const apiBase = `https://api.cloudinary.com/v1_1/${cloudName}`;
  const auth = apiKey && apiSecret ? `Basic ${btoa(`${apiKey}:${apiSecret}`)}` : "";

  function assertConfigured() {
    if (!apiKey || !apiSecret) {
      throw new Error("Cloudinary media provider is not configured. Set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in the server environment.");
    }
  }

  async function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
    assertConfigured();
    const response = await fetch(`${apiBase}${path}`, {
      ...init,
      headers: { Authorization: auth, ...(init.headers ?? {}) },
    });
    const body = await response.json().catch(() => ({})) as T & { error?: { message?: string } };
    if (!response.ok) {
      throw new Error(body.error?.message || `Cloudinary API request failed (${response.status})`);
    }
    return body;
  }

  async function search(resourceType: ResourceType | "all", options: {
    cursor?: string;
    limit: number;
    query?: string;
  }): Promise<SearchResponse> {
    const body = {
      expression: buildExpression(resourceType, options.query),
      max_results: options.limit,
      sort_by: [{ created_at: "desc" }],
      with_field: ["tags", "context", "metadata"],
      ...(options.cursor ? { next_cursor: options.cursor } : {}),
    };
    return adminRequest<SearchResponse>("/resources/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }

  async function findByAssetId(id: string): Promise<CloudinaryResource | null> {
    const parsed = parseAssetId(id);
    const result = await search(parsed.resourceType, { limit: 1, query: `asset_id=${parsed.assetId}` });
    return result.resources?.find((item) => item.asset_id === parsed.assetId) ?? null;
  }

  const provider: MediaProvider = {
    async list(options: MediaListOptions) {
      const limit = Math.max(1, Math.min(options.limit ?? 50, 100));
      const resourceType: ResourceType | "all" = options.mimeType?.startsWith("video/")
        ? "video"
        : options.mimeType?.startsWith("image/")
          ? "image"
          : "all";
      const page = await search(resourceType, {
        cursor: options.cursor,
        limit,
        query: options.query,
      });
      return {
        items: (page.resources ?? []).map((item) => toItem(item, cloudName)),
        nextCursor: page.next_cursor,
      };
    },

    async get(id: string) {
      const resource = await findByAssetId(id);
      return resource ? toItem(resource, cloudName) : null;
    },

    async upload(input) {
      assertConfigured();
      if (!input.file.type.startsWith("image/") && !input.file.type.startsWith("video/")) {
        throw new Error("Cloudinary media provider accepts image and video files only");
      }
      const timestamp = String(Math.floor(Date.now() / 1000));
      const signed: Record<string, string> = {
        timestamp,
        use_filename: "true",
        unique_filename: "true",
        overwrite: "false",
      };
      const folder = (config.defaultFolder ?? optionalEnv(config.defaultFolderEnvVar ?? "CLOUDINARY_MEDIA_DEFAULT_FOLDER"))?.trim();
      if (folder) signed.asset_folder = folder;
      const tags = (config.defaultTags ?? optionalEnv(config.defaultTagsEnvVar ?? "CLOUDINARY_MEDIA_DEFAULT_TAGS")?.split(",").map((tag) => tag.trim()).filter(Boolean)) ?? [];
      if (tags.length) signed.tags = tags.join(",");
      if (input.alt) signed.context = "alt=" + input.alt.replace(/[|=]/g, " ");
      const signature = await signParameters(signed, apiSecret);
      const form = new FormData();
      form.append("file", input.file, input.filename);
      for (const [key, value] of Object.entries(signed)) form.append(key, value);
      form.append("api_key", apiKey);
      form.append("signature", signature);
      const response = await fetch(apiBase + "/auto/upload", { method: "POST", body: form });
      const body = await response.json() as CloudinaryResource & { error?: { message?: string } };
      if (!response.ok || body.error) {
        throw new Error(body.error?.message || "Cloudinary upload failed (" + response.status + ")");
      }
      if (body.resource_type !== "image" && body.resource_type !== "video") {
        throw new Error("Cloudinary accepted the upload but returned an unsupported resource type");
      }
      return toItem(body, cloudName);
    },

    async delete(id: string) {
      assertConfigured();
      if (config.allowDelete !== true) {
        throw new Error("Cloudinary deletion is disabled by configuration");
      }
      const resource = await findByAssetId(id);
      if (!resource) return;
      const timestamp = String(Math.floor(Date.now() / 1000));
      const signed = { public_id: resource.public_id, timestamp, invalidate: "true" };
      const signature = await signParameters(signed, apiSecret);
      const form = new FormData();
      form.append("public_id", resource.public_id);
      form.append("timestamp", timestamp);
      form.append("invalidate", "true");
      form.append("api_key", apiKey);
      form.append("signature", signature);
      const response = await fetch(apiBase + "/" + resource.resource_type + "/destroy", {
        method: "POST",
        body: form,
      });
      const body = await response.json() as { result?: string; error?: { message?: string } };
      if (!response.ok || (body.result !== "ok" && body.result !== "not found")) {
        throw new Error(body.error?.message || "Cloudinary deletion failed (" + response.status + ")");
      }
    },

    getEmbed(value: MediaValue, options?: EmbedOptions): EmbedResult {
      const meta = readMeta(value);
      const resourceType = meta.resourceType === "video" ? "video" : "image";
      const publicId = typeof meta.publicId === "string" ? meta.publicId : "";
      const format = typeof meta.format === "string" ? meta.format : resourceType === "video" ? "mp4" : "jpg";
      const original = typeof meta.secureUrl === "string"
        ? meta.secureUrl
        : value.src ?? "https://res.cloudinary.com/" + cloudName + "/" + resourceType + "/upload/" + publicId + "." + format;
      const width = options?.width ?? 1600;
      const height = options?.height;
      const quality = options?.quality ?? config.deliveryQuality ?? "auto";
      const selectedFormat = options?.format ?? config.deliveryFormat ?? "auto";
      const formatTransform = selectedFormat === "auto"
        ? "f_auto"
        : "f_" + (selectedFormat === "jpeg" ? "jpg" : selectedFormat);
      const transforms = [
        formatTransform,
        "q_" + quality,
        "c_limit",
        "w_" + Math.max(1, Math.min(4000, Math.round(width))),
      ];
      if (height) transforms.push("h_" + Math.max(1, Math.min(4000, Math.round(height))));
      const src = original.replace("/upload/", "/upload/" + transforms.join(",") + "/");

      if (resourceType === "video") {
        const poster = original
          .replace("/video/upload/", "/video/upload/so_0,f_jpg,w_800/")
          .replace(/\.[^/.]+$/, ".jpg");
        return {
          type: "video",
          src,
          poster,
          width: options?.width ?? value.width,
          height: options?.height ?? value.height,
          controls: true,
          playsinline: true,
          preload: "metadata",
        };
      }

      return {
        type: "image",
        src,
        width: options?.width ?? value.width,
        height: options?.height ?? value.height,
        alt: value.alt,
        getSrc: (requested) => transformedUrl(
          { secure_url: original } as CloudinaryResource,
          requested,
          config.deliveryQuality,
          config.deliveryFormat,
        ),
      };
    },

    getThumbnailUrl(id: string, mimeType?: string, options?: { width?: number; height?: number }) {
      const parsed = parseAssetId(id);
      const resourceType = mimeType?.startsWith("video/") || parsed.resourceType === "video" ? "video" : "image";
      const encodedPublicId = parsed.publicId.split("/").map(encodeURIComponent).join("/");
      const base = "https://res.cloudinary.com/" + cloudName + "/" + resourceType + "/upload/" + encodedPublicId;
      const width = Math.max(1, Math.min(1200, Math.round(options?.width ?? 480)));
      const height = options?.height ? Math.max(1, Math.min(1200, Math.round(options.height))) : undefined;
      const sizeTransform = "w_" + width + (height ? ",h_" + height : "");
      return resourceType === "video"
        ? base.replace("/video/upload/", "/video/upload/so_0,f_jpg," + sizeTransform + "/") + ".jpg"
        : base.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit," + sizeTransform + "/");
    },
  };

  return provider;
};
