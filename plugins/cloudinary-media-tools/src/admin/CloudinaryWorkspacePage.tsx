import * as React from "react";
import { CLOUDINARY_CLOUD_NAME } from "../config.js";

const MEDIA_LIBRARY_SCRIPT = "https://media-library.cloudinary.com/global/all.js";

interface CloudinaryAsset {
  asset_id?: string;
  id?: string;
  public_id: string;
  resource_type: string;
  secure_url: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  created_at?: string;
  asset_folder?: string;
  folder?: string;
  tags?: string[];
}

interface MediaLibraryInsertPayload {
  assets?: CloudinaryAsset[];
}

interface CloudinaryMediaLibrary {
  openMediaLibrary: (
    config: Record<string, unknown>,
    callbacks?: {
      insertHandler?: (payload: MediaLibraryInsertPayload) => void;
      showHandler?: () => void;
      hideHandler?: () => void;
    },
  ) => unknown;
}

declare global {
  interface Window {
    cloudinary?: CloudinaryMediaLibrary;
  }
}

const SOCIAL_VARIANTS = [
  { id: "square", ratio: "1:1", label: "Square", use: "Instagram and Facebook feed" },
  { id: "portrait", ratio: "4:5", label: "Portrait", use: "Instagram portrait feed" },
  { id: "story", ratio: "9:16", label: "Story", use: "Stories, Reels and TikTok" },
  { id: "landscape", ratio: "16:9", label: "Landscape", use: "YouTube, Facebook and X" },
] as const;

function assetKey(asset: CloudinaryAsset): string {
  return asset.asset_id || asset.id || asset.public_id;
}

/**
 * Only build delivery URLs from the exact asset record returned by the
 * connected Cloudinary Media Library. Reject mismatched environments,
 * non-image resources, and incomplete asset records.
 */
function socialVariantUrl(asset: CloudinaryAsset, ratio: string): string | null {
  if (asset.resource_type !== "image" || !asset.public_id || !asset.secure_url) return null;

  try {
    const url = new URL(asset.secure_url);
    const expectedPrefix = `/${CLOUDINARY_CLOUD_NAME}/image/upload/`;
    if (url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(expectedPrefix)) {
      return null;
    }

    url.pathname = url.pathname.replace(
      expectedPrefix,
      `${expectedPrefix}c_fill,g_auto,ar_${ratio},f_auto,q_auto/`,
    );
    return url.toString();
  } catch {
    return null;
  }
}

