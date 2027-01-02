import * as React from "react";
import { Combobox } from "@base-ui/react/combobox";
import { Menu } from "@base-ui/react/menu";
import { apiFetch } from "@emdash-cms/admin";

type CloudinaryAsset = {
  asset_id: string;
  public_id: string;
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
  context?: Record<string, unknown>;
  related_assets?: CloudinaryAsset[];
  metadata?: Record<string, unknown>;
};
type Folder = { path: string; name?: string };
type ApiPayload<T> = { success?: boolean; data?: T; error?: { message?: string } } & T;
type View = "all" | "folders" | "collections" | "tags" | "recent";

const border = "1px solid color-mix(in srgb, currentColor 16%, transparent)";
const muted = "color-mix(in srgb, currentColor 62%, transparent)";
const inputStyle: React.CSSProperties = { color: "inherit", background: "transparent", border, borderRadius: 8, padding: "9px 11px", minHeight: 40, minWidth: 0 };
const buttonStyle: React.CSSProperties = { ...inputStyle, cursor: "pointer", fontWeight: 600 };

function unwrap<T>(payload: ApiPayload<T>): T {
  if (payload.success === false) throw new Error(payload.error?.message || "The request failed.");
  return (payload.data ?? payload) as T;
}
async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await apiFetch(path, init);
  const payload = await response.json() as ApiPayload<T>;
  const data = unwrap(payload);
  if (!response.ok || (data as { ok?: boolean }).ok === false) {
    throw new Error((data as { error?: string }).error || payload.error?.message || "Cloudinary request failed (" + response.status + ").");
  }
  return data;
}
function formatBytes(value?: number): string {
  if (!value || value <= 0) return "Size unavailable";
  if (value < 1024 * 1024) return Math.round(value / 1024) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}
function contextValue(asset: CloudinaryAsset, key: string): string {
  const context = asset.context?.custom && typeof asset.context.custom === "object"
    ? asset.context.custom as Record<string, unknown>
    : asset.context;
  const value = context?.[key];
  return typeof value === "string" ? value : "";
}
function slugify(value: string): string {
  return value.toLowerCase().trim().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
}

function thumbnailUrl(asset: CloudinaryAsset): string {
  const marker = "/image/upload/";
  const index = asset.secure_url.indexOf(marker);
  if (index < 0) return asset.secure_url;
  return asset.secure_url.slice(0, index + marker.length) + "c_fill,w_128,h_96,q_10,f_webp,dpr_1/" + asset.secure_url.slice(index + marker.length);
}

type FilterOption = { value: string; label: string };

