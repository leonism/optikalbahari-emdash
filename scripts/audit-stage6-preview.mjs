#!/usr/bin/env node
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const base=process.env.PREVIEW_URL,id=process.env.CF_ACCESS_CLIENT_ID,secret=process.env.CF_ACCESS_CLIENT_SECRET;
if(!base||!id||!secret)throw Error("Set PREVIEW_URL, CF_ACCESS_CLIENT_ID and CF_ACCESS_CLIENT_SECRET.");
const root=process.cwd(),out=path.resolve("migration/stage6-output");
const headers={"CF-Access-Client-Id":id,"CF-Access-Client-Secret":secret,"Accept-Encoding":"br, gzip"};
const esc=v=>{const s=String(v??"");return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
const csv=(rows,cols)=>[cols.join(","),...rows.map(r=>cols.map(c=>esc(r[c])).join(","))].join("\n")+"\n";
function parseCsv(input){const rows=[];let row=[],field="",q=false;for(let i=0;i<input.length;i++){const c=input[i];if(q){if(c==='"'&&input[i+1]==='"'){field+='"';i++;}else if(c==='"')q=false;else field+=c;}else if(c==='"'&&!field)q=true;else if(c===","){row.push(field);field="";}else if(c==="\n"){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];field="";}else field+=c;}if(field||row.length){row.push(field.replace(/\r$/,""));rows.push(row);}const [h,...d]=rows;return d.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]??""])));}
const decode=s=>String(s||"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim();
function meta(html,name,attribute){for(const m of html.matchAll(/<meta\b[^>]*>/gi)){const tag=m[0],a=tag.match(/\b(name|property)=["']([^"']+)["']/i),c=tag.match(/\bcontent=["']([^"']*)["']/i);if(a&&c&&a[1].toLowerCase()===attribute&&a[2]===name)return decode(c[1]);}return "";}
function extract(html){
 const title=decode(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g,"")||"");
 const canonical=html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1]||"";
 const h1=decode(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,"")||"");
 const alts=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>decode(m[0].match(/\balt=["']([^"']*)["']/i)?.[1]||""));
 const linkTitles=[...html.matchAll(/<a\b[^>]*>/gi)].map(m=>decode(m[0].match(/\btitle=["']([^"']*)["']/i)?.[1]||"")).filter(Boolean);
 const jsonld=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1].trim());
 return {title,description:meta(html,"description","name"),canonical,og_title:meta(html,"og:title","property"),og_description:meta(html,"og:description","property"),og_image:meta(html,"og:image","property"),h1,alts,linkTitles,jsonld};
}
async function request(url,method="GET"){try{const sameOrigin=new URL(url,base).origin===new URL(base).origin;const requestHeaders=sameOrigin?headers:{"Accept-Encoding":"br, gzip"};return await fetch(url,{method,redirect:"manual",headers:requestHeaders});}catch(e){return {status:0,headers:new Headers(),url,statusText:String(e)};}}
async function check(url){let r=await request(url,"HEAD");if(r.status===405||r.status===403)r=await request(url);return r;}
async function pool(items,n,fn){const out=new Array(items.length);let i=0;await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(true){const x=i++;if(x>=items.length)return;out[x]=await fn(items[x]);}}));return out;}
const [mapText,baseText,inventoryText]=await Promise.all([readFile(path.join(root,"migration/url-map.csv"),"utf8"),readFile(path.join(root,"migration/baseline-live.json"),"utf8"),readFile(path.join(root,"migration/inventory.csv"),"utf8")]);
const mappings=parseCsv(mapText),inventory=parseCsv(inventoryText).filter(x=>["post","page"].includes(x.type)),baseline=JSON.parse(baseText),baselineByUrl=new Map(baseline.map(x=>[x.url,x]));
if(inventory.length!==97||mappings.length!==108)throw Error("Stage 6 requires all 97 post/page inventory records and 108 URL-map records.");
const urlAudit=[],redirectAudit=[],broken=[],images=new Set(),links=new Set();
for(const m of mappings){
 const url=new URL(m.old_url,base).toString(),r=await request(url);let final=r,location=r.headers.get("location")||"";
 if([301,302,303,307,308].includes(r.status)&&location){const dest=new URL(location,url).toString();redirectAudit.push({source:m.old_url,status:r.status,location:dest,expected:m.new_url,match:new URL(m.new_url,base).pathname===new URL(dest).pathname?"yes":"no"});final=await request(dest);}
 let fields={},html="";
 if(final.status===200&&/text\/html/i.test(final.headers.get("content-type")||"")){
  html=await final.text();fields=extract(html);
  for(const match of html.matchAll(/<(?:img|source)\b[^>]*>/gi)){const s=match[0].match(/\b(?:src|srcset)=["']([^"'\s,]+)/i)?.[1];if(s){try{images.add(new URL(s,base).toString());}catch{}}}
  for(const match of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>/gi)){try{const u=new URL(match[1],base);if(u.origin===new URL(base).origin)links.add(u.toString());}catch{}}
 }
 const before=baselineByUrl.get(m.old_url)||{};
 const statusPass=final.status===200&&(r.status===200||([301,308].includes(r.status)&&new URL(m.new_url,base).pathname===new URL(location,url).pathname));
 urlAudit.push({url:m.old_url,expected:m.new_url,source_status:r.status,final_status:final.status,final_url:final.url||"",title:fields.title,baseline_title:before.title||"",title_match:!!fields.title&&(!before.title||fields.title===before.title),description_present:!!fields.description,canonical:fields.canonical,canonical_match:!!fields.canonical&&(!before.canonical||fields.canonical===before.canonical),og_image:fields.og_image,og_image_match:!before.og_image||fields.og_image===before.og_image,h1:fields.h1,jsonld_count:fields.jsonld?.length||0,status_pass:statusPass?"yes":"no"});
 if(!statusPass)broken.push({type:"url",url:m.old_url,status:r.status});
}
const imageResults=await pool([...images],8,async url=>{const r=await check(url);return {type:"image",url,status:r.status};});
const linkResults=await pool([...links],8,async url=>{const r=await check(url);return {type:"link",url,status:r.status};});
for(const r of [...imageResults,...linkResults])if(r.status<200||r.status>=400)broken.push(r);
const endpointPaths=["/sitemap.xml","/sitemap-images.xml","/robots.txt","/llms.txt","/llms-full.txt","/feed.xml","/.well-known/agent-card.json","/.well-known/mcp/server-card.json","/.well-known/oauth-protected-resource","/.well-known/api-catalog"];
const endpoints=await pool(endpointPaths,6,async p=>{const r=await request(new URL(p,base));return {path:p,status:r.status,contentType:r.headers.get("content-type")||""};});
const sm=await request(new URL("/sitemap.xml",base));let sitemapUrls=[];if(sm.status===200){const xml=await sm.text();sitemapUrls=[...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(m=>decode(m[1]));}
const destinationByOldUrl=new Map(mappings.map(m=>[m.old_url,m.new_url]));
const expected=new Set(["/",...inventory.map(item=>new URL(destinationByOldUrl.get(item.old_url)||item.old_url,base).pathname)]),sitemapPaths=new Set(sitemapUrls.map(u=>{try{return new URL(u,base).pathname;}catch{return u;}})),missing=[...expected].filter(u=>!sitemapPaths.has(u));
const htmlAudit=urlAudit.filter(x=>x.title||x.baseline_title);
const report={generatedAt:new Date().toISOString(),previewUrl:base,urlsAudited:urlAudit.length,htmlPagesAudited:htmlAudit.length,redirects:redirectAudit.length,imageUrlsChecked:imageResults.length,internalLinksChecked:linkResults.length,brokenCount:broken.length,sitemapUrlCount:sitemapUrls.length,sitemapMissing:missing,endpointChecks:endpoints,manualGscReview:"pending: migration/gsc-top-urls.csv is still a placeholder",checks:{contentInventoryCoverage:inventory.length===97&&mappings.length===108,urlCoverage:urlAudit.length===mappings.length,allUrlStatuses:urlAudit.every(x=>x.status_pass==="yes"),metaDescriptions:htmlAudit.every(x=>x.description_present),canonicals:htmlAudit.every(x=>x.canonical_match),noBrokenResources:broken.length===0,sitemapCoverage:missing.length===0,endpoints:endpoints.every(x=>x.status===200)}};
await mkdir(out,{recursive:true});
await writeFile(path.join(out,"url-audit.csv"),csv(urlAudit,Object.keys(urlAudit[0]||{url:""})));
await writeFile(path.join(out,"redirect-audit.csv"),csv(redirectAudit,["source","status","location","expected","match"]));
await writeFile(path.join(out,"broken-links-images.csv"),csv(broken,["type","url","status"]));
await writeFile(path.join(out,"parity-report.json"),JSON.stringify(report,null,2)+"\n");
await writeFile(path.join(out,"parity-report.md"),"# Stage 6 preview parity report\n\n"+JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({previewUrl:base,urlsAudited:report.urlsAudited,redirects:report.redirects,images:report.imageUrlsChecked,links:report.internalLinksChecked,broken:report.brokenCount,sitemapMissing:missing.length,checks:report.checks,output:out},null,2));
if(Object.values(report.checks).some(x=>x!==true))process.exitCode=2;
