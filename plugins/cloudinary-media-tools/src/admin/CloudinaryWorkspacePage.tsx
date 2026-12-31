import * as React from "react";
import { apiFetch, parseApiResponse } from "emdash/plugin-utils";
import { CLOUDINARY_CLOUD_NAME } from "../config.js";

const PLUGIN_API = "/_emdash/api/plugins/cloudinary-media-tools";
const MEDIA_LIBRARY_SCRIPT = "https://media-library.cloudinary.com/global/all.js";

type ResourceType = "image" | "video" | "raw";
type CloudinaryAsset = {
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
  folder?: string;
  display_name?: string;
  filename?: string;
  created_at?: string;
  secure_url?: string;
  tags?: string[];
  context?: Record<string, string> | { custom?: Record<string, string> };
  metadata?: Record<string, unknown>;
};
type Folder = { name: string; path: string };
type AssetPage = { resources: CloudinaryAsset[]; next_cursor?: string | null; total_count?: number | null };
type FolderPage = { folders: Folder[]; next_cursor?: string | null };

interface MediaLibraryWidget {
  openMediaLibrary: (
    config: Record<string, unknown>,
    callbacks?: { insertHandler?: (payload: { assets?: CloudinaryAsset[] }) => void },
  ) => unknown;
}
declare global {
  interface Window { cloudinary?: MediaLibraryWidget }
}

const SOCIAL_VARIANTS = [
  { id: "square", ratio: "1:1", label: "Square", use: "Instagram and Facebook feed" },
  { id: "portrait", ratio: "4:5", label: "Portrait", use: "Instagram portrait feed" },
  { id: "story", ratio: "9:16", label: "Story", use: "Stories, Reels and TikTok" },
  { id: "landscape", ratio: "16:9", label: "Landscape", use: "YouTube, Facebook and X" },
] as const;

