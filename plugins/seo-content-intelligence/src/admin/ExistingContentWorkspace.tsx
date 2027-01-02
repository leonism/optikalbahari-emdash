import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Button, Badge } from "@cloudflare/kumo";
import { SparkleIcon, CheckCircleIcon, ArrowsClockwiseIcon } from "@phosphor-icons/react";

type InventoryItem = {
  id: string;
  slug: string;
  title: string;
  collection: "posts" | "pages";
  updatedAt?: string | null;
  categories?: string[];
  tags?: string[];
};
type AnalysisResult = {
  id: string;
  slug: string;
  title: string;
  collection: string;
  score: number;
  checks: any[];
  suggestions: string[];
  analysedAt: string;
  error?: string;
};

const panel: React.CSSProperties = {
  border: "1px solid var(--color-kumo-line)",
  borderRadius: 10,
  padding: 16,
  background: "var(--color-kumo-elevated)",
  minWidth: 0,
};
const muted: React.CSSProperties = {
  color: "var(--color-kumo-subtle)",
  fontSize: 13,
};

async function request(path: string, body?: unknown) {
  const response = await apiFetch("/_emdash/api/plugins/seo-content-intelligence/" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? { Accept: "application/json" } : { "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const payload = await response.json() as any;
  const data = payload?.data ?? payload;
  if (!response.ok || payload?.success === false || data?.ok === false) {
    throw new Error(data?.error || payload?.error?.message || "Request failed.");
  }
  return data;
}

export function ExistingContentWorkspace() {
  const [subtab, setSubtab] = React.useState<"inventory" | "results">("inventory");
  const [items, setItems] = React.useState<InventoryItem[]>([]);
  const [results, setResults] = React.useState<AnalysisResult[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [tag, setTag] = React.useState("");
  const [postPage, setPostPage] = React.useState(1);
  const [pagePage, setPagePage] = React.useState(1);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [progress, setProgress] = React.useState<{ done: number; total: number; label: string } | null>(null);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const [inventory, analysis] = await Promise.all([
        request("inventory"),
        request("analysis/results"),
      ]);
      setItems(inventory.items ?? []);
      setResults(analysis.results ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    void load();
  }, []);

  const categories = [...new Set(items.flatMap(item => item.categories ?? []))].sort((a, b) => a.localeCompare(b));
  const tags = [...new Set(items.flatMap(item => item.tags ?? []))].sort((a, b) => a.localeCompare(b));
  const filtered = items.filter(item =>
    (!query || [item.title, item.slug].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase())) &&
    (!category || (item.categories ?? []).includes(category)) &&
    (!tag || (item.tags ?? []).includes(tag))
  );
  const posts = filtered.filter(item => item.collection === "posts");
  const pages = filtered.filter(item => item.collection === "pages");

  function toggle(id: string, checked: boolean) {
    setSelected(current => checked ? [...new Set([...current, id])] : current.filter(value => value !== id));
  }

  async function analyse(targets: InventoryItem[]) {
    if (!targets.length) {
      setError("There is no content to analyze in this selection.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    setProgress({ done: 0, total: targets.length, label: "Preparing analysis" });
    const completed: AnalysisResult[] = [];
    let failed = 0;
    const batchSize = 20;

    for (let start = 0; start < targets.length; start += batchSize) {
      const batch = targets.slice(start, start + batchSize);
      setProgress({
        done: start,
        total: targets.length,
        label: "Analyzing items " + (start + 1) + "–" + (start + batch.length) + " of " + targets.length,
      });
      try {
        const data = await request("analyze-batch", { ids: batch.map(item => item.id) });
        const batchResults: AnalysisResult[] = data.results ?? [];
        completed.push(...batchResults);
        failed += batchResults.filter(result => Boolean(result.error)).length;
        const returned = new Set(batchResults.map(result => result.id));
        for (const item of batch) {
          if (!returned.has(item.id)) {
            failed++;
            completed.push({
              id: item.id,
              slug: item.slug,
              title: item.title,
              collection: item.collection,
              score: 0,
              checks: [],
              suggestions: [],
              analysedAt: new Date().toISOString(),
              error: "The analysis service did not return a result for this item.",
            });
          }
        }
      } catch (e) {
        failed += batch.length;
        for (const item of batch) {
          completed.push({
            id: item.id,
            slug: item.slug,
            title: item.title,
            collection: item.collection,
            score: 0,
            checks: [],
            suggestions: [],
            analysedAt: new Date().toISOString(),
            error: e instanceof Error ? e.message : String(e),
          });
        }
      }
      setProgress({
        done: Math.min(start + batch.length, targets.length),
        total: targets.length,
        label: "Analyzed " + Math.min(start + batch.length, targets.length) + " of " + targets.length,
      });
    }

    try {
      await request("analysis/save", { results: completed });
      setResults(current => [
        ...completed,
        ...current.filter(item => !completed.some(result => result.id === item.id)),
      ]);
      setSelected([]);
      setNotice("Analysis completed for " + (targets.length - failed) + " item(s)." + (failed ? " " + failed + " item(s) could not be analyzed." : ""));
      setSubtab("results");
    } catch (e) {
      setError("Analysis ran, but the results could not be saved: " + (e instanceof Error ? e.message : String(e)));
    } finally {
      setProgress(null);
      setBusy(false);
    }
  }

  function collectionList(
    title: string,
    rows: InventoryItem[],
    page: number,
    setPage: React.Dispatch<React.SetStateAction<number>>,
  ) {
    const pageCount = Math.max(1, Math.ceil(rows.length / 10));
    const visible = rows.slice((page - 1) * 10, page * 10);
    return (
      <section style={{ ...panel, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div>
            <h3 style={{ margin: 0 }}>{title}</h3>
            <span style={muted}>{rows.length} matching {title.toLowerCase()}</span>
          </div>
          <span style={muted}>Page {page} of {pageCount}</span>
        </div>
        {rows.length === 0 ? (
          <p style={muted}>No {title.toLowerCase()} match the current filters.</p>
        ) : (
          <div style={{ display: "grid", gap: 0 }}>
            {visible.map(item => (
              <label key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--color-kumo-line)", minWidth: 0, cursor: "pointer" }}>
                <input type="checkbox" checked={selected.includes(item.id)} onChange={event => toggle(item.id, event.target.checked)} aria-label={"Select " + item.title} />
                <span style={{ minWidth: 0, flex: 1 }}>
                  <strong style={{ display: "block", overflowWrap: "anywhere" }}>{item.title}</strong>
                  <span style={muted}>
                    /{item.slug}/ · {(item.categories ?? []).join(", ") || "Uncategorised"}
                    {(item.tags ?? []).length ? " · " + (item.tags ?? []).join(", ") : ""}
                  </span>
                </span>
                <span style={muted}>{item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : "Published"}</span>
              </label>
            ))}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <Button size="sm" variant="secondary" disabled={page <= 1 || busy} onClick={() => setPage(value => value - 1)}>Previous</Button>
          <Button size="sm" variant="secondary" disabled={page >= pageCount || busy} onClick={() => setPage(value => value + 1)}>Next</Button>
        </div>
      </section>
    );
  }

  return (
    <div style={{ display: "grid", gap: 14, minWidth: 0 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", borderBottom: "1px solid var(--color-kumo-line)", paddingBottom: 8 }}>
        <Button size="sm" variant={subtab === "inventory" ? "primary" : "secondary"} onClick={() => setSubtab("inventory")}>Content inventory</Button>
        <Button size="sm" variant={subtab === "results" ? "primary" : "secondary"} onClick={() => setSubtab("results")}>Analysis results ({results.length})</Button>
      </div>

      {error ? <div role="alert" style={{ ...panel, color: "var(--color-kumo-danger)" }}>{error}</div> : null}
      {notice ? <div role="status" style={panel}>{notice}</div> : null}

      {subtab === "inventory" ? (
        <>
          <section style={{ ...panel, display: "grid", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div>
                <strong>Published content inventory</strong>
                <p style={muted}>Posts and pages are analyzed separately. Reviews and unpublished drafts are excluded. Select individual items or analyze the full available inventory.</p>
              </div>
              <Button size="sm" variant="secondary" icon={ArrowsClockwiseIcon} loading={loading} onClick={() => void load()}>Refresh inventory</Button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
              <input value={query} onChange={event => { setQuery(event.target.value); setPostPage(1); setPagePage(1); }} placeholder="Search title or slug" style={{ minWidth: 0, padding: 10, borderRadius: 8, border: "1px solid var(--color-kumo-line)", background: "var(--color-kumo-base)", color: "inherit" }} />
              <select value={category} onChange={event => { setCategory(event.target.value); setPostPage(1); setPagePage(1); }} style={{ padding: 10, borderRadius: 8, border: "1px solid var(--color-kumo-line)", background: "var(--color-kumo-base)", color: "inherit" }}>
                <option value="">All categories</option>
                {categories.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
              <select value={tag} onChange={event => { setTag(event.target.value); setPostPage(1); setPagePage(1); }} style={{ padding: 10, borderRadius: 8, border: "1px solid var(--color-kumo-line)", background: "var(--color-kumo-base)", color: "inherit" }}>
                <option value="">All tags</option>
                {tags.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <Badge variant="secondary">{posts.length} posts</Badge>
              <Badge variant="secondary">{pages.length} pages</Badge>
              <Badge variant="secondary">{selected.length} selected</Badge>
              <span style={{ flex: 1 }} />
              <Button size="sm" variant="secondary" disabled={busy || !filtered.length} onClick={() => setSelected(filtered.map(item => item.id))}>Select all filtered</Button>
              <Button size="sm" variant="secondary" disabled={busy || !selected.length} onClick={() => setSelected([])}>Clear selection</Button>
              <Button size="sm" icon={SparkleIcon} loading={busy} disabled={busy || !selected.length} onClick={() => void analyse(items.filter(item => selected.includes(item.id)))}>Analyze selected</Button>
              <Button size="sm" variant="secondary" loading={busy} disabled={busy || !items.length} onClick={() => void analyse(items)}>Analyze all content</Button>
            </div>
          </section>

          {progress ? (
            <div style={panel} role="status" aria-live="polite">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                <strong>{progress.label}</strong>
                <strong>{Math.round(progress.done / progress.total * 100)}%</strong>
              </div>
              <progress value={progress.done} max={progress.total} style={{ width: "100%", height: 12, accentColor: "var(--color-kumo-accent)" }} />
              <p style={muted}>{progress.done} of {progress.total} completed. The analysis runs item by item so progress reflects completed records.</p>
            </div>
          ) : null}

          {loading ? (
            <div style={panel}>Loading published posts and pages…</div>
          ) : (
            <>
              {collectionList("Posts", posts, postPage, setPostPage)}
              {collectionList("Pages", pages, pagePage, setPagePage)}
            </>
          )}
        </>
      ) : (
        <>
          <section style={{ ...panel, display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <div>
              <strong>Analysis results</strong>
              <p style={muted}>Review editorial health scores and recommendations from completed analysis runs.</p>
            </div>
            <Button size="sm" variant="secondary" icon={ArrowsClockwiseIcon} loading={loading} onClick={() => void load()}>Refresh results</Button>
          </section>

          {results.length === 0 ? (
            <div style={panel}>
              <CheckCircleIcon size={24} />
              <h3>No analysis results yet</h3>
              <p style={muted}>Open Content inventory, select posts or pages, then choose Analyze selected or Analyze all content. Your results will appear here.</p>
            </div>
          ) : (
            results.map(result => (
              <article key={result.id} style={{ ...panel, display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <div>
                    <strong>{result.title}</strong>
                    <div style={muted}>{result.collection === "posts" ? "Post" : "Page"} · /{result.slug}/ · Analyzed {new Date(result.analysedAt).toLocaleString()}</div>
                  </div>
                  <Badge variant={result.error ? "error" : result.score >= 80 ? "success" : result.score >= 60 ? "secondary" : "warning"}>{result.error ? "Failed" : result.score + "/100"}</Badge>
                </div>
                {result.error ? (
                  <p style={{ color: "var(--color-kumo-danger)" }}>{result.error}</p>
                ) : (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
                      {result.checks.map((check: any) => (
                        <div key={check.key} style={{ borderTop: "1px solid var(--color-kumo-line)", paddingTop: 8 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                            <strong style={{ fontSize: 13 }}>{check.label}</strong>
                            <Badge variant={check.passed ? "success" : "warning"}>{check.passed ? "Good" : "Review"}</Badge>
                          </div>
                          <p style={muted}>{check.detail}</p>
                        </div>
                      ))}
                    </div>
                    {result.suggestions.length > 0 ? (
                      <div>
                        <strong>Recommended improvements</strong>
                        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
                          {result.suggestions.map((suggestion, index) => <li key={index} style={muted}>{suggestion}</li>)}
                        </ul>
                      </div>
                    ) : null}
                  </>
                )}
              </article>
            ))
          )}
        </>
      )}
    </div>
  );
}
