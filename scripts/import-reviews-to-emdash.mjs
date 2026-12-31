#!/usr/bin/env node
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const option = (name, fallback) => {
  const index = argv.indexOf(name);
  return index < 0 ? fallback : argv[index + 1];
};
const apply = flag("--apply");
const confirm = flag("--confirm-staging");
const reconcileMissing = flag("--reconcile-missing");
const outputDir = path.resolve(option("--output", "migration/stage5-output"));
const targetInput = option("--url", process.env.EMDASH_URL || process.env.PREVIEW_URL || "");
const inputPath = path.join(outputDir, "reviews-import.json");
const schemaPath = path.join(ROOT, "migration/reviews-collection-schema.json");

function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isHttpUrl(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value).sort().map((key) => [key, stable(value[key])]),
    );
  }
  return value;
}

function sameJson(left, right) {
  return JSON.stringify(stable(left)) === JSON.stringify(stable(right));
}

function unwrap(value) {
  return value?.item ?? value?.entry ?? value;
}

function normalizeTarget(value) {
  const raw = String(value || "").trim();
  if (!raw) throw new Error("EMDASH_URL or PREVIEW_URL is required for --apply.");
  const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : `https://${raw}`;
  let url;
  try {
    url = new URL(withScheme);
  } catch {
    throw new Error("Invalid EMDASH_URL. Expected https://v2.optikalbahari.com");
  }
  const host = url.hostname.toLowerCase();
  const local = host === "localhost" || host === "127.0.0.1";
  if (!local && url.protocol === "http:") url.protocol = "https:";
  if (url.protocol !== "https:" && !(local && url.protocol === "http:")) {
    throw new Error("Only HTTPS staging targets are allowed. Expected https://v2.optikalbahari.com");
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error("Target URL must not contain credentials, query strings, or fragments.");
  }
  const allowed =
    local ||
    host === "v2.optikalbahari.com" ||
    /^(?:[a-z0-9-]+-)?optikalbahari-emdash\.gerryleonugroho\.workers\.dev$/.test(host);
  if (!allowed) {
    throw new Error("Only Optikal Bahari EmDash hosts are allowed (v2.optikalbahari.com or *-optikalbahari-emdash.gerryleonugroho.workers.dev).");
  }
  return url.origin;
}

function makeRecords(importFile) {
  assert.ok(Array.isArray(importFile.records), "reviews-import.json must contain a records array.");
  const sourceCount = Number(importFile.sourceCount || importFile.records.length || 0);
  assert.ok(sourceCount > 0, "reviews-import.json must declare sourceCount.");
  assert.equal(importFile.records.length, sourceCount, "reviews-import.json records length must match sourceCount.");

  const ids = new Set();
  const slugs = new Set();
  const records = importFile.records.map((review, index) => {
    const id = String(review.id || "review-" + (index + 1));
    if (ids.has(id)) throw new Error("Duplicate source review ID: " + id);
    ids.add(id);

    const suffix = slugify(id).slice(0, 48) || String(index + 1);
    const slug = "google-review-" + suffix;
    if (slugs.has(slug)) throw new Error("Duplicate generated review slug: " + slug);
    slugs.add(slug);

    const legacyPath = "/_reviews/" + encodeURIComponent(id);
    const reviewerName = String(review.author || "Google reviewer");
    const rating = Math.max(0, Math.min(5, Math.trunc(Number(review.rating || 0))));
    const data = {
      title: `${rating}★ ${reviewerName}`,
      reviewer_name: reviewerName,
      review_text: String(review.translatedText || review.text || ""),
      rating,
      published_at_source: String(review.publishedAt || ""),
      owner_response: String(review.ownerResponse || ""),
      owner_response_at: String(review.ownerResponseAt || ""),
      source: String(review.source || "Google"),
      source_review_id: id,
      review_photos: Array.isArray(review.photos) ? review.photos.filter(isHttpUrl) : [],
      original_language: String(review.originalLanguage || ""),
      translated_language: String(review.translatedLanguage || ""),
      reviewer_is_local_guide: Boolean(review.isLocalGuide),
      reviewer_review_count: Math.max(0, Math.trunc(Number(review.reviewerNumberOfReviews || 0))),
      legacy_path: legacyPath,
      excluded_from_display: Boolean(review.excludedFromDisplay),
    };

    if (isHttpUrl(review.sourceUrl)) data.review_url = review.sourceUrl;
    if (isHttpUrl(review.reviewerUrl)) data.reviewer_url = review.reviewerUrl;
    if (isHttpUrl(review.reviewerPhotoUrl)) data.reviewer_photo_url = review.reviewerPhotoUrl;

    if (data.rating < 0 || data.rating > 5) {
      throw new Error("Invalid rating for source review " + id + ": " + data.rating);
    }

    return {
      sourceIndex: index,
      sourceId: id,
      slug,
      legacyPath,
      excludedFromDisplay: data.excluded_from_display,
      photoCount: data.review_photos.length + (data.reviewer_photo_url ? 1 : 0),
      data,
    };
  });

  return records;
}

