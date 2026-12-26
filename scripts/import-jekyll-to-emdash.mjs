#!/usr/bin/env node
/**
 * Stage 5 Jekyll -> EmDash importer.
 *
 * Safe by default: builds a deterministic plan and writes migration artifacts.
 * Remote writes require --apply plus EMDASH_URL and EMDASH_TOKEN.
 * Never deletes content. Existing records are matched by legacy_path or slug.
 */
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const args = new Set(process.argv.slice(2));
const apply = args.has("--apply");
const publish = args.has("--publish");
const sourceDir = path.resolve(process.env.SOURCE_DIR || "../optikalbahari");
const targetUrl = (process.env.EMDASH_URL || "").replace(/\/$/, "");
const token = process.env.EMDASH_TOKEN || "";
const root = process.cwd();
const outDir = path.join(root, "migration");

function parseCsv(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted && c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some(v => v !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}
function yamlScalar(s) {
  s = s.trim();
  if (!s) return "";
  if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
    const q = s[0], v = s.slice(1, -1);
    return q === '"' ? v.replace(/\\n/g, "\n").replace(/\\"/g, '"') : v.replace(/''/g, "'");
  }
  if (s === "true") return true;
  if (s === "false") return false;
  if (s.startsWith("[") && s.endsWith("]")) return s.slice(1, -1).split(",").map(x => yamlScalar(x)).filter(Boolean);
  return s;
}
function frontmatter(raw) {
  if (!raw.startsWith("---")) return { data: {}, body: raw, error: "missing frontmatter" };
  const end = raw.indexOf("\n---", 3);
  if (end < 0) return { data: {}, body: raw, error: "unterminated frontmatter" };
  const lines = raw.slice(3, end).replace(/^\r?\n/, "").split(/\r?\n/);
  const data = {};
  let current = "";
  for (const line of lines) {
    const m = line.match(/^([A-Za-z0-9_-]+):(?:\s*(.*))?$/);
    if (m) { current = m[1]; data[current] = yamlScalar(m[2] || ""); }
    else if (/^\s+/.test(line) && current) {
      const v = line.trim();
      data[current] = (data[current] ? String(data[current]) + " " : "") + yamlScalar(v);
    }
  }
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === "string" && value.length >= 2 && value.startsWith("'") && value.endsWith("'")) data[key] = value.slice(1, -1).replace(/''/g, "'");
  }
  return { data, body: raw.slice(end + 4).replace(/^\r?\n/, ""), error: null };
}
function csvList(v) { return String(v || "").split(";").map(x => x.trim()).filter(Boolean); }
function cloudinaryUrl(src) {
  const clean = String(src || "").trim().replace(/^\//, "");
  if (!clean) return "";
  return "https://assets.optikalbahari.com/image/upload/c_fill,g_auto:subject,q_auto:good,e_sharpen:100,w_768,h_432/" + clean.replace(/^assets\//, "");
}
function convertBody(body, inventory) {
  let unresolved = [];
  let html = body;
  html = html.replace(/\{%\s*include\s+cloudinary\/cloudinary-card-image\.html\s+([\s\S]*?)%\}/g, (_m, attrs) => {
    const src = attrs.match(/\bsrc=['"]([^'"]+)['"]/i)?.[1];
    const alt = attrs.match(/\balt=['"]([^'"]*)['"]/i)?.[1] || "";
    const url = cloudinaryUrl(src);
    return url ? `![${alt.replaceAll("]", "")}](${url})` : "";
  });
  html = html.replace(/\{%\s*include\s+home\/home-cards-[^%]+%\}/g, "");
  // Resolve static relative_url filters without changing their original paths.
  html = html.replace(/\{\{\s*["'](\/[^"']+)["']\s*\|\s*relative_url\s*\}\}/g, "$1");
  // Replace Jekyll category loops with deterministic links from the frozen inventory.
  html = html.replace(/\{%[-]?\s*for\s+post\s+in\s+site\.categories\.([A-Za-z0-9_-]+)[^%]*%\}[\s\S]*?\{%[-]?\s*endfor\s*[-]?%\}/g, (_m, category) => {
    const posts = inventory.filter(item => item.type === "post" && csvList(item.categories).some(value => slugify(value) === slugify(category))).slice(0, 3);
    if (!posts.length) return "";
    return "\n<ul>\n" + posts.map(item => {
      const href = "/" + String(item.slug || "").replace(/^\/+|\/+$/g, "") + "/";
      const title = String(item.title || item.slug || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return '<li><a href="' + href + '">' + title + "</a></li>";
    }).join("\n") + "\n</ul>\n";
  });
  // The legacy testimonial skeleton is only a loading placeholder; real reviews are imported separately.
  html = html.replace(/\{%\s*for\s+i\s+in\s+\(1\.\.6\)\s*%\}[\s\S]*?\{%\s*endfor\s*%\}/g, "");
  // Static page-background conditionals only control presentation wrappers.
  html = html.replace(/\{%[-]?\s*(?:if|unless|else|elsif|endif|endunless)\b[\s\S]*?%\}/g, "");
  for (const m of html.matchAll(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/g)) unresolved.push(m[0].slice(0, 120));
  // Remove presentation-only Bootstrap wrappers while retaining semantic content.
  html = html.replace(/<\/?(?:div|section|article|span)(?:\s+[^>]*)?>/gi, m => {
    if (/^<\//.test(m)) return "\n";
    if (/class=["'][^"']*(?:card|row|col-|container|d-flex|mb-|mt-|p-)/i.test(m)) return "\n";
    return m;
  });
  html = html.replace(/\n{3,}/g, "\n\n").trim();
  return { body: html, unresolved };
}
function slugify(s) { return String(s || "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

async function api(method, route, body) {
  const headers = { Authorization: "Bearer " + token, "Content-Type": "application/json", Accept: "application/json" };
  if (process.env.CF_ACCESS_CLIENT_ID && process.env.CF_ACCESS_CLIENT_SECRET) {
    headers["CF-Access-Client-Id"] = process.env.CF_ACCESS_CLIENT_ID;
    headers["CF-Access-Client-Secret"] = process.env.CF_ACCESS_CLIENT_SECRET;
  }
  const response = await fetch(targetUrl + route, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const raw = await response.text();
  let json; try { json = JSON.parse(raw); } catch { json = { raw: raw.slice(0, 1000) }; }
  if (!response.ok || json.success === false) throw new Error(`${method} ${route}: HTTP ${response.status} ${JSON.stringify(json).slice(0, 600)}`);
  return json.data ?? json;
}

async function ensureReviewsCollection() {
  const schema = JSON.parse(await fs.readFile(path.join(root, "migration/reviews-collection-schema.json"), "utf8"));
  let collection;
  try {
    collection = await api("GET", "/_emdash/api/schema/collections/reviews?includeFields=true");
    collection = collection.item || collection;
  } catch (error) {
    if (!String(error).includes("HTTP 404")) throw error;
    await api("POST", "/_emdash/api/schema/collections", {
      slug: schema.slug, label: schema.label, labelSingular: schema.labelSingular,
      description: schema.description, hidden: true, routable: false, supports: schema.supports,
    });
    collection = await api("GET", "/_emdash/api/schema/collections/reviews?includeFields=true");
    collection = collection.item || collection;
  }
  const existingFields = new Set((collection.fields || []).map(field => field.slug));
  for (const field of schema.fields) {
    if (!existingFields.has(field.slug)) {
      await api("POST", "/_emdash/api/schema/collections/reviews/fields", field);
    }
  }
}
async function listAllContent(collection) {
  const first = await api("GET", "/_emdash/api/content/" + collection + "?limit=100&page=1");
  const items = first.items || first.entries || first.content || [];
  const total = Number(first.total ?? first.totalCount ?? items.length);
  for (let page = 2; items.length < total; page++) {
    const next = await api("GET", "/_emdash/api/content/" + collection + "?limit=100&page=" + page);
    const batch = next.items || next.entries || next.content || [];
    if (!batch.length) break;
    items.push(...batch);
  }
  return items;
}

async function main() {
  if (apply && (!targetUrl || !token)) throw new Error("--apply requires EMDASH_URL and EMDASH_TOKEN");
  const inventory = parseCsv(await fs.readFile(path.join(root, "migration/inventory.csv"), "utf8"));
  const records = inventory.filter(r => ["post", "page"].includes(r.type));
  const plan = [], failures = [], taxonomy = { category: new Map(), tag: new Map() };
  for (const row of records) {
    const sourcePath = path.join(sourceDir, row.source_path.trim());
    try {
      const raw = await fs.readFile(sourcePath, "utf8");
      const parsed = frontmatter(raw);
      if (parsed.error) throw new Error(parsed.error);
      const converted = convertBody(parsed.body, inventory);
      const title = String(parsed.data.title || row.title || "").trim();
      const slug = slugify(row.slug || parsed.data.permalink?.replaceAll("/", "") || title);
      if (!title || !slug) throw new Error("missing title or slug");
      const bg = parsed.data.background || row.background;
      const featuredUrl = cloudinaryUrl(bg);
      const data = {
        title,
        subtitle: String(parsed.data.subtitle || row.subtitle || ""),
        excerpt: String(parsed.data.description || row.description || ""),
        seo_description: String(parsed.data.description || row.description || ""),
        seo_keywords: String(parsed.data.keywords || row.keywords || ""),
        lang: String(parsed.data.lang || row.lang || "id-ID"),
        legacy_path: row.old_url,
        author_name: String(parsed.data.author || row.author || "Optikal Bahari"),
        ...(parsed.data.date || row.date ? { published_at_override: String(parsed.data.date || row.date) } : {}),
        comments_enabled: parsed.data.comments !== false,
        content: [featuredUrl ? `![${title}](${featuredUrl})` : "", converted.body].filter(Boolean).join("\n\n"),
      };
      const cats = [...new Set([...(Array.isArray(parsed.data.categories) ? parsed.data.categories : []), ...csvList(row.categories)])];
      const tags = [...new Set([...(Array.isArray(parsed.data.tags) ? parsed.data.tags : []), ...csvList(row.tags)])];
      for (const v of cats) taxonomy.category.set(slugify(v), v);
      for (const v of tags) taxonomy.tag.set(slugify(v), v);
      plan.push({ source: row.source_path, collection: row.type === "post" ? "posts" : "pages", slug, oldUrl: row.old_url, data, categories: cats, tags, unresolvedLiquid: converted.unresolved, bodyChars: converted.body.length });
      if (converted.unresolved.length) failures.push({ source: row.source_path, error: "unresolved Liquid", examples: converted.unresolved.slice(0, 5) });
    } catch (error) { failures.push({ source: row.source_path, error: String(error) }); }
  }
  const reviewsPath = path.join(sourceDir, "_data/reviews.json");
  let reviews = [];
  try {
    const sourceReviews = JSON.parse(await fs.readFile(reviewsPath, "utf8"));
    reviews = sourceReviews.map(r => ({
      id: r.reviewId || null, author: r.name || null, text: r.textTranslated || r.text || null,
      rating: Number(r.stars || r.rating || 0) || null, publishedAt: r.publishedAtDate || null,
      ownerResponse: r.responseFromOwnerText || null, ownerResponseAt: r.responseFromOwnerDate || null,
      source: r.reviewOrigin || "Google", url: r.reviewUrl || null, photos: r.reviewImageUrls || [],
      reviewerUrl: r.reviewerUrl || null, reviewerPhotoUrl: r.reviewerPhotoUrl || null,
      originalLanguage: r.originalLanguage || null, translatedLanguage: r.translatedLanguage || null,
      isLocalGuide: Boolean(r.isLocalGuide), reviewerNumberOfReviews: Number(r.reviewerNumberOfReviews || 0),
      placeId: r.placeId || null,
    }));
    await fs.writeFile(path.join(outDir, "reviews-import.json"), JSON.stringify({ source: "_data/reviews.json", sourceCount: sourceReviews.length, importedCount: reviews.length, sourceScrapeDate: sourceReviews[0]?.scrapedAt || null, reviews }, null, 2) + "\n");
  } catch (error) { failures.push({ source: "_data/reviews.json", error: String(error) }); }

  const reviewPlan = reviews.map((review, index) => {
    const slug = `google-review-${index + 1}-${slugify(review.id || String(index + 1)).slice(0, 16)}`;
    const oldUrl = `/_reviews/${review.id || index + 1}`;
    return {
      source: "_data/reviews.json[" + index + "]",
      collection: "reviews",
      slug,
      oldUrl,
      data: {
        title: review.author ? `Google review by ${review.author}` : `Google review ${index + 1}`,
        reviewer_name: review.author || "",
        review_text: review.text || "",
        rating: review.rating || 0,
        published_at_source: review.publishedAt || "",
        owner_response: review.ownerResponse || "",
        owner_response_at: review.ownerResponseAt || "",
        source: review.source || "Google",
        source_review_id: review.id || String(index + 1),
        ...(review.url ? { review_url: review.url } : {}),
        ...(review.reviewerUrl ? { reviewer_url: review.reviewerUrl } : {}),
        ...(review.reviewerPhotoUrl ? { reviewer_photo_url: review.reviewerPhotoUrl } : {}),
        review_photos: review.photos || [],
        original_language: review.originalLanguage || "",
        translated_language: review.translatedLanguage || "",
        reviewer_is_local_guide: review.isLocalGuide,
        reviewer_review_count: review.reviewerNumberOfReviews || 0,
        legacy_path: oldUrl,
      },
    };
  });
  const summary = {
    generatedAt: new Date().toISOString(), sourceDir, mode: apply ? "apply" : "dry-run",
    inventoryCount: records.length, plannedCount: plan.length, failedCount: failures.length,
    collections: { posts: plan.filter(p => p.collection === "posts").length, pages: plan.filter(p => p.collection === "pages").length, reviews: reviewPlan.length },
    taxonomyTerms: { category: [...taxonomy.category].map(([slug,label]) => ({ slug,label })), tag: [...taxonomy.tag].map(([slug,label]) => ({ slug,label })) },
    unresolvedLiquidCount: plan.reduce((n,p)=>n+p.unresolvedLiquid.length,0),
    reviewCount: reviews.length,
    imageReferenceCount: plan.reduce((n,record)=>n+[...record.data.content.matchAll(/!\[[^\]]*\]\(https?:\/\/[^)]+\)/g)].length,0),
  };
  await fs.writeFile(path.join(outDir, "import-plan.json"), JSON.stringify({ summary, records: plan, reviews: reviewPlan, failures }, null, 2) + "\n");
  const contentMap = {};
  if (apply && failures.length === 0) {
    await ensureReviewsCollection();
    const termIds = { category: new Map(), tag: new Map() };
    for (const taxonomyName of ["category", "tag"]) {
      const listed = await api("GET", "/_emdash/api/taxonomies/" + taxonomyName + "/terms?limit=100");
      const currentTerms = listed.items || listed.terms || [];
      for (const term of currentTerms) termIds[taxonomyName].set(term.slug, term.id);
      for (const [slug, label] of taxonomy[taxonomyName]) {
        if (termIds[taxonomyName].has(slug)) continue;
        const created = await api("POST", "/_emdash/api/taxonomies/" + taxonomyName + "/terms", { slug, label });
        const item = created.item || created.term || created;
        if (item.id) termIds[taxonomyName].set(slug, item.id);
      }
    }
    for (const collection of ["pages", "posts", "reviews"]) {
      const items = await listAllContent(collection);
      const index = new Map(items.map(item => [item.data?.legacy_path || item.legacy_path || item.slug, item]));
      const collectionRecords = collection === "reviews" ? reviewPlan : plan.filter(record => record.collection === collection);
      for (const record of collectionRecords) {
        const existing = index.get(record.oldUrl) || index.get(record.slug);
        let item;
        if (existing?.id) {
          const current = await api("GET", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(existing.id));
          const entity = current.item || current;
          const payload = { data: record.data, ...(entity._rev ? { _rev: entity._rev } : {}) };
          item = await api("PUT", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(existing.id), payload);
          item = item.item || item;
        } else {
          item = await api("POST", "/_emdash/api/content/" + collection, { data: record.data });
          item = item.item || item;
        }
        const id = item.id;
        if (!id) throw new Error("EmDash did not return an ID for " + record.oldUrl);
        if (item.slug !== record.slug) {
          const fresh = await api("GET", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id));
          const entity = fresh.item || fresh;
          const updated = await api("PUT", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id), { slug: record.slug, _rev: entity._rev });
          item = updated.item || updated;
        }
        if (collection !== "reviews") {
          const latest = await api("GET", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id));
          const latestItem = latest.item || latest;
          const currentBylines = Array.isArray(latestItem.bylines) ? latestItem.bylines : [];
          if (!currentBylines.some(byline => byline.bylineId === "byline-optikal-bahari")) {
            await api("PUT", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id), {
              bylines: [{ bylineId: "byline-optikal-bahari" }],
              expected: { bylines: currentBylines },
            });
          }
        }
        if (collection === "posts") {
          for (const taxonomyName of ["category", "tag"]) {
            const slugs = (taxonomyName === "category" ? record.categories : record.tags).map(slugify);
            const ids = slugs.map(slug => termIds[taxonomyName].get(slug)).filter(Boolean);
            const current = await api("GET", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id) + "/terms/" + taxonomyName);
            const currentItems = current.items || current.terms || [];
            const expected = currentItems.map(term => term.id).filter(Boolean);
            await api("POST", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id) + "/terms/" + taxonomyName, { termIds: ids, expected });
          }
        }
        if (publish) await api("POST", "/_emdash/api/content/" + collection + "/" + encodeURIComponent(id) + "/publish", {});
        contentMap[record.collection + ":" + record.slug] = { id, slug: record.slug, oldUrl: record.oldUrl };
      }
    }
    await fs.writeFile(path.join(outDir, "content-map.json"), JSON.stringify(contentMap, null, 2) + "\n");
  }
  const report = { ...summary, createdOrUpdated: Object.keys(contentMap).length, failed: failures };
  await fs.writeFile(path.join(outDir, "import-report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
  if (failures.length) process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
