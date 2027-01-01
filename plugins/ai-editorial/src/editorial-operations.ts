export type CalendarStatus = "planned" | "researching" | "drafting" | "review" | "completed";
export type CalendarItem = {
  id: string;
  title: string;
  primaryKeyword: string;
  scheduledDate: string;
  status: CalendarStatus;
  notes: string;
  contentId: string;
  updatedAt: string;
};
export type PerformanceRow = {
  path: string;
  clicks?: number;
  impressions?: number;
  ctrPercent?: number;
  averagePosition?: number;
  sessions?: number;
  engagementRate?: number;
  keyEvents?: number;
};
export type PerformanceSnapshot = {
  id: string;
  provider: "gsc" | "ga4";
  periodStart: string;
  periodEnd: string;
  importedAt: string;
  rows: PerformanceRow[];
};

const STATUSES = new Set<CalendarStatus>(["planned", "researching", "drafting", "review", "completed"]);
const SITE_HOSTS = new Set(["www.optikalbahari.com", "optikalbahari.com", "v2.optikalbahari.com"]);

export function parseCalendarItem(value: unknown, now = new Date().toISOString()): CalendarItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Calendar item must be an object.");
  const item = value as Record<string, unknown>;
  const title = typeof item.title === "string" ? item.title.trim().slice(0, 180) : "";
  const primaryKeyword = typeof item.primaryKeyword === "string" ? item.primaryKeyword.trim().slice(0, 120) : "";
  const scheduledDate = typeof item.scheduledDate === "string" ? item.scheduledDate : "";
  const status = typeof item.status === "string" && STATUSES.has(item.status as CalendarStatus) ? item.status as CalendarStatus : "planned";
  if (!title || !primaryKeyword) throw new Error("A title and primary keyword are required.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(scheduledDate) || Number.isNaN(Date.parse(scheduledDate + "T00:00:00Z")) || new Date(scheduledDate + "T00:00:00Z").toISOString().slice(0,10) !== scheduledDate) {
    throw new Error("Scheduled date must use YYYY-MM-DD.");
  }
  return {
    id: typeof item.id === "string" && /^[a-zA-Z0-9_-]{8,80}$/.test(item.id) ? item.id : crypto.randomUUID(),
    title,
    primaryKeyword,
    scheduledDate,
    status,
    notes: typeof item.notes === "string" ? item.notes.trim().slice(0, 2000) : "",
    contentId: typeof item.contentId === "string" ? item.contentId.slice(0, 120) : "",
    updatedAt: now,
  };
}

function numberValue(value: unknown, label: string): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) throw new Error(label + " must be a non-negative number.");
  return parsed;
}

function sitePath(value: unknown): string {
  if (typeof value !== "string" || !value.trim()) throw new Error("Each performance row needs a page URL or path.");
  const raw = value.trim();
  let path = raw;
  if (/^https?:\/\//i.test(raw)) {
    const url = new URL(raw);
    if (!SITE_HOSTS.has(url.hostname.toLowerCase())) throw new Error("Only Optikal Bahari page URLs can be imported.");
    path = url.pathname;
  }
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || path.includes("..")) {
    throw new Error("Performance page paths must be local site paths.");
  }
  return path.split("?")[0].split("#")[0].replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/";
}

export function parsePerformanceCsv(input: string, provider: "gsc" | "ga4"): Record<string, unknown>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < input.length; index++) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') { field += '"'; index++; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"' && field.length === 0) quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\\n") { row.push(field.replace(/\\r$/, "")); if (row.some((value) => value.trim())) rows.push(row); row = []; field = ""; }
    else field += char;
  }
  if (field.length || row.length) { row.push(field.replace(/\\r$/, "")); rows.push(row); }
  if (rows.length < 2) throw new Error("CSV must include a header row and at least one page row.");
  const headers = rows[0].map((value) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ""));
  const column = (...names: string[]) => headers.findIndex((header) => names.includes(header));
  const pageIndex = column("page", "url", "landingpage", "landingpagequerystring", "pagepath", "pagepathandscreenclass", "toppages");
  if (pageIndex < 0) throw new Error("CSV needs a Page, URL, or Landing page column.");
  const get = (values: string[], index: number) => index < 0 ? "" : (values[index] ?? "").trim();
  const numeric = (value: string) => {
    const clean = value.replace(/,/g, "").replace(/%$/, "").trim();
    const number = Number(clean);
    if (!Number.isFinite(number)) throw new Error("CSV contains an invalid numeric metric: " + value);
    return number;
  };
  const output = rows.slice(1).filter((values) => get(values, pageIndex)).map((values) => {
    const page = get(values, pageIndex);
    if (provider === "gsc") {
      const clicksIndex = column("clicks");
      const impressionsIndex = column("impressions");
      const ctrIndex = column("ctr", "clickthroughrate");
      const positionIndex = column("position", "averageposition");
      if (clicksIndex < 0 || impressionsIndex < 0) throw new Error("Search Console CSV needs Clicks and Impressions columns.");
      const ctrText = get(values, ctrIndex);
      return { url:page, clicks:numeric(get(values, clicksIndex)), impressions:numeric(get(values, impressionsIndex)), ctrPercent:ctrText ? numeric(ctrText) : undefined, averagePosition:positionIndex < 0 ? 0 : numeric(get(values, positionIndex)) };
    }
    const sessionsIndex = column("sessions");
    const engagementIndex = column("engagementrate");
    const eventsIndex = column("keyevents", "conversions");
    if (sessionsIndex < 0) throw new Error("GA4 CSV needs a Sessions column.");
    return { url:page, sessions:numeric(get(values, sessionsIndex)), engagementRate:engagementIndex < 0 ? 0 : numeric(get(values, engagementIndex)), keyEvents:eventsIndex < 0 ? 0 : numeric(get(values, eventsIndex)) };
  });
  if (!output.length) throw new Error("CSV does not contain any page rows.");
  return output;
}

