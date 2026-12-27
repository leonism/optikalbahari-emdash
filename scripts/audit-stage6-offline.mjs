import assert from "node:assert/strict";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

function parseCsv(input) {
  const rows=[];let row=[],field="",quoted=false;
  for(let i=0;i<input.length;i++){const c=input[i];if(quoted){if(c==='"'&&input[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===","){row.push(field);field="";}else if(c==="\n"){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];field="";}else field+=c;}
  if(field||row.length){row.push(field.replace(/\r$/,""));rows.push(row);}
  const [header,...data]=rows;return data.map(r=>Object.fromEntries(header.map((h,i)=>[h,r[i]??""])));
}
const esc=v=>{const s=String(v??"");return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
const csv=(rows,cols)=>[cols.join(","),...rows.map(r=>cols.map(c=>esc(r[c])).join(","))].join("\n")+"\n";
const read=p=>readFile(p,"utf8");
const root=process.cwd(),stage5=path.join(root,"migration/stage5-output"),out=path.join(root,"migration/stage6-offline-output");
const [reportText,mapText,imageText,seoText,taxonomyText,urlText,databaseMigrationText]=await Promise.all([
 read(path.join(stage5,"import-report.json")),read(path.join(stage5,"content-map.json")),
 read(path.join(stage5,"image-check.csv")),read(path.join(stage5,"seo-diff-sample.csv")),
 read(path.join(stage5,"taxonomy-plan.json")),read(path.join(root,"migration/url-map.csv")),
 read(path.join(stage5,"database-migration-report.json")).catch(()=>null)
]);
const report=JSON.parse(reportText),contentMap=JSON.parse(mapText),images=parseCsv(imageText),seo=parseCsv(seoText),taxonomy=JSON.parse(taxonomyText),urls=parseCsv(urlText);
const databaseMigration=databaseMigrationText?JSON.parse(databaseMigrationText):null;
const duplicateSlugs=contentMap.filter((x,i,a)=>a.findIndex(y=>y.collection===x.collection&&y.slug===x.slug)!==i);
const brokenImages=images.filter(x=>x.status!=="ok");
const canonicalChanges=seo.filter(x=>x.old_canonical&&x.new_canonical&&new URL(x.old_canonical).pathname!==new URL(x.new_canonical).pathname).map(x=>({url:x.url,old:x.old_canonical,new:x.new_canonical}));
const checks={
  sourceContentCoverage:report.prepared===97&&report.posts===30&&report.pages===67,
  sourceReadClean:report.failed===0,
  conversionsClean:report.blocked===0,
  imageUrlsClean:report.brokenImages===0&&brokenImages.length===0,
  reviewsReconciled:report.reviews===515&&report.reviewsExcludedFromDisplay===2,
  taxonomyPlanComplete:(taxonomy.category||[]).length===4&&(taxonomy.tag||[]).length===10,
  urlMapCoverage:urls.length===108,
  seoDiffCoverage:seo.length===97,
  noDuplicateSlugs:duplicateSlugs.length===0
};
if(databaseMigration){
  checks.databaseMigrations=databaseMigration.checkPassed===true&&databaseMigration.target?.resourceId==="954f1451-3eb5-46a2-a756-c1ee6b102998"&&databaseMigration.finalPending===0&&databaseMigration.finalLock===null&&databaseMigration.unknownApplied===0;
}
const result={
 generatedAt:new Date().toISOString(),mode:"offline-preflight",sourceContent:report.prepared,
 posts:report.posts,pages:report.pages,reviews:report.reviews,reviewsExcluded:report.reviewsExcludedFromDisplay,
 uniqueImageUrls:[...new Set(images.map(x=>x.url))].length,imagesChecked:images.length,brokenImages:brokenImages.length,
 urlMappings:urls.length,seoRows:seo.length,categories:(taxonomy.category||[]).length,tags:(taxonomy.tag||[]).length,
 canonicalPathChanges:canonicalChanges,duplicateSlugs,checks,
 databaseMigrations:databaseMigration?{checkPassed:databaseMigration.checkPassed,target:databaseMigration.target?.resourceId,finalPending:databaseMigration.finalPending,finalLock:databaseMigration.finalLock}:"pending: EmDash D1 migration report not generated yet",
 gscTopUrls:"pending: Search Console export has not been supplied",
 livePreviewAudit:"pending: authenticated access to Cloudflare Worker Preview is not yet available"
};
await mkdir(out,{recursive:true});
await writeFile(path.join(out,"offline-parity-report.json"),JSON.stringify(result,null,2)+"\n");
await writeFile(path.join(out,"canonical-path-review.csv"),csv(canonicalChanges,["url","old","new"]));
await writeFile(path.join(out,"offline-parity-report.md"),"# Stage 6 offline parity preflight\n\n"+JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify({checks,canonicalPathChanges:canonicalChanges.length,output:out},null,2));
assert.ok(Object.values(checks).every(Boolean),"Stage 6 offline parity preflight failed.");