function buildHeaders() {
  const token = process.env.EMDASH_TOKEN;
  if (!token) throw new Error("EMDASH_TOKEN is required for staging import.");
  const headers = {
    Authorization: "Bearer " + token,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  if (process.env.CF_ACCESS_CLIENT_ID && process.env.CF_ACCESS_CLIENT_SECRET) {
    headers["CF-Access-Client-Id"] = process.env.CF_ACCESS_CLIENT_ID;
    headers["CF-Access-Client-Secret"] = process.env.CF_ACCESS_CLIENT_SECRET;
  }

  for (const line of String(process.env.EMDASH_HEADERS || "").split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator > 0) {
      headers[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    }
  }

  return headers;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isCloudflare1102(response, json, raw) {
  return response.status === 503 && (
    json?.error_code === 1102 ||
    json?.error_name === "worker_exceeded_resources" ||
    /worker_exceeded_resources|error 1102|worker exceeded resource limits/i.test(String(raw || ""))
  );
}

async function api(baseUrl, method, route, body, allow404 = false) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(baseUrl + route, {
        method,
        headers: buildHeaders(),
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        signal: AbortSignal.timeout(20000),
      });
      const raw = await response.text();
      let json;
      try {
        json = JSON.parse(raw);
      } catch {
        json = { raw: raw.slice(0, 1000) };
      }

      if (allow404 && response.status === 404) return null;
      if ((!response.ok || json.success === false) && isCloudflare1102(response, json, raw)) {
        const err = new Error(
          method + " " + route + ": HTTP 503 Cloudflare 1102 worker_exceeded_resources (not retryable). " +
          "Do not retry the same request blindly. Reduce publish workload / split server-side work, then rerun import; it is idempotent and resumes. " +
          JSON.stringify(json).slice(0, 500),
        );
        err.code = "CLOUDFLARE_1102";
        err.retryable = false;
        throw err;
      }
      const retryable = response.status === 429 || response.status >= 500;
      if ((!response.ok || json.success === false) && retryable && attempt < 5) {
        await sleep(Math.min(1000 * attempt * attempt, 8000));
        continue;
      }
      if (!response.ok || json.success === false) {
        throw new Error(
          method + " " + route + ": HTTP " + response.status + " " + JSON.stringify(json).slice(0, 700),
        );
      }
      if (method !== "GET") await sleep(150);
      return json.data ?? json;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      const notRetryable = error?.code === "CLOUDFLARE_1102" || error?.retryable === false || /Cloudflare 1102|worker_exceeded_resources/i.test(msg);
      const retryable = !notRetryable && error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError" || /fetch failed|ECONNRESET|ETIMEDOUT|HTTP 5/i.test(msg));
      if (retryable && attempt < 5) {
        await sleep(Math.min(1000 * attempt * attempt, 8000));
        continue;
      }
      throw error;
    }
  }
}