export function normalizePerformanceImport(input: unknown, now = new Date().toISOString()): PerformanceSnapshot {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Performance import must be an object.");
  const item = input as Record<string, unknown>;
  const provider = item.provider === "gsc" || item.provider === "ga4" ? item.provider : null;
  const periodStart = typeof item.periodStart === "string" ? item.periodStart : "";
  const periodEnd = typeof item.periodEnd === "string" ? item.periodEnd : "";
  if (!provider) throw new Error("Provider must be gsc or ga4.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(periodStart) || !/^\d{4}-\d{2}-\d{2}$/.test(periodEnd) || periodStart > periodEnd) {
    throw new Error("A valid reporting period is required.");
  }
  if (!Array.isArray(item.rows) || item.rows.length < 1 || item.rows.length > 500) {
    throw new Error("Import between 1 and 500 page rows at a time.");
  }
  const rows = item.rows.map((raw, index) => {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Invalid performance row " + (index + 1) + ".");
    const row = raw as Record<string, unknown>;
    const path = sitePath(row.path ?? row.url ?? row.page ?? row.pagePath);
    if (provider === "gsc") {
      const impressions = numberValue(row.impressions, "Impressions");
      const clicks = numberValue(row.clicks, "Clicks");
      const ctrRaw = row.ctrPercent ?? row.ctr ?? (impressions ? clicks / impressions * 100 : 0);
      let ctrPercent = numberValue(ctrRaw, "CTR");
      if (ctrPercent <= 1 && row.ctrPercent === undefined && row.ctr === undefined) ctrPercent *= 100;
      if (ctrPercent > 100) throw new Error("CTR cannot exceed 100 percent.");
      return { path, clicks, impressions, ctrPercent, averagePosition: numberValue(row.averagePosition ?? row.position ?? 0, "Average position") };
    }
    return {
      path,
      sessions: numberValue(row.sessions ?? row.organicSessions ?? 0, "Sessions"),
      engagementRate: numberValue(row.engagementRate ?? 0, "Engagement rate"),
      keyEvents: numberValue(row.keyEvents ?? row.conversions ?? 0, "Key events"),
    };
  });
  const deduped = new Map<string, PerformanceRow>();
  for (const row of rows) deduped.set(row.path, row);
  return { id: crypto.randomUUID(), provider, periodStart, periodEnd, importedAt: now, rows: [...deduped.values()] };
}

export function scoreClaimEvidence(claim: string, sources: Array<{ url: string; title: string; text: string }>) {
  const tokens = (value: string) => new Set(value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]{3,}/g) ?? []);
  const claimTokens = tokens(claim);
  if (!claimTokens.size) return { claim, coveragePercent: 0, matchedTerms: [], supportingSources: [], verdict: "manual_review_required" as const };
  const evidence = sources.map((source) => {
    const sourceTokens = tokens(source.title + " " + source.text);
    const matchedTerms = [...claimTokens].filter((term) => sourceTokens.has(term));
    return { url: source.url, title: source.title, matchedTerms, coverage: matchedTerms.length / claimTokens.size };
  }).sort((a, b) => b.coverage - a.coverage);
  const best = evidence[0];
  return {
    claim: claim.slice(0, 600),
    coveragePercent: Math.round((best?.coverage ?? 0) * 100),
    matchedTerms: best?.matchedTerms ?? [],
    supportingSources: evidence.filter((entry) => entry.coverage >= 0.2).slice(0, 3).map(({ url, title, matchedTerms }) => ({ url, title, matchedTerms })),
    verdict: "manual_review_required" as const,
  };
}

function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(textOf).join(" ");
  if (value && typeof value === "object") return Object.values(value as Record<string, unknown>).map(textOf).join(" ");
  return "";
}
function countStructuredHeadings(value: unknown): number {
  if (Array.isArray(value)) return value.reduce((total, item) => total + countStructuredHeadings(item), 0);
  if (!value || typeof value !== "object") return 0;
  const record = value as Record<string, unknown>;
  const own = typeof record.style === "string" && /^h[1-6]$/.test(record.style) ? 1 : 0;
  return own + Object.entries(record).filter(([key]) => key !== "style").reduce((total, [, child]) => total + countStructuredHeadings(child), 0);
}

