#!/usr/bin/env node
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const base = process.env.PREVIEW_URL;
const id = process.env.CF_ACCESS_CLIENT_ID || "";
const secret = process.env.CF_ACCESS_CLIENT_SECRET || "";
if (!base) throw new Error("Set PREVIEW_URL.");

const root = process.cwd();
const out = path.resolve("migration/stage6-output");
const headers = {
  ...(id && secret ? {"CF-Access-Client-Id": id, "CF-Access-Client-Secret": secret} : {}),
  "Accept-Encoding": "br, gzip",
};

function parseCsv(input) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c === '"' && input[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"' && !field) quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field.replace(/\r$/, ""));
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }
  const [header, ...data] = rows;
  return data.map((values) => Object.fromEntries(header.map((key, i) => [key, values[i] ?? ""])));
}

const esc = (value) => {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
};
const csv = (rows, columns) =>
  [columns.join(","), ...rows.map((row) => columns.map((column) => esc(row[column])).join(","))].join("\n") + "\n";
const decode = (value) =>
  String(value || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
const normalizeText = (value) => decode(value).replace(/\s+/g, " ").trim();
const textMatch = (actual, expected) => {
  const a = normalizeText(actual);
  const e = normalizeText(expected);
  return Boolean(a) && (!e || a === e || a.startsWith(e) || e.startsWith(a));
};

function meta(html, name, attribute) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    const attr = tag.match(/\b(name|property)=["']([^"']+)["']/i);
    const content = tag.match(/\bcontent=["']([^"']*)["']/i);
    if (attr && content && attr[1].toLowerCase() === attribute && attr[2] === name) return decode(content[1]);
  }
  return "";
}

function collectJsonLdTypes(value, types) {
  if (Array.isArray(value)) {
    for (const item of value) collectJsonLdTypes(item, types);
    return;
  }
  if (!value || typeof value !== "object") return;
  const type = value["@type"];
  if (typeof type === "string") types.add(type);
  if (Array.isArray(type)) for (const item of type) if (typeof item === "string") types.add(item);
  for (const item of Object.values(value)) {
    if (item && typeof item === "object") collectJsonLdTypes(item, types);
  }
}

function jsonLdTypes(values) {
  const types = new Set();
  for (const raw of values || []) {
    try {
      collectJsonLdTypes(JSON.parse(raw), types);
    } catch {}
  }
  return [...types].sort();
}

function extract(html) {
  const title = decode(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g, "") || "");
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1] || "";
  const h1 = decode(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "") || "");
  const alts = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => decode(match[0].match(/\balt=["']([^"']*)["']/i)?.[1] || ""));
  const linkTitles = [...html.matchAll(/<a\b[^>]*>/gi)].map((match) => decode(match[0].match(/\btitle=["']([^"']*)["']/i)?.[1] || "")).filter(Boolean);
  const jsonld = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1].trim());
  return {
    title,
    description: meta(html, "description", "name"),
    canonical,
    og_title: meta(html, "og:title", "property"),
    og_description: meta(html, "og:description", "property"),
    og_image: meta(html, "og:image", "property"),
    twitter_card: meta(html, "twitter:card", "name"),
    twitter_title: meta(html, "twitter:title", "name"),
    twitter_description: meta(html, "twitter:description", "name"),
    twitter_image: meta(html, "twitter:image", "name"),
    h1,
    alts,
    linkTitles,
    jsonld,
    jsonldTypes: jsonLdTypes(jsonld),
  };
}

async function request(url, method = "GET") {
  try {
    const sameOrigin = new URL(url, base).origin === new URL(base).origin;
    const requestHeaders = sameOrigin ? headers : { "Accept-Encoding": "br, gzip" };
    return await fetch(url, {
      method,
      redirect: "manual",
      headers: requestHeaders,
      signal: AbortSignal.timeout(20000),
    });
  } catch (error) {
    return { status: 0, headers: new Headers(), url, statusText: String(error) };
  }
}

async function check(url) {
  let response = await request(url, "HEAD");
  if (response.status === 405 || response.status === 403) response = await request(url);
  return response;
}

