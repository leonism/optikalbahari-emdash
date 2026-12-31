import * as React from "react";
import { fetchContentList, publishContent, unpublishContent, apiFetch } from "@emdash-cms/admin";

type ReviewItem = {
  id: string;
  slug: string;
  status: string;
  data?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
};

type StatusResp = any;

function stars(n: number) {
  const v = Math.max(0, Math.min(5, Math.trunc(Number(n) || 0)));
  return "★".repeat(v) + "☆".repeat(5 - v);
}
function str(v: unknown) { return typeof v === "string" ? v : ""; }
function num(v: unknown) { const n = Number(v); return Number.isFinite(n) ? n : 0; }
function photos(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.startsWith("http")) : [];
}
async function fetchAllReviews(): Promise<ReviewItem[]> {
  const items: ReviewItem[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 20; i++) {
    const page: any = await fetchContentList("reviews", { limit: 100, cursor } as any);
    items.push(...((page.items || []) as ReviewItem[]));
    const next = page.nextCursor ?? page.cursor;
    if (!next) break;
    cursor = next;
  }
  return items;
}

const border = "1px solid color-mix(in srgb, currentColor 14%, transparent)";
const borderStrong = "1px solid color-mix(in srgb, currentColor 24%, transparent)";
const muted = "color-mix(in srgb, currentColor 62%, transparent)";
const softBg = "color-mix(in srgb, currentColor 4%, transparent)";
const cardBg = "color-mix(in srgb, currentColor 2%, transparent)";
const PAGE_SIZES = [50, 100, 200, 500] as const;