async function ensureReviewsCollection(baseUrl, schema) {
  let collection = await api(
    baseUrl,
    "GET",
    "/_emdash/api/schema/collections/reviews?includeFields=true",
    undefined,
    true,
  );
  collection = unwrap(collection);

  if (!collection) {
    await api(baseUrl, "POST", "/_emdash/api/schema/collections", {
      slug: schema.slug,
      label: schema.label,
      labelSingular: schema.labelSingular,
      description: schema.description,
      hidden: schema.hidden === true,
      routable: false,
      supports: schema.supports,
    });
    collection = unwrap(
      await api(baseUrl, "GET", "/_emdash/api/schema/collections/reviews?includeFields=true"),
    );
  }

  if (!collection) throw new Error("Could not create or read the reviews collection.");
  const wantHidden = schema.hidden === true;
  const wantRoutable = schema.routable === true;
  if (Boolean(collection.hidden) !== wantHidden || Boolean(collection.routable) !== wantRoutable) {
    await api(baseUrl, "PUT", "/_emdash/api/schema/collections/reviews", {
      hidden: wantHidden,
      routable: wantRoutable,
    });
    collection = unwrap(
      await api(baseUrl, "GET", "/_emdash/api/schema/collections/reviews?includeFields=true"),
    );
  }

  const existingFields = new Map((collection.fields || []).map((field) => [field.slug, field]));
  for (const field of schema.fields) {
    const existing = existingFields.get(field.slug);
    if (existing && existing.type !== field.type) {
      throw new Error(
        "Reviews field type mismatch for " + field.slug + ": expected " + field.type + ", found " + existing.type,
      );
    }
    if (!existing) {
      await api(baseUrl, "POST", "/_emdash/api/schema/collections/reviews/fields", field);
    }
  }

  return { collection: schema.slug, fieldCount: schema.fields.length };
}

async function listAllReviews(baseUrl) {
  const items = [];
  for (let page = 1; page <= 20; page++) {
    const result = await api(
      baseUrl,
      "GET",
      "/_emdash/api/content/reviews?limit=100&page=" + page + "&status=all",
    );
    const batch = result.items || result.entries || result.content || [];
    items.push(...batch);
    const total = Number(result.total ?? result.totalCount ?? items.length);
    if (!batch.length || items.length >= total) break;
  }
  return items;
}

async function getReview(baseUrl, id) {
  for (let attempt = 1; ; attempt++) {
    try {
      const envelope = await api(
        baseUrl,
        "GET",
        "/_emdash/api/content/reviews/" + encodeURIComponent(id),
      );
      const item = unwrap(envelope);
      return envelope?._rev ? { ...item, _rev: envelope._rev } : item;
    } catch (error) {
      const retryable =
        error instanceof Error &&
        (error.name === "TimeoutError" ||
          error.name === "AbortError" ||
          /fetch failed|ECONNRESET|ETIMEDOUT/i.test(error.message));
      if (!retryable || attempt >= 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}

async function resolveSlugConflict(baseUrl, err, currentId) {
  const msg = err instanceof Error ? err.message : String(err);
  const m = msg.match(/id:\s*([A-Z0-9]+)\)?/);
  const otherId = m?.[1];
  if (!otherId || otherId === currentId) throw err;
  const other = await getReview(baseUrl, otherId);
  if (!other?.id) throw err;
  const revision = other._rev ?? other.rev ?? other.revision ?? other.revisionId ?? other.revision_id ?? other.draftRevisionId ?? other.liveRevisionId;
  if (revision === undefined || revision === null || revision === "") throw err;
  const status = String(other.status || "");
  if (status === "published" || status === "published-with-changes") {
    await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(otherId) + "/unpublish", {});
  }
  const body = { data: other.data || {}, slug: `dup-${String(otherId).toLowerCase()}`, _rev: String(revision) };
  if (typeof other.version === "number") body.version = other.version;
  await api(baseUrl, "PUT", "/_emdash/api/content/reviews/" + encodeURIComponent(otherId), body);
}

async function publishReview(baseUrl, id, context = {}) {
  const label = [
    context.sourceId ? "sourceId=" + context.sourceId : null,
    context.slug ? "slug=" + context.slug : null,
    "emdashId=" + id,
  ].filter(Boolean).join(" ");
  try {
    await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(id) + "/publish", {});
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/SLUG_CONFLICT/.test(msg) && err?.code !== "CLOUDFLARE_1102") {
      await resolveSlugConflict(baseUrl, err, id);
      try {
        await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(id) + "/publish", {});
        return;
      } catch (retryErr) {
        const m = retryErr instanceof Error ? retryErr.message : String(retryErr);
        const e = new Error("Publish failed after slug-conflict recovery (" + label + "): " + m);
        if (retryErr?.code) e.code = retryErr.code;
        throw e;
      }
    }
    const e = new Error("Publish failed (" + label + "): " + msg);
    if (err?.code) e.code = err.code;
    if (err?.retryable === false) e.retryable = false;
    throw e;
  }
}

