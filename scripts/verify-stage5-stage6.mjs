import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (p) => readFile(p, "utf8");
function csvRows(text) {
  const rows=[];let row=[],field="",quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===","){row.push(field);field="";}else if(c==="\n"){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];field="";}else field+=c;}
  if(field||row.length){row.push(field.replace(/\r$/,""));rows.push(row);}
  const [head,...data]=rows;return data.map(x=>Object.fromEntries(head.map((h,i)=>[h,x[i]??""])));
}
const [inventoryText,urlText,reviewSummaryText,gscText,importer,reviewImporter,reviewSchemaText,auditor,offlineAuditor,packageText,dbMigrator,cloudflareConfig,workerEntrypoint]=await Promise.all([
  read("migration/inventory.csv"),read("migration/url-map.csv"),read("src/data/reviews-summary.json"),
  read("migration/gsc-top-urls.csv"),read("scripts/import-jekyll-to-emdash.mjs"),
  read("scripts/import-reviews-to-emdash.mjs"),read("migration/reviews-collection-schema.json"),
  read("scripts/audit-stage6-preview.mjs"),read("scripts/audit-stage6-offline.mjs"),read("package.json"),read("scripts/migrate-preview-database.mjs"),read("cloudflare.config.ts"),read("src/worker.ts")
]);
const inventory=csvRows(inventoryText),urls=csvRows(urlText),summary=JSON.parse(reviewSummaryText),reviewSchema=JSON.parse(reviewSchemaText),pkg=JSON.parse(packageText);
const posts=inventory.filter(x=>x.type==="post").length,pages=inventory.filter(x=>x.type==="page").length;
assert.equal(posts,30,"Expected 30 source posts in the frozen inventory");
assert.equal(pages,67,"Expected 67 source pages in the frozen inventory");
assert.equal(urls.length,109,"Expected complete 108-row legacy URL map plus one reviewed GSC-observed alias");
assert.equal(summary.reviewCount,515,"Expected 515 source review records in the baseline summary");
assert.match(importer,/--confirm-staging/,"Importer must require explicit staging confirmation");
assert.match(importer,/workers/,"Importer must reject production/custom-domain targets");
assert.match(importer,/blocked\.length/,"Importer must refuse to write when conversion blockers remain");
assert.match(importer,/content.*get/,"Importer must read existing entries before updates");
assert.match(importer,/--rev/,"Importer must use optimistic concurrency for updates");
assert.match(importer,/reviewImageUrls/,"Review manifest must preserve customer review photos");
assert.match(importer,/const reviewImages=/,"Review photo URLs must be collected for media checks");
assert.match(importer,/const allImages=\[\.\.\.images,\.\.\.reviewImages\]/,"Review photos must be included in the media availability check");
assert.match(importer,/kind:"reviewer_avatar"/,"Reviewer avatars must be included in the media availability check");
assert.match(importer,/omittedReviewPhotoCount/,"Approved review-photo omissions must be explicitly counted and reported");
assert.match(importer,/omitted_approved_review_photo/,"Only the 50 approved Google grass-cs review photos may be excluded from the blocking image gate");
assert.match(importer,/review\.photos=review\.photos\.filter/,"Omitted review photos must be removed from review payloads while retaining review records");
assert.match(offlineAuditor,/omitted_approved_review_photo/,"Stage 6 offline audit must recognize the frozen approved review-photo omission status");
assert.match(offlineAuditor,/approvedReviewPhotoOmissions\.length===50/,"Stage 6 offline audit must require exactly 50 approved review-photo omissions");
assert.match(offlineAuditor,/invalidApprovedOmissions\.length===0/,"Stage 6 offline audit must reject omissions outside the approved Google review-photo URL set");
assert.match(importer,/originalLanguage/,"Review manifest must preserve source language metadata");
assert.match(reviewImporter,/--confirm-staging/,"Review importer must require explicit staging confirmation");
assert.match(reviewImporter,/optikalbahari-emdash/,"Review importer must reject non-preview targets");
assert.match(reviewImporter,/excluded_from_display/,"Review importer must preserve display exclusions");
assert.match(reviewImporter,/\/publish/,"Public reviews must be published on staging");
assert.match(reviewImporter,/\/unpublish/,"Excluded reviews must remain unpublished");
assert.match(reviewImporter,/assignBylineCredits/,"Imported pages/posts must receive the editorial byline");
assert.match(reviewImporter,/reviews-content-map\.json/,"Reviews must not overwrite the pages/posts content map");
assert.match(reviewImporter,/admin\/bylines/,"Byline resolution must use the EmDash byline API");
assert.match(reviewImporter,/expected: \{ bylines: currentBylines \}/,"Byline writes must use optimistic concurrency");
assert.equal(reviewSchema.slug,"reviews");
assert.equal(reviewSchema.hidden,true);
assert.equal(reviewSchema.routable,false);
assert.ok(reviewSchema.fields.some(f=>f.slug==="excluded_from_display"&&f.type==="boolean"));
assert.ok(reviewSchema.fields.some(f=>f.slug==="review_photos"&&f.type==="json"));
assert.match(auditor,/CF_ACCESS_CLIENT_SECRET/,"Stage 6 crawler must authenticate through Access service token");
assert.match(auditor,/sitemapMissing/,"Stage 6 crawler must compare sitemap coverage");
assert.match(auditor,/twitterCards/,"Stage 6 crawler must verify Twitter metadata");
assert.match(auditor,/jsonLdParity/,"Stage 6 crawler must verify structured-data type parity");
assert.match(auditor,/seo-diff-sample\.csv/,"Stage 6 crawler must generate the post-import SEO comparison artifact");
assert.match(auditor,/mappings\.length\s*!==\s*109/,"Stage 6 audit must cover all 109 URL mappings");
assert.match(auditor,/destinationByOldUrl/,"Sitemap parity must compare canonical destinations for the 97 content records");
assert.match(auditor,/brokenCount/,"Stage 6 crawler must report broken links/images");
assert.match(auditor,/redirectParity/,"Stage 6 crawler must verify every redirect destination");
assert.match(offlineAuditor,/canonicalPathChanges/,"Offline Stage 6 audit must compare canonical paths");
assert.match(offlineAuditor,/databaseMigration/,"Post-import offline audit must validate the EmDash D1 migration report");
assert.ok(pkg.scripts["migration:prepare"],"migration:prepare script is missing");
assert.ok(pkg.scripts["migration:audit"],"migration:audit script is missing");
assert.ok(pkg.scripts["migration:audit:offline"],"migration:audit:offline script is missing");
assert.ok(pkg.scripts["migration:reviews"],"migration:reviews script is missing");
assert.ok(pkg.scripts["migration:staging"],"migration:staging script is missing");
assert.ok(pkg.scripts["migration:migrate-db"],"Staging EmDash D1 migration command is required");
assert.match(dbMigrator,/02db9ec8-a955-4a70-be80-13fda4d3a885/,"Preview database migration must target the isolated staging D1");
assert.match(cloudflareConfig,/optikalbahari-emdash/,"Worker identity must be configured");
assert.match(cloudflareConfig,/name:\s*isStaging\s*\?\s*"optikalbahari-emdashcms-staging"\s*:\s*"optikalbahari-emdashcms"/,"Preview D1 must be isolated from the production D1");
assert.doesNotMatch(cloudflareConfig,/EMDASH_ROOMS|bindings\.durableObject/,"Optional EmDashRoom binding must not be configured");
assert.match(cloudflareConfig,/EmDashRoom:\s*exports\.durableObject\(\{\s*state:\s*"deleted",?\s*\}\)/,"Provisioned EmDashRoom namespace must be retired with a deleted tombstone");
assert.match(await read("astro.config.mjs"),/integrations:[\s\S]*emdash\(/,"EmDash integration remains enabled with Astro sessions at the framework default");
assert.doesNotMatch(workerEntrypoint,/EmDashRoom|EmDashRoomSite/,"Worker entrypoint must not export optional co-editing room classes");
assert.match(dbMigrator,/--d1/,"Database migration must use the explicit shared D1 UUID");
assert.match(dbMigrator,/--take-over-lock/,"Database migration must use EmDash's supported stale-lock takeover");
assert.match(dbMigrator,/migrationSet\?\.fingerprint/,"Database migration must validate the EmDash manifest fingerprint field");
assert.match(dbMigrator,/--expected-target-fingerprint/,"Database migration must pin the reviewed target fingerprint");
assert.match(dbMigrator,/unknownApplied/,"Database migration must fail closed on unknown migrations");
assert.match(dbMigrator,/database-migration-report\.json/,"Database migration must preserve a verification report");
const postDeploy=await read("scripts/preview-postdeploy.mjs");
assert.match(postDeploy,/RUN_STAGING_IMPORT/,"Content imports must remain explicitly gated");
assert.match(postDeploy,/migration:audit/,"Live parity audit must run after staging import");
assert.match(postDeploy,/optikalbahari-emdash/,"Post-deploy actions must reject non-preview URLs");
assert.match(postDeploy,/MIGRATION_ARTIFACT_CHUNK/,"Post-import migration and parity evidence must be retrievable from build logs");
assert.match(postDeploy,/database-migration-report\.json/,"Post-deploy evidence must include the D1 migration report");
const gscRows=csvRows(gscText).filter(x=>x.url&&!x.url.startsWith("#"));
assert.ok(gscRows.length>0,"Stage 6 requires a captured Google Search Console top-URL export");
const contactForm=await read("src/components/shared/WhatsAppContactForm.astro");
const contentRoute=await read("src/pages/[slug].astro");
assert.match(contactForm,/whatsapp-contact-form/,"Dedicated WhatsApp contact form component must exist");
assert.match(contentRoute,/slug === "kontak"/,"Contact route must handle contact page");
assert.match(contentRoute,/KontakBody/,"Contact route must render KontakBody component");
console.log(JSON.stringify({posts,pages,urlMappings:urls.length,reviewCount:summary.reviewCount,gscExportRows:gscRows.length,checks:"passed"},null,2));

// Keep this contract gate aligned with the final staging importer and live parity audit.
