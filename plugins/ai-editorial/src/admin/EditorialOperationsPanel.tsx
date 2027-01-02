import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Badge, Button, Input, InputArea, Select, Tabs } from "@cloudflare/kumo";
import {
  ArrowRightIcon,
  CalendarPlusIcon,
  CheckCircleIcon,
  EyeIcon,
  FloppyDiskIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  TrashIcon,
  UploadSimpleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { parsePerformanceCsv } from "../editorial-operations";

const muted: React.CSSProperties = { color: "var(--color-kumo-subtle)", fontSize: 13 };
const panelStyle: React.CSSProperties = {
  display: "grid",
  gap: 16,
  minWidth: 0,
  color: "var(--color-kumo-default)",
};
const fieldGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 16,
  alignItems: "start",
};
const actionRow: React.CSSProperties = { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" };

async function request(path: string, body?: unknown) {
  const response = await apiFetch("/_emdash/api/plugins/ai-editorial/" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? { Accept: "application/json" } : { "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  let payload: any;
  try {
    payload = await response.json();
  } catch {
    throw new Error("The server returned an invalid response (HTTP " + response.status + ").");
  }
  const data = payload?.data ?? payload;
  if (!response.ok || payload?.success === false || data?.ok === false) {
    throw new Error(data?.error || payload?.error?.message || "Request failed (HTTP " + response.status + ").");
  }
  return data;
}

const emptyCalendarForm = () => ({
  id: "",
  title: "",
  primaryKeyword: "",
  scheduledDate: new Date().toISOString().slice(0, 10),
  status: "planned",
  notes: "",
  contentId: "",
});

export function EditorialOperationsPanel({ mode = "operations" }: { mode?: "operations" | "performance" | "calendar" | "research" }) {
  const [activeTab, setActiveTab] = React.useState(mode === "performance" ? "performance" : mode === "calendar" ? "calendar" : "research");
  const [performanceStep, setPerformanceStep] = React.useState("import");
  const [sourceUrls, setSourceUrls] = React.useState("");
  const [claims, setClaims] = React.useState("");
  const [research, setResearch] = React.useState<any>(null);
  const [researching, setResearching] = React.useState(false);
  const [calendar, setCalendar] = React.useState<any[]>([]);
  const [refreshCandidates, setRefreshCandidates] = React.useState<any[]>([]);
  const [calendarForm, setCalendarForm] = React.useState(emptyCalendarForm);
  const [calendarLoading, setCalendarLoading] = React.useState(false);
  const [provider, setProvider] = React.useState("gsc");
  const [periodStart, setPeriodStart] = React.useState("");
  const [periodEnd, setPeriodEnd] = React.useState("");
  const [rowsJson, setRowsJson] = React.useState('[\n  { "url": "https://www.optikalbahari.com/example-page/", "clicks": 12, "impressions": 1000, "ctrPercent": 1.2, "averagePosition": 8 }\n]');
  const [performance, setPerformance] = React.useState<any>(null);
  const [importing, setImporting] = React.useState(false);
  const [platform, setPlatform] = React.useState("ChatGPT");
  const [visibilityQuery, setVisibilityQuery] = React.useState("");
  const [mentioned, setMentioned] = React.useState("false");
  const [citedUrl, setCitedUrl] = React.useState("");
  const [savingVisibility, setSavingVisibility] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");

  async function load(): Promise<{ calendarData: any; performanceData: any } | null> {
    setError("");
    try {
      const [calendarData, performanceData] = await Promise.all([request("calendar"), request("performance")]);
      setCalendar(calendarData.items ?? []);
      setRefreshCandidates(calendarData.refreshCandidates ?? []);
      setPerformance(performanceData);
      return { calendarData, performanceData };
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return null;
    }
  }
  React.useEffect(() => { void load(); }, []);

  async function auditSources() {
    setError("");
    setMessage("");
    setResearch(null);
    setResearching(true);
    try {
      const data = await request("research", {
        sourceUrls: sourceUrls.split(/\r?\n/).map((v) => v.trim()).filter(Boolean),
        claims: claims.split(/\r?\n/).map((v) => v.trim()).filter(Boolean),
      });
      setResearch(data);
      setMessage("Source review completed. Open the original sources before relying on any claim.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setResearching(false);
    }
  }

  async function saveCalendar(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    setCalendarLoading(true);
    try {
      const saved = await request("calendar/save", { item: calendarForm });
      if (!saved?.item?.id) throw new Error("The server did not confirm the calendar save.");
      const refreshed = await load();
      if (!refreshed) throw new Error("The calendar save was accepted, but the list could not be refreshed. Refresh and verify before retrying.");
      if (!refreshed.calendarData.items?.some((item: any) => item.id === saved.item.id)) {
        throw new Error("The server accepted the calendar save, but the saved item was not found on reload.");
      }
      setCalendarForm(emptyCalendarForm());
      setMessage("Calendar item saved and verified.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setCalendarLoading(false);
    }
  }

  async function deleteCalendar(id: string) {
    setError("");
    setMessage("");
    try {
      await request("calendar/delete", { id });
      const refreshed = await load();
      if (!refreshed) throw new Error("The delete was accepted, but the calendar could not be refreshed. Verify before retrying.");
      if (refreshed.calendarData.items?.some((item: any) => item.id === id)) {
        throw new Error("The server accepted the delete, but the item is still present after reload.");
      }
      setMessage("Calendar item deleted and verified.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  async function importPerformance(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    setImporting(true);
    try {
      let rows: unknown[];
      let parsed: unknown = null;
      try { parsed = JSON.parse(rowsJson); } catch { parsed = null; }
      if (Array.isArray(parsed)) rows = parsed;
      else if (parsed !== null) throw new Error("Performance JSON must be an array of page rows.");
      else rows = parsePerformanceCsv(rowsJson, provider as "gsc" | "ga4");
      const data = await request("performance/import", { provider, periodStart, periodEnd, rows });
      if (!data?.snapshot?.id || !Number.isFinite(data.snapshot.rowCount) || data.snapshot.rowCount < 1) {
        throw new Error("The server did not confirm the performance import.");
      }
      const refreshed = await load();
      if (!refreshed) throw new Error("The import was accepted, but performance data could not be refreshed. Verify before retrying.");
      if (!refreshed.performanceData.snapshots?.some((item: any) => item.id === data.snapshot.id)) {
        throw new Error("The server accepted the import, but the snapshot was not found on reload.");
      }
      setMessage("Imported and verified " + data.snapshot.rowCount + " " + provider.toUpperCase() + " page rows.");
      setPerformanceStep("insights");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setImporting(false);
    }
  }

  async function saveVisibility(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSavingVisibility(true);
    try {
      const saved = await request("performance/visibility", {
        platform,
        query: visibilityQuery,
        mentioned: mentioned === "true",
        citedUrl,
      });
      if (!saved?.observation?.id) throw new Error("The server did not confirm the observation save.");
      const refreshed = await load();
      if (!refreshed) throw new Error("The observation was accepted, but the list could not be refreshed. Verify before retrying.");
      if (!refreshed.performanceData.visibilityObservations?.some((item: any) => item.id === saved.observation.id)) {
        throw new Error("The server accepted the observation, but it was not found on reload.");
      }
      setVisibilityQuery("");
      setCitedUrl("");
      setMessage("AI-search observation saved and verified.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSavingVisibility(false);
    }
  }

  const performanceTabs = [
    { value: "import", label: "1. Import data" },
    { value: "insights", label: "2. Performance insights" },
    { value: "geo", label: "3. GEO readiness" },
    { value: "visibility", label: "4. AI-search visibility" },
  ];

  return (
    <section className="ai-operations-card" style={panelStyle}>
      <style>{".ai-editorial .ai-operations-card{min-width:0}.ai-editorial .ai-operations-card [role=tablist]{max-width:100%;overflow-x:auto;white-space:nowrap}.ai-editorial .ai-operations-card [role=tabpanel]{min-width:0}.ai-editorial .ai-operations-card .ai-ops-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.ai-editorial .ai-operations-card .ai-ops-results{display:grid;gap:12px}.ai-editorial .ai-operations-card article{min-width:0;overflow-wrap:anywhere;border-top:1px solid var(--color-kumo-line);padding:12px 0}.ai-editorial .ai-operations-card a{color:var(--color-kumo-accent)}@media(max-width:760px){.ai-editorial .ai-operations-card .ai-ops-fields{grid-template-columns:minmax(0,1fr)}.ai-editorial .ai-operations-card [role=tablist]{padding-bottom:2px}}"}
      </style>
      {mode === "operations" ? <Tabs
        variant="underline"
        value={activeTab}
        onValueChange={setActiveTab}
        tabs={[
          { value: "research", label: "Research & Fact Check" },
          { value: "calendar", label: "Editorial Calendar" },
        ]}
      /> : null}

      <div hidden={!["operations","research"].includes(mode) || activeTab !== "research"} style={panelStyle}>
        <div>
          <h2>Research & Fact Check</h2>
          <p style={muted}>Retrieve up to three public sources and review how closely their text matches the claims you provide. This is an evidence aid, not an automated truth verdict.</p>
        </div>
        <div style={panelStyle}>
          <InputArea
            size="base"
            label="Source URLs"
            description="Enter up to three public HTTPS URLs, one per line."
            placeholder="https://www.who.int/..."
            rows={3}
            value={sourceUrls}
            onChange={(event) => setSourceUrls(event.target.value)}
          />
          <InputArea
            size="base"
            label="Claims to review"
            description="Enter one claim per line. Leave blank if you only want to retrieve source excerpts."
            placeholder="Polycarbonate is a lightweight lens material."
            rows={3}
            value={claims}
            onChange={(event) => setClaims(event.target.value)}
          />
          <div style={actionRow}>
            <Button variant="primary" size="sm" icon={MagnifyingGlassIcon} loading={researching} disabled={!sourceUrls.trim()} onClick={() => void auditSources()}>
              Verify sources
            </Button>
            <span style={muted}>Review original passages before using the result.</span>
          </div>
        </div>
        {research ? (
          <div className="ai-ops-results">
            <h3>Retrieved sources</h3>
            {research.sources?.map((source: any) => (
              <article key={source.url}>
                <strong>{source.title}</strong> <Badge variant={source.status === "retrieved" ? "success" : "error"}>{source.status === "retrieved" ? "Retrieved" : "Unavailable"}</Badge>
                <p style={muted}><a href={source.url} target="_blank" rel="noreferrer">{source.url}</a> · {source.wordCount} words</p>
                {source.text ? <p>{source.text.slice(0, 900)}{source.text.length > 900 ? "…" : ""}</p> : <p style={muted}>The page could not be retrieved or did not provide supported text content.</p>}
              </article>
            ))}
            {research.claimChecks?.length ? <>
              <h3>Claim evidence signals</h3>
              {research.claimChecks.map((item: any, index: number) => (
                <article key={index}>
                  <strong>{item.coveragePercent}% term overlap</strong> <Badge variant="warning">Manual review</Badge>
                  <p>{item.claim}</p>
                  <p style={muted}>Matched terms: {item.matchedTerms.join(", ") || "None"}</p>
                  {item.supportingSources.map((source: any) => <p key={source.url} style={muted}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></p>)}
                </article>
              ))}
            </> : null}
            <p style={muted}>{research.disclaimer}</p>
          </div>
        ) : null}
      </div>

      <div hidden={!["operations","calendar"].includes(mode) || activeTab !== "calendar"} style={panelStyle}>
        <div>
          <h2>Editorial Calendar</h2>
          <p style={muted}>Plan topics, set target dates and track editorial progress. Content refresh suggestions use the available content and imported performance snapshots.</p>
        </div>
        <form onSubmit={saveCalendar} style={panelStyle}>
          <Input size="base" label="Article or topic title" required value={calendarForm.title} onChange={(event) => setCalendarForm((v) => ({ ...v, title: event.target.value }))} />
          <div className="ai-ops-fields">
            <Input size="base" label="Primary keyword" required value={calendarForm.primaryKeyword} onChange={(event) => setCalendarForm((v) => ({ ...v, primaryKeyword: event.target.value }))} />
            <Input size="base" label="Target date" type="date" required value={calendarForm.scheduledDate} onChange={(event) => setCalendarForm((v) => ({ ...v, scheduledDate: event.target.value }))} />
            <Select
              size="base"
              label="Editorial status"
              value={calendarForm.status}
              onValueChange={(value) => setCalendarForm((v) => ({ ...v, status: value ?? "planned" }))}
              items={{ planned: "Planned", researching: "Researching", drafting: "Drafting", review: "In review", completed: "Completed" }}
            />
            <Input size="base" label="Content ID (optional)" value={calendarForm.contentId} onChange={(event) => setCalendarForm((v) => ({ ...v, contentId: event.target.value }))} />
          </div>
          <InputArea size="base" label="Notes (optional)" rows={2} value={calendarForm.notes} onChange={(event) => setCalendarForm((v) => ({ ...v, notes: event.target.value }))} />
          <div style={actionRow}>
            <Button type="submit" variant="primary" size="sm" icon={calendarForm.id ? FloppyDiskIcon : CalendarPlusIcon} loading={calendarLoading}>
              {calendarForm.id ? "Save changes" : "Add to calendar"}
            </Button>
            {calendarForm.id ? <Button type="button" variant="secondary" size="sm" onClick={() => setCalendarForm(emptyCalendarForm())}>Cancel edit</Button> : null}
          </div>
        </form>
        <div>
          <h3>Planned content</h3>
          {calendar.length ? <div className="ai-ops-results">{calendar.map((item) => (
            <article key={item.id}>
              <strong>{item.scheduledDate} · {item.title}</strong> <Badge variant={item.status === "completed" ? "success" : item.status === "review" ? "warning" : "secondary"}>{item.status}</Badge>
              <p style={muted}>Keyword: {item.primaryKeyword}{item.notes ? " · " + item.notes : ""}</p>
              <div style={actionRow}>
                <Button type="button" variant="secondary" size="xs" icon={PencilSimpleIcon} onClick={() => setCalendarForm({ ...emptyCalendarForm(), ...item })}>Edit</Button>
                <Button type="button" variant="secondary-destructive" size="xs" icon={TrashIcon} onClick={() => void deleteCalendar(item.id)}>Delete</Button>
              </div>
            </article>
          ))}</div> : <p style={muted}>No calendar items yet.</p>}
        </div>
        <div>
          <h3>Content refresh recommendations</h3>
          <p style={muted}>Prioritised pages that may benefit from an editorial update.</p>
          {refreshCandidates.length ? <div className="ai-ops-results">{refreshCandidates.map((item: any) => (
            <article key={item.id || item.slug}>
              <strong><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></strong> · {item.priority} priority
              <p style={muted}>{item.reasons.join(" ")} {item.action}</p>
            </article>
          ))}</div> : <p style={muted}>No refresh candidates found in the available content and performance data.</p>}
        </div>
      </div>

      <div hidden={mode !== "performance" || activeTab !== "performance"} style={panelStyle}>
        <div>
          <h2>Performance & GEO</h2>
          <p style={muted}>Follow the four steps in order: import trusted reports, review page opportunities, improve content structure, then record manual AI-search observations. Google data is imported from exports, not synced live.</p>
        </div>
        <Tabs variant="underline" value={performanceStep} onValueChange={setPerformanceStep} tabs={performanceTabs} />
        <div hidden={performanceStep !== "import"} style={panelStyle}>
          <div>
            <h3>Step 1. Import performance data</h3>
            <p style={muted}>Import an aggregate page-level export from Google Search Console or Google Analytics 4. Maximum 500 page rows per snapshot.</p>
          </div>
          <form onSubmit={importPerformance} style={panelStyle}>
            <div className="ai-ops-fields">
              <Select
              size="base"
                label="Data source"
                value={provider}
                onValueChange={(value) => setProvider(value ?? "gsc")}
                items={{ gsc: "Google Search Console", ga4: "Google Analytics 4" }}
              />
              <Input size="base" label="Period start" type="date" required value={periodStart} onChange={(event) => setPeriodStart(event.target.value)} />
              <Input size="base" label="Period end" type="date" required value={periodEnd} onChange={(event) => setPeriodEnd(event.target.value)} />
            </div>
            <InputArea
            size="base"
              label="Page metrics (JSON or CSV)"
              description={provider === "gsc"
                ? "Required fields: url or path, clicks, impressions, ctrPercent (0–100), averagePosition."
                : "Required fields: url or path, sessions, engagementRate, keyEvents."}
              value={rowsJson}
              onChange={(event) => setRowsJson(event.target.value)}
              rows={8}
              spellCheck={false}
            />
            <p style={muted}>Use a JSON array or a Google-exported CSV with its header row. Only import aggregate page-level metrics. URLs must belong to Optikal Bahari.</p>
            <div style={actionRow}>
              <Button type="submit" variant="primary" size="sm" icon={UploadSimpleIcon} loading={importing} disabled={!periodStart || !periodEnd}>
                Import snapshot
              </Button>
              <span style={muted}>After import, you will be taken to Performance insights.</span>
            </div>
          </form>
          <div>
            <h3>Imported snapshots</h3>
            {performance?.snapshots?.length ? <ul>{performance.snapshots.map((item: any) => <li key={item.id}>{item.provider.toUpperCase()} · {item.periodStart} to {item.periodEnd} · {item.rowCount} pages</li>)}</ul> : <p style={muted}>No snapshots imported yet.</p>}
          </div>
        </div>

        <div hidden={performanceStep !== "insights"} style={panelStyle}>
          <div>
            <h3>Step 2. Performance insights</h3>
            <p style={muted}>Review opportunities generated from your imported reporting periods. Compare like-for-like periods before deciding what to change.</p>
          </div>
          {performance?.snapshots?.length ? <p style={muted}>Available periods: {performance.snapshots.map((item: any) => item.provider.toUpperCase() + " " + item.periodStart + " to " + item.periodEnd).join(" · ")}</p> : <p style={muted}>Import a GSC or GA4 snapshot in Step 1 to unlock page-level recommendations.</p>}
          <h3>Content performance opportunities</h3>
          {performance?.recommendations?.length ? <div className="ai-ops-results">{performance.recommendations.map((item: any, index: number) => (
            <article key={index}>
              <strong>{item.title}</strong> <Badge variant={item.priority === "high" ? "error" : item.priority === "medium" ? "warning" : "secondary"}>{item.priority} priority</Badge>
              <p>{item.reason}</p>
              <p style={muted}>{item.action}</p>
            </article>
          ))}</div> : <p style={muted}>No recommendations yet. Some decline checks require two comparable reporting periods.</p>}
        </div>

        <div hidden={performanceStep !== "geo"} style={panelStyle}>
          <div>
            <h3>Step 3. GEO readiness</h3>
            <p style={muted}>Check whether published content is structured clearly for answer engines. This score measures editorial readiness, not actual AI-search visibility or ranking.</p>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <strong style={{ fontSize: 28 }}>{performance?.geoReadiness?.score ?? 0}/100</strong>
            <span style={muted}>{performance?.geoReadiness?.analysedPages ?? 0} published pages analysed</span>
          </div>
          <p>{performance?.geoReadiness?.note || "GEO analysis is not available yet."}</p>
          {performance?.geoReadiness?.topImprovements?.length ? <div className="ai-ops-results">{performance.geoReadiness.topImprovements.slice(0, 8).map((item: any, index: number) => (
            <article key={index}>
              <strong>{item.title}</strong>
              <p style={muted}>{item.recommendation}</p>
            </article>
          ))}</div> : <p style={muted}>No improvement recommendations are available yet.</p>}
        </div>

        <div hidden={performanceStep !== "visibility"} style={panelStyle}>
          <div>
            <h3>Step 4. AI-search visibility</h3>
            <p style={muted}>Record what you observe when checking ChatGPT, Gemini, Perplexity or another answer engine. These observations are manual, not automated monitoring.</p>
          </div>
          <form onSubmit={saveVisibility} style={panelStyle}>
            <div className="ai-ops-fields">
              <Select
              size="base"
                label="Answer engine"
                value={platform}
                onValueChange={(value) => setPlatform(value ?? "ChatGPT")}
                items={{ ChatGPT: "ChatGPT", Gemini: "Gemini", Perplexity: "Perplexity", Other: "Other" }}
              />
              <Select
              size="base"
                label="Was Optikal Bahari mentioned?"
                value={mentioned}
                onValueChange={(value) => setMentioned(value ?? "false")}
                items={{ true: "Yes, mentioned", false: "No, not mentioned" }}
              />
            </div>
            <Input size="base" label="Search prompt or question" required value={visibilityQuery} onChange={(event) => setVisibilityQuery(event.target.value)} />
            <Input size="base" label="Cited page URL (optional)" value={citedUrl} onChange={(event) => setCitedUrl(event.target.value)} />
            <div style={actionRow}>
              <Button type="submit" variant="primary" size="sm" icon={EyeIcon} loading={savingVisibility}>Save observation</Button>
            </div>
          </form>
          <div>
            <h3>Recent observations</h3>
            {performance?.visibilityObservations?.length ? <ul>{performance.visibilityObservations.slice().reverse().slice(0, 10).map((item: any) => (
              <li key={item.id}>{new Date(item.observedAt).toLocaleDateString()} · {item.platform} · <Badge variant={item.mentioned ? "success" : "secondary"}>{item.mentioned ? "Mentioned" : "Not mentioned"}</Badge> · {item.query}{item.citedUrl ? " · " + item.citedUrl : ""}</li>
            ))}</ul> : <p style={muted}>No manual observations recorded yet.</p>}
          </div>
        </div>
        <div style={actionRow}>
          <Button type="button" variant="secondary" size="xs" icon={ArrowRightIcon} onClick={() => setPerformanceStep((current) => {
            const index = performanceTabs.findIndex((tab) => tab.value === current);
            return performanceTabs[Math.min(index + 1, performanceTabs.length - 1)].value;
          })} disabled={performanceStep === "visibility"}>Next step</Button>
          {performanceStep !== "import" ? <Button type="button" variant="ghost" size="xs" onClick={() => setPerformanceStep((current) => {
            const index = performanceTabs.findIndex((tab) => tab.value === current);
            return performanceTabs[Math.max(index - 1, 0)].value;
          })}>Previous step</Button> : null}
        </div>
      </div>

      {error ? <p role="alert" style={{ color: "var(--color-kumo-danger)" }}><WarningCircleIcon size={16} weight="fill" /> {error}</p> : null}
      {message ? <p role="status" style={{ color: "var(--color-kumo-default)" }}><CheckCircleIcon size={16} weight="fill" /> {message}</p> : null}
    </section>
  );
}