async function pool(items, concurrency, fn) {
  const output = new Array(items.length);
  let index = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (true) {
        const current = index++;
        if (current >= items.length) return;
        output[current] = await fn(items[current]);
      }
    }),
  );
  return output;
}

const [mapText, baselineText, inventoryText, seoText] = await Promise.all([
  readFile(path.join(root, "migration/url-map.csv"), "utf8"),
  readFile(path.join(root, "migration/baseline-live.json"), "utf8"),
  readFile(path.join(root, "migration/inventory.csv"), "utf8"),
  readFile(path.join(root, "migration/seo-diff-sample.csv"), "utf8"),
]);
const mappings = parseCsv(mapText);
const inventory = parseCsv(inventoryText).filter((item) => ["post", "page"].includes(item.type));
const baseline = JSON.parse(baselineText);
const baselineByUrl = new Map(baseline.map((item) => [item.url, item]));
if (inventory.length !== 97 || mappings.length !== 108) {
  throw new Error("Stage 6 requires all 97 post/page inventory records and 108 URL-map records.");
}

const urlAudit = [];
const redirectAudit = [];
const broken = [];
const images = new Set();
const links = new Set();

for (const mapping of mappings) {
  const url = new URL(mapping.old_url, base).toString();
  const response = await request(url);
  let final = response;
  const location = response.headers.get("location") || "";

  if ([301, 302, 303, 307, 308].includes(response.status) && location) {
    const destination = new URL(location, url).toString();
    redirectAudit.push({
      source: mapping.old_url,
      status: response.status,
      location: destination,
      expected: mapping.new_url,
      match: new URL(mapping.new_url, base).pathname === new URL(destination).pathname ? "yes" : "no",
    });
    final = await request(destination);
  }

  let fields = {};
  let html = "";
  if (final.status === 200 && /text\/html/i.test(final.headers.get("content-type") || "")) {
    html = await final.text();
    fields = extract(html);
    for (const match of html.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
      const tag = match[0];
      const src = tag.match(/\bsrc=["']([^"']+)["']/i)?.[1];
      if (src) {
        try { images.add(new URL(src, base).toString()); } catch {}
      }
      const srcset = tag.match(/\bsrcset=["']([^"']+)["']/i)?.[1];
      if (srcset) {
        for (const part of srcset.split(",")) {
          const candidate = part.trim().split(/\s+/)[0];
          if (!candidate) continue;
          try { images.add(new URL(candidate, base).toString()); } catch {}
        }
      }
    }
    for (const match of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>/gi)) {
      try {
        const link = new URL(match[1], base);
        if (link.origin === new URL(base).origin) links.add(link.toString());
      } catch {}
    }
  }

  const before = baselineByUrl.get(mapping.old_url) || {};
  const beforeJsonLdTypes = jsonLdTypes(before.jsonld || []);
  const statusPass =
    final.status === 200 &&
    (response.status === 200 ||
      ([301, 308].includes(response.status) &&
        new URL(mapping.new_url, base).pathname === new URL(location, url).pathname));

  urlAudit.push({
    url: mapping.old_url,
    expected: mapping.new_url,
    source_status: response.status,
    final_status: final.status,
    final_url: final.url || "",
    title: fields.title || "",
    baseline_title: before.title || "",
    title_match: textMatch(fields.title, before.title) ? "yes" : "no",
    description: fields.description || "",
    description_match: textMatch(fields.description, before.description) ? "yes" : "no",
    canonical: fields.canonical || "",
    canonical_match: Boolean(fields.canonical) && (!before.canonical || fields.canonical === before.canonical) ? "yes" : "no",
    og_title: fields.og_title || "",
    og_title_match: textMatch(fields.og_title, before.og_title) ? "yes" : "no",
    og_description: fields.og_description || "",
    og_description_match: textMatch(fields.og_description, before.og_description) ? "yes" : "no",
    og_image: fields.og_image || "",
    og_image_match: (!before.og_image ? (fields.og_image ? "yes" : "n/a") : (fields.og_image === before.og_image ? "yes" : "no")),
    twitter_card: fields.twitter_card || "",
    twitter_card_match: Boolean(fields.twitter_card) && (!before.twitter_card || fields.twitter_card === before.twitter_card) ? "yes" : "no",
    twitter_title: fields.twitter_title || "",
    twitter_title_present: fields.twitter_title ? "yes" : "no",
    twitter_description: fields.twitter_description || "",
    twitter_description_present: fields.twitter_description ? "yes" : "no",
    twitter_image: fields.twitter_image || "",
    twitter_image_present: (!before.og_image && !fields.twitter_image) ? "n/a" : (fields.twitter_image ? "yes" : "no"),
    h1: fields.h1 || "",
    jsonld_count: fields.jsonld?.length || 0,
    jsonld_types: (fields.jsonldTypes || []).join(";"),
    jsonld_types_match: beforeJsonLdTypes.every((type) => (fields.jsonldTypes || []).includes(type)) ? "yes" : "no",
    status_pass: statusPass ? "yes" : "no",
  });

  if (!statusPass) broken.push({ type: "url", url: mapping.old_url, status: response.status });
}

