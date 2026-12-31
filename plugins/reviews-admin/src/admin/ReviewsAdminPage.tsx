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

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

function num(v: unknown) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function photos(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.startsWith("http")) : [];
}

const border = "1px solid color-mix(in srgb, currentColor 14%, transparent)";
const borderStrong = "1px solid color-mix(in srgb, currentColor 24%, transparent)";
const muted = "color-mix(in srgb, currentColor 62%, transparent)";
const softBg = "color-mix(in srgb, currentColor 4%, transparent)";
const cardBg = "color-mix(in srgb, currentColor 2%, transparent)";

async function fetchAllReviews(): Promise<ReviewItem[]> {
  const items: ReviewItem[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 20; i++) {
    const page: any = await fetchContentList("reviews", { limit: 100, cursor } as any);
    items.push(...((page.items || []) as ReviewItem[]));
    if (!page.hasMore || !page.cursor) break;
    cursor = page.cursor;
  }
  return items;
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
    if (rating !== "all") out = out.filter((it) => String(num(it.data?.rating)) === rating);
    if (pub !== "all") {
      if (pub === "published") out = out.filter((it) => it.status === "published");
      else out = out.filter((it) => it.status !== "published");
    }
    out.sort((a, b) => {
      const da = Date.parse(str(a.data?.published_at_source)) || 0;
      const db = Date.parse(str(b.data?.published_at_source)) || 0;
      const ra = num(a.data?.rating);
      const rb = num(b.data?.rating);
      if (sort === "rating_desc") return rb - ra || db - da;
      if (sort === "rating_asc") return ra - rb || db - da;
      if (sort === "date_asc") return da - db;
      return db - da;
    });
    return out;
  }, [items, q, rating, pub, sort]);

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
  const inputStyle: React.CSSProperties = {
    border, background: "transparent", color: "inherit", padding: "9px 12px", borderRadius: 8, fontSize: 13, minWidth: 0,
  };

  return (
    <div style={{ padding: 20, display: "grid", gap: 16, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24 }}>Google Reviews</h1>
          <div style={{ color: muted, marginTop: 4 }}>Dedicated reviews admin: stars, sort, publish control, sync, Apify cost, reconciliation.</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button style={btn()} onClick={() => void load()} disabled={loading || !!busy}>{loading ? "Refreshing..." : "Refresh"}</button>
          <button style={btn()} onClick={() => void dispatch("delta")} disabled={!!busy}>{busy === "sync:delta" ? "Dispatching..." : "Run delta sync"}</button>
          <button style={btn(true)} onClick={() => void dispatch("full")} disabled={!!busy}>{busy === "sync:full" ? "Dispatching..." : "Run full sync"}</button>
        </div>
      </div>

      {error ? <div style={{ background: "#fee", color: "#900", padding: 12, borderRadius: 8 }}>Error: {error}</div> : null}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        <Card title="Reviews (EmDash)">
          <KV k="Total" v={status?.reviews?.total ?? (loading ? "…" : 0)} />
          <KV k="Published" v={status?.reviews?.byStatus?.published ?? 0} />
          <KV k="Draft" v={status?.reviews?.byStatus?.draft ?? 0} />
          <KV k="5★ reviews" v={status?.reviews?.fiveStar ?? 0} />
          <KV k="Cloudinary photos" v={status?.reviews?.withCloudinary ?? 0} />
          <KV k="Google-hosted photos" v={status?.reviews?.withGooglePhoto ?? 0} />
        </Card>
        <Card title="Sync / GitHub">
          <KV k="Schedule" v={status?.schedule?.label || "1st and 15th of month, 06:00 UTC"} />
          <KV k="Workflow" v={`${status?.config?.owner || ""}/${status?.config?.repo || ""} · ${status?.config?.workflow || ""}`} />
          <KV k="GitHub token" v={status?.hasGithubToken ? "configured" : "missing (set GITHUB_ACTIONS_TOKEN)"} />
          <KV k="Last run" v={gh?.lastRun ? `${gh.lastRun.status}/${gh.lastRun.conclusion || "—"}` : (status?.hasGithubToken ? "none" : "—")} />
          {gh?.lastRun?.htmlUrl ? <a href={gh.lastRun.htmlUrl} target="_blank" rel="noreferrer">Open last run</a> : null}
          {gh?.lastRun?.createdAt ? <div style={{ color: muted, fontSize: 12 }}>At: {gh.lastRun.createdAt}</div> : null}
        </Card>
        <Card title="Apify allowance / cost">
          <KV k="Apify token" v={status?.hasApifyToken ? "configured" : "missing (set APIFY_TOKEN)"} />
          <KV k="Plan" v={apify?.user?.plan || "—"} />
          <KV k="Monthly usage (USD)" v={fmtUsd(monthly?.totalUsageUsd)} />
          <KV k="Monthly limit (USD)" v={fmtUsd(limits?.maxMonthlyUsageUsd)} />
          <KV k="Remaining (USD)" v={fmtUsd(limits?.remainingUsd)} />
          <KV k="Avg recent run cost" v={fmtUsd(apify?.avgRunCostUsd)} />
          <KV k="Est. delta/full run" v={typeof apify?.avgRunCostUsd === "number" ? `${fmtUsd(apify.avgRunCostUsd)} / ${fmtUsd(apify.avgRunCostUsd)} (run-level avg)` : "—"} />
          <div style={{ color: muted, fontSize: 12 }}>Allowance from Apify monthly usage/limits (not prepaid credits). Actual cost shown after run in Apify.</div>
        </Card>
        <Card title="Reconciliation">
          <KV k="Google reported" v={status?.reconciliation?.googleReportedCount ?? 521} />
          <KV k="EmDash total" v={status?.reconciliation?.emdashTotal ?? "—"} />
          <KV k="Unique source IDs" v={status?.reconciliation?.emdashUniqueSourceIds ?? "—"} />
          <KV k="Gap vs Google" v={status?.reconciliation?.gapVsGoogle ?? "—"} />
          <div style={{ color: muted, fontSize: 12, marginTop: 6 }}>{(status?.reconciliation?.likelyCauses || []).join(" ")}</div>
        </Card>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input placeholder="Search name/text/id..." value={q} onChange={(e) => setQ(e.target.value)} style={{ padding: 8, minWidth: 240 }} />
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="all">All ratings</option>
          {[5,4,3,2,1,0].map((r) => <option key={r} value={String(r)}>{r} stars</option>)}
        </select>
        <select value={pub} onChange={(e) => setPub(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="unpublished">Unpublished</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
          <option value="rating_desc">Rating high→low</option>
          <option value="rating_asc">Rating low→high</option>
        </select>
        <div style={{ color: muted }}>{filtered.length} / {items.length} reviews</div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["Rating", "Reviewer / Text", "Photos", "Date", "Status", "Actions"].map((h) => (
                <th key={h} style={{ textAlign: "left", borderBottom: border, padding: "8px 6px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const d = item.data || {};
              const p = photos(d.review_photos);
              const avatar = str(d.reviewer_photo_url);
              return (
                <tr key={item.id}>
                  <td style={{ borderBottom: border, padding: 6, whiteSpace: "nowrap" }} title={String(num(d.rating))}>
                    <div style={{ color: "#f59e0b", fontSize: 16 }}>{stars(num(d.rating))}</div>
                    <div style={{ color: muted }}>{num(d.rating)}/5</div>
                  </td>
                  <td style={{ borderBottom: border, padding: 6, minWidth: 320 }}>
                    <div style={{ fontWeight: 600 }}>{str(d.reviewer_name) || "(no name)"}</div>
                    <div style={{ color: muted, margin: "4px 0", whiteSpace: "pre-wrap" }}>{str(d.review_text).slice(0, 220)}{str(d.review_text).length > 220 ? "…" : ""}</div>
                    <div style={{ color: "#888", fontSize: 12 }}>{str(d.source_review_id)}</div>
                  </td>
                  <td style={{ borderBottom: border, padding: 6, minWidth: 180 }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {avatar ? <img src={avatar} alt="" width={40} height={40} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 20, background: "#eee" }} loading="lazy" /> : null}
                      {p.slice(0, 3).map((url) => (
                        <img key={url} src={url} alt="" width={40} height={40} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6, background: "#eee" }} loading="lazy" />
                      ))}
                      {p.length > 3 ? <span style={{ color: muted, alignSelf: "center" }}>+{p.length - 3}</span> : null}
                      {!avatar && p.length === 0 ? <span style={{ color: muted }}>No photos</span> : null}
                    </div>
                  </td>
                  <td style={{ borderBottom: border, padding: 6, whiteSpace: "nowrap" }}>{str(d.published_at_source).slice(0, 19).replace("T", " ") || "—"}</td>
                  <td style={{ borderBottom: border, padding: 6 }}>
                    <span style={{ padding: "2px 8px", borderRadius: 999, background: item.status === "published" ? "#dcfce7" : "#f3f4f6", color: item.status === "published" ? "#166534" : "#374151" }}>{item.status}</span>
                  </td>
                  <td style={{ borderBottom: border, padding: 6, whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button onClick={() => void togglePublish(item)} disabled={busy === item.id}>{busy === item.id ? "..." : item.status === "published" ? "Unpublish" : "Publish"}</button>
                      <a href={`/_emdash/admin/content/reviews/${encodeURIComponent(item.id)}`} target="_blank" rel="noreferrer">Edit</a>
                      {str(d.review_url) ? <a href={str(d.review_url)} target="_blank" rel="noreferrer">Google</a> : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {loading ? <div style={{ color: muted }}>Loading...</div> : null}
    </div>
  );
}

function Card(props: { title: string; children: React.ReactNode }) {
  return <div style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: 14, background: cardBg }}><div style={{ fontWeight: 700, marginBottom: 8 }}>{props.title}</div><div style={{ display: "grid", gap: 6 }}>{props.children}</div></div>;
}
function KV(props: { k: string; v: React.ReactNode }) {
  return <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><span style={{ color: muted }}>{props.k}</span><strong style={{ textAlign: "right" }}>{props.v as any}</strong></div>;
}
function fmtDate(v: string) {
  if (!v) return "—";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v.slice(0, 10);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function fmtUsd(v: unknown) {
  return typeof v === "number" && Number.isFinite(v) ? `$${v.toFixed(2)}` : "—";
}