export function buildGeoReadiness(records: any[]) {
  const published = records.filter((record) => String(record?.status ?? "").toLowerCase() === "published");
  const items = published.slice(0, 100).map((record) => {
    const data = record?.data ?? {};
    const title = String(data.title ?? "");
    const body = textOf(data.content);
    const excerpt = String(data.excerpt ?? "");
    const meta = String(data.seo_description ?? "");
    const author = String(data.author_name ?? "");
    const headings = (body.match(/(?:^|\n)\s{0,3}#{1,6}\s+/g) ?? []).length + (body.match(/"style"\s*:\s*"h[1-6]"/g) ?? []).length;
    const faq = /faq|pertanyaan yang sering|frequently asked/i.test(body);
    const references = /https?:\/\//i.test(body);
    const checks = [
      { key: "descriptiveTitle", passed: title.trim().length >= 20, weight: 20, detail: "Use a clear, descriptive page title." },
      { key: "answerReadySummary", passed: (excerpt || meta).trim().length >= 60, weight: 15, detail: "Add a useful summary that answers the page's main question." },
      { key: "structuredSections", passed: headings >= 3, weight: 20, detail: "Organise the content with descriptive section headings." },
      { key: "faqCoverage", passed: faq, weight: 10, detail: "Add concise FAQs where they genuinely help readers." },
      { key: "sourceReferences", passed: references, weight: 15, detail: "Link to reliable primary sources for factual claims." },
      { key: "namedAuthor", passed: Boolean(author.trim()), weight: 10, detail: "Identify a responsible author or editorial reviewer." },
      { key: "substantiveContent", passed: body.trim().split(/\s+/).filter(Boolean).length >= 350, weight: 10, detail: "Provide enough original detail to answer the topic thoroughly." },
    ];
    const score = checks.reduce((total, check) => total + (check.passed ? check.weight : 0), 0);
    return { id: String(record?.id ?? ""), slug: String(record?.slug ?? ""), title: title || String(record?.slug ?? "Untitled"), score, checks, recommendations: checks.filter((check) => !check.passed).map((check) => check.detail) };
  });
  const averageScore = items.length ? Math.round(items.reduce((sum, item) => sum + item.score, 0) / items.length) : 0;
  return { score: averageScore, analysedPages: items.length, note: "This is a content-structure readiness heuristic, not a measurement of visibility or ranking in AI search engines.", topImprovements: items.flatMap((item) => item.recommendations.map((recommendation) => ({ title: item.title, slug: item.slug, recommendation }))).slice(0, 30) };
}

export function buildPerformanceRecommendations(snapshots: PerformanceSnapshot[]) {
  const gsc = snapshots.filter((snapshot) => snapshot.provider === "gsc").sort((a, b) => b.periodEnd.localeCompare(a.periodEnd));
  const ga4 = snapshots.filter((snapshot) => snapshot.provider === "ga4").sort((a, b) => b.periodEnd.localeCompare(a.periodEnd));
  const recommendations: Array<{ path: string; priority: "high" | "medium"; reason: string; action: string }> = [];
  const latest = gsc[0];
  if (latest) {
    for (const row of latest.rows) {
      if ((row.impressions ?? 0) >= 100 && (row.ctrPercent ?? 0) < 2) recommendations.push({ path: row.path, priority: "high", reason: "High impressions with CTR below 2%.", action: "Review the search intent, title and meta description." });
      else if ((row.impressions ?? 0) >= 100 && (row.averagePosition ?? 99) >= 5 && (row.averagePosition ?? 99) <= 20) recommendations.push({ path: row.path, priority: "medium", reason: "The page appears for searches but sits outside the strongest positions.", action: "Improve topical coverage, internal links and source quality." });
    }
    if (gsc[1]) {
      const previous = new Map(gsc[1].rows.map((row) => [row.path, row]));
      for (const row of latest.rows) {
        const old = previous.get(row.path);
        if (old && (old.clicks ?? 0) >= 10 && (row.clicks ?? 0) < (old.clicks ?? 0) * 0.75) recommendations.push({ path: row.path, priority: "high", reason: "Clicks declined by more than 25% between imported periods.", action: "Refresh the page and investigate changes in search intent or competition." });
      }
    }
  }
  if (ga4[0] && ga4[1]) {
    const previous = new Map(ga4[1].rows.map((row) => [row.path, row]));
    for (const row of ga4[0].rows) {
      const old = previous.get(row.path);
      if (old && (old.sessions ?? 0) >= 20 && (row.sessions ?? 0) < (old.sessions ?? 0) * 0.75) recommendations.push({ path: row.path, priority: "medium", reason: "Sessions declined by more than 25% between imported periods.", action: "Review page relevance, engagement and conversion paths." });
    }
  }
  const deduped = new Map<string, typeof recommendations[number]>();
  for (const item of recommendations) {
    const previous = deduped.get(item.path);
    if (!previous) deduped.set(item.path, item);
    else deduped.set(item.path, {
      path:item.path,
      priority:previous.priority==="high"||item.priority==="high"?"high":"medium",
      reason:[...new Set([previous.reason,item.reason])].join(" "),
      action:[...new Set([previous.action,item.action])].join(" ")
    });
  }
  return [...deduped.values()].slice(0, 30);
}