async function writeReview(baseUrl, record, existing, counts) {
  let item;
  let isNew = false;
  let changed = false;
  if (existing?.id) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const current = await getReview(baseUrl, existing.id);
      const revision =
        current?._rev ??
        current?.rev ??
        current?.revision ??
        current?.revisionId ??
        current?.revision_id ??
        current?.draftRevisionId ??
        current?.liveRevisionId;
      if (revision === undefined || revision === null || revision === "") {
        const keys = current && typeof current === "object" ? Object.keys(current).slice(0, 20).join(",") : typeof current;
        throw new Error("Existing review has no revision token: " + record.legacyPath + " (keys: " + keys + ")");
      }

      if (!sameJson(current.data || {}, record.data) || current.slug !== record.slug) {
        const body = { data: record.data, slug: record.slug, _rev: String(revision) };
        if (typeof current.version === "number") body.version = current.version;
        try {
          const updated = await api(
            baseUrl,
            "PUT",
            "/_emdash/api/content/reviews/" + encodeURIComponent(existing.id),
            body,
          );
          item = unwrap(updated);
          counts.updated++;
          changed = true;
          break;
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (attempt === 0 && /revision|conflict|409|stale/i.test(msg)) continue;
          throw err;
        }
      } else {
        item = current;
        counts.skipped++;
        break;
      }
    }
  } else {
    const created = await api(baseUrl, "POST", "/_emdash/api/content/reviews", {
      data: record.data,
      slug: record.slug,
      status: "draft",
    });
    item = unwrap(created);
    counts.created++;
    isNew = true;
    changed = true;
  }

  const id = item?.id || existing?.id;
  if (!id) throw new Error("EmDash did not return a content ID for " + record.legacyPath);
  const latest = await getReview(baseUrl, id);
  const status = String(latest?.status || item?.status || "draft");

  if (record.excludedFromDisplay) {
    if (status === "published" || status === "published-with-changes") {
      await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(id) + "/unpublish", {});
      counts.unpublished++;
    }
    counts.excluded++;
  } else if (isNew) {
    await publishReview(baseUrl, id, { sourceId: record.sourceId, slug: record.slug });
    counts.published++;
  } else if ((status === "published" || status === "published-with-changes") && changed) {
    await publishReview(baseUrl, id, { sourceId: record.sourceId, slug: record.slug });
    counts.published++;
  } else if (status === "published" || status === "published-with-changes") {
    counts.published++;
  }
  // Existing unpublished/draft reviews stay unpublished (admin curation wins).

  return { id, slug: record.slug, legacyPath: record.legacyPath, excludedFromDisplay: record.excludedFromDisplay, statusBefore: status, isNew };
}

async function listAllCollection(baseUrl, collection) {
  const items = [];
  for (let page = 1; page <= 20; page++) {
    const result = await api(
      baseUrl,
      "GET",
      "/_emdash/api/content/" + collection + "?limit=100&page=" + page + "&status=all",
    );
    const batch = result.items || result.entries || result.content || [];
    items.push(...batch);
    const total = Number(result.total ?? result.totalCount ?? items.length);
    if (!batch.length || items.length >= total) break;
  }
  return items;
}

async function ensureOptikalBahariByline(baseUrl) {
  const items = [];
  let cursor;
  for (let page = 0; page < 20; page++) {
    const route = "/_emdash/api/admin/bylines?limit=100" + (cursor ? "&cursor=" + encodeURIComponent(cursor) : "");
    const result = await api(baseUrl, "GET", route);
    items.push(...(result.items || []));
    cursor = result.nextCursor;
    if (!cursor) break;
  }

  let byline = items.find((item) => item.slug === "optikal-bahari");
  if (!byline) {
    byline = unwrap(
      await api(baseUrl, "POST", "/_emdash/api/admin/bylines", {
        slug: "optikal-bahari",
        displayName: "Optikal Bahari",
        isGuest: true,
      }),
    );
  }
  if (!byline?.id) throw new Error("Could not find or create the Optikal Bahari guest byline.");
  return byline;
}