const imageResults = await pool([...images], 8, async (url) => {
  const response = await check(url);
  return { type: "image", url, status: response.status };
});
const linkResults = await pool([...links], 8, async (url) => {
  const response = await check(url);
  return { type: "link", url, status: response.status };
});
for (const result of [...imageResults, ...linkResults]) {
  if (result.status < 200 || result.status >= 400) broken.push(result);
}

const endpointPaths = [
  "/sitemap.xml",
  "/sitemap-images.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/feed.xml",
  "/.well-known/agent-card.json",
  "/.well-known/mcp/server-card.json",
  "/.well-known/oauth-protected-resource",
  "/.well-known/api-catalog",
];
const endpoints = await pool(endpointPaths, 6, async (endpoint) => {
  const response = await request(new URL(endpoint, base));
  return {
    path: endpoint,
    status: response.status,
    contentType: response.headers.get("content-type") || "",
  };
});

const sitemapResponse = await request(new URL("/sitemap.xml", base));
let sitemapUrls = [];
if (sitemapResponse.status === 200) {
  const xml = await sitemapResponse.text();
  sitemapUrls = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map((match) => decode(match[1]));
}
const destinationByOldUrl = new Map(mappings.map((mapping) => [mapping.old_url, mapping.new_url]));
const expectedSitemapPaths = new Set([
  "/",
  ...inventory.map((item) => new URL(destinationByOldUrl.get(item.old_url) || item.old_url, base).pathname),
]);
const sitemapPaths = new Set(
  sitemapUrls.map((url) => {
    try {
      return new URL(url, base).pathname;
    } catch {
      return url;
    }
  }),
);
const missingSitemapPaths = [...expectedSitemapPaths].filter((pathname) => !sitemapPaths.has(pathname));
const htmlAudit = urlAudit.filter((item) => item.title || item.baseline_title);
const report = {
  generatedAt: new Date().toISOString(),
  previewUrl: base,
  urlsAudited: urlAudit.length,
  htmlPagesAudited: htmlAudit.length,
  redirects: redirectAudit.length,
  imageUrlsChecked: imageResults.length,
  internalLinksChecked: linkResults.length,
  brokenCount: broken.length,
  sitemapUrlCount: sitemapUrls.length,
  sitemapMissing: missingSitemapPaths,
  endpointChecks: endpoints,
  manualGscReview: "pending: migration/gsc-top-urls.csv is still a placeholder",
  checks: {
    contentInventoryCoverage: inventory.length === 97 && mappings.length === 108,
    urlCoverage: urlAudit.length === mappings.length,
    allUrlStatuses: urlAudit.every((item) => item.status_pass === "yes"),
    redirectParity: redirectAudit.every((item) => item.match === "yes"),
    titleParity: htmlAudit.every((item) => item.title_match === "yes"),
    metaDescriptions: htmlAudit.every((item) => item.description_match === "yes"),
    canonicals: htmlAudit.every((item) => item.canonical_match === "yes"),
    openGraph: htmlAudit.every(
      (item) => item.og_title_match === "yes" && item.og_description_match === "yes" && (item.og_image_match === "yes" || item.og_image_match === "n/a"),
    ),
    twitterCards: htmlAudit.every(
      (item) =>
        item.twitter_card_match === "yes" &&
        item.twitter_title_present === "yes" &&
        item.twitter_description_present === "yes" &&
        (item.twitter_image_present === "yes" || item.twitter_image_present === "n/a"),
    ),
    jsonLdParity: htmlAudit.every((item) => item.jsonld_types_match === "yes"),
    noBrokenResources: broken.length === 0,
    sitemapCoverage: missingSitemapPaths.length === 0,
    endpoints: endpoints.every((item) => item.status === 200),
  },
};