function fmtUsd(v: unknown) {
  return typeof v === "number" && Number.isFinite(v) ? `$${v.toFixed(2)}` : "—";
}
function fmtDate(v: string) {
  if (!v) return "—";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v.slice(0, 10);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function Icon({name}:{name:"publish"|"unpublish"|"edit"|"google"|"refresh"|"prev"|"next"|"image"|"noimage"}) {
  const common = { width:14, height:14, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:2, strokeLinecap:"round" as const, strokeLinejoin:"round" as const, "aria-hidden":true };
  if (name==="publish") return <svg {...common}><path d="M12 5v14"/><path d="M5 12h14"/></svg>;
  if (name==="unpublish") return <svg {...common}><path d="M5 12h14"/></svg>;
  if (name==="edit") return <svg {...common}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>;
  if (name==="google") return <svg {...common}><path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>;
  if (name==="refresh") return <svg {...common}><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>;
  if (name==="prev") return <svg {...common}><path d="m15 18-6-6 6-6"/></svg>;
  if (name==="image") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.2"/><path d="m21 15-4.8-4.8a1 1 0 0 0-1.4 0L5 20"/></svg>;
  if (name==="noimage") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="m3 3 18 18"/></svg>;
  return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>;
}

export function ReviewsAdminPage() {
  const [items, setItems] = React.useState<ReviewItem[]>([]);
  const [status, setStatus] = React.useState<StatusResp | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [busy, setBusy] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [q, setQ] = React.useState("");
  const [rating, setRating] = React.useState("all");
  const [pub, setPub] = React.useState("all");
  const [sort, setSort] = React.useState("date_desc");
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState<number>(100);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [list, st] = await Promise.all([
        fetchAllReviews(),
        apiFetch("/_emdash/api/plugins/reviews-admin/status").then(async (r) => {
          const j = await r.json();
          if (!r.ok || j?.success === false) throw new Error(j?.error?.message || j?.data?.error || `Status ${r.status}`);
          return j.data;
        }),
      ]);
      setItems(list as ReviewItem[]);
      setStatus(st);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => { void load(); }, []);
  React.useEffect(() => {
    function onDoc(e: MouseEvent) {
      const t = e.target as HTMLElement | null;
      if (!t?.closest?.("[data-ra-menu]")) setOpenMenu(null);
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  async function togglePublish(item: ReviewItem) {
    setBusy(item.id);
    setError(null);
    try {
      if (item.status === "published") await unpublishContent("reviews", item.id);
      else await publishContent("reviews", item.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  async function dispatch(mode: "delta" | "full") {
    if (mode === "full" && !window.confirm("Run FULL sync? This fetches all reviews and reconciles missing IDs (can unpublish missing records if importer runs with reconcile).")) return;
    setBusy(`sync:${mode}`);
    setError(null);
    try {
      const r = await apiFetch("/_emdash/api/plugins/reviews-admin/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, confirm: true }),
      });
      const j = await r.json();
      const err = j?.error?.message || j?.data?.error || (j?.data?.ok === false ? j?.data?.error : null);
      if (!r.ok || j?.success === false || err) throw new Error(err || `Dispatch ${r.status}`);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  const filtered = React.useMemo(() => {
    let out = [...items];
    const qq = q.trim().toLowerCase();
    if (qq) {
      out = out.filter((it) => {
        const d = it.data || {};
        const hay = [it.id, it.slug, it.status, str(d.reviewer_name), str(d.review_text), str(d.source_review_id)].join(" ").toLowerCase();
        return hay.includes(qq);
      });
    }
    if (rating !== "all") out = out.filter((it) => Math.round(num(it.data?.rating)) === Number(rating));
    if (pub === "published") out = out.filter((it) => it.status === "published");
    if (pub === "unpublished") out = out.filter((it) => it.status !== "published");
    out.sort((a, b) => {
      const da = Date.parse(str(a.data?.published_at_source)) || 0;
      const db = Date.parse(str(b.data?.published_at_source)) || 0;
      const ra = num(a.data?.rating);
      const rb = num(b.data?.rating);
      const ia = photos(a.data?.review_photos).length;
      const ib = photos(b.data?.review_photos).length;
      if (sort === "rating_desc") return rb - ra || db - da;
      if (sort === "rating_asc") return ra - rb || db - da;
      if (sort === "date_asc") return da - db;
      if (sort === "has_image_desc") return ib - ia || db - da;
      if (sort === "has_image_asc") return ia - ib || db - da;
      return db - da;
    });
    return out;
  }, [items, q, rating, pub, sort]);

  React.useEffect(() => { setPage(1); }, [q, rating, pub, sort, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const apify = status?.apify;
  const limits = apify?.limits;
  const monthly = apify?.monthlyUsage;
  const gh = status?.github;

  const btn = (primary = false): React.CSSProperties => ({
    appearance: "none",
    border: primary ? "1px solid color-mix(in srgb, currentColor 35%, transparent)" : borderStrong,
    background: primary ? "color-mix(in srgb, currentColor 10%, transparent)" : "transparent",
    color: "inherit",
    padding: "8px 12px",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    lineHeight: 1.2,
  });
  const iconBtn: React.CSSProperties = ({
    appearance: "none",
    border: borderStrong,
    background: "transparent",
    color: "inherit",
    width: 32,
    height: 32,
    borderRadius: 8,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    padding: 0,
    flex: "0 0 auto",
    textDecoration: "none",
  } as React.CSSProperties);
  const menuBtn: React.CSSProperties = {
    appearance: "none",
    border: "none",
    background: "transparent",
    color: "inherit",
    padding: "8px 10px",
    borderRadius: 8,
    fontSize: 13,
    textAlign: "left",
    cursor: "pointer",
    textDecoration: "none",
    display: "block",
    width: "100%",
  };
  const inputStyle: React.CSSProperties = {
    border: "1px solid color-mix(in srgb, currentColor 32%, transparent)",
    background: "color-mix(in srgb, currentColor 3%, transparent)",
    color: "inherit",
    padding: "9px 12px",
    borderRadius: 8,
    fontSize: 14,
    minWidth: 0,
    minHeight: 38,
  };

  return (
    <div style={{ padding: 18, display: "grid", gap: 16, fontFamily: "system-ui, sans-serif", color: "inherit", fontSize: 14 }}>
      <style>{`
        .ra-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}
        @media (max-width: 900px){.ra-cards{grid-template-columns:1fr;}}
        .ra-select{cursor:pointer;}
      `}</style>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>Google Reviews</h1>
          <div style={{ color: muted, marginTop: 4, fontSize: 13 }}>Sync, curate, publish control, Apify cost, reconciliation.</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button style={btn()} onClick={() => void load()} disabled={loading || !!busy} title="Refresh">{loading ? "Refreshing..." : "Refresh"}</button>
          <button style={btn()} onClick={() => void dispatch("delta")} disabled={!!busy}>{busy === "sync:delta" ? "Dispatching..." : "Run delta sync"}</button>
          <button style={btn(true)} onClick={() => void dispatch("full")} disabled={!!busy}>{busy === "sync:full" ? "Dispatching..." : "Run full sync"}</button>
        </div>
      </div>

      {error ? <div style={{ background: "color-mix(in srgb, #ef4444 10%, transparent)", color: "#ef4444", padding: "10px 12px", borderRadius: 8, border: "1px solid color-mix(in srgb, #ef4444 30%, transparent)", fontSize: 13 }}>Error: {error}</div> : null}

      <div className="ra-cards">
        <Card title="Reviews">
          <KV k="Total" v={status?.reviews?.total ?? (loading ? "…" : items.length)} />
          <KV k="Published" v={status?.reviews?.byStatus?.published ?? 0} />
          <KV k="Draft" v={status?.reviews?.byStatus?.draft ?? 0} />
          <KV k="5★" v={status?.reviews?.fiveStar ?? 0} />
          <KV k="Cloudinary" v={status?.reviews?.withCloudinary ?? 0} />
          <KV k="Google photos" v={status?.reviews?.withGooglePhoto ?? 0} />
        </Card>
        <Card title="Sync / GitHub">
          <KV k="Schedule" v={status?.schedule?.label || "1st and 15th of month, 06:00 UTC"} />
          <KV k="Workflow" v={<span style={{ fontFamily: "ui-monospace, monospace", fontSize: 12 }}>{status?.config?.owner || ""}/{status?.config?.repo || ""}</span>} />
          <KV k="Token" v={status?.hasGithubToken ? "configured" : "missing"} />
          <KV k="Last run" v={gh?.lastRun ? `${gh.lastRun.status}/${gh.lastRun.conclusion || "—"}` : (status?.hasGithubToken ? "none" : "—")} />
          {gh?.lastRun?.htmlUrl ? <a href={gh.lastRun.htmlUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", fontSize: 12 }}>Open run ↗</a> : null}
          {gh?.lastRun?.createdAt ? <div style={{ color: muted, fontSize: 12 }}>{new Date(gh.lastRun.createdAt).toLocaleString()}</div> : null}
        </Card>
        <Card title="Apify">
          <KV k="Token" v={status?.hasApifyToken ? "configured" : "missing"} />
          <KV k="Plan" v={apify?.user?.plan || "—"} />
          <KV k="Usage" v={fmtUsd(monthly?.totalUsageUsd)} />
          <KV k="Limit" v={fmtUsd(limits?.maxMonthlyUsageUsd)} />
          <KV k="Remaining" v={fmtUsd(limits?.remainingUsd)} />
          <KV k="Avg run" v={fmtUsd(apify?.avgRunCostUsd)} />
          <div style={{ color: muted, fontSize: 12, lineHeight: 1.4 }}>Monthly usage/limit from Apify.</div>
        </Card>
        <Card title="Reconciliation">
          <KV k="Google reported" v={status?.reconciliation?.googleReportedCount ?? 521} />
          <KV k="EmDash total" v={status?.reconciliation?.emdashTotal ?? "—"} />
          <KV k="Unique source IDs" v={status?.reconciliation?.emdashUniqueSourceIds ?? "—"} />
          <KV k="Gap" v={status?.reconciliation?.gapVsGoogle ?? "—"} />
          <div style={{ color: muted, fontSize: 12, lineHeight: 1.4 }}>{(status?.reconciliation?.likelyCauses || []).slice(0,2).join(" ") || "Run full sync to reconcile."}</div>
        </Card>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <input aria-label="Search reviews" placeholder="Search name/text/id..." value={q} onChange={(e) => setQ(e.target.value)} style={{ ...inputStyle, minWidth: 260, flex: "1 1 260px" }} />
        <select className="ra-select" aria-label="Filter by rating" value={rating} onChange={(e) => setRating(e.currentTarget.value)} style={inputStyle}>
          <option value="all">All ratings</option>
          {[5,4,3,2,1,0].map((r) => <option key={r} value={String(r)}>{r} stars</option>)}
        </select>
        <select className="ra-select" aria-label="Filter by status" value={pub} onChange={(e) => setPub(e.currentTarget.value)} style={inputStyle}>
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="unpublished">Unpublished</option>
        </select>
        <select className="ra-select" aria-label="Sort reviews" value={sort} onChange={(e) => setSort(e.currentTarget.value)} style={inputStyle}>
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
          <option value="rating_desc">Rating high→low</option>
          <option value="rating_asc">Rating low→high</option>
          <option value="has_image_desc">Has review photos first</option>
          <option value="has_image_asc">No review photos first</option>
        </select>
        <select className="ra-select" aria-label="Rows per page" value={String(pageSize)} onChange={(e) => setPageSize(Number(e.currentTarget.value) || 100)} style={inputStyle}>
          {PAGE_SIZES.map((n) => <option key={n} value={String(n)}>Show {n}</option>)}
        </select>
        <div style={{ color: muted, fontSize: 13, marginLeft: "auto" }}>{filtered.length} / {items.length} reviews</div>
      </div>

      <div style={{ overflowX: "auto", border, borderRadius: 10, background: cardBg }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, fontSize: 13 }}>
          <thead>
            <tr>
              {["Rating", "Reviewer / Text", "Images", "Photo status", "Date", "Status", ""].map((h) => (
                <th key={h} style={{ textAlign: "left", borderBottom: border, padding: "11px 10px", whiteSpace: "nowrap", color: muted, fontWeight: 600, fontSize: 12 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageItems.map((item) => {
              const d = item.data || {};
              const p = photos(d.review_photos);
              const avatar = str(d.reviewer_photo_url);
              const hasReviewPhotos = p.length > 0;
              return (
                <tr key={item.id}>
                  <td style={{ borderBottom: border, padding: "10px", whiteSpace: "nowrap", verticalAlign: "top" }} title={String(num(d.rating))}>
                    <div style={{ color: "#f59e0b", fontSize: 14, letterSpacing: 1 }}>{stars(num(d.rating))}</div>
                    <div style={{ color: muted, fontSize: 12, marginTop: 3 }}>{num(d.rating)}/5</div>
                  </td>
                  <td style={{ borderBottom: border, padding: "10px", minWidth: 320, maxWidth: 560, verticalAlign: "top" }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{str(d.reviewer_name) || "(no name)"}</div>
                    <div style={{ color: muted, margin: "5px 0", whiteSpace: "pre-wrap", lineHeight: 1.5, fontSize: 13 }}>{str(d.review_text).slice(0, 240)}{str(d.review_text).length > 240 ? "…" : ""}</div>
                    <div style={{ color: muted, fontSize: 11, fontFamily: "ui-monospace, monospace" }}>{str(d.source_review_id)}</div>
                  </td>
                  <td style={{ borderBottom: border, padding: "10px", minWidth: 160, verticalAlign: "top" }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                      {avatar ? <img src={avatar} alt="" width={36} height={36} style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 999, border, background: softBg }} loading="lazy" /> : null}
                      {p.slice(0, 3).map((url) => (
                        <img key={url} src={url} alt="" width={36} height={36} style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 6, border, background: softBg }} loading="lazy" />
                      ))}
                      {p.length > 3 ? <span style={{ color: muted, fontSize: 12 }}>+{p.length - 3}</span> : null}
                      {!avatar && p.length === 0 ? <span style={{ color: muted, fontSize: 13 }}>—</span> : null}
                    </div>
                  </td>
                  <td style={{ borderBottom: border, padding: "10px", verticalAlign: "top", whiteSpace: "nowrap" }}>
                    <div style={{ display: "grid", gap: 4, fontSize: 12 }}>
                      <span title={avatar ? "Reviewer avatar URL present" : "No reviewer avatar URL"} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: avatar ? "#16a34a" : muted, fontWeight: 600 }}>
                        <Icon name={avatar ? "image" : "noimage"} />Avatar {avatar ? "Yes" : "No"}
                      </span>
                      <span title={hasReviewPhotos ? `${p.length} review photo${p.length>1?"s":""}` : "No review photos"} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: hasReviewPhotos ? "#16a34a" : muted, fontWeight: 600 }}>
                        <Icon name={hasReviewPhotos ? "image" : "noimage"} />Review {hasReviewPhotos ? `Yes (${p.length})` : "No"}
                      </span>
                    </div>
                  </td>
                  <td style={{ borderBottom: border, padding: "10px", whiteSpace: "nowrap", verticalAlign: "top", color: muted, fontSize: 12 }}>{fmtDate(str(d.published_at_source))}</td>
                  <td style={{ borderBottom: border, padding: "10px", verticalAlign: "top" }}>
                    <span style={{ padding: "4px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, border, background: item.status === "published" ? "color-mix(in srgb, #22c55e 14%, transparent)" : "color-mix(in srgb, currentColor 6%, transparent)", color: item.status === "published" ? "#16a34a" : muted }}>{item.status}</span>
                  </td>
                  <td style={{ borderBottom: border, padding: "10px", whiteSpace: "nowrap", verticalAlign: "top" }}>
                    <div style={{ position: "relative" }} data-ra-menu>
                      <button
                        style={iconBtn}
                        onClick={(e) => { e.stopPropagation(); setOpenMenu((m) => (m === item.id ? null : item.id)); }}
                        aria-label="Actions"
                        title="Actions"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
                      </button>
                      {openMenu === item.id ? (
                        <div style={{ position: "absolute", right: 0, top: 36, minWidth: 170, background: "color-mix(in srgb, Canvas 92%, currentColor 8%)", color: "inherit", border, borderRadius: 10, boxShadow: "0 8px 24px rgba(0,0,0,.18)", padding: 6, display: "grid", gap: 2, zIndex: 30 }}>
                          <button style={menuBtn} disabled={busy === item.id} onClick={() => { setOpenMenu(null); void togglePublish(item); }}>
                            {item.status === "published" ? "Unpublish" : "Publish"}
                          </button>
                          <a style={menuBtn as any} href={`/_emdash/admin/content/reviews/${encodeURIComponent(item.id)}`} onClick={() => setOpenMenu(null)}>Edit</a>
                          {str(d.review_url) ? <a style={menuBtn as any} href={str(d.review_url)} target="_blank" rel="noreferrer" onClick={() => setOpenMenu(null)}>Open on Google</a> : null}
                        </div>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading ? <div style={{ padding: 16, color: muted, fontSize: 13 }}>Loading reviews…</div> : null}
        {!loading && filtered.length === 0 ? <div style={{ padding: 24, color: muted, textAlign: "center", fontSize: 13 }}>No reviews match the current filters.</div> : null}
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ color: muted, fontSize: 13 }}>Page {safePage} / {totalPages} · {filtered.length} result(s)</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button style={btn()} onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage <= 1} aria-label="Previous page"><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="prev" />Prev</span></button>
          <button style={btn()} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage >= totalPages} aria-label="Next page"><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>Next<Icon name="next" /></span></button>
        </div>
      </div>
    </div>
  );
}

function Card(props: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ border, borderRadius: 10, padding: 14, background: cardBg, minWidth: 0 }}>
      <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 14 }}>{props.title}</div>
      <div style={{ display: "grid", gap: 7 }}>{props.children}</div>
    </div>
  );
}

function KV(props: { k: string; v: React.ReactNode }) {
  return <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}><span style={{ color: muted, fontSize: 13 }}>{props.k}</span><span style={{ textAlign: "right", fontSize: 13, fontWeight: 600, wordBreak: "break-word" }}>{props.v as any}</span></div>;
}
