import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (p) => readFile(p, "utf8");

function csvRows(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"' && !field) {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field.replace(/\r$/, ""));
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += c;
    }
  }

  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }

  const [headers, ...data] = rows;
  return data.map((values) =>
    Object.fromEntries(headers.map((header, i) => [header, values[i] ?? ""])),
  );
}

const [
  inventoryText,
  urlText,
  reviewSummaryText,
  gscText,
  importer,
  reviewImporter,
  reviewSchemaText,
  offlineAuditor,
  packageText,
  cloudflareConfig,
  astroConfig,
  workerEntrypoint,
] = await Promise.all([
  read("migration/inventory.csv"),
  read("migration/url-map.csv"),
  read("src/data/reviews-summary.json"),
  read("migration/gsc-top-urls.csv"),
  read("scripts/import-jekyll-to-emdash.mjs"),
  read("scripts/import-reviews-to-emdash.mjs"),
  read("migration/reviews-collection-schema.json"),
  read("scripts/audit-stage6-offline.mjs"),
  read("package.json"),
  read("cloudflare.config.ts"),
  read("astro.config.mjs"),
  read("src/worker.ts"),
]);

const inventory = csvRows(inventoryText);
const urls = csvRows(urlText);
const summary = JSON.parse(reviewSummaryText);
const reviewSchema = JSON.parse(reviewSchemaText);
const pkg = JSON.parse(packageText);

const posts = inventory.filter((item) => item.type === "post").length;
const pages = inventory.filter((item) => item.type === "page").length;

assert.equal(posts, 30, "Expected 30 source posts in the frozen inventory");
assert.equal(pages, 67, "Expected 67 source pages in the frozen inventory");
assert.equal(urls.length, 109, "Expected complete 109-row legacy URL map");
assert.equal(summary.reviewCount, 515, "Expected 515 source review records in the baseline summary");

assert.match(importer, /--confirm-staging/, "Importer must retain an explicit non-production write guard");
assert.match(importer, /workers/, "Importer must reject production/custom-domain targets");
assert.match(importer, /blocked\.length/, "Importer must refuse to write when conversion blockers remain");
assert.match(importer, /content.*get/, "Importer must read existing entries before updates");
assert.match(importer, /--rev/, "Importer must use optimistic concurrency for updates");
assert.match(importer, /reviewImageUrls/, "Review manifest must preserve customer review photos");
assert.match(importer, /const reviewImages=/, "Review photo URLs must be collected for media checks");
assert.match(importer, /const allImages=\[\.\.\.images,\.\.\.reviewImages\]/, "Review photos must be included in the media availability check");
assert.match(importer, /kind:"reviewer_avatar"/, "Reviewer avatars must be included in the media availability check");
assert.match(importer, /omittedReviewPhotoCount/, "Approved review-photo omissions must be explicitly counted and reported");
assert.match(importer, /omitted_approved_review_photo/, "Only approved Google review-photo URLs may be omitted");
assert.match(importer, /review\.photos=review\.photos\.filter/, "Omitted review photos must be removed while retaining review records");
assert.match(importer, /originalLanguage/, "Review manifest must preserve source language metadata");

assert.match(reviewImporter, /--confirm-staging/, "Review importer must retain an explicit non-production write guard");
assert.match(reviewImporter, /excluded_from_display/, "Review importer must preserve display exclusions");
assert.match(reviewImporter, /\/publish/, "Eligible reviews must use the EmDash publish endpoint");
assert.match(reviewImporter, /\/unpublish/, "Excluded reviews must remain unpublished");
assert.match(reviewImporter, /assignBylineCredits/, "Imported pages/posts must receive the editorial byline");
assert.match(reviewImporter, /reviews-content-map\.json/, "Reviews must not overwrite the pages/posts content map");
assert.match(reviewImporter, /admin\/bylines/, "Byline resolution must use the EmDash byline API");
assert.match(reviewImporter, /expected: \{ bylines: currentBylines \}/, "Byline writes must use optimistic concurrency");

assert.equal(reviewSchema.slug, "reviews");
assert.equal(reviewSchema.hidden, false);
assert.equal(reviewSchema.routable, false);
assert.ok(reviewSchema.fields.some((field) => field.slug === "excluded_from_display" && field.type === "boolean"));
assert.ok(reviewSchema.fields.some((field) => field.slug === "review_photos" && field.type === "json"));