await mkdir(out, { recursive: true });
await writeFile(path.join(out, "url-audit.csv"), csv(urlAudit, Object.keys(urlAudit[0] || { url: "" })));
await writeFile(path.join(out, "redirect-audit.csv"), csv(redirectAudit, ["source", "status", "location", "expected", "match"]));
await writeFile(path.join(out, "broken-links-images.csv"), csv(broken, ["type", "url", "status"]));
await writeFile(path.join(out, "parity-report.json"), JSON.stringify(report, null, 2) + "\n");
await writeFile(path.join(out, "parity-report.md"), "# Stage 6 preview parity report\n\n" + JSON.stringify(report, null, 2) + "\n");

const seoSample = parseCsv(seoText);
const auditByUrl = new Map(urlAudit.map((item) => [item.url, item]));
const seoRows = seoSample.map((row) => {
  const audited = auditByUrl.get(row.url);
  if (!audited) return { ...row, notes: "not included in URL audit" };
  return {
    ...row,
    new_title: audited.title,
    new_description: audited.description,
    new_canonical: audited.canonical,
    new_og_image: audited.og_image,
    new_h1: audited.h1,
    new_og_title: audited.og_title,
    new_og_description: audited.og_description,
    new_twitter_card: audited.twitter_card,
    new_twitter_title: audited.twitter_title,
    new_twitter_description: audited.twitter_description,
    new_twitter_image: audited.twitter_image,
    new_jsonld_types: audited.jsonld_types,
    notes: (() => {
      const issues = [];
      if (audited.status_pass !== "yes") issues.push("URL status/redirect");
      if (audited.title_match !== "yes") issues.push("title");
      if (audited.description_match !== "yes") issues.push("description");
      if (audited.canonical_match !== "yes") issues.push("canonical");
      if (audited.og_title_match !== "yes" || audited.og_description_match !== "yes" || audited.og_image_match !== "yes") issues.push("Open Graph");
      if (audited.twitter_card_match !== "yes" || audited.twitter_title_present !== "yes" || audited.twitter_description_present !== "yes" || audited.twitter_image_present !== "yes") issues.push("Twitter");
      if (audited.jsonld_types_match !== "yes") issues.push("JSON-LD");
      return issues.length ? "review: " + issues.join("; ") : "parity checks passed";
    })(),
  };
});
const seoColumns = [
  "url",
  "old_title",
  "old_description",
  "old_canonical",
  "old_og_image",
  "old_h1",
  "new_title",
  "new_description",
  "new_canonical",
  "new_og_image",
  "new_h1",
  "new_og_title",
  "new_og_description",
  "new_twitter_card",
  "new_twitter_title",
  "new_twitter_description",
  "new_twitter_image",
  "new_jsonld_types",
  "notes",
];
await writeFile(path.join(out, "seo-diff-sample.csv"), csv(seoRows, seoColumns));

console.log(
  JSON.stringify(
    {
      previewUrl: base,
      urlsAudited: report.urlsAudited,
      htmlPagesAudited: report.htmlPagesAudited,
      redirects: report.redirects,
      images: report.imageUrlsChecked,
      links: report.internalLinksChecked,
      broken: report.brokenCount,
      sitemapMissing: missingSitemapPaths.length,
      checks: report.checks,
      output: out,
    },
    null,
    2,
  ),
);
if (Object.values(report.checks).some((value) => value !== true)) process.exitCode = 2;
