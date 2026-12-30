#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const option = (name, fallback) => {
  const i = argv.indexOf(name);
  return i < 0 ? fallback : argv[i + 1];
};

const MODE = (option("--mode", process.env.REVIEWS_SYNC_MODE || "delta")).toLowerCase(); // delta | full
const ACTOR = process.env.APIFY_ACTOR_ID || "compass~Google-Maps-Reviews-Scraper";
const PLACE_URL = process.env.GOOGLE_MAPS_PLACE_URL ||
  "https://www.google.com/maps/place/Optikal+Bahari+(Sejak+1978)+Optik+Terdekat+Rekomendasi+Untuk+Anda/@-6.1619969,106.8553111,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f5a43786850d:0x9802c727c074ae8c!8m2!3d-6.1619969!4d106.857886!16s%2Fg%2F1tfljvsj";
const APIFY_TOKEN = process.env.APIFY_TOKEN;
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const CLOUD_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUD_SECRET = process.env.CLOUDINARY_API_SECRET;
const CLOUD_FOLDER = process.env.CLOUDINARY_REVIEWS_FOLDER || "google-reviews";
const DRY_RUN = flag("--dry-run");
const MIRROR_IMAGES = !flag("--no-mirror-images");

const OUT_IMPORT = path.join(ROOT, "migration/stage5-output/reviews-import.json");
const OUT_PUBLIC = path.join(ROOT, "public/api/reviews.json");

function assertSafeName(value, label) {
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(String(value || ""))) {
    throw new Error(`Unsafe ${label}: ${String(value || "")}`);
  }
  return String(value);
}

function isHttpUrl(value) {
  try {
    const u = new URL(String(value || ""));
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, stable(value[k])]));
  }
  return value;
}

async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch { return fallback; }
}

function reviewIdOf(item) {
  return String(item.reviewId || item.id || item.reviewUrl || "").trim();
}

function mapActorToImport(item) {
  const id = reviewIdOf(item);
  const photos = Array.isArray(item.reviewImageUrls) ? item.reviewImageUrls.filter(isHttpUrl) : [];
  return {
    id,
    source: "Google",
    author: String(item.name || item.reviewerName || "Google reviewer"),
    rating: Math.max(0, Math.min(5, Math.trunc(Number(item.stars || item.rating || 0)))),
    text: String(item.text || ""),
    translatedText: String(item.textTranslated || item.translatedText || ""),
    publishedAt: String(item.publishedAtDate || item.publishedAt || ""),
    ownerResponse: String(item.responseFromOwnerText || item.ownerResponse || ""),
    ownerResponseAt: String(item.responseFromOwnerDate || item.ownerResponseAt || ""),
    sourceUrl: isHttpUrl(item.reviewUrl) ? item.reviewUrl : "",
    reviewerUrl: isHttpUrl(item.reviewerUrl) ? item.reviewerUrl : "",
    reviewerPhotoUrl: isHttpUrl(item.reviewerPhotoUrl) ? item.reviewerPhotoUrl : "",
    photos,
    originalLanguage: String(item.originalLanguage || ""),
    translatedLanguage: String(item.translatedLanguage || ""),
    isLocalGuide: Boolean(item.isLocalGuide),
    reviewerNumberOfReviews: Math.max(0, Math.trunc(Number(item.reviewerNumberOfReviews || 0))),
    excludedFromDisplay: false,
  };
}

function mapImportToFrontend(record, totalScore) {
  return {
    name: record.author || "Google reviewer",
    reviewId: record.id,
    reviewerPhotoUrl: record.reviewerPhotoUrl || "",
    text: record.translatedText || record.text || "",
    stars: record.rating || 0,
    publishedAtDate: record.publishedAt || "",
    reviewUrl: record.sourceUrl || "",
    reviewImageUrls: Array.isArray(record.photos) ? record.photos : [],
    responseFromOwnerText: record.ownerResponse || "",
    totalScore,
  };
}

function cloudinarySig(params, secret) {
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  return createHash("sha1").update(toSign + secret).digest("hex");
}

