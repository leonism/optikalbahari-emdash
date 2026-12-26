#!/usr/bin/env node
/**
 * Derive reviewable Stage 5 mapping artifacts from the deterministic import plan.
 * Does not write to EmDash or modify source files.
 */
import fs from "node:fs/promises";
import path from "node:path";
const root=process.cwd();
const plan=JSON.parse(await fs.readFile(path.join(root,"migration/import-plan.json"),"utf8"));
const records=plan.records||[];
const csv=(rows,cols)=>[cols.join(","),...rows.map(r=>cols.map(c=>{const s=String(r[c]??"");return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}).join(","))].join("\n")+"\n";
const seo=records.map(r=>({source:r.source,collection:r.collection,slug:r.slug,legacy_path:r.oldUrl,seo_title:r.data.title,seo_description:r.data.seo_description,seo_keywords:r.data.seo_keywords,og_title:r.data.og_title||r.data.title,og_description:r.data.og_description||r.data.seo_description,og_image:r.data.og_image?.src||"",twitter_title:r.data.twitter_title||r.data.title,twitter_description:r.data.twitter_description||r.data.seo_description,lang:r.data.lang,featured_image_alt:r.data.featured_image?.alt||""}));
await fs.writeFile(path.join(root,"migration/seo-field-map.csv"),csv(seo,Object.keys(seo[0]||{source:""})));
const images=[];
for(const r of records){for(const match of r.data.content.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)]+)\)/g)){const url=match[1];if(url)images.push({source:r.source,legacy_path:r.oldUrl,url,expected_unchanged:"no",status:"not_checked",note:"Generated from Jekyll background or Cloudinary include; verify public ID and transformation before import."});}}
await fs.writeFile(path.join(root,"migration/cloudinary-url-map.csv"),csv(images,Object.keys(images[0]||{source:""})));
await fs.writeFile(path.join(root,"migration/image-check.csv"),csv(images.map(x=>({url:x.url,status:x.status,source:x.source,note:x.note})),["url","status","source","note"]));
const report={
 generatedAt:new Date().toISOString(),
 sourceInventory:plan.summary.inventoryCount,
 planned:plan.summary.plannedCount,
 failed:plan.summary.failedCount,
 unresolvedLiquid:plan.summary.unresolvedLiquidCount,
 posts:plan.summary.collections.posts,
 pages:plan.summary.collections.pages, reviews:plan.summary.reviewCount,
 taxonomyTerms:plan.summary.taxonomyTerms,
 idempotencyKey:"legacy_path",
 writeMode:"No remote writes performed by this artifact-preparation step.",
 artifacts:["migration/import-plan.json","migration/import-report.json","migration/content-map.json (created only after --apply)","migration/seo-field-map.csv","migration/cloudinary-url-map.csv","migration/image-check.csv","migration/reviews-import.json"]
};
await fs.writeFile(path.join(root,"migration/stage5-artifact-summary.json"),JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify(report,null,2));
if(plan.failures?.length||plan.summary.plannedCount!==plan.summary.inventoryCount)process.exitCode=1;
