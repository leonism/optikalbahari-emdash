import * as React from "react";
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
  metadata?: Record<string, unknown>;
};

type Folder = { path: string; name?: string };
type ApiPayload<T> = { success?: boolean; data?: T; error?: { message?: string } } & T;

const border = "1px solid color-mix(in srgb, currentColor 16%, transparent)";
const muted = "color-mix(in srgb, currentColor 62%, transparent)";
const inputStyle: React.CSSProperties = {
  color: "inherit",
  background: "transparent",
  border,
  borderRadius: 8,
  padding: "9px 11px",
  minHeight: 40,
  minWidth: 0,
};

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

function metadataEntries(value?: Record<string, unknown>): Array<[string, string]> {
  if (!value) return [];
  return Object.entries(value).flatMap(([key, raw]) => {
    if (raw === null || raw === undefined || typeof raw === "object") return [];
    return [[key, String(raw)] as [string, string]];
  });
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
  const [refreshKey, setRefreshKey] = React.useState(0);

  const loadFilters = React.useCallback(async () => {
    const [folderResult, tagResult] = await Promise.all([
      requestJson<{ ok: boolean; folders: Folder[] }>("/_emdash/api/plugins/cloudinary-media-tools/folders"),
      requestJson<{ ok: boolean; tags: string[] }>("/_emdash/api/plugins/cloudinary-media-tools/tags"),
    ]);
    setFolders(folderResult.folders ?? []);
    setTags(tagResult.tags ?? []);
  }, []);

  const loadAssets = React.useCallback(async (pageCursor: string | null) => {
    setLoading(true);
    setError("");
    try {
      const result = await requestJson<{
        ok: boolean;
        assets: CloudinaryAsset[];
        nextCursor: string | null;
        totalCount: number | null;
      }>("/_emdash/api/plugins/cloudinary-media-tools/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          folder,
          tag,
          search,
          metadataField,
          metadataValue,
          cursor: pageCursor,
          limit: 48,
        }),
      });
      setAssets(result.assets ?? []);
      setNextCursor(result.nextCursor ?? null);
      setTotalCount(result.totalCount ?? null);
      setCursor(pageCursor);
    } catch (err) {
      setAssets([]);
      setNextCursor(null);
      setTotalCount(null);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [folder, tag, search, metadataField, metadataValue]);

  React.useEffect(() => {
    void Promise.all([loadFilters(), loadAssets(null)]).catch((err) => {
      setError(err instanceof Error ? err.message : String(err));
      setLoading(false);
    });
  }, [loadFilters, loadAssets, refreshKey]);

  function applyFilters(event: React.FormEvent) {
    event.preventDefault();
    void loadAssets(null);
  }

  function clearFilters() {
    setFolder("");
    setTag("");
    setSearch("");
    setMetadataField("");
    setMetadataValue("");
    setCursor(null);
    setRefreshKey((value) => value + 1);
  }

  return (
    <main style={{ display: "grid", gap: 20, color: "inherit", padding: 4 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 16, flexWrap: "wrap" }}>
        <div>
          <p style={{ color: muted, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", margin: "0 0 6px" }}>Media tools</p>
          <h1 style={{ fontSize: 26, lineHeight: 1.2, fontWeight: 700, margin: 0 }}>Cloudinary</h1>
          <p style={{ color: muted, margin: "7px 0 0", maxWidth: 760, fontSize: 14 }}>
            Browse your existing Cloudinary images. Filter by folder, tag, filename or public ID, and structured metadata.
          </p>
        </div>
        <button type="button" onClick={() => setRefreshKey((value) => value + 1)} style={{ ...inputStyle, cursor: "pointer", fontWeight: 600 }}>
          ↻ Refresh
        </button>
      </header>

      <form onSubmit={applyFilters} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, alignItems: "end", border, borderRadius: 12, padding: 14 }}>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>
          Folder
          <select value={folder} onChange={(event) => setFolder(event.currentTarget.value)} style={inputStyle}>
            <option value="">All folders</option>
            {folders.map((item) => <option key={item.path} value={item.path}>{item.path}</option>)}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>
          Tag
          <select value={tag} onChange={(event) => setTag(event.currentTarget.value)} style={inputStyle}>
            <option value="">All tags</option>
            {tags.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>
          Search assets
          <input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Filename or public ID" style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>
          Metadata field
          <input value={metadataField} onChange={(event) => setMetadataField(event.currentTarget.value)} placeholder="e.g. optikalbahari" style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6, fontSize: 12, fontWeight: 600 }}>
          Metadata value
          <input value={metadataValue} onChange={(event) => setMetadataValue(event.currentTarget.value)} placeholder="Exact value" style={inputStyle} />
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={{ ...inputStyle, cursor: "pointer", fontWeight: 700, flex: 1 }}>Apply filters</button>
          <button type="button" onClick={clearFilters} style={{ ...inputStyle, cursor: "pointer" }}>Clear</button>
        </div>
      </form>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ color: muted, fontSize: 13 }}>{loading ? "Loading Cloudinary assets…" : totalCount === null ? assets.length + " assets shown" : totalCount.toLocaleString() + " matching assets"}</div>
        <div style={{ color: muted, fontSize: 12 }}>{folders.length} folders · {tags.length} tags</div>
      </div>

      {error ? <div role="alert" style={{ border: "1px solid #dc6464", background: "color-mix(in srgb, #dc6464 9%, transparent)", color: "inherit", borderRadius: 8, padding: 12, fontSize: 13 }}>Cloudinary could not be loaded: {error}</div> : null}

      {!loading && !error && assets.length === 0 ? (
        <div style={{ border, borderRadius: 12, padding: 32, textAlign: "center", color: muted }}>No images match these filters.</div>
      ) : null}

      <section aria-label="Cloudinary image assets" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 14 }}>
        {assets.map((asset) => {
          const metadata = metadataEntries(asset.metadata);
          const context = metadataEntries(asset.context);
          return (
            <article key={asset.asset_id || asset.public_id} style={{ border, borderRadius: 10, overflow: "hidden", minWidth: 0, background: "color-mix(in srgb, currentColor 2%, transparent)" }}>
              <a href={asset.secure_url} target="_blank" rel="noreferrer" title="Open original Cloudinary asset" style={{ display: "block", aspectRatio: "4 / 3", background: "color-mix(in srgb, currentColor 7%, transparent)" }}>
                <img src={asset.secure_url} alt={asset.display_name || asset.public_id} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </a>
              <div style={{ display: "grid", gap: 6, padding: 10 }}>
                <div title={asset.public_id} style={{ fontWeight: 650, fontSize: 12, overflowWrap: "anywhere" }}>{asset.display_name || asset.public_id.split("/").pop()}</div>
                <div style={{ color: muted, fontSize: 11 }}>{asset.asset_folder || asset.folder || "Root"} · {asset.format?.toUpperCase() || "IMAGE"} · {formatBytes(asset.bytes)}</div>
                {asset.width && asset.height ? <div style={{ color: muted, fontSize: 11 }}>{asset.width} × {asset.height}</div> : null}
                {asset.tags?.length ? <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{asset.tags.map((item) => <span key={item} style={{ fontSize: 10, border, borderRadius: 99, padding: "2px 6px", color: muted }}>{item}</span>)}</div> : null}
                {metadata.length || context.length ? (
                  <details style={{ fontSize: 11, color: muted }}>
                    <summary style={{ cursor: "pointer" }}>Metadata and context</summary>
                    {[...metadata, ...context].map(([key, value], index) => <div key={key + index} style={{ overflowWrap: "anywhere" }}><strong>{key}:</strong> {value}</div>)}
                  </details>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>

      {loading ? <div style={{ color: muted, fontSize: 13 }}>Fetching assets from Cloudinary…</div> : null}
      <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ color: muted, fontSize: 12 }}>{cursor ? "Viewing a later page" : "First page"}</span>
        <button type="button" disabled={!nextCursor || loading} onClick={() => void loadAssets(nextCursor)} style={{ ...inputStyle, cursor: nextCursor && !loading ? "pointer" : "not-allowed", opacity: nextCursor && !loading ? 1 : .5 }}>
          Load more
        </button>
      </footer>
    </main>
  );
}