async function mirrorToCloudinary(remoteUrl, publicId) {
  if (!MIRROR_IMAGES) return remoteUrl;
  if (!isHttpUrl(remoteUrl)) return "";
  // Keep already-mirrored Cloudinary URLs stable.
  if (/res\.cloudinary\.com\//i.test(remoteUrl)) return remoteUrl;
  if (!CLOUD_NAME || !CLOUD_KEY || !CLOUD_SECRET) return remoteUrl; // no creds: keep remote
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: CLOUD_FOLDER, overwrite: "true", public_id: publicId, timestamp };
  const signature = cloudinarySig(params, CLOUD_SECRET);
  const body = new FormData();
  body.set("file", remoteUrl);
  body.set("api_key", CLOUD_KEY);
  body.set("timestamp", String(timestamp));
  body.set("folder", CLOUD_FOLDER);
  body.set("public_id", publicId);
  body.set("overwrite", "true");
  body.set("signature", signature);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUD_NAME)}/image/upload`, {
    method: "POST",
    body,
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    console.warn(`[reviews] cloudinary mirror failed (${res.status}) for ${publicId}: ${msg.slice(0, 200)}`);
    return ""; // drop broken/blocked image
  }
  const json = await res.json();
  return String(json.secure_url || json.url || "");
}

function shortHash(value) {
  return createHash("sha1").update(String(value)).digest("hex").slice(0, 12);
}

async function mirrorRecordImages(record, cache) {
  const id = record.id || shortHash(record.sourceUrl || record.author);
  const safeId = id.replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 60) || shortHash(id);
  if (record.reviewerPhotoUrl) {
    const key = `avatar:${record.reviewerPhotoUrl}`;
    if (cache.has(key)) record.reviewerPhotoUrl = cache.get(key);
    else {
      const url = await mirrorToCloudinary(record.reviewerPhotoUrl, `google-reviews-${safeId}-avatar`);
      cache.set(key, url); record.reviewerPhotoUrl = url;
    }
  }
  const photos = [];
  for (let i = 0; i < (record.photos || []).length; i++) {
    const src = record.photos[i];
    const key = `photo:${src}`;
    if (cache.has(key)) { const u = cache.get(key); if (u) photos.push(u); continue; }
    const url = await mirrorToCloudinary(src, `google-reviews-${safeId}-photo-${i + 1}`);
    cache.set(key, url);
    if (url) photos.push(url);
  }
  record.photos = photos;
  return record;
}

async function fetchApifyReviews() {
  if (!APIFY_TOKEN) throw new Error("APIFY_TOKEN is required.");
  const actor = ACTOR.replace("/", "~");
  const input = {
    startUrls: [{ url: PLACE_URL }],
    reviewsSort: "newest",
    personalData: true,
    language: process.env.REVIEWS_LANGUAGE || "en",
  };
  if (MODE === "delta") input.maxReviews = 50;
  if (MODE === "full") input.maxReviews = 9999;

  const url = `https://api.apify.com/v2/acts/${encodeURIComponent(actor)}/run-sync-get-dataset-items?format=json&clean=true&timeout=300`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${APIFY_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(330000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Apify run failed: HTTP ${res.status} ${body.slice(0, 500)}`);
  }
  const items = await res.json();
  if (!Array.isArray(items)) throw new Error("Apify returned non-array dataset.");
  return items.filter((it) => it && (it.reviewId || it.text || it.stars));
}
function mergeRecords(existingRecords, fetchedRecords, mode) {
  const byId = new Map();
  const order = [];
  const upsert = (rec) => {
    const id = rec.id;
    if (!id) return;
    if (!byId.has(id)) order.push(id);
    byId.set(id, rec);
  };

  if (mode === "delta") {
    // Keep existing first to preserve older reviews, then overlay fetched.
    for (const r of existingRecords) upsert(r);
    for (const r of fetchedRecords) upsert(r);
  } else {
    // Full: prefer fetched, but keep any existing not returned (defensive).
    for (const r of fetchedRecords) upsert(r);
    for (const r of existingRecords) if (!byId.has(r.id)) upsert(r);
  }

  // Sort newest first when date available.
  order.sort((a, b) => {
    const da = Date.parse(byId.get(a)?.publishedAt || "") || 0;
    const db = Date.parse(byId.get(b)?.publishedAt || "") || 0;
    return db - da;
  });
  return order.map((id) => byId.get(id));
}