assert.match(offlineAuditor, /omitted_approved_http_403/, "Stage 6 offline audit must recognize the approved review-photo HTTP 403 status");
assert.match(offlineAuditor, /approvedReviewPhotoOmissions\.length===50/, "Stage 6 offline audit must require exactly 50 approved review-photo omissions");
assert.match(offlineAuditor, /invalidApprovedOmissions\.length===0/, "Stage 6 offline audit must reject omissions outside the approved Google review-photo URL class");
assert.match(offlineAuditor, /canonicalPathChanges/, "Offline Stage 6 audit must compare canonical paths");
assert.match(offlineAuditor, /databaseMigration/, "Offline Stage 6 audit must validate an optional EmDash D1 migration report");

assert.ok(pkg.scripts["migration:prepare"], "migration:prepare script is missing");
assert.ok(pkg.scripts["migration:audit:offline"], "migration:audit:offline script is missing");
assert.ok(pkg.scripts["migration:reviews"], "migration:reviews script is missing");
assert.equal(pkg.scripts["migration:staging"], undefined, "Staging import command must not be exposed");
assert.equal(pkg.scripts["migration:migrate-db"], undefined, "Preview/staging D1 migration command must not be exposed");
assert.equal(pkg.scripts["migration:audit"], undefined, "Preview/live audit command must not be exposed");

assert.match(cloudflareConfig, /defineConfig\(/);
assert.match(cloudflareConfig, /accountId:\s*"281c94c282b3dbbc3feaaf8705972800"/);
assert.match(cloudflareConfig, /name:\s*"optikalbahari-emdashcms"/);
assert.match(cloudflareConfig, /id:\s*"f113a341-19e1-4548-9661-8f06141d6199"/);
assert.match(cloudflareConfig, /name:\s*"optikalbahari-emdashcms-media"/);
assert.match(cloudflareConfig, /id:\s*"99cfd0f15dbc4dcfb078178633219e2f"/);
// Preview-only config is required for Cloudflare Worker Preview builds. Keep the
// production Worker identity fixed and ensure the Preview branch only omits cron triggers.
assert.match(cloudflareConfig, /isPreview/);
assert.match(cloudflareConfig, /\.\.\.\(isPreview\s*\?\s*\{\}\s*:\s*\{/s);
assert.doesNotMatch(cloudflareConfig, /name:\s*["'][^"']*(?:staging|preview)/i, "Cloudflare config must not define a separate staging or preview Worker target");
assert.doesNotMatch(cloudflareConfig, /EMDASH_ROOMS|bindings\.durableObject/, "Optional EmDashRoom binding must not be configured");
assert.match(cloudflareConfig, /EmDashRoom:\s*exports\.durableObject\(\{\s*state:\s*"deleted",?\s*\}\)/, "Provisioned EmDashRoom namespace must be retired with a deleted tombstone");
assert.match(cloudflareConfig, /SESSION/);
assert.match(astroConfig, /migrations:\s*\{\s*runtime:\s*"manual"\s*\}/, "EmDash D1 migrations must remain manual");
assert.match(astroConfig, /integrations:[\s\S]*emdash\(/, "EmDash integration must remain enabled");
assert.doesNotMatch(workerEntrypoint, /EmDashRoom|EmDashRoomSite/, "Worker entrypoint must not export optional co-editing room classes");

const gscRows = csvRows(gscText).filter((item) => item.url && !item.url.startsWith("#"));
assert.ok(gscRows.length > 0, "Stage 6 requires a captured Google Search Console top-URL export");

const contactForm = await read("src/components/shared/WhatsAppContactForm.astro");
const contentRoute = await read("src/pages/[slug].astro");
assert.match(contactForm, /whatsapp-contact-form/, "Dedicated WhatsApp contact form component must exist");
assert.match(contentRoute, /slug === "kontak"/, "Contact route must handle contact page");
assert.match(contentRoute, /KontakBody/, "Contact route must render KontakBody component");

console.log(JSON.stringify({
  posts,
  pages,
  urlMappings: urls.length,
  reviewCount: summary.reviewCount,
  gscExportRows: gscRows.length,
  checks: "passed",
}, null, 2));
