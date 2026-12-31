import * as React from "react";
import { CLOUDINARY_CLOUD_NAME } from "../config.js";

const MEDIA_LIBRARY_SCRIPT = "https://media-library.cloudinary.com/global/all.js";
const MEDIA_EDITOR_SCRIPT = "https://media-editor.cloudinary.com/latest/all.js";

interface CloudinaryAsset {
  asset_id?: string;
  id?: string;
  public_id: string;
  resource_type: string;
  type?: string;
  display_name?: string;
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

type MediaLibraryPayload = CloudinaryAsset[] | { assets?: CloudinaryAsset[] };

interface MediaLibraryInstance {
  show(options?: Record<string, unknown>): void;
  hide(): void;
  on?(event: string, callback: (payload?: unknown) => void): void;
}

interface MediaEditorInstance {
  update(options: Record<string, unknown>): void;
  show(): void;
  hide(): void;
  destroy?(): void;
  on(event: "export", callback: (payload?: { assets?: Array<{ url?: string; secureUrl?: string; downloadUrl?: string }> }) => void): void;
}

interface CloudinaryGlobal {
  createMediaLibrary?: (
    config: Record<string, unknown>,
    callbacks?: {
      insertHandler?: (payload: MediaLibraryPayload) => void;
      showHandler?: () => void;
      hideHandler?: () => void;
    },
  ) => MediaLibraryInstance;
  openMediaLibrary?: (config: Record<string, unknown>, callbacks?: Record<string, unknown>) => unknown;
  mediaEditor?: (options?: { appendTo?: HTMLElement }) => MediaEditorInstance;
}

declare global {
  interface Window {
    cloudinary?: CloudinaryGlobal;
  }
}

const SOCIAL_VARIANTS = [
  { id: "square", ratio: "1:1", width: 1080, height: 1080, label: "Square", use: "Instagram and Facebook feed" },
  { id: "portrait", ratio: "4:5", width: 1080, height: 1350, label: "Portrait", use: "Instagram portrait feed" },
  { id: "story", ratio: "9:16", width: 1080, height: 1920, label: "Story", use: "Stories, Reels and TikTok" },
  { id: "landscape", ratio: "16:9", width: 1920, height: 1080, label: "Landscape", use: "YouTube, Facebook and X" },
] as const;

function isPublicAsset(asset: CloudinaryAsset): boolean {
  return !asset.type || asset.type === "upload" || asset.type === "public";
}

function assetKey(asset: CloudinaryAsset): string {
  return asset.asset_id || asset.id || asset.public_id;
}

function socialVariantUrl(asset: CloudinaryAsset, width: number, height: number): string | null {
  if (asset.resource_type !== "image" || !asset.public_id || !asset.secure_url) return null;
  try {
    const url = new URL(asset.secure_url);
    const expectedPrefix = "/" + CLOUDINARY_CLOUD_NAME + "/image/upload/";
    if (url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(expectedPrefix)) return null;
    url.pathname = url.pathname.replace(
      expectedPrefix,
      expectedPrefix + "c_fill,g_auto,w_" + width + ",h_" + height + ",f_auto,q_auto/",
    );
    return url.toString();
  } catch {
    return null;
  }
}

function formatBytes(value?: number): string {
  if (!value || value <= 0) return "Size unavailable";
  if (value < 1024 * 1024) return (value / 1024).toFixed(0) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}

function loadScript(src: string, ready: () => boolean): Promise<void> {
  if (ready()) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="' + src + '"]');
    const script = existing ?? document.createElement("script");
    const onLoad = () => ready()
      ? resolve()
      : reject(new Error("The Cloudinary widget script loaded but its API was unavailable."));
    const onError = () => reject(new Error("Could not load the Cloudinary widget."));
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });
    if (!existing) {
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

function loadMediaLibrary(): Promise<void> {
  return loadScript(MEDIA_LIBRARY_SCRIPT, () => Boolean(window.cloudinary?.createMediaLibrary));
}

function loadMediaEditor(): Promise<void> {
  return loadScript(MEDIA_EDITOR_SCRIPT, () => Boolean(window.cloudinary?.mediaEditor));
}

export function CloudinaryWorkspacePage() {
  const [widgetReady, setWidgetReady] = React.useState(false);
  const [widgetError, setWidgetError] = React.useState<string>();
  const [selectedAssets, setSelectedAssets] = React.useState<CloudinaryAsset[]>([]);
  const [activeAssetKey, setActiveAssetKey] = React.useState<string>();
  const [copiedVariant, setCopiedVariant] = React.useState<string>();
  const [copyError, setCopyError] = React.useState<string>();
  const [editorError, setEditorError] = React.useState<string>();
  const [editorUrl, setEditorUrl] = React.useState<string>();
  const mediaLibrary = React.useRef<MediaLibraryInstance>();
  const mediaEditor = React.useRef<MediaEditorInstance>();

  React.useEffect(() => {
    let active = true;
    void loadMediaLibrary()
      .then(() => {
        if (!active || !window.cloudinary?.createMediaLibrary) return;
        mediaLibrary.current = window.cloudinary.createMediaLibrary(
          {
            cloud_name: CLOUDINARY_CLOUD_NAME,
            inline_container: "#cloudinary-media-library",
            multiple: true,
            max_files: 50,
            insert_caption: "Use selected assets",
            remove_header: false,
          },
          {
            insertHandler: (payload) => {
              const sourceAssets = Array.isArray(payload) ? payload : (payload.assets ?? []);
              const assets = sourceAssets.filter(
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
                setEditorUrl(undefined);
              }
            },
          },
        );
        mediaLibrary.current.show({ folder: { path: "" } });
        setWidgetReady(true);
      })
      .catch((error: unknown) => {
        if (active) setWidgetError(error instanceof Error ? error.message : "Cloudinary Media Library is unavailable.");
      });
    return () => {
      active = false;
      mediaLibrary.current?.hide();
      mediaEditor.current?.destroy?.();
    };
  }, []);

  const activeAsset = React.useMemo(
    () => selectedAssets.find((asset) => assetKey(asset) === activeAssetKey) ?? selectedAssets[0],
    [activeAssetKey, selectedAssets],
  );

  const openLibraryView = React.useCallback((view: "all" | "search" | "images" | "videos" | "collections") => {
    const library = mediaLibrary.current;
    if (!library) {
      setWidgetError("Cloudinary Media Library is not ready yet. Refresh this page and try again.");
      return;
    }
    setWidgetError(undefined);
    if (view === "all") library.show({ folder: { path: "" } });
    if (view === "search") library.show({ search: {} });
    if (view === "images") library.show({ search: { expression: "resource_type:image" } });
    if (view === "videos") library.show({ search: { expression: "resource_type:video" } });
    if (view === "collections") library.show({ collection: {} });
  }, []);

  const openMediaEditor = React.useCallback(async (asset: CloudinaryAsset) => {
    setEditorError(undefined);
    setEditorUrl(undefined);
    try {
      await loadMediaEditor();
      if (!window.cloudinary?.mediaEditor) {
        throw new Error("Cloudinary Media Editor could not be initialized in this browser.");
      }
      if (!isPublicAsset(asset)) {
        throw new Error("This asset uses private or authenticated delivery. Secure signing must be configured before it can be edited.");
      }
      mediaEditor.current?.hide();
      mediaEditor.current?.destroy?.();
      const instance = window.cloudinary.mediaEditor();
      instance.on("export", (payload) => {
          const exported = payload?.assets?.[0];
          const url = exported?.secureUrl ?? exported?.url ?? exported?.downloadUrl;
          if (url) setEditorUrl(url);
      });
      mediaEditor.current = instance;

      const overlayAssets = selectedAssets.filter(
        (candidate) =>
          candidate.resource_type === "image" &&
          assetKey(candidate) !== assetKey(asset) &&
          isPublicAsset(candidate),
      );
      const options = asset.resource_type === "video"
        ? {
            cloudName: CLOUDINARY_CLOUD_NAME,
            publicIds: [{ publicId: asset.public_id, resourceType: "video", type: "public" }],
            video: { steps: ["trim"] },
          }
        : {
            cloudName: CLOUDINARY_CLOUD_NAME,
            publicIds: [asset.public_id],
            image: {
              steps: [
                "resizeAndCrop",
                ...(overlayAssets.length ? ["imageOverlay"] : []),
                "textOverlays",
                "export",
              ],
              resizeAndCrop: {
                presets: [
                  "original",
                  "square",
                  { label: "Landscape 16:9", width: 1920, height: 1080 },
                  { label: "Portrait 4:5", width: 1080, height: 1350 },
                  { label: "Story 9:16", width: 1080, height: 1920 },
                ],
                interactiveCrop: true,
                aspectRatioLock: true,
                toggleAspectRatio: true,
                flip: true,
                rotate: true,
              },
              ...(overlayAssets.length
                ? {
                    imageOverlay: {
                      overlays: overlayAssets.map((overlay) => ({
                        publicId: overlay.public_id,
                        label: overlay.display_name || overlay.public_id.split("/").pop() || overlay.public_id,
                        transformations: [{ width: 240, height: 240, crop: "fit" }],
                        placementOptions: ["top_right", "bottom_right", "top_left", "bottom_left"],
                      })),
                    },
                  }
                : {}),
              textOverlays: {
                fonts: ["Arial", "Open Sans", "Roboto", "Montserrat"],
                presets: ["heading", "body", "subtitle", "caption"],
                initialColors: ["#ffffff", "#000000"],
                showColorPicker: true,
              },
              export: {
                formats: ["auto", "png", "webp", "jpg"],
                quality: ["auto", "best", "good", "eco"],
                download: true,
                share: true,
              },
            },
          };

      mediaEditor.current.update(options);
      mediaEditor.current.show();
    } catch (error) {
      setEditorError(error instanceof Error ? error.message : "Cloudinary Media Editor could not be opened.");
    }
  }, [selectedAssets]);

  const copyUrl = React.useCallback(async (variantId: string, url: string) => {
    setCopyError(undefined);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedVariant(variantId);
    } catch {
      setCopyError("Clipboard access was blocked. Select and copy the URL manually.");
    }
  }, []);

  const variants = activeAsset
    ? SOCIAL_VARIANTS.map((variant) => ({
        ...variant,
        url: socialVariantUrl(activeAsset, variant.width, variant.height),
      }))
    : [];

  return (
    <main className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-kumo-secondary">Media tools</p>
        <h1 className="text-2xl font-semibold">Cloudinary Media Studio</h1>
        <p className="max-w-4xl text-sm text-kumo-secondary">
          A full, embedded Cloudinary asset browser with folders, search, collections, uploads,
          sorting, asset management and bulk actions, plus visual editing and social-ready delivery variants.
        </p>
        <p className="text-xs text-kumo-secondary">
          Connected product environment: <strong>{CLOUDINARY_CLOUD_NAME}</strong>
        </p>
      </header>

      <section className="space-y-3 rounded-lg border border-kumo-line p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Asset library</h2>
            <p className="text-sm text-kumo-secondary">
              Browse the complete Cloudinary library inline. Use the library's own controls for
              folders, advanced search, sort order, upload, rename, move, metadata, tags, download,
              deletion and multi-select actions. Your Cloudinary role controls permissions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" disabled={!widgetReady} onClick={() => openLibraryView("all")}>All assets</button>
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" disabled={!widgetReady} onClick={() => openLibraryView("search")}>Search</button>
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" disabled={!widgetReady} onClick={() => openLibraryView("images")}>Images</button>
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" disabled={!widgetReady} onClick={() => openLibraryView("videos")}>Videos</button>
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" disabled={!widgetReady} onClick={() => openLibraryView("collections")}>Collections</button>
          </div>
        </div>
        {widgetError ? <p role="alert" className="text-sm text-kumo-danger">{widgetError}</p> : null}
        {!widgetReady ? <p className="text-sm text-kumo-secondary">Connecting to Cloudinary Media Library…</p> : null}
        <div id="cloudinary-media-library" className="min-h-[680px] w-full overflow-hidden rounded-md border border-kumo-line" />
        <p className="text-xs text-kumo-secondary">
          Cloudinary's official widget provides the native management interface. Features and destructive actions
          remain governed by Cloudinary permissions and account-plan entitlements.
        </p>
      </section>

      <section className="space-y-4 rounded-lg border border-kumo-line p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Cloudinary Media Editor</h2>
            <p className="text-sm text-kumo-secondary">
              Open the selected image in Cloudinary Media Editor for crop, resize, flip, rotate, text overlays,
              optimized export and copyable delivery URLs. Video trimming is available in beta.
            </p>
          </div>
          <button
            type="button"
            className="rounded-md bg-kumo-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            disabled={!activeAsset || !["image", "video"].includes(activeAsset.resource_type)}
            onClick={() => activeAsset && void openMediaEditor(activeAsset)}
          >
            Edit selected media
          </button>
        </div>
        {activeAsset ? (
          <div className="flex flex-wrap items-start gap-4 rounded-md bg-kumo-subtle p-3">
            {activeAsset.resource_type === "video" ? <video src={activeAsset.secure_url} className="h-24 w-24 rounded-md object-cover" controls /> : <img src={activeAsset.secure_url} alt={activeAsset.public_id} className="h-24 w-24 rounded-md object-cover" loading="lazy" />}
            <div className="min-w-0 flex-1 space-y-1">
              <p className="break-all font-medium">{activeAsset.public_id}</p>
              <p className="text-xs text-kumo-secondary">
                {activeAsset.format?.toUpperCase() ?? "IMAGE"}
                {activeAsset.width && activeAsset.height ? " · " + activeAsset.width + " × " + activeAsset.height : ""}
                {activeAsset.bytes ? " · " + formatBytes(activeAsset.bytes) : ""}
              </p>
              <p className="text-xs text-kumo-secondary">
                Select an asset in the library, then open it in Media Editor. Exported edits are delivered as new transformation URLs.
              </p>
            </div>
          </div>
        ) : (
          <p className="rounded-md bg-kumo-subtle p-4 text-sm text-kumo-secondary">
            Select one base image and optional logo/overlay images in the library, then use Insert. Choose the base image below; the other selected images become overlay options in Media Editor.
          </p>
        )}
        {editorError ? <p role="alert" className="text-sm text-kumo-danger">{editorError}</p> : null}
        {editorUrl ? (
          <div className="space-y-2 rounded-md border border-kumo-line p-3">
            <p className="text-sm font-semibold">Exported delivery URL</p>
            <input readOnly value={editorUrl} className="w-full rounded-md border border-kumo-line bg-transparent px-2 py-2 text-xs" />
            <button type="button" className="rounded-md border border-kumo-line px-3 py-1.5 text-xs" onClick={() => void copyUrl("editor", editorUrl)}>
              {copiedVariant === "editor" ? "Copied" : "Copy edited URL"}
            </button>
          </div>
        ) : null}
      </section>

      <section className="space-y-4 rounded-lg border border-kumo-line p-4">
        <div>
          <h2 className="text-lg font-semibold">Social media variants</h2>
          <p className="text-sm text-kumo-secondary">
            Generate live, optimized delivery URLs using automatic format and quality with
            subject-aware cropping for the four standard social aspect ratios.
          </p>
        </div>
        {activeAsset?.resource_type === "image" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {variants.map((variant) => (
              <article key={variant.id} className="min-w-0 space-y-2 rounded-md border border-kumo-line p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{variant.label}</h3>
                  <span className="text-xs text-kumo-secondary">{variant.ratio} · {variant.width} × {variant.height}</span>
                </div>
                <p className="text-xs text-kumo-secondary">{variant.use}</p>
                {variant.url ? (
                  <>
                    <div className="flex min-h-32 items-center justify-center overflow-hidden rounded-md bg-kumo-subtle p-2">
                      <img src={variant.url} alt={variant.label + " crop of " + activeAsset.public_id} style={{ maxWidth: "300px", width: "100%", height: "auto" }} loading="lazy" />
                    </div>
                    <input readOnly aria-label={variant.label + " delivery URL"} value={variant.url} className="w-full rounded-md border border-kumo-line bg-transparent px-2 py-2 text-xs" />
                    <button type="button" className="rounded-md border border-kumo-line px-3 py-1.5 text-xs font-medium" onClick={() => void copyUrl(variant.id, variant.url!)}>
                      {copiedVariant === variant.id ? "Copied" : "Copy URL"}
                    </button>
                  </>
                ) : <p role="alert" className="text-sm text-kumo-danger">The selected asset does not have a valid Cloudinary delivery URL.</p>}
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-md bg-kumo-subtle p-4 text-sm text-kumo-secondary">
            Select an image asset to generate social media variants.
          </p>
        )}
        {copyError ? <p role="alert" className="text-sm text-kumo-danger">{copyError}</p> : null}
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
                    setEditorUrl(undefined);
                  }}
                  className={"max-w-full truncate rounded-md border px-3 py-1.5 text-xs " + (activeAssetKey === assetKey(asset) ? "border-kumo-accent bg-kumo-subtle" : "border-kumo-line")}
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