async function main() {
  if (MODE !== "delta" && MODE !== "full") throw new Error("MODE must be delta or full");
  console.log(`[reviews] mode=${MODE} actor=${ACTOR} mirrorImages=${MIRROR_IMAGES} dryRun=${DRY_RUN}`);

  const existingImport = await readJson(OUT_IMPORT, { source: "_data/reviews.json", sourceCount: 0, excludedFromDisplay: 0, records: [] });
  const existingPublic = await readJson(OUT_PUBLIC, []);

  const excludedById = new Map();
  for (const r of (existingImport.records || [])) {
    if (r?.id) excludedById.set(String(r.id), Boolean(r.excludedFromDisplay));
  }
  // Also respect public JSON absence? no - public may be filtered; excluded map is source of truth.

  // Existing image URLs (prefer already-mirrored/stable) by reviewId.
  const existingById = new Map();
  for (const r of (existingImport.records || [])) if (r?.id) existingById.set(String(r.id), r);
  const existingPublicById = new Map();
  for (const r of (Array.isArray(existingPublic) ? existingPublic : [])) if (r?.reviewId) existingPublicById.set(String(r.reviewId), r);

  const fetched = await fetchApifyReviews();
  console.log(`[reviews] fetched ${fetched.length} items from Apify`);

  const fetchedRecords = [];
  let totalScore = 5;
  for (const item of fetched) {
    const rec = mapActorToImport(item);
    if (!rec.id) continue;
    if (excludedById.has(rec.id)) rec.excludedFromDisplay = excludedById.get(rec.id);
    const prev = existingById.get(rec.id);
    // Keep stable/mirrored images if already present.
    if (prev?.reviewerPhotoUrl && /res\.cloudinary\.com\//i.test(prev.reviewerPhotoUrl) && rec.reviewerPhotoUrl && !/res\.cloudinary\.com\//i.test(rec.reviewerPhotoUrl)) {
      rec.reviewerPhotoUrl = prev.reviewerPhotoUrl;
    }
    if (prev?.photos?.length) {
      const prevCloud = prev.photos.filter((u) => /res\.cloudinary\.com\//i.test(String(u)));
      if (prevCloud.length && Array.isArray(rec.photos) && rec.photos.length === prevCloud.length) {
        rec.photos = prevCloud;
      }
    }
    // Preserve translatedText if we had it and fetch didn't provide.
    if (prev?.translatedText && !rec.translatedText) rec.translatedText = prev.translatedText;
    fetchedRecords.push(rec);
    if (item.totalScore != null) totalScore = Number(item.totalScore) || totalScore;
  }

  // If delta, carry forward existing records not in fetch (and keep their data).
  const existingImportRecords = (existingImport.records || []).filter((r) => r && r.id).map((r) => ({
    ...r,
    excludedFromDisplay: excludedById.has(String(r.id)) ? excludedById.get(String(r.id)) : Boolean(r.excludedFromDisplay),
  }));

  const merged = mergeRecords(existingImportRecords, fetchedRecords, MODE);
  console.log(`[reviews] merged ${merged.length} records (existing ${existingImportRecords.length}, fetched ${fetchedRecords.length})`);

  // Mirror images for non-excluded records (and keep cost bounded).
  const cache = new Map();
  let mirrored = 0;
  for (const rec of merged) {
    if (rec.excludedFromDisplay) continue;
    const before = JSON.stringify([rec.reviewerPhotoUrl, rec.photos]);
    await mirrorRecordImages(rec, cache);
    if (JSON.stringify([rec.reviewerPhotoUrl, rec.photos]) !== before) mirrored++;
  }
  console.log(`[reviews] image-mirrored/normalized ${mirrored} records`);

  const excludedCount = merged.filter((r) => r.excludedFromDisplay).length;
  const importOut = {
    source: "apify:compass/Google-Maps-Reviews-Scraper",
    placeUrl: PLACE_URL,
    syncedAt: new Date().toISOString(),
    mode: MODE,
    sourceCount: merged.length,
    excludedFromDisplay: excludedCount,
    records: merged,
  };

  const publicOut = merged
    .filter((r) => !r.excludedFromDisplay)
    .map((r) => mapImportToFrontend(r, totalScore));

  if (DRY_RUN) {
    console.log(JSON.stringify({ mode: MODE, fetched: fetched.length, merged: merged.length, excluded: excludedCount, public: publicOut.length, mirrored }, null, 2));
    return;
  }

  await mkdir(path.dirname(OUT_IMPORT), { recursive: true });
  await mkdir(path.dirname(OUT_PUBLIC), { recursive: true });
  await writeFile(OUT_IMPORT, JSON.stringify(importOut, null, 2) + "\n");
  await writeFile(OUT_PUBLIC, JSON.stringify(publicOut, null, 2) + "\n");
  console.log(`[reviews] wrote ${OUT_IMPORT}`);
  console.log(`[reviews] wrote ${OUT_PUBLIC} (${publicOut.length} published)`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.stack || err.message : String(err));
  process.exitCode = 1;
});