async function request<T>(route: string, body: Record<string, unknown> = {}): Promise<T> {
  const response = await apiFetch(PLUGIN_API + "/" + route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseApiResponse<T>(response, "Cloudinary request failed.");
}

function contextValues(asset?: CloudinaryAsset): Record<string, string> {
  const value = asset?.context;
  if (!value) return {};
  if ("custom" in value && value.custom && typeof value.custom === "object") return value.custom;
  return value as Record<string, string>;
}
function formatBytes(value?: number) {
  if (!value) return "—";
  if (value < 1024) return value + " B";
  if (value < 1024 * 1024) return (value / 1024).toFixed(0) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}
function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}
function assetPreview(asset: CloudinaryAsset, width = 480) {
  const base = asset.secure_url;
  if (!base) return "";
  if (asset.resource_type === "video") {
    return base.replace("/video/upload/", "/video/upload/so_0,f_jpg,w_" + width + "/").replace(/\.[^/.]+$/, ".jpg");
  }
  return base.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,w_" + width + "/");
}
function socialUrl(asset: CloudinaryAsset, ratio: string) {
  if (asset.resource_type !== "image" || !asset.secure_url) return null;
  try {
    const url = new URL(asset.secure_url);
    const prefix = "/" + CLOUDINARY_CLOUD_NAME + "/image/upload/";
    if (url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(prefix)) return null;
    url.pathname = url.pathname.replace(prefix, prefix + "c_fill,g_auto,ar_" + ratio + ",f_auto,q_auto/");
    return url.toString();
  } catch {
    return null;
  }
}
function loadMediaLibrary(): Promise<void> {
  if (window.cloudinary?.openMediaLibrary) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="' + MEDIA_LIBRARY_SCRIPT + '"]');
    const script = existing ?? document.createElement("script");
    const onLoad = () => window.cloudinary?.openMediaLibrary ? resolve() : reject(new Error("Cloudinary Media Library did not initialize."));
    const onError = () => reject(new Error("Could not load Cloudinary Media Library."));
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
  const [assets, setAssets] = React.useState<CloudinaryAsset[]>([]);
  const [folders, setFolders] = React.useState<Folder[]>([]);
  const [folderPath, setFolderPath] = React.useState("");
  const [folderCursor, setFolderCursor] = React.useState<string>();
  const [assetCursor, setAssetCursor] = React.useState<string>();
  const [query, setQuery] = React.useState("");
  const [tagFilter, setTagFilter] = React.useState("");
  const [moveFolderTo, setMoveFolderTo] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");
  const [resourceType, setResourceType] = React.useState("all");
  const [sort, setSort] = React.useState("created_at");
  const [direction, setDirection] = React.useState<"desc" | "asc">("desc");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [activeAsset, setActiveAsset] = React.useState<CloudinaryAsset>();
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [widgetReady, setWidgetReady] = React.useState(false);
  const [usage, setUsage] = React.useState<Record<string, unknown>>();
  const [tagsDraft, setTagsDraft] = React.useState("");
  const [displayNameDraft, setDisplayNameDraft] = React.useState("");
  const [folderDraft, setFolderDraft] = React.useState("");
  const [altDraft, setAltDraft] = React.useState("");
  const [captionDraft, setCaptionDraft] = React.useState("");
  const [newPublicId, setNewPublicId] = React.useState("");
  const [newFolder, setNewFolder] = React.useState("");
  const [showSocial, setShowSocial] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedQuery(query.trim()), 350);
    return () => window.clearTimeout(timeout);
  }, [query]);

  const loadFolders = React.useCallback(async (path = folderPath) => {
    try {
      const result = await request<FolderPage>("folders", { folder: path, limit: 200 });
      setFolders(result.folders ?? []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load Cloudinary folders.");
    }
  }, [folderPath]);

  const loadAssets = React.useCallback(async (reset = true, cursorOverride?: string) => {
    if (reset) setLoading(true);
    else setLoadingMore(true);
    setError("");
    try {
      const result = await request<AssetPage>("assets", {
        query: debouncedQuery,
        tag: tagFilter.trim(),
        folder: folderPath,
        resourceType,
        sort,
        direction,
        limit: 48,
        ...(!reset && cursorOverride ? { cursor: cursorOverride } : {}),
      });
      setAssets((current) => reset ? (result.resources ?? []) : [...current, ...(result.resources ?? [])]);
      setAssetCursor(result.next_cursor ?? undefined);
      if (reset) setSelectedIds([]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load Cloudinary assets.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [debouncedQuery, tagFilter, folderPath, resourceType, sort, direction]);

  React.useEffect(() => {
    void loadMediaLibrary().then(() => setWidgetReady(true)).catch((cause) => {
      setError(cause instanceof Error ? cause.message : "Cloudinary widget is unavailable.");
    });
    void loadFolders("");
    void request<Record<string, unknown>>("usage").then(setUsage).catch(() => undefined);
  }, []);

  React.useEffect(() => { void loadAssets(true); }, [debouncedQuery, tagFilter, folderPath, resourceType, sort, direction]);

  React.useEffect(() => {
    if (!activeAsset) return;
    const context = contextValues(activeAsset);
    setTagsDraft((activeAsset.tags ?? []).join(", "));
    setDisplayNameDraft(activeAsset.display_name ?? "");
    setFolderDraft(activeAsset.asset_folder ?? activeAsset.folder ?? "");
    setAltDraft(context.alt ?? "");
    setCaptionDraft(context.caption ?? "");
    setNewPublicId(activeAsset.public_id);
  }, [activeAsset]);

  const openMediaLibrary = React.useCallback(() => {
    if (!window.cloudinary?.openMediaLibrary) {
      setError("Cloudinary Media Library is not ready. Refresh the page and try again.");
      return;
    }
    window.cloudinary.openMediaLibrary(
      { cloud_name: CLOUDINARY_CLOUD_NAME, multiple: true, max_files: 100 },
      { insertHandler: () => { void loadAssets(true); void loadFolders(""); setNotice("Media Library selection completed."); } },
    );
  }, [loadAssets, loadFolders]);

  const saveMetadata = async () => {
    if (!activeAsset) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const cleanContext = (value: string) => value.trim().replace(/[|=]/g, " ");
      const context = ["alt=" + cleanContext(altDraft), "caption=" + cleanContext(captionDraft)]
        .filter((part) => !part.endsWith("=")).join("|");
      await request("update", {
        publicId: activeAsset.public_id,
        resourceType: activeAsset.resource_type,
        tags: tagsDraft.split(",").map((tag) => tag.trim()).filter(Boolean).join(","),
        displayName: displayNameDraft,
        assetFolder: folderDraft,
        context,
      });
      setActiveAsset((current) => current ? { ...current, display_name: displayNameDraft, asset_folder: folderDraft, tags: tagsDraft.split(",").map((tag) => tag.trim()).filter(Boolean), context: { alt: altDraft, caption: captionDraft } } : current);
      setNotice("Asset metadata saved.");
      await loadAssets(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save asset metadata.");
    } finally {
      setSaving(false);
    }
  };

  const renameAsset = async () => {
    if (!activeAsset || !newPublicId.trim() || newPublicId.trim() === activeAsset.public_id) return;
    if (!window.confirm("Renaming changes this asset's public ID and delivery URL. Existing references to the old URL may break. Continue?")) return;
    setSaving(true);
    try {
      await request("rename", { publicId: activeAsset.public_id, newPublicId: newPublicId.trim(), resourceType: activeAsset.resource_type });
      setNotice("Asset renamed. Refresh any content that referenced its previous delivery URL.");
      setActiveAsset(undefined);
      await loadAssets(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not rename asset.");
    } finally {
      setSaving(false);
    }
  };

  const deleteAsset = async () => {
    if (!activeAsset || !window.confirm("Permanently delete " + activeAsset.public_id + " from Cloudinary? This cannot be undone.")) return;
    setSaving(true);
    try {
      await request("delete", { publicId: activeAsset.public_id, resourceType: activeAsset.resource_type, confirm: true });
      setNotice("Asset deleted.");
      setActiveAsset(undefined);
      await loadAssets(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete asset.");
    } finally {
      setSaving(false);
    }
  };

  const downloadSelected = async () => {
    const selected = assets.filter((asset) => selectedIds.includes(asset.asset_id));
    if (!selected.length) return;
    setError("");
    setNotice("Preparing a ZIP archive in Cloudinary…");
    try {
      const types = new Set(selected.map((asset) => asset.resource_type));
      const resourceType = types.size === 1 ? selected[0].resource_type : "all";
      const result = await request<Record<string, unknown>>("archive", {
        publicIds: selected.map((asset) => asset.public_id),
        resourceType,
      });
      const url = [result.secure_url, result.url, result.archive_url].find((value) => typeof value === "string") as string | undefined;
      if (!url) throw new Error("Cloudinary created the archive but did not return a download URL.");
      window.open(url, "_blank", "noopener,noreferrer");
      setNotice("Your selected assets archive is ready.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not create the ZIP archive.");
      setNotice("");
    }
  };

  const moveCurrentFolder = async () => {
    if (!folderPath || !moveFolderTo.trim()) return;
    if (!window.confirm("Move folder " + folderPath + " to " + moveFolderTo.trim() + "? This changes the folder location for all assets inside it.")) return;
    try {
      await request("folderMove", { folder: folderPath, toFolder: moveFolderTo.trim() });
      setFolderPath(moveFolderTo.trim());
      setMoveFolderTo("");
      await loadFolders(moveFolderTo.trim());
      setNotice("Folder moved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not move folder.");
    }
  };

  const createFolder = async () => {
    if (!newFolder.trim()) return;
    try {
      await request("folderCreate", { folder: folderPath ? folderPath + "/" + newFolder.trim() : newFolder.trim() });
      setNewFolder("");
      await loadFolders(folderPath);
      setNotice("Folder created.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not create folder.");
    }
  };

  const selectAsset = (asset: CloudinaryAsset) => {
    setActiveAsset(asset);
    setShowSocial(false);
  };
  const toggleSelected = (id: string) => setSelectedIds((current) =>
    current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
  );
  const selectAll = () => setSelectedIds(assets.map((asset) => asset.asset_id));
  const clearSelection = () => setSelectedIds([]);
  const currentParts = folderPath.split("/").filter(Boolean);
  const selectedForSocial = activeAsset?.resource_type === "image" ? activeAsset : undefined;

  return (
    <main className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-kumo-secondary">Media tools</p>
          <h1 className="text-2xl font-semibold">Cloudinary Media Library</h1>
          <p className="text-sm text-kumo-secondary">Browse, search, sort, organize, edit and prepare assets without leaving EmDash.</p>
          <p className="text-xs text-kumo-secondary">Connected environment: <strong>{CLOUDINARY_CLOUD_NAME}</strong></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" onClick={() => void loadAssets(true)}>Refresh</button>
          <button type="button" className="rounded-md bg-kumo-primary px-3 py-2 text-sm font-medium text-white disabled:opacity-50" disabled={!widgetReady} onClick={openMediaLibrary}>Upload / Cloudinary Library</button>
        </div>
      </header>

      {usage ? (
        <section className="grid gap-2 sm:grid-cols-4">
          {[
            ["Assets", String(usage.resources ?? "—")],
            ["Storage", formatBytes(Number((usage.storage as Record<string, unknown> | undefined)?.usage ?? 0))],
            ["Bandwidth", formatBytes(Number((usage.bandwidth as Record<string, unknown> | undefined)?.usage ?? 0))],
            ["Credits", String((usage.credits as Record<string, unknown> | undefined)?.usage ?? "—") + " / " + String((usage.credits as Record<string, unknown> | undefined)?.limit ?? "—")],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-kumo-line p-3">
              <p className="text-xs text-kumo-secondary">{label}</p>
              <p className="text-lg font-semibold">{value}</p>
            </div>
          ))}
        </section>
      ) : null}

      {error ? <p role="alert" className="rounded-md border border-kumo-danger p-3 text-sm text-kumo-danger">{error}</p> : null}
      {notice ? <p role="status" className="rounded-md border border-kumo-line p-3 text-sm">{notice}</p> : null}

      <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="space-y-3 rounded-lg border border-kumo-line p-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Folders</h2>
            <button type="button" className="text-xs underline" onClick={() => { setFolderPath(""); void loadFolders(""); }}>All assets</button>
          </div>
          <button type="button" className={"block w-full rounded-md px-2 py-2 text-left text-sm " + (!folderPath ? "bg-kumo-subtle font-semibold" : "hover:bg-kumo-subtle")} onClick={() => setFolderPath("")}>All assets</button>
          <div className="space-y-1">
            {folders.map((folder) => (
              <button type="button" key={folder.path} className={"block w-full truncate rounded-md px-2 py-2 text-left text-sm " + (folderPath === folder.path ? "bg-kumo-subtle font-semibold" : "hover:bg-kumo-subtle")} onClick={() => { setFolderPath(folder.path); void loadFolders(folder.path); }}>
                <span aria-hidden="true">▸ </span>{folder.name}
              </button>
            ))}
            {folders.length === 0 ? <p className="px-2 py-2 text-xs text-kumo-secondary">No subfolders here.</p> : null}
          </div>
          {folderPath ? (
            <div className="space-y-2 border-t border-kumo-line pt-3">
              <label className="block text-xs font-medium" htmlFor="move-cloudinary-folder">Move current folder</label>
              <input id="move-cloudinary-folder" value={moveFolderTo} onChange={(event) => setMoveFolderTo(event.target.value)} placeholder="destination/path" className="w-full rounded-md border border-kumo-line bg-transparent px-2 py-1.5 text-xs" />
              <button type="button" onClick={() => void moveCurrentFolder()} className="rounded-md border border-kumo-line px-3 py-1.5 text-xs">Move folder</button>
            </div>
          ) : null}
          <div className="space-y-2 border-t border-kumo-line pt-3">
            <label className="block text-xs font-medium" htmlFor="new-cloudinary-folder">Create folder</label>
            <div className="flex gap-1">
              <input id="new-cloudinary-folder" value={newFolder} onChange={(event) => setNewFolder(event.target.value)} placeholder="Folder name" className="min-w-0 w-full rounded-md border border-kumo-line bg-transparent px-2 py-1.5 text-xs" />
              <button type="button" onClick={() => void createFolder()} className="rounded-md border border-kumo-line px-2 text-xs">Add</button>
            </div>
          </div>
        </aside>

        <section className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-[220px] flex-1">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search public ID, filename or display name…" className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
            </div>
            <input value={tagFilter} onChange={(event) => setTagFilter(event.target.value)} placeholder="Filter by tag…" aria-label="Filter by tag" className="w-36 rounded-md border border-kumo-line bg-transparent px-2 py-2 text-sm" />
            <select aria-label="Resource type" value={resourceType} onChange={(event) => setResourceType(event.target.value)} className="rounded-md border border-kumo-line bg-transparent px-2 py-2 text-sm">
              <option value="all">All media</option><option value="image">Images</option><option value="video">Videos</option><option value="raw">Files</option>
            </select>
            <select aria-label="Sort assets" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-md border border-kumo-line bg-transparent px-2 py-2 text-sm">
              <option value="created_at">Date added</option><option value="public_id">Public ID</option><option value="bytes">File size</option><option value="width">Width</option><option value="height">Height</option>
            </select>
            <button type="button" className="rounded-md border border-kumo-line px-3 py-2 text-sm" onClick={() => setDirection((value) => value === "desc" ? "asc" : "desc")}>{direction === "desc" ? "Descending ↓" : "Ascending ↑"}</button>
            <button type="button" className={"rounded-md border px-3 py-2 text-sm " + (view === "grid" ? "border-kumo-accent bg-kumo-subtle" : "border-kumo-line")} onClick={() => setView("grid")}>Grid</button>
            <button type="button" className={"rounded-md border px-3 py-2 text-sm " + (view === "list" ? "border-kumo-accent bg-kumo-subtle" : "border-kumo-line")} onClick={() => setView("list")}>List</button>
          </div>

          <nav aria-label="Folder breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-kumo-secondary">
            <button type="button" className="underline" onClick={() => setFolderPath("")}>All assets</button>
            {currentParts.map((part, index) => {
              const path = currentParts.slice(0, index + 1).join("/");
              return <React.Fragment key={path}><span>/</span><button type="button" className="underline" onClick={() => { setFolderPath(path); void loadFolders(path); }}>{part}</button></React.Fragment>;
            })}
          </nav>

          {selectedIds.length ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-kumo-line p-3">
              <span className="text-sm font-medium">{selectedIds.length} selected</span>
              <div className="flex gap-2">
                <button type="button" className="rounded-md border border-kumo-line px-3 py-1.5 text-xs" onClick={clearSelection}>Clear</button>
                <button type="button" className="rounded-md bg-kumo-primary px-3 py-1.5 text-xs font-medium text-white" onClick={() => void downloadSelected()}>Download selected ZIP</button>
              </div>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-kumo-secondary">
            <span>{assets.length} loaded asset{assets.length === 1 ? "" : "s"}{selectedIds.length ? " · " + selectedIds.length + " selected" : ""}</span>
            <div className="flex gap-2">
              <button type="button" className="underline" onClick={selectAll}>Select loaded</button>
              {selectedIds.length ? <button type="button" className="underline" onClick={clearSelection}>Clear selection</button> : null}
            </div>
          </div>

          {loading ? <div className="rounded-lg border border-kumo-line p-10 text-center text-sm text-kumo-secondary">Loading Cloudinary assets…</div> : assets.length === 0 ? (
            <div className="rounded-lg border border-kumo-line p-10 text-center"><p className="font-medium">No assets found</p><p className="mt-1 text-sm text-kumo-secondary">Try another search or folder.</p></div>
          ) : view === "grid" ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {assets.map((asset) => (
                <article key={asset.asset_id} className={"overflow-hidden rounded-lg border " + (selectedIds.includes(asset.asset_id) ? "border-kumo-accent" : "border-kumo-line")}>
                  <div className="relative aspect-[4/3] bg-kumo-subtle">
                    <input aria-label={"Select " + asset.public_id} type="checkbox" checked={selectedIds.includes(asset.asset_id)} onChange={() => toggleSelected(asset.asset_id)} className="absolute left-2 top-2 z-10 h-4 w-4" />
                    {asset.resource_type === "image" || asset.resource_type === "video" ? <img src={assetPreview(asset)} alt={asset.display_name || asset.public_id} loading="lazy" className="h-full w-full object-contain" /> : <div className="flex h-full items-center justify-center text-sm text-kumo-secondary">{asset.format?.toUpperCase() || "FILE"}</div>}
                    <button type="button" aria-label={"Inspect " + asset.public_id} onClick={() => selectAsset(asset)} className="absolute inset-0 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-kumo-accent"><span className="sr-only">Open asset details</span></button>
                  </div>
                  <div className="space-y-1 p-3">
                    <p className="truncate text-sm font-medium" title={asset.display_name || asset.public_id}>{asset.display_name || asset.public_id}</p>
                    <p className="truncate text-xs text-kumo-secondary">{asset.asset_folder || asset.folder || "Root"} · {formatBytes(asset.bytes)}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-kumo-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-kumo-subtle text-xs text-kumo-secondary"><tr><th className="p-2">Select</th><th className="p-2">Asset</th><th className="p-2">Folder</th><th className="p-2">Type</th><th className="p-2">Dimensions</th><th className="p-2">Size</th><th className="p-2">Created</th></tr></thead>
                <tbody>{assets.map((asset) => <tr key={asset.asset_id} className="border-t border-kumo-line hover:bg-kumo-subtle">
                  <td className="p-2"><input type="checkbox" checked={selectedIds.includes(asset.asset_id)} onChange={() => toggleSelected(asset.asset_id)} aria-label={"Select " + asset.public_id} /></td>
                  <td className="max-w-[260px] p-2"><button type="button" className="truncate text-left font-medium underline" onClick={() => selectAsset(asset)}>{asset.display_name || asset.public_id}</button><p className="truncate text-xs text-kumo-secondary">{asset.public_id}</p></td>
                  <td className="p-2 text-xs">{asset.asset_folder || asset.folder || "Root"}</td><td className="p-2 text-xs">{asset.resource_type}/{asset.format}</td>
                  <td className="p-2 text-xs">{asset.width && asset.height ? asset.width + " × " + asset.height : "—"}</td><td className="p-2 text-xs">{formatBytes(asset.bytes)}</td><td className="p-2 text-xs">{formatDate(asset.created_at)}</td>
                </tr>)}</tbody>
              </table>
            </div>
          )}

          {assetCursor ? <div className="text-center"><button type="button" disabled={loadingMore} onClick={() => void loadAssets(false, assetCursor)} className="rounded-md border border-kumo-line px-4 py-2 text-sm disabled:opacity-50">{loadingMore ? "Loading…" : "Load more assets"}</button></div> : null}
        </section>
      </div>

      {activeAsset ? (
        <section className="space-y-4 rounded-xl border border-kumo-line p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="text-xs uppercase tracking-wide text-kumo-secondary">Asset details</p><h2 className="break-all text-lg font-semibold">{activeAsset.display_name || activeAsset.public_id}</h2><p className="break-all text-xs text-kumo-secondary">{activeAsset.public_id}</p></div>
            <div className="flex flex-wrap gap-2">
              {activeAsset.secure_url ? <a href={activeAsset.secure_url} target="_blank" rel="noreferrer" className="rounded-md border border-kumo-line px-3 py-2 text-sm">Open original</a> : null}
              <button type="button" onClick={() => setShowSocial((value) => !value)} disabled={activeAsset.resource_type !== "image"} className="rounded-md border border-kumo-line px-3 py-2 text-sm disabled:opacity-50">Social variants</button>
              <button type="button" onClick={() => setActiveAsset(undefined)} className="rounded-md border border-kumo-line px-3 py-2 text-sm">Close</button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,1fr)]">
            <div className="flex min-h-64 items-center justify-center rounded-lg bg-kumo-subtle p-3">
              {activeAsset.resource_type === "video" && activeAsset.secure_url ? <video src={activeAsset.secure_url} controls className="max-h-[420px] max-w-full" /> : activeAsset.resource_type === "image" ? <img src={assetPreview(activeAsset, 1200)} alt={activeAsset.display_name || activeAsset.public_id} className="max-h-[420px] max-w-full object-contain" /> : <p className="text-sm text-kumo-secondary">{activeAsset.format?.toUpperCase() || "Raw file"} · {formatBytes(activeAsset.bytes)}</p>}
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><p className="text-kumo-secondary">Type</p><p>{activeAsset.resource_type} / {activeAsset.format}</p></div>
                <div><p className="text-kumo-secondary">Dimensions</p><p>{activeAsset.width && activeAsset.height ? activeAsset.width + " × " + activeAsset.height : "—"}</p></div>
                <div><p className="text-kumo-secondary">File size</p><p>{formatBytes(activeAsset.bytes)}</p></div>
                <div><p className="text-kumo-secondary">Created</p><p>{formatDate(activeAsset.created_at)}</p></div>
              </div>
              <label className="block text-xs font-medium" htmlFor="cloudinary-display-name">Display name</label>
              <input id="cloudinary-display-name" value={displayNameDraft} onChange={(event) => setDisplayNameDraft(event.target.value)} className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
              <label className="block text-xs font-medium" htmlFor="cloudinary-folder-path">Asset folder</label>
              <input id="cloudinary-folder-path" value={folderDraft} onChange={(event) => setFolderDraft(event.target.value)} placeholder="posts/my-article" className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
              <label className="block text-xs font-medium" htmlFor="cloudinary-tags">Tags (comma separated)</label>
              <input id="cloudinary-tags" value={tagsDraft} onChange={(event) => setTagsDraft(event.target.value)} className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
              <label className="block text-xs font-medium" htmlFor="cloudinary-alt">Alt text</label>
              <input id="cloudinary-alt" value={altDraft} onChange={(event) => setAltDraft(event.target.value)} className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
              <label className="block text-xs font-medium" htmlFor="cloudinary-caption">Caption</label>
              <input id="cloudinary-caption" value={captionDraft} onChange={(event) => setCaptionDraft(event.target.value)} className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
              <button type="button" disabled={saving} onClick={() => void saveMetadata()} className="rounded-md bg-kumo-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50">{saving ? "Saving…" : "Save metadata"}</button>

              <div className="space-y-2 border-t border-kumo-line pt-3">
                <label className="block text-xs font-medium" htmlFor="cloudinary-public-id">Rename public ID</label>
                <input id="cloudinary-public-id" value={newPublicId} onChange={(event) => setNewPublicId(event.target.value)} className="w-full rounded-md border border-kumo-line bg-transparent px-3 py-2 text-sm" />
                <button type="button" disabled={saving || newPublicId.trim() === activeAsset.public_id} onClick={() => void renameAsset()} className="rounded-md border border-kumo-line px-3 py-2 text-sm disabled:opacity-50">Rename asset</button>
              </div>
              <div className="border-t border-kumo-line pt-3">
                <button type="button" disabled={saving} onClick={() => void deleteAsset()} className="rounded-md border border-kumo-danger px-3 py-2 text-sm text-kumo-danger disabled:opacity-50">Delete asset…</button>
              </div>
            </div>
          </div>

          {showSocial && selectedForSocial ? (
            <div className="space-y-3 border-t border-kumo-line pt-4">
              <h3 className="font-semibold">Social Media Variants</h3>
              <p className="text-xs text-kumo-secondary">Smart-cropped using g_auto, with f_auto and q_auto. Preview only, no new source asset is created.</p>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {SOCIAL_VARIANTS.map((variant) => {
                  const url = socialUrl(selectedForSocial, variant.ratio);
                  return <article key={variant.id} className="space-y-2 rounded-lg border border-kumo-line p-3">
                    <div className="flex justify-between gap-2"><strong className="text-sm">{variant.label}</strong><span className="text-xs text-kumo-secondary">{variant.ratio}</span></div>
                    <p className="text-xs text-kumo-secondary">{variant.use}</p>
                    {url ? <><div className="flex h-40 items-center justify-center rounded-md bg-kumo-subtle p-2"><img src={url} alt={variant.label + " preview"} className="max-h-full max-w-full object-contain" /></div><input readOnly value={url} aria-label={variant.label + " delivery URL"} className="w-full rounded border border-kumo-line bg-transparent px-2 py-1.5 text-[10px]" /><button type="button" className="rounded-md border border-kumo-line px-3 py-1.5 text-xs" onClick={() => void navigator.clipboard.writeText(url)}>Copy URL</button></> : <p className="text-xs text-kumo-danger">No valid delivery URL.</p>}
                  </article>;
                })}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
