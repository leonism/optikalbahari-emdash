#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const option = (name, fallback) => { const i = argv.indexOf(name); return i < 0 ? fallback : argv[i + 1]; };
const output = path.resolve(option("--output", "migration/stage5-output/reviews-public.json"));
const targetInput = option("--url", process.env.EMDASH_URL || process.env.PREVIEW_URL || "");

function normalizeTarget(value) {
  if (!value) throw new Error("EMDASH_URL or PREVIEW_URL is required.");
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("Only HTTPS targets are allowed.");
  if (url.username || url.password || url.search || url.hash) throw new Error("Target URL must not contain credentials, query strings, or fragments.");
  return url.origin;
}

function headers() {
  const token = process.env.EMDASH_TOKEN;
  if (!token) throw new Error("EMDASH_TOKEN is required.");
  const h = { Authorization: "Bearer " + token, Accept: "application/json" };
  if (process.env.CF_ACCESS_CLIENT_ID && process.env.CF_ACCESS_CLIENT_SECRET) {
    h["CF-Access-Client-Id"] = process.env.CF_ACCESS_CLIENT_ID;
    h["CF-Access-Client-Secret"] = process.env.CF_ACCESS_CLIENT_SECRET;
  }
  return h;
}

async function api(baseUrl, route) {
  const res = await fetch(baseUrl + route, { headers: headers(), signal: AbortSignal.timeout(20000) });
  const raw = await res.text();
  let json; try { json = JSON.parse(raw); } catch { json = { raw: raw.slice(0, 500) }; }
  if (!res.ok || json.success === false) throw new Error(`GET ${route}: HTTP ${res.status} ${JSON.stringify(json).slice(0, 500)}`);
  return json.data ?? json;
}

async function listPublished(baseUrl) {
  const items = [];
  for (let page = 1; page <= 50; page++) {
    const result = await api(baseUrl, `/_emdash/api/content/reviews?limit=100&page=${page}&status=published`);
    const batch = result.items || result.entries || result.content || [];
    items.push(...batch);
    const total = Number(result.total ?? result.totalCount ?? items.length);
    if (!batch.length || items.length >= total) break;
  }
  return items;
}

async function main() {
  const baseUrl = normalizeTarget(targetInput);
  const existing = await readJsonSafe(output);
  const existingTotal = Array.isArray(existing) && existing[0]?.totalScore ? Number(existing[0].totalScore) : 5;
  const items = await listPublished(baseUrl);
  const publishedIds = new Set();
  const reviews = items.map((item) => {
    const d = item.data || {};
    const reviewId = d.source_review_id || item.slug || item.id;
    publishedIds.add(String(reviewId));
    return {
      name: d.reviewer_name || "Google reviewer",
      reviewId,
      reviewerPhotoUrl: d.reviewer_photo_url || "",
      text: d.review_text || "",
      stars: Number(d.rating || 0),
      publishedAtDate: d.published_at_source || "",
      reviewUrl: d.review_url || "",
      reviewImageUrls: Array.isArray(d.review_photos) ? d.review_photos : [],
      responseFromOwnerText: d.owner_response || "",
      totalScore: existingTotal,
    };
  }).sort((a, b) => (Date.parse(b.publishedAtDate) || 0) - (Date.parse(a.publishedAtDate) || 0));

  const avg = reviews.length ? (reviews.reduce((s, r) => s + (Number(r.stars) || 0), 0) / reviews.length) : existingTotal;
  const totalScore = Number(avg.toFixed(1));
  for (const r of reviews) r.totalScore = totalScore;

  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(reviews, null, 2) + "\n");

  // Keep import JSON exclusion flags in sync with EmDash publish state.
  const importPath = path.resolve(option("--import", "migration/stage5-output/reviews-import.json"));
  const importJson = await readJsonSafe(importPath);
  if (importJson && Array.isArray(importJson.records)) {
    for (const rec of importJson.records) {
      if (!rec?.id) continue;
      rec.excludedFromDisplay = !publishedIds.has(String(rec.id));
    }
    importJson.excludedFromDisplay = importJson.records.filter((r) => r.excludedFromDisplay).length;
    importJson.exportedAt = new Date().toISOString();
    await writeFile(importPath, JSON.stringify(importJson, null, 2) + "\n");
  }

  console.log(JSON.stringify({ exported: reviews.length, totalScore, output: path.relative(ROOT, output) }, null, 2));
}

async function readJsonSafe(file) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch { return null; }
}

main().catch((err) => { console.error(err instanceof Error ? err.stack || err.message : String(err)); process.exitCode = 1; });