function FilterCombobox({ value, onChange, options, placeholder }: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
}) {
  const items = React.useMemo<FilterOption[]>(
    () => [{ value: "__all__", label: placeholder }, ...options.map((option) => ({ value: option, label: option }))],
    [options, placeholder],
  );
  const selected = items.find((item) => item.value === (value || "__all__")) ?? items[0];
  return (
    <Combobox.Root
      items={items}
      value={selected}
      onValueChange={(next: FilterOption | null) => onChange(next?.value === "__all__" ? "" : next?.value ?? "")}
      itemToStringLabel={(item: FilterOption) => item.label}
      isItemEqualToValue={(a: FilterOption, b: FilterOption) => a.value === b.value}
    >
      <Combobox.InputGroup style={{ display: "flex", alignItems: "center", border, borderRadius: 8, minHeight: 40, minWidth: 0, background: "transparent" }}>
        <Combobox.Input aria-label={placeholder} placeholder={placeholder} style={{ ...inputStyle, border: 0, flex: 1, width: "100%", outline: "none" }} />
        <Combobox.Trigger aria-label={"Show " + placeholder.toLowerCase() + " options"} style={{ border: 0, background: "transparent", color: "inherit", cursor: "pointer", padding: "8px 10px" }}>⌄</Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={5} style={{ zIndex: 1200 }}>
          <Combobox.Popup style={{ minWidth: "var(--anchor-width)", maxHeight: 280, overflow: "auto", padding: 5, border, borderRadius: 10, background: "var(--kumo-card, Canvas)", color: "inherit", boxShadow: "0 12px 36px rgba(0,0,0,.2)" }}>
            <Combobox.Empty style={{ padding: 10, color: muted, fontSize: 12 }}>No matching options.</Combobox.Empty>
            <Combobox.List>
              {(item: FilterOption) => (
                <Combobox.Item key={item.value} value={item} style={{ display: "flex", alignItems: "center", padding: "8px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, outline: "none" }}>
                  {item.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

function AssetActionsMenu({ asset, saving, onEdit, onRelated, onDelete }: {
  asset: CloudinaryAsset;
  saving: boolean;
  onEdit: () => void;
  onRelated: () => void;
  onDelete: () => void;
}) {
  const itemStyle: React.CSSProperties = { display: "block", width: "100%", padding: "8px 10px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", textAlign: "left", cursor: "pointer", fontSize: 12 };
  return (
    <Menu.Root>
      <Menu.Trigger aria-label={"Actions for " + asset.public_id} title="Actions" style={{ ...buttonStyle, minHeight: 32, minWidth: 36, padding: "2px 9px", fontSize: 20, lineHeight: 1 }}>⋯</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={5} style={{ zIndex: 1200 }}>
          <Menu.Popup style={{ minWidth: 160, padding: 5, border, borderRadius: 9, background: "var(--kumo-card, Canvas)", color: "inherit", boxShadow: "0 12px 36px rgba(0,0,0,.2)" }}>
            <Menu.Item onClick={onEdit} style={itemStyle}>Edit details</Menu.Item>
            <Menu.Item onClick={onRelated} style={itemStyle}>Related assets</Menu.Item>
            <Menu.Item onClick={onDelete} disabled={saving} style={{ ...itemStyle, color: "#d66", opacity: saving ? .55 : 1 }}>Delete from Cloudinary</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

export function CloudinaryWorkspacePage() {
  const [assets, setAssets] = React.useState<CloudinaryAsset[]>([]);
  const [folders, setFolders] = React.useState<Folder[]>([]);
  const [tags, setTags] = React.useState<string[]>([]);
  const [folder, setFolder] = React.useState("");
  const [tag, setTag] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [metadataField, setMetadataField] = React.useState("");
  const [metadataValue, setMetadataValue] = React.useState("");
  const [cursor, setCursor] = React.useState<string | null>(null);
  const [nextCursor, setNextCursor] = React.useState<string | null>(null);
  const [totalCount, setTotalCount] = React.useState<number | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [refreshKey, setRefreshKey] = React.useState(0);
  const [view, setView] = React.useState<View>("all");
  const [layout, setLayout] = React.useState<"grid" | "table">("grid");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [collectionName, setCollectionName] = React.useState("");
  const [editingAsset, setEditingAsset] = React.useState<CloudinaryAsset | null>(null);
  const [previewAsset, setPreviewAsset] = React.useState<CloudinaryAsset | null>(null);
  const [editName, setEditName] = React.useState("");
  const [editFolder, setEditFolder] = React.useState("");
  const [editTags, setEditTags] = React.useState("");
  const [editAlt, setEditAlt] = React.useState("");
  const [editCaption, setEditCaption] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [relatedAssets, setRelatedAssets] = React.useState<CloudinaryAsset[]>([]);
  const [relatedFor, setRelatedFor] = React.useState<CloudinaryAsset | null>(null);

  const loadFilters = React.useCallback(async () => {
    const [folderResult, tagResult] = await Promise.all([
      requestJson<{ ok: boolean; folders: Folder[] }>("/_emdash/api/plugins/cloudinary-media-tools/folders"),
      requestJson<{ ok: boolean; tags: string[] }>("/_emdash/api/plugins/cloudinary-media-tools/tags"),
    ]);
    setFolders(folderResult.folders ?? []);
    setTags(tagResult.tags ?? []);
  }, []);

  const loadAssets = React.useCallback(async (pageCursor: string | null, append = false) => {
    setLoading(true);
    setError("");
    try {
      const result = await requestJson<{ ok: boolean; assets: CloudinaryAsset[]; nextCursor: string | null; totalCount: number | null }>(
        "/_emdash/api/plugins/cloudinary-media-tools/assets",
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ folder, tag, search, metadataField, metadataValue, recent: view === "recent", cursor: pageCursor, limit: 48 }) },
      );
      const pageAssets = result.assets ?? [];
      setAssets((current) => append
        ? [...current, ...pageAssets.filter((item) => !current.some((existing) => existing.asset_id === item.asset_id))]
        : pageAssets);
      setNextCursor(result.nextCursor ?? null);
      setTotalCount(result.totalCount ?? null);
      setCursor(pageCursor);
    } catch (err) {
      if (!append) {
        setAssets([]);
        setNextCursor(null);
        setTotalCount(null);
      }
      setError(err instanceof Error ? err.message : String(err));
    } finally { setLoading(false); }
  }, [folder, tag, search, metadataField, metadataValue, view]);

  React.useEffect(() => {
    void Promise.all([loadFilters(), loadAssets(null)]).catch((err) => {
      setError(err instanceof Error ? err.message : String(err));
      setLoading(false);
    });
  }, [loadFilters, loadAssets, refreshKey]);

  function applyFilters(event: React.FormEvent) { event.preventDefault(); void loadAssets(null); }
  function clearFilters() {
    setFolder(""); setTag(""); setSearch(""); setMetadataField(""); setMetadataValue("");
    setCursor(null); setSelectedIds([]); setRefreshKey((value) => value + 1);
  }
  function chooseView(next: View) {
    setView(next); setFolder(""); setTag(""); setSearch(""); setMetadataField(""); setMetadataValue(""); setSelectedIds([]);
    if (next === "collections") setTag(tags.find((item) => item.startsWith("collection-")) ?? "");
    setRefreshKey((value) => value + 1);
  }
  function openEditor(asset: CloudinaryAsset) {
    setEditingAsset(asset);
    setEditName(asset.display_name || asset.public_id.split("/").pop() || "");
    setEditFolder(asset.asset_folder || asset.folder || "");
    setEditTags((asset.tags || []).join(", "));
    setEditAlt(contextValue(asset, "alt"));
    setEditCaption(contextValue(asset, "caption"));
  }
  async function saveAsset(event: React.FormEvent) {
    event.preventDefault();
    if (!editingAsset) return;
    setSaving(true); setError(""); setNotice("");
    try {
      await requestJson("/_emdash/api/plugins/cloudinary-media-tools/updateAsset", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assetId: editingAsset.asset_id,
          displayName: editName,
          folder: editFolder,
          tags: editTags.split(",").map((item) => item.trim()).filter(Boolean),
          alt: editAlt,
          caption: editCaption,
        }),
      });
      setEditingAsset(null); setNotice("Asset details updated."); setRefreshKey((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setSaving(false); }
  }
  async function deleteAsset(asset: CloudinaryAsset) {
    if (!window.confirm("Permanently delete " + asset.public_id + " from Cloudinary? This cannot be undone.")) return;
    setSaving(true); setError(""); setNotice("");
    try {
      await requestJson("/_emdash/api/plugins/cloudinary-media-tools/deleteAsset", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assetId: asset.asset_id }),
      });
      setNotice("Asset deleted from Cloudinary."); setSelectedIds((ids) => ids.filter((id) => id !== asset.asset_id));
      setRefreshKey((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setSaving(false); }
  }
  async function createCollection() {
    const selected = assets.filter((asset) => selectedIds.includes(asset.asset_id));
    const slug = slugify(collectionName);
    if (!slug || selected.length < 2) { setError("Enter a collection name and select at least two images."); return; }
    setSaving(true); setError(""); setNotice("");
    try {
      const collectionTag = "collection-" + slug;
      for (const asset of selected) {
        const nextTags = Array.from(new Set([...(asset.tags || []), collectionTag]));
        await requestJson("/_emdash/api/plugins/cloudinary-media-tools/updateAsset", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assetId: asset.asset_id, tags: nextTags }),
        });
      }
      const anchor = selected[0];
      for (let i = 1; i < selected.length; i += 10) {
        await requestJson("/_emdash/api/plugins/cloudinary-media-tools/relateAssets", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assetId: anchor.asset_id, assetIds: selected.slice(i, i + 10).map((asset) => asset.asset_id) }),
        });
      }
      setCollectionName(""); setSelectedIds([]); setNotice("Collection created with a Cloudinary collection tag and related-asset links.");
      setRefreshKey((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setSaving(false); }
  }
  async function createFolder() {
    const name = window.prompt("New Cloudinary folder path (for example: products/frames)");
    if (!name?.trim()) return;
    setSaving(true); setError(""); setNotice("");
    try {
      await requestJson("/_emdash/api/plugins/cloudinary-media-tools/createFolder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
      setNotice("Folder created."); setRefreshKey((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setSaving(false); }
  }
  async function removeRelated(assetId: string) {
    if (!relatedFor) return;
    setSaving(true); setError("");
    try {
      await requestJson("/_emdash/api/plugins/cloudinary-media-tools/unrelateAssets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assetId: relatedFor.asset_id, assetIds: [assetId] }) });
      setRelatedAssets((items) => items.filter((item) => item.asset_id !== assetId));
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setSaving(false); }
  }
  async function showRelated(asset: CloudinaryAsset) {
    setRelatedFor(asset); setRelatedAssets([]); setError("");
    try {
      const result = await requestJson<{ ok: boolean; asset: CloudinaryAsset & { related?: CloudinaryAsset[] } }>(
        "/_emdash/api/plugins/cloudinary-media-tools/asset",
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assetId: asset.asset_id }) },
      );
      setRelatedAssets((result.asset.related_assets || result.asset.related || []) as CloudinaryAsset[]);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
  }

  const collectionTags = tags.filter((item) => item.startsWith("collection-"));
  const tabs: Array<{ id: View; label: string }> = [
    { id: "all", label: "All images" }, { id: "folders", label: "Folders" },
    { id: "collections", label: "Collections" }, { id: "tags", label: "Tags" }, { id: "recent", label: "Recently uploaded" },
  ];

  return (
    <main style={{ display: "grid", gap: 18, color: "inherit", padding: 4 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 16, flexWrap: "wrap" }}>
        <div>
          <p style={{ color: muted, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", margin: "0 0 6px" }}>Media tools</p>
          <h1 style={{ fontSize: 26, lineHeight: 1.2, fontWeight: 700, margin: 0 }}>Cloudinary</h1>
          <p style={{ color: muted, margin: "7px 0 0", maxWidth: 760, fontSize: 14 }}>Manage your image library, folders, tags and related-asset collections in one workspace. The same Cloudinary source is available from the article editor's media picker.</p>
        </div>
        <button type="button" onClick={() => setRefreshKey((value) => value + 1)} style={buttonStyle}>↻ Refresh</button>
      </header>

      <nav aria-label="Cloudinary library views" style={{ display: "flex", gap: 6, flexWrap: "wrap", borderBottom: border, paddingBottom: 10 }}>
        {tabs.map((item) => <button key={item.id} type="button" onClick={() => chooseView(item.id)} aria-pressed={view === item.id} style={{ ...buttonStyle, borderColor: view === item.id ? "currentColor" : "transparent", background: view === item.id ? "color-mix(in srgb, currentColor 9%, transparent)" : "transparent" }}>{item.label}</button>)}
      </nav>

      {view === "folders" ? (
        <section style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" style={buttonStyle} onClick={() => { setFolder(""); setRefreshKey((v) => v + 1); }}>All folders</button>
          {folders.map((item) => <button type="button" key={item.path} style={buttonStyle} onClick={() => { setFolder(item.path); setRefreshKey((v) => v + 1); }}>{item.path}</button>)}
        </section>
      ) : null}
      {view === "collections" || view === "tags" ? (
        <section style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(view === "collections" ? collectionTags : tags.filter((item) => !item.startsWith("collection-"))).map((item) => (
            <button type="button" key={item} style={{ ...buttonStyle, background: tag === item ? "color-mix(in srgb, currentColor 9%, transparent)" : "transparent" }} onClick={() => { setTag(item); setRefreshKey((v) => v + 1); }}>{item.replace(/^collection-/, "").replace(/-/g, " ")}</button>
          ))}
          {view === "collections" && collectionTags.length === 0 ? <p style={{ color: muted, fontSize: 13 }}>No curated collections yet. Select at least two images below and create a collection.</p> : null}
        </section>
      ) : null}

      <form onSubmit={applyFilters} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, alignItems: "end", border, borderRadius: 12, padding: 14 }}>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>Folder
          <FilterCombobox value={folder} onChange={setFolder} options={folders.map((item) => item.path)} placeholder="All folders" />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>Tag / collection
          <FilterCombobox value={tag} onChange={setTag} options={tags} placeholder="All tags" />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>Search assets
          <input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Filename or public ID" style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>Metadata field
          <input value={metadataField} onChange={(event) => setMetadataField(event.currentTarget.value)} placeholder="e.g. product" style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>Metadata value
          <input value={metadataValue} onChange={(event) => setMetadataValue(event.currentTarget.value)} placeholder="Exact value" style={inputStyle} />
        </label>
        <div style={{ display: "flex", gap: 8 }}><button type="submit" style={{ ...buttonStyle, flex: 1 }}>Apply filters</button><button type="button" onClick={clearFilters} style={buttonStyle}>Clear</button></div>
      </form>

      {selectedIds.length > 0 ? (
        <section style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, border, borderRadius: 10, padding: 12 }}>
          <strong style={{ fontSize: 13 }}>{selectedIds.length} selected</strong>
          <input aria-label="Collection name" value={collectionName} onChange={(event) => setCollectionName(event.currentTarget.value)} placeholder="New collection name" style={{ ...inputStyle, flex: "1 1 180px" }} />
          <button type="button" disabled={saving} onClick={() => void createCollection()} style={{ ...buttonStyle, opacity: saving ? .6 : 1 }}>Create collection</button>
          <button type="button" onClick={() => setSelectedIds([])} style={buttonStyle}>Clear selection</button>
        </section>
      ) : null}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ color: muted, fontSize: 13 }}>{loading ? "Loading Cloudinary assets…" : totalCount === null ? assets.length + " assets shown" : totalCount.toLocaleString() + " matching assets"}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ color: muted, fontSize: 12 }}>{folders.length} folders · {tags.length} tags · 48 images per page</span>
          <div role="group" aria-label="Asset layout" style={{ display: "flex", gap: 4 }}>
            <button type="button" aria-pressed={layout === "grid"} onClick={() => setLayout("grid")} style={{ ...buttonStyle, minHeight: 32, padding: "5px 8px", fontSize: 11 }}>Grid</button>
            <button type="button" aria-pressed={layout === "table"} onClick={() => setLayout("table")} style={{ ...buttonStyle, minHeight: 32, padding: "5px 8px", fontSize: 11 }}>Table</button>
          </div>
        </div>
      </div>
      {error ? <div role="alert" style={{ border: "1px solid #dc6464", background: "color-mix(in srgb, #dc6464 9%, transparent)", borderRadius: 8, padding: 12, fontSize: 13 }}>{error}</div> : null}
      {notice ? <div role="status" style={{ border, borderRadius: 8, padding: 12, fontSize: 13 }}>{notice}</div> : null}
      {!loading && !error && assets.length === 0 ? <div style={{ border, borderRadius: 12, padding: 32, textAlign: "center", color: muted }}>No images match these filters.</div> : null}

      <section aria-label="Cloudinary image assets" style={{ display: layout === "grid" ? "grid" : "none", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 14 }}>
        {assets.map((asset) => {
          const selected = selectedIds.includes(asset.asset_id);
          return <article key={asset.asset_id || asset.public_id} style={{ border, borderRadius: 10, overflow: "hidden", minWidth: 0, background: selected ? "color-mix(in srgb, currentColor 5%, transparent)" : "transparent" }}>
            <div style={{ position: "relative" }}>
              <button type="button" onClick={() => setPreviewAsset(asset)} aria-label={"Preview " + (asset.display_name || asset.public_id)} title="Preview image" style={{ display: "block", width: "100%", padding: 0, border: 0, cursor: "zoom-in", aspectRatio: "4 / 3", background: "color-mix(in srgb, currentColor 7%, transparent)" }}>
                <img src={thumbnailUrl(asset)} alt={contextValue(asset, "alt") || asset.display_name || asset.public_id} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
              <label style={{ position: "absolute", top: 8, left: 8, display: "flex", alignItems: "center", gap: 6, borderRadius: 7, padding: "5px 7px", background: "rgba(0,0,0,.72)", color: "white", fontSize: 11 }}>
                <input type="checkbox" checked={selected} onChange={(event) => { const checked = event.currentTarget.checked; setSelectedIds((ids) => checked ? [...ids, asset.asset_id] : ids.filter((id) => id !== asset.asset_id)); }} /> Select
              </label>
            </div>
            <div style={{ display: "grid", gap: 6, padding: 10 }}>
              <div title={asset.public_id} style={{ fontWeight: 650, fontSize: 12, overflowWrap: "anywhere" }}>{asset.display_name || asset.public_id.split("/").pop()}</div>
              <div style={{ color: muted, fontSize: 11, overflowWrap: "anywhere" }}>{asset.asset_folder || asset.folder || "Root"} · {asset.format?.toUpperCase() || "IMAGE"} · {formatBytes(asset.bytes)}</div>
              {asset.width && asset.height ? <div style={{ color: muted, fontSize: 11 }}>{asset.width} × {asset.height}</div> : null}
              {asset.tags?.length ? <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{asset.tags.slice(0, 5).map((item) => <span key={item} style={{ fontSize: 10, border, borderRadius: 99, padding: "2px 6px", color: muted }}>{item}</span>)}</div> : null}
              <div style={{ display: "flex", justifyContent: "end", marginTop: 3 }}>
                <AssetActionsMenu asset={asset} saving={saving} onEdit={() => openEditor(asset)} onRelated={() => void showRelated(asset)} onDelete={() => void deleteAsset(asset)} />
              </div>
            </div>
          </article>;
        })}
      </section>
      {layout === "table" ? <div style={{ overflowX: "auto", border, borderRadius: 10 }}>
        <table style={{ width: "100%", minWidth: 1050, borderCollapse: "collapse", fontSize: 12 }}>
          <thead><tr style={{ textAlign: "left", borderBottom: border }}>
            {["","Filename","Public ID","Folder","Dimensions","Format","File size","Uploaded","Tags","Actions"].map((label) => <th key={label} style={{ padding: "10px 8px", color: muted, fontWeight: 650, whiteSpace: "nowrap" }}>{label}</th>)}
          </tr></thead>
          <tbody>{assets.map((asset) => <tr key={asset.asset_id || asset.public_id} style={{ borderBottom: border }}>
            <td style={{ padding: 8 }}><input type="checkbox" aria-label={"Select " + asset.public_id} checked={selectedIds.includes(asset.asset_id)} onChange={(event) => { const checked = event.currentTarget.checked; setSelectedIds((ids) => checked ? [...ids, asset.asset_id] : ids.filter((id) => id !== asset.asset_id)); }} /></td>
            <td style={{ padding: 8, minWidth: 170 }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><button type="button" onClick={() => setPreviewAsset(asset)} aria-label={"Preview " + asset.public_id} title="Preview image" style={{ display: "block", padding: 0, border: 0, borderRadius: 5, overflow: "hidden", cursor: "zoom-in", flex: "0 0 auto" }}><img src={thumbnailUrl(asset)} alt="" loading="lazy" decoding="async" style={{ display: "block", width: 48, height: 40, objectFit: "cover" }} /></button><span>{asset.display_name || asset.public_id.split("/").pop()}</span></div></td>
            <td style={{ padding: 8, maxWidth: 220, overflowWrap: "anywhere" }}>{asset.public_id}</td>
            <td style={{ padding: 8 }}>{asset.asset_folder || asset.folder || "Root"}</td>
            <td style={{ padding: 8, whiteSpace: "nowrap" }}>{asset.width && asset.height ? asset.width + " × " + asset.height : "—"}</td>
            <td style={{ padding: 8 }}>{asset.format?.toUpperCase() || "IMAGE"}</td>
            <td style={{ padding: 8, whiteSpace: "nowrap" }}>{formatBytes(asset.bytes)}</td>
            <td style={{ padding: 8, whiteSpace: "nowrap" }}>{asset.created_at ? new Date(asset.created_at).toLocaleDateString() : "—"}</td>
            <td style={{ padding: 8, maxWidth: 180, overflowWrap: "anywhere" }}>{(asset.tags || []).join(", ") || "—"}</td>
            <td style={{ padding: 8 }}><AssetActionsMenu asset={asset} saving={saving} onEdit={() => openEditor(asset)} onRelated={() => void showRelated(asset)} onDelete={() => void deleteAsset(asset)} /></td>
          </tr>)}</tbody>
        </table>
      </div> : null}
      {loading ? <div style={{ color: muted, fontSize: 13 }}>Fetching assets from Cloudinary…</div> : null}
      <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ color: muted, fontSize: 12 }}>{cursor ? "Later page" : "First page"}</span>
        <button type="button" disabled={!nextCursor || loading} onClick={() => void loadAssets(nextCursor, true)} style={{ ...buttonStyle, opacity: nextCursor && !loading ? 1 : .5 }}>{loading ? "Loading…" : "Load more"}</button>
      </footer>

      {previewAsset ? <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewAsset(null); }} style={{ position: "fixed", inset: 0, zIndex: 1300, background: "rgba(0,0,0,.76)", display: "grid", placeItems: "center", padding: 18 }}>
        <section role="dialog" aria-modal="true" aria-labelledby="cloudinary-preview-title" style={{ width: "min(1040px,100%)", maxHeight: "92vh", display: "grid", gap: 12, padding: 16, border, borderRadius: 14, background: "var(--kumo-card, Canvas)", color: "inherit", boxShadow: "0 20px 70px rgba(0,0,0,.35)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div style={{ minWidth: 0 }}><h2 id="cloudinary-preview-title" style={{ margin: 0, fontSize: 16 }}>Image preview</h2><p style={{ margin: "4px 0 0", color: muted, fontSize: 11, overflowWrap: "anywhere" }}>{previewAsset.public_id}</p></div>
            <div style={{ display: "flex", gap: 8, flex: "0 0 auto" }}><a href={previewAsset.secure_url} target="_blank" rel="noreferrer" style={{ ...buttonStyle, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open original</a><button type="button" onClick={() => setPreviewAsset(null)} style={buttonStyle}>Close</button></div>
          </div>
          <div style={{ minHeight: 180, maxHeight: "72vh", display: "grid", placeItems: "center", overflow: "auto", background: "color-mix(in srgb, currentColor 5%, transparent)", borderRadius: 8 }}>
            <img src={previewAsset.secure_url} alt={contextValue(previewAsset, "alt") || previewAsset.display_name || previewAsset.public_id} style={{ display: "block", maxWidth: "100%", maxHeight: "72vh", objectFit: "contain" }} />
          </div>
        </section>
      </div> : null}

      {editingAsset ? <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingAsset(null); }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,.58)", display: "grid", placeItems: "center", padding: 18 }}>
        <form onSubmit={(event) => void saveAsset(event)} role="dialog" aria-modal="true" aria-labelledby="cloudinary-edit-title" style={{ width: "min(620px,100%)", maxHeight: "90vh", overflow: "auto", display: "grid", gap: 12, padding: 20, border, borderRadius: 14, background: "var(--kumo-card, Canvas)", color: "inherit", boxShadow: "0 20px 70px rgba(0,0,0,.28)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}><h2 id="cloudinary-edit-title" style={{ margin: 0, fontSize: 18 }}>Edit Cloudinary asset</h2><button type="button" onClick={() => setEditingAsset(null)} style={buttonStyle}>Close</button></div>
          <img src={editingAsset.secure_url} alt="" style={{ width: "100%", maxHeight: 220, objectFit: "contain", borderRadius: 8, background: "color-mix(in srgb, currentColor 6%, transparent)" }} />
          <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600 }}>Display name<input value={editName} onChange={(event) => setEditName(event.currentTarget.value)} style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600 }}>Folder path<input value={editFolder} onChange={(event) => setEditFolder(event.currentTarget.value)} placeholder="e.g. products/frames" style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600 }}>Tags, comma separated<input value={editTags} onChange={(event) => setEditTags(event.currentTarget.value)} style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600 }}>Alternative text<input value={editAlt} onChange={(event) => setEditAlt(event.currentTarget.value)} style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600 }}>Caption<textarea value={editCaption} onChange={(event) => setEditCaption(event.currentTarget.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} /></label>
          <div style={{ color: muted, fontSize: 11, overflowWrap: "anywhere" }}>Public ID: {editingAsset.public_id}</div>
          <div style={{ display: "flex", justifyContent: "end", gap: 8 }}><button type="button" onClick={() => setEditingAsset(null)} style={buttonStyle}>Cancel</button><button type="submit" disabled={saving} style={buttonStyle}>{saving ? "Saving…" : "Save changes"}</button></div>
        </form>
      </div> : null}

      {relatedFor ? <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRelatedFor(null); }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,.58)", display: "grid", placeItems: "center", padding: 18 }}>
        <section role="dialog" aria-modal="true" aria-labelledby="cloudinary-related-title" style={{ width: "min(700px,100%)", maxHeight: "85vh", overflow: "auto", display: "grid", gap: 12, padding: 20, border, borderRadius: 14, background: "var(--kumo-card, Canvas)", color: "inherit" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><h2 id="cloudinary-related-title" style={{ margin: 0, fontSize: 18 }}>Related assets</h2><button type="button" onClick={() => setRelatedFor(null)} style={buttonStyle}>Close</button></div>
          <p style={{ color: muted, fontSize: 12, overflowWrap: "anywhere" }}>{relatedFor.public_id}</p>
          {relatedAssets.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 10 }}>{relatedAssets.map((asset) => <div key={asset.asset_id} style={{ border, borderRadius: 8, overflow: "hidden" }}><img src={asset.secure_url} alt={asset.public_id} style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover" }} /><p style={{ padding: 7, margin: 0, fontSize: 10, overflowWrap: "anywhere" }}>{asset.display_name || asset.public_id}</p><button type="button" disabled={saving} onClick={() => void removeRelated(asset.asset_id)} style={{ ...buttonStyle, border: 0, borderTop: border, borderRadius: 0, width: "100%", minHeight: 30, fontSize: 10 }}>Remove relation</button></div>)}</div> : <p style={{ color: muted, fontSize: 13 }}>No related assets are attached to this image yet. Select multiple images and create a collection to link them.</p>}
        </section>
      </div> : null}
    </main>
  );
}
