import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (p) => readFile(p, "utf8");
function csvRows(text) {
  const rows=[];let row=[],field="",quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===","){row.push(field);field="";}else if(c==="\n"){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];field="";}else field+=c;}
  if(field||row.length){row.push(field.replace(/\r$/,""));rows.push(row);}
  const [head,...data]=rows;return data.map(x=>Object.fromEntries(head.map((h,i)=>[h,x[i]??""])));
}
const [inventoryText,urlText,reviewSummaryText,gscText,importer,auditor,offlineAuditor,packageText]=await Promise.all([
  read("migration/inventory.csv"),read("migration/url-map.csv"),read("src/data/reviews-summary.json"),
  read("migration/gsc-top-urls.csv"),read("scripts/import-jekyll-to-emdash.mjs"),
  read("scripts/audit-stage6-preview.mjs"),read("scripts/audit-stage6-offline.mjs"),read("package.json")
]);
const inventory=csvRows(inventoryText),urls=csvRows(urlText),summary=JSON.parse(reviewSummaryText),pkg=JSON.parse(packageText);
const posts=inventory.filter(x=>x.type==="post").length,pages=inventory.filter(x=>x.type==="page").length;
assert.equal(posts,30,"Expected 30 source posts in the frozen inventory");
assert.equal(pages,67,"Expected 67 source pages in the frozen inventory");
assert.equal(urls.length,108,"Expected complete 108-row legacy URL map");
assert.equal(summary.reviewCount,515,"Expected 515 source review records in the baseline summary");
assert.match(importer,/--confirm-staging/,"Importer must require explicit staging confirmation");
assert.match(importer,/workers/,"Importer must reject production/custom-domain targets");
assert.match(importer,/blocked\.length/,"Importer must refuse to write when conversion blockers remain");
assert.match(importer,/content.*get/,"Importer must read existing entries before updates");
assert.match(importer,/--rev/,"Importer must use optimistic concurrency for updates");
assert.match(auditor,/CF_ACCESS_CLIENT_SECRET/,"Stage 6 crawler must authenticate through Access service token");
assert.match(auditor,/sitemapMissing/,"Stage 6 crawler must compare sitemap coverage");
assert.match(auditor,/brokenCount/,"Stage 6 crawler must report broken links/images");
assert.match(offlineAuditor,/canonicalPathChanges/,"Offline Stage 6 audit must compare canonical paths");
assert.ok(pkg.scripts["migration:prepare"],"migration:prepare script is missing");
assert.ok(pkg.scripts["migration:audit"],"migration:audit script is missing");
assert.ok(pkg.scripts["migration:audit:offline"],"migration:audit:offline script is missing");
const gscRows=gscText.split(/\r?\n/).filter(x=>x.trim()&&!x.startsWith("#")&&!x.startsWith("url,"));
console.log(JSON.stringify({posts,pages,urlMappings:urls.length,reviewCount:summary.reviewCount,gscExportRows:gscRows.length,checks:"passed"},null,2));
