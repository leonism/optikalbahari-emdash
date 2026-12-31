import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";

export interface ReviewsAdminOptions {
  githubOwner?: string;
  githubRepo?: string;
  githubWorkflow?: string;
  apifyActorId?: string;
}

const PLUGIN_ID = "reviews-admin";
const PLUGIN_VERSION = "1.0.0";
const ADMIN_ENTRY = "@optikalbahari/reviews-admin/admin";

export function reviewsAdmin(options: ReviewsAdminOptions = {}): PluginDescriptor<ReviewsAdminOptions> {
  return {
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    format: "native",
    entrypoint: "@optikalbahari/reviews-admin",
    adminEntry: ADMIN_ENTRY,
    options: {
      githubOwner: options.githubOwner ?? "leonism",
      githubRepo: options.githubRepo ?? "optikalbahari-emdash",
      githubWorkflow: options.githubWorkflow ?? "reviews-sync.yml",
      apifyActorId: options.apifyActorId ?? "compass~Google-Maps-Reviews-Scraper",
    },
  };
}

export function createPlugin(options: ReviewsAdminOptions = {}) {
  const resolved = {
    githubOwner: options.githubOwner ?? "leonism",
    githubRepo: options.githubRepo ?? "optikalbahari-emdash",
    githubWorkflow: options.githubWorkflow ?? "reviews-sync.yml",
    apifyActorId: options.apifyActorId ?? "compass~Google-Maps-Reviews-Scraper",
  };
  return definePlugin({
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    capabilities: ["content:read", "content:write", "content:publish", "network:request"],
    allowedHosts: ["api.github.com", "api.apify.com"],
    admin: {
      entry: ADMIN_ENTRY,
      pages: [
        {
          path: "/reviews",
          label: "Google Reviews",
          icon: "star",
          group: "Content Ops",
        },
      ],
    },
    routes: {
      status: {
        methods: ["GET"],
        handler: async (ctx) => {
          try {
            const owner = resolved.githubOwner;
            const repo = resolved.githubRepo;
            const workflow = resolved.githubWorkflow;
            const actorId = resolved.apifyActorId;
            const githubToken = await getEnv("GITHUB_ACTIONS_TOKEN");
            const apifyToken = await getEnv("APIFY_TOKEN");

            const result: any = {
              config: { owner, repo, workflow, actorId },
              hasGithubToken: Boolean(githubToken),
              hasApifyToken: Boolean(apifyToken),
              schedule: { cron: "0 6 1,15 * *", label: "1st and 15th of month, 06:00 UTC" },
            };

            const all = await listAllReviews(ctx);
            result.reviews = summarizeReviews(all);

            if (githubToken) {
              result.github = await fetchGithub(owner, repo, workflow, githubToken, ctx).catch((e: any) => ({ error: String(e?.message || e) }));
            }
            if (apifyToken) {
              result.apify = await fetchApify(actorId, apifyToken, ctx).catch((e: any) => ({ error: String(e?.message || e) }));
            }

            result.reconciliation = buildReconciliation(result.reviews, result.apify);
            return result;
          } catch (error) {
            ctx.log?.error?.({ err: error }, "reviews-admin status failed");
            return { error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
      dispatch: {
        methods: ["POST"],
        request: { body: "json" },
        handler: async (ctx) => {
          try {
            const token = await getEnv("GITHUB_ACTIONS_TOKEN");
            if (!token) return { ok: false, error: "GITHUB_ACTIONS_TOKEN is not configured." };
            const body = (ctx.input && typeof ctx.input === "object") ? (ctx.input as any) : {};
            const mode = body.mode === "full" ? "full" : "delta";
            if (mode === "full" && body.confirm !== true) {
              return { ok: false, error: "Full sync requires confirm=true." };
            }
            const owner = resolved.githubOwner;
            const repo = resolved.githubRepo;
            const workflow = resolved.githubWorkflow;
            const res = await ctx.http.fetch(`https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflow}/dispatches`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github+json",
                "Content-Type": "application/json",
                "X-GitHub-Api-Version": "2022-11-28",
                "User-Agent": "optikalbahari-reviews-admin",
              },
              body: JSON.stringify({ ref: "main", inputs: { mode } }),
            });
            if (res.status !== 204) {
              const text = await res.text();
              return { ok: false, error: `GitHub dispatch failed (${res.status}): ${text.slice(0, 300)}` };
            }
            return { ok: true, mode };
          } catch (error) {
            ctx.log?.error?.({ err: error }, "reviews-admin dispatch failed");
            return { ok: false, error: error instanceof Error ? error.message : String(error) };
          }
        },
      },
    },
  });
}

async function getEnv(name: string): Promise<string | undefined> {
  const p = typeof process !== "undefined" ? (process.env as Record<string, string | undefined>) : undefined;
  const v = p?.[name];
  if (v) return v;
  try {
    const mod = await import("cloudflare:workers");
    const e = (mod as any).env as Record<string, unknown> | undefined;
    const ev = e?.[name];
    return typeof ev === "string" && ev ? ev : undefined;
  } catch {
    return undefined;
  }
}

async function listAllReviews(ctx: any) {
  const items: any[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 20; i++) {
    const page = await ctx.content.list("reviews", { limit: 100, cursor });
    items.push(...(page.items || []));
    if (!page.hasMore || !page.cursor) break;
    cursor = page.cursor;
  }
  return items;
}

function summarizeReviews(items: any[]) {
  const byStatus: Record<string, number> = {};
  let withCloudinary = 0;
  let withGooglePhoto = 0;
  let missingPhoto = 0;
  let fiveStar = 0;
  const ids = new Set<string>();
  for (const item of items) {
    const status = String(item.status || "unknown");
    byStatus[status] = (byStatus[status] || 0) + 1;
    const d = item.data || {};
    const rating = Number(d.rating || 0);
    if (rating === 5) fiveStar++;
    const photo = String(d.reviewer_photo_url || "");
    if (photo.includes("res.cloudinary.com")) withCloudinary++;
    else if (photo) withGooglePhoto++;
    else missingPhoto++;
    const sid = String(d.source_review_id || "");
    if (sid) ids.add(sid);
  }
  return { total: items.length, byStatus, fiveStar, withCloudinary, withGooglePhoto, missingPhoto, uniqueSourceIds: ids.size };
}

async function fetchGithub(owner: string, repo: string, workflow: string, token: string, ctx: any) {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "optikalbahari-reviews-admin",
  };
  const runsRes = await ctx.http.fetch(`https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflow}/runs?per_page=1`, { headers });
  if (!runsRes.ok) return { error: `GitHub runs ${runsRes.status}` };
  const runs = await runsRes.json() as any;
  const last = runs.workflow_runs?.[0];
  return {
    lastRun: last ? {
      id: last.id,
      status: last.status,
      conclusion: last.conclusion,
      event: last.event,
      createdAt: last.created_at,
      updatedAt: last.updated_at,
      htmlUrl: last.html_url,
      displayTitle: last.display_title,
    } : null,
  };
}

async function fetchApify(actorId: string, token: string, ctx: any) {
  const h = { Authorization: `Bearer ${token}`, Accept: "application/json" };
  const [userRes, limitsRes, monthlyRes, runsRes] = await Promise.all([
    ctx.http.fetch("https://api.apify.com/v2/users/me", { headers: h }),
    ctx.http.fetch("https://api.apify.com/v2/users/me/limits", { headers: h }),
    ctx.http.fetch("https://api.apify.com/v2/users/me/usage/monthly", { headers: h }),
    ctx.http.fetch(`https://api.apify.com/v2/acts/${encodeURIComponent(actorId)}/runs?desc=true&limit=10`, { headers: h }),
  ]);
  const out: any = {};
  if (userRes.ok) {
    const j = await userRes.json() as any;
    out.user = { username: j?.data?.username, plan: j?.data?.plan?.id || j?.data?.plan };
  }
  if (limitsRes.ok) {
    const j = await limitsRes.json() as any;
    const d = j?.data?.limits || j?.data || {};
    out.limits = {
      maxMonthlyUsageUsd: d.maxMonthlyUsageUsd ?? d.dataRetentionDays?.maxMonthlyUsageUsd,
      monthlyUsageUsd: d.monthlyUsageUsd,
    };
    if (typeof out.limits.maxMonthlyUsageUsd === "number" && typeof out.limits.monthlyUsageUsd === "number") {
      out.limits.remainingUsd = Math.max(0, out.limits.maxMonthlyUsageUsd - out.limits.monthlyUsageUsd);
    }
  }
  if (monthlyRes.ok) {
    const j = await monthlyRes.json() as any;
    const d = j?.data || {};
    out.monthlyUsage = {
      startAt: d.startAt,
      endAt: d.endAt,
      totalUsageUsd: d.totalUsageUsd ?? d.totalUsageCreditsUsdAfterVolumeDiscount,
      totalUsageUsdBeforeDiscount: d.totalUsageCreditsUsdBeforeVolumeDiscount,
    };
  }
  if (runsRes.ok) {
    const j = await runsRes.json() as any;
    const items = (j?.data?.items || []).filter((r: any) => r?.status === "SUCCEEDED");
    out.recentRuns = items.slice(0, 5).map((r: any) => ({
      id: r.id,
      startedAt: r.startedAt,
      finishedAt: r.finishedAt,
      status: r.status,
      usageTotalUsd: r.usageTotalUsd ?? r.stats?.computeUnits ? undefined : undefined,
      defaultDatasetId: r.defaultDatasetId,
      buildNumber: r.buildNumber,
    }));
    // Compute average cost per review from recent successful runs by fetching dataset item counts.
    // Avoid extra requests; use usageTotalUsd and stats if present.
    const costs = items.map((r: any) => Number(r.usageTotalUsd)).filter((n: number) => Number.isFinite(n) && n > 0);
    out.avgRunCostUsd = costs.length ? costs.reduce((a: number,b:number)=>a+b,0)/costs.length : null;
  }
  return out;
}

function buildReconciliation(reviews: any, apify: any) {
  const total = reviews?.total ?? 0;
  const unique = reviews?.uniqueSourceIds ?? 0;
  const likely = [];
  if (total !== unique) likely.push("Duplicate or missing source_review_id values in EmDash.");
  likely.push("Google shows 521 total; Apify/source may return a different visible set than Google UI count.");
  likely.push("Full sync imports all fetched IDs and reports missing IDs; run full sync to reconcile source-vs-DB gaps.");
  return {
    googleReportedCount: 521,
    emdashTotal: total,
    emdashUniqueSourceIds: unique,
    gapVsGoogle: 521 - total,
    likelyCauses: likely,
    estimatedDeltaCostUsd: typeof apify?.avgRunCostUsd === "number" ? apify.avgRunCostUsd : null,
    estimatedFullCostUsd: typeof apify?.avgRunCostUsd === "number" ? apify.avgRunCostUsd : null,
    note: "Estimate uses average recent successful run cost (run-level). Actual cost depends on Apify actor pricing and review volume.",
  };
}