function formatBytes(value?: number): string {
  if (!value || value <= 0) return "Size unavailable";
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(0)} KB`;
  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function loadMediaLibrary(): Promise<void> {
  if (window.cloudinary?.openMediaLibrary) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${MEDIA_LIBRARY_SCRIPT}"]`,
    );
    const script = existing ?? document.createElement("script");

    const onLoad = () => {
      if (window.cloudinary?.openMediaLibrary) resolve();
      else reject(new Error("Cloudinary Media Library loaded without its API."));
    };
    const onError = () => reject(new Error("Could not load the Cloudinary Media Library widget."));

    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });

    if (!existing) {
      script.src = MEDIA_LIBRARY_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

export function CloudinaryWorkspacePage() {
  const [widgetReady, setWidgetReady] = React.useState(false);
  const [widgetError, setWidgetError] = React.useState<string>();
  const [selectedAssets, setSelectedAssets] = React.useState<CloudinaryAsset[]>([]);
  const [activeAssetKey, setActiveAssetKey] = React.useState<string>();
  const [copiedVariant, setCopiedVariant] = React.useState<string>();
  const [copyError, setCopyError] = React.useState<string>();

  React.useEffect(() => {
    let active = true;
    void loadMediaLibrary()
      .then(() => {
        if (active) setWidgetReady(true);
      })
      .catch((error: unknown) => {
        if (active) {
          setWidgetError(error instanceof Error ? error.message : "Cloudinary widget is unavailable.");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const activeAsset = React.useMemo(
    () => selectedAssets.find((asset) => assetKey(asset) === activeAssetKey) ?? selectedAssets[0],
    [activeAssetKey, selectedAssets],
  );

  const openLibrary = React.useCallback((editAsset?: CloudinaryAsset) => {
    const widget = window.cloudinary;
    if (!widget?.openMediaLibrary) {
      setWidgetError("Cloudinary Media Library is not ready yet. Refresh this page and try again.");
      return;
    }

    setWidgetError(undefined);
    const config: Record<string, unknown> = {
      cloud_name: CLOUDINARY_CLOUD_NAME,
      multiple: !editAsset,
      max_files: editAsset ? 1 : 25,
    };

    // Cloudinary opens the selected asset's edit view when a transformation URL
    // is supplied. Editing remains inside Cloudinary's own authenticated UI.
    if (editAsset) {
      config.transformation = { url: editAsset.secure_url };
    }

    widget.openMediaLibrary(config, {
      insertHandler: (payload) => {
        const assets = (payload.assets ?? []).filter(
          (asset) =>
            asset &&
            typeof asset.public_id === "string" &&
            typeof asset.secure_url === "string" &&
            typeof asset.resource_type === "string",
        );
        if (assets.length) {
          setSelectedAssets(assets);
          setActiveAssetKey(assetKey(assets[0]));
          setCopiedVariant(undefined);
          setCopyError(undefined);
        }
      },
    });
  }, []);

  const copyUrl = React.useCallback(async (variantId: string, url: string) => {
    setCopyError(undefined);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedVariant(variantId);
    } catch {
      setCopyError("Clipboard access was blocked by the browser. Select and copy the URL manually.");
    }
  }, []);

  const variants = activeAsset
    ? SOCIAL_VARIANTS.map((variant) => ({
        ...variant,
        url: socialVariantUrl(activeAsset, variant.ratio),
      }))
    : [];

  return (
    <main className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-kumo-secondary">
          Media tools
        </p>
        <h1 className="text-2xl font-semibold">Cloudinary Workspace</h1>
        <p className="max-w-3xl text-sm text-kumo-secondary">
          Browse and manage the full Cloudinary library, then prepare four social-ready crops
          from a verified image asset. Cloudinary handles library permissions and editing.
        </p>
        <p className="text-xs text-kumo-secondary">
          Connected product environment: <strong>{CLOUDINARY_CLOUD_NAME}</strong>
        </p>
      </header>

      <section className="rounded-lg border border-kumo-line p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Media Library</h2>
            <p className="text-sm text-kumo-secondary">
              Open Cloudinary's complete library to browse folders, search, sort, upload,
              inspect asset details, and use its built-in editing and bulk-management tools.
            </p>
          </div>
          <button
            type="button"
            className="rounded-md bg-kumo-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            disabled={!widgetReady}
            onClick={() => openLibrary()}
          >
            {widgetReady ? "Browse and manage library" : "Loading Cloudinary…"}
          </button>
        </div>
        {widgetError ? <p role="alert" className="text-sm text-kumo-danger">{widgetError}</p> : null}
        <p className="text-xs text-kumo-secondary">
          The widget uses your Cloudinary login. Your Cloudinary role determines which
          upload, edit, move, download, and delete actions are available.
        </p>
      </section>

      <section className="rounded-lg border border-kumo-line p-4 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Social Media Variants</h2>
            <p className="text-sm text-kumo-secondary">
              Select an image from the Cloudinary library to generate square, portrait,
              story, and landscape delivery URLs with smart cropping.
            </p>
          </div>
          <button
            type="button"
            className="rounded-md border border-kumo-line px-4 py-2 text-sm font-medium disabled:opacity-50"
            disabled={!widgetReady}
            onClick={() => openLibrary()}
          >
            Choose image
          </button>
        </div>

        {activeAsset ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start gap-4 rounded-md bg-kumo-subtle p-3">
              <img
                src={activeAsset.secure_url}
                alt={activeAsset.public_id}
                className="h-24 w-24 rounded-md object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-medium break-all">{activeAsset.public_id}</p>
                <p className="text-xs text-kumo-secondary">
                  {activeAsset.format?.toUpperCase() ?? "IMAGE"}
                  {activeAsset.width && activeAsset.height
                    ? ` · ${activeAsset.width} × ${activeAsset.height}`
                    : ""}
                  {activeAsset.bytes ? ` · ${formatBytes(activeAsset.bytes)}` : ""}
                </p>
                <p className="text-xs text-kumo-secondary">
                  Public ID verified from the selected Cloudinary asset in {CLOUDINARY_CLOUD_NAME}.
                </p>
                <button
                  type="button"
                  className="mt-2 rounded-md border border-kumo-line px-3 py-1.5 text-xs font-medium"
                  onClick={() => openLibrary(activeAsset)}
                >
                  Edit in Cloudinary
                </button>
              </div>
            </div>

            {activeAsset.resource_type !== "image" ? (
              <p role="status" className="text-sm text-kumo-secondary">
                Social image variants require an image asset. Choose an image instead of a video or raw file.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {variants.map((variant) => (
                  <article key={variant.id} className="min-w-0 space-y-2 rounded-md border border-kumo-line p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-semibold">{variant.label}</h3>
                      <span className="text-xs text-kumo-secondary">{variant.ratio}</span>
                    </div>
                    <p className="text-xs text-kumo-secondary">{variant.use}</p>
                    {variant.url ? (
                      <>
                        <div className="flex min-h-32 items-center justify-center overflow-hidden rounded-md bg-kumo-subtle p-2">
                          <img
                            src={variant.url}
                            alt={`${variant.label} crop of ${activeAsset.public_id}`}
                            style={{ maxWidth: "300px", width: "100%", height: "auto" }}
                            loading="lazy"
                          />
                        </div>
                        <label className="block text-xs font-medium" htmlFor={`url-${variant.id}`}>
                          Delivery URL
                        </label>
                        <input
                          id={`url-${variant.id}`}
                          readOnly
                          value={variant.url}
                          className="w-full rounded-md border border-kumo-line bg-transparent px-2 py-2 text-xs"
                        />
                        <button
                          type="button"
                          className="rounded-md border border-kumo-line px-3 py-1.5 text-xs font-medium"
                          onClick={() => void copyUrl(variant.id, variant.url!)}
                        >
                          {copiedVariant === variant.id ? "Copied" : "Copy URL"}
                        </button>
                      </>
                    ) : (
                      <p role="alert" className="text-sm text-kumo-danger">
                        This asset does not have a valid delivery URL for the configured Cloudinary environment.
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
            {copyError ? <p role="alert" className="text-sm text-kumo-danger">{copyError}</p> : null}
          </div>
        ) : (
          <div className="rounded-md bg-kumo-subtle p-6 text-center">
            <p className="font-medium">No image selected</p>
            <p className="mt-1 text-sm text-kumo-secondary">
              Choose an image from your Cloudinary account. Its exact public ID and delivery URL
              will be read from the selected asset before any variants are generated.
            </p>
          </div>
        )}

        {selectedAssets.length > 1 ? (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Selected assets</h3>
            <div className="flex flex-wrap gap-2">
              {selectedAssets.map((asset) => (
                <button
                  type="button"
                  key={assetKey(asset)}
                  onClick={() => {
                    setActiveAssetKey(assetKey(asset));
                    setCopiedVariant(undefined);
                  }}
                  className={`max-w-full truncate rounded-md border px-3 py-1.5 text-xs ${assetKey(asset) === assetKey(activeAsset!) ? "border-kumo-accent bg-kumo-subtle" : "border-kumo-line"}`}
                  title={asset.public_id}
                >
                  {asset.public_id}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
}