async function assignBylineCredits(baseUrl) {
  const byline = await ensureOptikalBahariByline(baseUrl);
  const counts = { total: 0, assigned: 0, alreadyAssigned: 0 };
  for (const collection of ["pages", "posts"]) {
    const items = await listAllCollection(baseUrl, collection);
    for (const item of items) {
      if (!item?.id) throw new Error("Content list returned an item without an ID in " + collection);
      const current = unwrap(
        await api(baseUrl, "GET", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(item.id)),
      );
      const currentBylines = Array.isArray(current?.bylines) ? current.bylines : [];
      counts.total++;
      if (currentBylines.some((credit) => credit.bylineId === byline.id)) {
        counts.alreadyAssigned++;
        continue;
      }
      const nextBylines = [...currentBylines, { bylineId: byline.id }];
      await api(
        baseUrl,
        "PUT",
        "/_emdash/api/content/" + collection + "/" + encodeURIComponent(item.id),
        { bylines: nextBylines, expected: { bylines: currentBylines } },
      );
      counts.assigned++;
    }
  }

  if (counts.total !== 97) {
    console.warn("Warning: expected 97 imported pages/posts for byline assignment, found " + counts.total);
  }
  return { bylineId: byline.id, bylineSlug: byline.slug, ...counts, expectedTotal: 97 };
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const importFile = JSON.parse(await readFile(inputPath, "utf8"));
  const schema = JSON.parse(await readFile(schemaPath, "utf8"));
  const records = makeRecords(importFile);

  assert.equal(schema.slug, "reviews");
  assert.equal(schema.hidden, false);
  assert.equal(schema.routable, false);
  assert.ok(schema.fields.some((field) => field.slug === "excluded_from_display" && field.type === "boolean"));

  const excludedCount = records.filter((record) => record.excludedFromDisplay).length;
  const photoCount = records.reduce((sum, record) => sum + record.photoCount, 0);
  const plan = {
    generatedAt: new Date().toISOString(),
    mode: apply ? "apply" : "dry-run",
    sourceCount: Number(importFile.sourceCount),
    plannedCount: records.length,
    excludedFromDisplay: excludedCount,
    photoReferences: photoCount,
    collection: schema.slug,
    targetUrl: apply ? normalizeTarget(targetInput) : null,
    records: records.map(({ sourceIndex, sourceId, slug, legacyPath, excludedFromDisplay, photoCount: photos }) => ({
      sourceIndex,
      sourceId,
      slug,
      legacyPath,
      excludedFromDisplay,
      photoCount: photos,
    })),
  };

  await writeFile(path.join(outputDir, "reviews-import-plan.json"), JSON.stringify(plan, null, 2) + "\n");

  if (!apply) {
    const report = {
      ...plan,
      mode: "dry-run",
      created: 0,
      updated: 0,
      skipped: 0,
      published: 0,
      unpublished: 0,
      failed: 0,
      status: "ready",
    };
    await writeFile(path.join(outputDir, "reviews-import-report.json"), JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify({ mode: report.mode, planned: report.plannedCount, excluded: excludedCount, photoReferences: photoCount, status: report.status }, null, 2));
    return;
  }

  if (!confirm) throw new Error("Remote review writes require --apply --confirm-staging.");
  const baseUrl = normalizeTarget(targetInput);
  buildHeaders();

  const schemaResult = await ensureReviewsCollection(baseUrl, schema);
  const existingItems = await listAllReviews(baseUrl);
  const byLegacyPath = new Map();
  const bySourceId = new Map();
  const bySlug = new Map();
  const duplicatePaths = new Set();
  const duplicateSourceIdItems = [];

  const bySourceIdAll = new Map();
  for (const item of existingItems) {
    const legacyPath = item.data?.legacy_path || item.legacy_path;
    const sourceId = String(item.data?.source_review_id || "");
    const slug = String(item.slug || "");
    if (legacyPath) {
      if (byLegacyPath.has(legacyPath)) duplicatePaths.add(legacyPath);
      else byLegacyPath.set(legacyPath, item);
    }
    if (sourceId) {
      if (!bySourceIdAll.has(sourceId)) bySourceIdAll.set(sourceId, []);
      bySourceIdAll.get(sourceId).push(item);
    }
    if (slug && !bySlug.has(slug)) bySlug.set(slug, item);
  }
  if (duplicatePaths.size) {
    throw new Error("Duplicate existing review legacy_path values: " + [...duplicatePaths].slice(0, 5).join(", "));
  }
  for (const [sourceId, items] of bySourceIdAll) {
    const canonical = items.find((i) => (i.data?.legacy_path || i.legacy_path)) || items.find((i) => String(i.status) === "published") || items[0];
    bySourceId.set(sourceId, canonical);
    for (const item of items) if (item.id !== canonical.id) duplicateSourceIdItems.push(item);
  }

  const counts = { created: 0, updated: 0, skipped: 0, published: 0, unpublished: 0, excluded: 0, dedupedUnpublished: 0 };
  for (const item of duplicateSourceIdItems) {
    const status = String(item.status || "");
    if (status === "published" || status === "published-with-changes") {
      await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(item.id) + "/unpublish", {});
      counts.dedupedUnpublished++;
    }
  }
  const contentMap = {};
  const failed = [];
  for (const record of records) {
    const existing =
      byLegacyPath.get(record.legacyPath) ||
      bySourceId.get(record.sourceId) ||
      bySlug.get(record.slug);
    try {
      contentMap["reviews:" + record.slug] = await writeReview(baseUrl, record, existing, counts);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const is1102 = err?.code === "CLOUDFLARE_1102" || /Cloudflare 1102|worker_exceeded_resources/i.test(msg);
      const context = "sourceId=" + record.sourceId + " slug=" + record.slug + " legacyPath=" + record.legacyPath + (existing?.id ? " emdashId=" + existing.id : "");
      if (is1102) {
        failed.push({ sourceId: record.sourceId, slug: record.slug, legacyPath: record.legacyPath, emdashId: existing?.id || null, error: msg });
        console.error("[reviews-import] 1102 non-retryable; continuing. " + context + ": " + msg);
        continue;
      }
      throw new Error("Review import failed at " + context + ": " + msg);
    }
  }

  const verified = await listAllReviews(baseUrl);
  const sourceIds = new Set(records.map((record) => record.sourceId));
  const importedIds = new Set(
    verified.map((item) => String(item.data?.source_review_id || "")).filter(Boolean),
  );
  const missing = [...sourceIds].filter((id) => !importedIds.has(id));
  const extraInEmdash = verified
    .map((item) => String(item.data?.source_review_id || ""))
    .filter((id) => id && !sourceIds.has(id));
  let reconciledUnpublished = 0;
  if (reconcileMissing && extraInEmdash.length) {
    for (const item of verified) {
      const sourceId = String(item.data?.source_review_id || "");
      if (!sourceId || sourceIds.has(sourceId)) continue;
      if (String(item.status || "") === "published" || String(item.status || "") === "published-with-changes") {
        await api(baseUrl, "POST", "/_emdash/api/content/reviews/" + encodeURIComponent(item.id) + "/unpublish", {});
        reconciledUnpublished++;
      }
    }
  }
  if (missing.length) {
    throw new Error(
      "Review import verification failed: expected source IDs present " + sourceIds.size + ", missing IDs " + missing.length + " (sample: " + missing.slice(0, 10).join(", ") + ")",
    );
  }

  const bylineResult = await assignBylineCredits(baseUrl);

  await writeFile(
    path.join(outputDir, "reviews-content-map.json"),
    JSON.stringify(Object.values(contentMap), null, 2) + "\n",
  );

  const report = {
    ...plan,
    mode: "apply",
    schema: schemaResult,
    existingBeforeImport: existingItems.length,
    created: counts.created,
    updated: counts.updated,
    skipped: counts.skipped,
    published: counts.published,
    unpublished: counts.unpublished,
    dedupedUnpublished: counts.dedupedUnpublished,
    excluded: counts.excluded,
    imported: verified.length,
    missingIds: missing.length,
    extraInEmdash: extraInEmdash.length,
    extraIdsSample: extraInEmdash.slice(0, 20),
    reconciledUnpublished,
    bylines: bylineResult,
    contentMapFile: "reviews-content-map.json",
    failed: failed.length,
    failedReviews: failed,
    status: failed.length ? "partial" : "verified",
  };
  await writeFile(path.join(outputDir, "reviews-import-report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ mode: report.mode, imported: report.imported, created: report.created, updated: report.updated, skipped: report.skipped, published: report.published, excluded: report.excluded, failed: report.failed, status: report.status }, null, 2));
  if (failed.length) {
    throw new Error("Review import completed with " + failed.length + " Cloudflare 1102 failure(s). Other reviews were imported. Rerun after server-side fix; import is idempotent. Failed: " + failed.map((f) => f.sourceId).join(", "));
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack || error.message : String(error));
  process.exitCode = 1;
});
