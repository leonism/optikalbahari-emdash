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
const [reportText,mapText,imageText,seoText,taxonomyText,urlText,databaseMigrationText,gscText,gscInspectionText]=await Promise.all([
 read(path.join(stage5,"import-report.json")),read(path.join(stage5,"content-map.json")),
 read(path.join(stage5,"image-check.csv")),read(path.join(stage5,"seo-diff-sample.csv")),
 read(path.join(stage5,"taxonomy-plan.json")),read(path.join(root,"migration/url-map.csv")),
 read(path.join(stage5,"database-migration-report.json")).catch(()=>null),read(path.join(root,"migration/gsc-top-urls.csv")),read(path.join(root,"migration/gsc-url-inspections.csv"))
]);
const report=JSON.parse(reportText),contentMap=JSON.parse(mapText),images=parseCsv(imageText),seo=parseCsv(seoText),taxonomy=JSON.parse(taxonomyText),urls=parseCsv(urlText);
const databaseMigration=databaseMigrationText?JSON.parse(databaseMigrationText):null;
const gscRows=parseCsv(gscText).filter(x=>x.url&&!x.url.startsWith("#"));
const gscMeta=Object.fromEntries(gscText.split(/\r?\n/).filter(x=>x.startsWith("# ")&&x.includes("=")).map(x=>{const i=x.indexOf("=");return [x.slice(2,i).trim(),x.slice(i+1).trim()];}));
const gscPath=row=>new URL(row.url).pathname;
const specialGscRoute=p=>p==="/"||p==="/404"||p==="/posts/"||(p.startsWith("/posts/page/")&&Number.isInteger(Number(p.slice("/posts/page/".length).replace("/",""))));
const gscSpecialRoutes=gscRows.filter(x=>specialGscRoute(gscPath(x)));
const gscUnmappedContentUrls=gscRows.filter(x=>!specialGscRoute(gscPath(x))&&!urls.some(u=>u.old_url===gscPath(x)||u.new_url===gscPath(x))).map(x=>({url:x.url,clicks:Number(x.clicks),impressions:Number(x.impressions),reason:"Not present in the frozen URL map; manual redirect/canonical review required"}));
const gscSummary={property:gscMeta.property||null,range:{startDate:gscMeta.start_date||null,endDate:gscMeta.end_date||null,settledThrough:gscMeta.settled_through||null},dataSource:gscMeta.data_source||null,rowCount:gscRows.length,totals:{clicks:Number(gscMeta.clicks||0),impressions:Number(gscMeta.impressions||0),ctrPercent:Number(gscMeta.ctr_percent||0),averagePosition:Number(gscMeta.average_position||0)},specialRouteUrls:gscSpecialRoutes.map(x=>x.url),unmappedContentUrls:gscUnmappedContentUrls,top20:gscRows.slice(0,20).map(x=>({url:x.url,clicks:Number(x.clicks),impressions:Number(x.impressions)}))};
const duplicateSlugs=contentMap.filter((x,i,a)=>a.findIndex(y=>y.collection===x.collection&&y.slug===x.slug)!==i);
const approvedReviewPhotoOmissions=images.filter(x=>x.status==="omitted_approved_http_403"||x.status==="omitted_approved_review_photo");
const invalidApprovedOmissions=approvedReviewPhotoOmissions.filter(x=>x.kind!=="review_photo"||!/^https:\/\/lh3\.googleusercontent\.com\/grass-cs\//i.test(x.url));
const rateLimitedImages=images.filter(x=>x.status==="http_429");
const unverifiedImages=images.filter(x=>x.status==="pending_http_check");
const brokenImages=images.filter(x=>x.status!=="ok"&&x.status!=="omitted_approved_http_403"&&x.status!=="omitted_approved_review_photo"&&x.status!=="http_429"&&x.status!=="pending_http_check");
const legacyCanonicalSampleDifferences=seo.filter(x=>x.old_canonical&&x.new_canonical&&new URL(x.old_canonical).pathname!==new URL(x.new_canonical).pathname).map(x=>({url:x.url,old:x.old_canonical,new:x.new_canonical}));
const gscInspectionRows=parseCsv(gscInspectionText).filter(x=>x.url&&!x.url.startsWith("#"));
const gscCanonicalMismatches=gscInspectionRows.filter(x=>x.user_canonical&&x.google_canonical&&(x.user_canonical!==x.url||x.google_canonical!==x.url));
const gscCanonicalUnknowns=gscInspectionRows.filter(x=>!x.user_canonical||!x.google_canonical);
const canonicalChanges=gscCanonicalMismatches;
const checks={
  sourceContentCoverage:report.prepared===97&&report.posts===30&&report.pages===67,
  sourceReadClean:report.failed===0,
  conversionsClean:report.blocked===0,
  imageUrlsClean:report.brokenImages===0&&brokenImages.length===0&&approvedReviewPhotoOmissions.length===50&&invalidApprovedOmissions.length===0,
  reviewsReconciled:report.reviews===515&&report.reviewsExcludedFromDisplay===2,
  taxonomyPlanComplete:(taxonomy.category||[]).length===4&&(taxonomy.tag||[]).length===10,
  urlMapCoverage:urls.length===109,
  seoDiffCoverage:seo.length===97,
  noDuplicateSlugs:duplicateSlugs.length===0,
  gscTopUrlsExport:gscRows.length>0&&gscMeta.property==="sc-domain:optikalbahari.com",
  gscInspectionCoverage:gscInspectionRows.length===23,
  canonicalParity:gscInspectionRows.length===23&&gscCanonicalMismatches.length===0
};
if(databaseMigration){
  checks.databaseMigrations=databaseMigration.checkPassed===true&&databaseMigration.target?.resourceId==="954f1451-3eb5-46a2-a756-c1ee6b102998"&&databaseMigration.finalPending===0&&databaseMigration.finalLock===null&&databaseMigration.unknownApplied===0;
}
const result={
 generatedAt:new Date().toISOString(),mode:"offline-preflight",sourceContent:report.prepared,
 posts:report.posts,pages:report.pages,reviews:report.reviews,reviewsExcluded:report.reviewsExcludedFromDisplay,
 uniqueImageUrls:[...new Set(images.map(x=>x.url))].length,imagesChecked:images.length,brokenImages:brokenImages.length,rateLimitedImages:rateLimitedImages.length,unverifiedImages:unverifiedImages.length,imageUrlsFullyVerified:rateLimitedImages.length===0&&unverifiedImages.length===0,warnings:[...(rateLimitedImages.length?[`${rateLimitedImages.length} image URLs were rate-limited (HTTP 429) and remain unverified.`]:[]),...(unverifiedImages.length?[`${unverifiedImages.length} image URLs were not network-checked in the offline preflight.`]:[])],approvedReviewPhotoOmissions:approvedReviewPhotoOmissions.length,invalidApprovedOmissions:invalidApprovedOmissions.length,
 urlMappings:urls.length,seoRows:seo.length,categories:(taxonomy.category||[]).length,tags:(taxonomy.tag||[]).length,
 canonicalPathChanges:canonicalChanges,legacyCanonicalSampleDifferences,gscCanonicalInspection:{inspected:gscInspectionRows.length,indexed:gscInspectionRows.filter(x=>x.coverage_state==="Submitted and indexed").length,crawledNotIndexed:gscInspectionRows.filter(x=>x.coverage_state==="Crawled - currently not indexed").length,unknown:gscInspectionRows.filter(x=>x.coverage_state==="URL is unknown to Google").length,mismatches:gscCanonicalMismatches.length,canonicalUnknowns:gscCanonicalUnknowns.map(x=>x.url)},duplicateSlugs,checks,
 databaseMigrations:databaseMigration?{checkPassed:databaseMigration.checkPassed,target:databaseMigration.target?.resourceId,finalPending:databaseMigration.finalPending,finalLock:databaseMigration.finalLock}:"pending: EmDash D1 migration report not generated yet",
 gscTopUrls:gscSummary,
 livePreviewAudit:"pending: authenticated access to Cloudflare Worker Preview is not yet available"
};
await mkdir(out,{recursive:true});
await writeFile(path.join(out,"offline-parity-report.json"),JSON.stringify(result,null,2)+"\n");
await writeFile(path.join(out,"canonical-path-review.csv"),csv(canonicalChanges,["url","old","new"]));
await writeFile(path.join(out,"legacy-canonical-baseline-review.csv"),csv(legacyCanonicalSampleDifferences,["url","old","new"]));
await writeFile(path.join(out,"gsc-url-review.csv"),csv(gscUnmappedContentUrls,["url","clicks","impressions","reason"]));
await writeFile(path.join(out,"offline-parity-report.md"),"# Stage 6 offline parity preflight\n\n"+JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify({checks,canonicalPathChanges:canonicalChanges.length,gscRows:gscRows.length,gscUnmappedContentUrls:gscUnmappedContentUrls.length,gscCanonicalMismatches:gscCanonicalMismatches.length,gscCanonicalInspections:gscInspectionRows.length,output:out},null,2));
assert.ok(Object.values(checks).every(Boolean),"Stage 6 offline parity preflight failed.");
