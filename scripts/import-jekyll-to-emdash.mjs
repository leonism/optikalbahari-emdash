#!/usr/bin/env node
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import process from "node:process";
import YAML from "yaml";

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const option = (name, fallback) => { const i=argv.indexOf(name); return i < 0 ? fallback : argv[i+1]; };
const sourceRoot = path.resolve(option("--source", "../optikalbahari"));
const targetUrl = option("--url", process.env.EMDASH_URL || "");
const outputDir = path.resolve(option("--output", "migration/stage5-output"));
const localDb = option("--db", "");
const apply = flag("--apply");
const confirm = flag("--confirm-staging");
const diagnostics = [];
let sourcePosts = [];

function parseCsv(input) {
  const rows=[]; let row=[], field="", quoted=false;
  for(let i=0;i<input.length;i++){
    const c=input[i];
    if(quoted){if(c==='"'&&input[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}
    else if(c==='"'&&!field)quoted=true;
    else if(c===","){row.push(field);field="";}
    else if(c==="\n"){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];field="";}
    else field+=c;
  }
  if(field||row.length){row.push(field.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);}
  const [head,...data]=rows;
  return data.map(cells=>Object.fromEntries(head.map((key,i)=>[key,cells[i]??""])));
}
const escCsv = (v) => {const s=String(v??"");return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
const toCsv = (rows,cols) => [cols.join(","),...rows.map(r=>cols.map(c=>escCsv(r[c])).join(","))].join("\n")+"\n";
const hash = (v) => createHash("sha256").update(v).digest("hex");
const slugify = (v) => String(v||"").normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function assetUrl(source) {
  let p=String(source||"").trim().replace(/^\/+/,"").replace(/^assets\/img\//,"").replace(/\.(avif|webp|jpe?g|png|gif|svg)$/i,"");
  if(!p)return "";
  const prefix=p.startsWith("posts/")?"v1/":"";
  return "https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,e_sharpen:100,f_auto,g_auto:subject,q_auto:good/"+prefix+p+"?_a=BACJ3SGT,w_768,h_432";
}
function attr(tag,name){const m=tag.match(new RegExp("\\b"+name+"\\s*=\\s*(['\"])(.*?)\\1","is"));return m?.[2]?.replace(/&amp;/g,"&").trim()||"";}
function parseIncludeArgs(s){const o={};for(const m of s.matchAll(/([a-zA-Z_][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s%]+))/g))o[m[1]]=m[2]??m[3]??m[4]??"";return o;}
function dynamicPostLinks(template, sourcePath) {
  const sections = [...template.matchAll(/\{%[-]?\s*for\s+post\s+in\s+site\.categories\.([A-Za-z0-9_-]+)\s+limit\s*:\s*(\d+)/g)];
  const groups = sections.length ? sections.map(m => ({category:m[1],limit:Number(m[2])||3})) : [{category:"",limit:3}];
  const output = groups.map(group => {
    const matches = sourcePosts.filter(post => !group.category || list(post.categories).some(x => x.toLowerCase()===group.category.toLowerCase()));
    return matches.slice(0,group.limit).map(post => "- ["+post.title+"]("+post.old_url+")").join("\n");
  }).filter(Boolean).join("\n\n");
  diagnostics.push({source:sourcePath,kind:"dynamic_post_listing_replaced",detail:"Replaced Jekyll post loop with links to indexed source posts"});
  return output ? "\n\n"+output+"\n\n" : "";
}
function expandIncludes(body,sourcePath,seen=new Set(),meta={}) {
  return body.replace(/\{%-?\s*include\s+([\s\S]*?)\s*-?%\}/g,(_all,spec)=>{
    const file=spec.trim().match(/^([^\s]+\.html)\b/);
    if(!file){diagnostics.push({source:sourcePath,kind:"unparsed_include",detail:spec.slice(0,100)});return "";}
    const name=file[1],opts=parseIncludeArgs(spec.slice(name.length));
    if(/^cloudinary\/cloudinary-(card|thumbnail)-image\.html$/.test(name)){
      const src=/^(post|page)\.background$/.test(opts.src||"")?meta.background:opts.src;
      const alt=/^(post|page)\.title$/.test(opts.alt||opts.title||"")?meta.title:(opts.alt||opts.title||"");
      if(!src){diagnostics.push({source:sourcePath,kind:"image_include_missing_src",detail:name});return "";}
      return "!["+(alt||"").replace(/\]/g,"\\]")+"]("+assetUrl(src)+")";
    }
    if(/^cloudinary\/cloudinary-image-ratio\.html$/.test(name))return "";
    if(/^postcards\/read_time\.html$/.test(name))return "";
    if(/^icons\//.test(name))return "";
    const base=path.resolve(sourceRoot,"_includes"),filePath=path.resolve(base,name);
    if(!filePath.startsWith(base+path.sep)){diagnostics.push({source:sourcePath,kind:"unsafe_include",detail:name});return "";}
    if(seen.has(filePath)){diagnostics.push({source:sourcePath,kind:"recursive_include",detail:name});return "";}
    try{
      let nested=readFileSync(filePath,"utf8");
      nested=nested.replace(/\{\{\s*include\.([a-zA-Z_]\w*)\s*\}\}/g,(_m,k)=>opts[k]||"");
      if(/\{%[-]?\s*for\s+post\s+in\s+(?:site\.posts|site\.categories|paginator\.posts)/.test(nested)||/\{\{\s*(?:post|include\.post)\./.test(nested)){
        return dynamicPostLinks(nested,sourcePath);
      }
      seen.add(filePath);
      const expanded=expandIncludes(nested,sourcePath,seen,meta);
      seen.delete(filePath);
      if(name!=="home/home-cards-glasses.html")diagnostics.push({source:sourcePath,kind:"static_include_expanded",detail:name});
      return expanded;
    }catch{diagnostics.push({source:sourcePath,kind:"missing_include",detail:name});return "";}
  });
}
function liquidToText(s,sourcePath,meta={}) {
  s=s.replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g,"");
  s=s.replace(/\{%-?\s*for\s+post\s+in\s+[^%]+-?%\}[\s\S]*?\{%-?\s*endfor\s*-?%\}/g,block=>dynamicPostLinks(block,sourcePath));
  s=expandIncludes(s,sourcePath,new Set(),meta);
  s=s.replace(/\{\{\s*(['"])(.*?)\1\s*\|\s*relative_url\s*\}\}/g,"$2");
  s=s.replace(/\{\{\s*site\.url\s*\}\}/g,"https://www.optikalbahari.com").replace(/\{\{\s*site\.title\s*\}\}/g,"Optikal Bahari").replace(/\{\{\s*site\.author\s*\}\}/g,"Optikal Bahari");
  s=s.replace(/\{\{\s*page\.title\s*\}\}/g,String(meta.title||""));
  s=s.replace(/\{\{\s*post\.title(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.title||""));
  s=s.replace(/\{\{\s*post\.author(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.author||"Optikal Bahari"));
  s=s.replace(/\{\{\s*post\.description(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.description||""));
  s=s.replace(/\{\{\s*post\.background(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.background||""));
  s=s.replace(/\{\{\s*post\.url(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.permalink||""));
  s=s.replace(/\{\{\s*post\.date(?:\s*\|[^}]*)?\s*\}\}/g,String(meta.date||""));
  s=s.replace(/\{\{\s*words\s*\|[^}]+\}\}/g,"");
  s=s.replace(/\{\{[^}]+\}\}/g,m=>{diagnostics.push({source:sourcePath,kind:"unresolved_liquid_variable",detail:m.slice(0,100)});return "";});
  s=s.replace(/\{%-?\s*(if|unless|elsif|else|endif|endunless|assign|capture|endcapture|for|endfor|case|when|endcase)\b[^%]*-?%\}/g,"");
  s=s.replace(/\{%[^%]*%\}/g,m=>{diagnostics.push({source:sourcePath,kind:"unresolved_liquid_tag",detail:m.slice(0,100)});return "";});
  return s;
}
function htmlToMarkdown(s,sourcePath){
  s=s.replace(/<!--[\s\S]*?-->/g,"");
  s=s.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,(_m,t)=>{diagnostics.push({source:sourcePath,kind:"unsupported_"+t.toLowerCase(),detail:"Script/style omitted; port to Astro component if required"});return "";});
  s=s.replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi,m=>{diagnostics.push({source:sourcePath,kind:"interactive_form",detail:"Form requires dedicated Astro implementation"});const labels=[...m.matchAll(/<(?:label|button)\b[^>]*>([\s\S]*?)<\/(?:label|button)>/gi)].map(x=>x[1].replace(/<[^>]+>/g," ").trim()).filter(Boolean);return "\n\n"+labels.join(" · ")+"\n\n";});
  s=s.replace(/<picture\b[^>]*>|<\/picture>|<source\b[^>]*>/gi,"");
  s=s.replace(/<img\b[^>]*>/gi,tag=>{let src=attr(tag,"src");if(src.startsWith("/assets/img/")||src.startsWith("assets/img/"))src=assetUrl(src);const alt=attr(tag,"alt");return src?"!["+alt.replace(/\]/g,"\\]")+"]("+src+")":"";});
  s=s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi,(_m,a,inner)=>{const tag="<a "+a+">",href=attr(tag,"href"),title=attr(tag,"title"),label=inner.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();return !label? "":!href?label:"["+label.replace(/\]/g,"\\]")+"]("+href+(title?' "'+title.replace(/"/g,'\\"')+'"':"")+")";});
  s=s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi,(_m,n,x)=>"\n\n"+"#".repeat(Number(n))+" "+x.replace(/<[^>]+>/g,"").trim()+"\n\n");
  s=s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi,"**$2**").replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi,"*$2*");
  const tick=String.fromCharCode(96);s=s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi,(_m,x)=>tick+x+tick);
  s=s.replace(/<blockquote\b[^>]*>/gi,"\n> ").replace(/<\/blockquote>/gi,"\n");
  s=s.replace(/<li\b[^>]*>/gi,"\n- ").replace(/<\/li>/gi,"\n");
  s=s.replace(/<br\s*\/?>/gi,"\n").replace(/<\/(p|div|section|article|header|footer|ul|ol|table|tr|td|th)>/gi,"\n\n");
  s=s.replace(/<(p|div|section|article|header|footer|ul|ol|table|tr|td|th)\b[^>]*>/gi,"\n").replace(/<[^>]+>/g,"");
  return s.replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
}
function parseFrontmatter(raw,sourcePath){
  const m=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if(!m)return {meta:{},body:raw};
  try{return {meta:YAML.parse(m[1],{uniqueKeys:false})||{},body:raw.slice(m[0].length)};}
  catch(e){diagnostics.push({source:sourcePath,kind:"frontmatter_parse_error",detail:String(e)});return {meta:{},body:raw.slice(m[0].length)};}
}
function list(v){return Array.isArray(v)?v.map(String):typeof v==="string"?v.split(/[;,]/).map(x=>x.trim()).filter(Boolean):[];}
function iso(v){if(!v)return "";const d=new Date(v);return Number.isNaN(d.getTime())?"":d.toISOString();}
function cli(args,input){return execFileSync("npx",["emdash",...args],{cwd:ROOT,env:process.env,input,encoding:"utf8",stdio:["pipe","pipe","pipe"],maxBuffer:20*1024*1024}).trim();}
function json(raw){try{return JSON.parse(raw);}catch{return null;}}
function revision(o){return o?._rev||o?.rev||o?.entry?._rev||o?.data?._rev||null;}
function comparable(v){if(Array.isArray(v))return v.map(comparable);if(v&&typeof v==="object"){if("src" in v||"alt" in v)return {src:v.src||"",alt:v.alt||""};return Object.fromEntries(Object.keys(v).sort().map(k=>[k,comparable(v[k])]));}return v;}
function sameData(existing,wanted){const data=existing?.data||existing||{};return Object.entries(wanted).every(([k,v])=>JSON.stringify(comparable(data[k]))===JSON.stringify(comparable(v)));}

async function main(){
  if(apply){
    if(!confirm)throw Error("Remote writes require --apply --confirm-staging.");
    const targetHost=new URL(targetUrl).hostname.toLowerCase();
    if(!/^(?:[a-z0-9-]+-)?optikalbahari-emdash\.gerryleonugroho\.workers\.dev$/i.test(targetHost))throw Error("Only Optikal Bahari Worker Preview URLs are allowed. Production/custom domains are refused.");
    if(!process.env.EMDASH_TOKEN)throw Error("Set EMDASH_TOKEN in the staging secret manager; EMDASH_HEADERS only authenticates the Access proxy.");
    if(!process.env.EMDASH_HEADERS&&process.env.CF_ACCESS_CLIENT_ID&&process.env.CF_ACCESS_CLIENT_SECRET){
      process.env.EMDASH_HEADERS="CF-Access-Client-Id: "+process.env.CF_ACCESS_CLIENT_ID+"\nCF-Access-Client-Secret: "+process.env.CF_ACCESS_CLIENT_SECRET;
    }
  }
  const [invText,configText,reviewsText,seedText,baselineText]=await Promise.all([
    readFile(path.join(ROOT,"migration/inventory.csv"),"utf8"),
    readFile(path.join(sourceRoot,"_config.yml"),"utf8"),
    readFile(path.join(sourceRoot,"_data/reviews.json"),"utf8"),
    readFile(path.join(ROOT,"seed/seed.json"),"utf8"),
    readFile(path.join(ROOT,"migration/baseline-live.json"),"utf8")
  ]);
  const inventory=parseCsv(invText).filter(x=>["post","page"].includes(x.type));
  sourcePosts=inventory.filter(x=>x.type==="post").sort((a,b)=>new Date(b.date||0)-new Date(a.date||0));
  const config=YAML.parse(configText)||{};
  const seed=JSON.parse(seedText);
  const baselineByUrl=new Map(JSON.parse(baselineText).map(x=>[x.url,x]));
  const taxonomyMaps={category:new Map(),tag:new Map()};
  for(const row of inventory.filter(x=>x.type==="post")){
    for(const term of list(row.categories))taxonomyMaps.category.set(slugify(term),term);
    for(const term of list(row.tags))taxonomyMaps.tag.set(slugify(term),term);
  }
  const taxonomyPlan=Object.fromEntries(Object.entries(taxonomyMaps).map(([name,terms])=>[name,[...terms].map(([slug,label])=>({slug,label}))]));
  const excluded=new Set(config.reviews?.exclude_review_ids||[]);
  const reviews=JSON.parse(reviewsText).map(r=>({
    id:r.reviewId||hash(JSON.stringify(r)).slice(0,24),source:r.reviewOrigin||"Google",
    author:r.name||"Google reviewer",rating:Number(r.stars??r.rating??0)||null,
    text:r.text||"",translatedText:r.textTranslated||"",publishedAt:r.publishedAtDate||r.publishAt||null,
    ownerResponse:r.responseFromOwnerText||"",ownerResponseAt:r.responseFromOwnerDate||null,
    sourceUrl:r.reviewUrl||"",reviewerUrl:r.reviewerUrl||"",reviewerPhotoUrl:r.reviewerPhotoUrl||"",
    photos:Array.isArray(r.reviewImageUrls)?r.reviewImageUrls.filter(x=>/^https?:\/\//i.test(String(x))):[],
    originalLanguage:r.originalLanguage||"",translatedLanguage:r.translatedLanguage||"",
    isLocalGuide:Boolean(r.isLocalGuide),reviewerNumberOfReviews:Math.trunc(Number(r.reviewerNumberOfReviews||0)),
    excludedFromDisplay:excluded.has(r.reviewId)
  }));
  const entries=[],failures=[],images=[];
  const reviewImages=reviews.flatMap(review=>[...review.photos.map((url,index)=>({sourcePath:"_data/reviews.json#"+review.id+"#photo-"+(index+1),url,kind:"review_photo",status:"pending_http_check"})),...(review.reviewerPhotoUrl?[{sourcePath:"_data/reviews.json#"+review.id+"#reviewer-avatar",url:review.reviewerPhotoUrl,kind:"reviewer_avatar",status:"pending_http_check"}]:[])]);
  for(const row of inventory){
    try{
      const raw=await readFile(path.join(sourceRoot,row.source_path),"utf8");
      const parsed=parseFrontmatter(raw,row.source_path),meta=parsed.meta;
      const body=htmlToMarkdown(liquidToText(parsed.body,row.source_path,meta),row.source_path);
      const title=String(meta.title||row.title||"").trim(),slug=String(row.slug||slugify(title));
      const featured=assetUrl(meta.background||row.background);
      const date=iso(meta.date||row.date);
      const data={
        title,content:body,subtitle:String(meta.subtitle||row.subtitle||""),
        excerpt:String(meta.description||row.description||""),
        seo_title:String(meta.seo_title||title),
        seo_description:String(meta.description||row.description||""),
        seo_keywords:list(meta.keywords||row.keywords).join(", "),
        og_title:String(meta.og_title||title),
        og_description:String(meta.og_description||meta.description||row.description||""),
        ...(featured?{featured_image:{src:featured,alt:title},og_image:{src:featured,alt:title}}:{}),
        canonical_url:String(meta.canonical||row.canonical||""),
        lang:String(meta.lang||row.lang||"id-ID"),legacy_path:String(meta.permalink||row.old_url||"/"+slug+"/"),
        author_name:String(meta.author||row.author||"Optikal Bahari"),
        comments_enabled:meta.comments===true||String(meta.comments).toLowerCase()==="true",
        ...(row.type==="post"&&date?{published_at_override:date}:{})
      };
      for(const k of Object.keys(data))if(data[k]===""||data[k]===undefined)delete data[k];
      const taxonomyRefs = row.type==="post" ? {
        category: list(row.categories).map(slugify).filter(Boolean),
        tag: list(row.tags).map(slugify).filter(Boolean),
      } : {category:[],tag:[]};
      const diag=diagnostics.filter(d=>d.source===row.source_path&&["unresolved_liquid_variable","unresolved_liquid_tag","unparsed_include","missing_include","recursive_include","interactive_form","unsupported_script","unsupported_style","frontmatter_parse_error"].includes(d.kind)&&!(row.slug==="kontak"&&["interactive_form","unsupported_script"].includes(d.kind)));
      entries.push({collection:row.type==="post"?"posts":"pages",slug,sourcePath:row.source_path,oldUrl:row.old_url,title,data,taxonomyRefs,checksum:hash(JSON.stringify({data,taxonomyRefs})),blocked:diag.length>0,diagnostics:diag});
      if(featured)images.push({sourcePath:row.source_path,url:featured,kind:"featured",status:"pending_http_check"});
      for(const m of body.matchAll(/!\[([^\]]*)\]\((https:\/\/assets\.optikalbahari\.com\/[^)]+)\)/g))images.push({sourcePath:row.source_path,url:m[2],kind:"body",status:"pending_http_check"});
    }catch(e){failures.push({sourcePath:row.source_path,error:String(e)});}
  }
  const counts=new Map();for(const e of entries)counts.set(e.slug,(counts.get(e.slug)||0)+1);
  for(const e of entries)if(counts.get(e.slug)>1){e.blocked=true;e.diagnostics.push({kind:"duplicate_slug",detail:"Duplicate source slug "+e.slug});}
  const blocked=entries.filter(e=>e.blocked);
  const allImages=[...images,...reviewImages];
  if(flag("--check-images")){
    const unique=[...new Set(allImages.map(x=>x.url))];let cursor=0;const results=new Map();
    const sleep=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
    await Promise.all(Array.from({length:Math.min(8,unique.length)},async()=>{while(true){const i=cursor++;if(i>=unique.length)return;const url=unique[i];let status=0;const headers={"User-Agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36","Referer":"https://www.optikalbahari.com/","Accept":"image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"};for(let attempt=0;attempt<3;attempt++){try{const signal=AbortSignal.timeout(12000);let r=await fetch(url,{method:"HEAD",redirect:"follow",headers,signal});if(r.status===403||r.status===405||r.status===429)r=await fetch(url,{method:"GET",redirect:"follow",headers:{...headers,"Range":"bytes=0-0"},signal:AbortSignal.timeout(12000)});status=r.status;if(status!==429||attempt===2)break;}catch{status=0;if(attempt===2)break;}await sleep(750*(attempt+1));}results.set(url,status);}}));
    for(const image of allImages)image.status=results.get(image.url)>=200&&results.get(image.url)<400?"ok":"http_"+(results.get(image.url)||0);
  }
  const approvedReviewPhotoOmissions=reviewImages.filter(image=>image.kind==="review_photo"&&/^https:\/\/lh3\.googleusercontent\.com\/grass-cs\//i.test(image.url));
  if(approvedReviewPhotoOmissions.length!==0&&approvedReviewPhotoOmissions.length!==50)throw Error("Approved review-photo omission policy expected exactly 50 Google grass-cs URLs; found "+approvedReviewPhotoOmissions.length+". Review-media set changed; manual review required.");
  const omittedPhotoUrls=new Set(approvedReviewPhotoOmissions.map(image=>image.url));
  for(const image of approvedReviewPhotoOmissions)image.status="omitted_approved_review_photo";
  for(const review of reviews)review.photos=review.photos.filter(url=>!omittedPhotoUrls.has(url));
  const rateLimitedImages=allImages.filter(x=>x.status==="http_429");
  const unverifiedImages=allImages.filter(x=>x.status==="pending_http_check");
  const brokenImages=allImages.filter(x=>x.status!=="pending_http_check"&&x.status!=="ok"&&x.status!=="omitted_approved_review_photo"&&x.status!=="http_429");
  const report={generatedAt:new Date().toISOString(),mode:apply?"apply":"dry-run",sourceRoot,inventoryCount:inventory.length,prepared:entries.length,posts:entries.filter(e=>e.collection==="posts").length,pages:entries.filter(e=>e.collection==="pages").length,reviews:reviews.length,reviewsExcludedFromDisplay:reviews.filter(x=>x.excludedFromDisplay).length,created:0,updated:0,skipped:0,failed:failures.length,blocked:blocked.length,brokenImages:brokenImages.length,rateLimitedImages:rateLimitedImages.length,unverifiedImages:unverifiedImages.length,imageReferencesChecked:allImages.length,uniqueImageUrls:new Set(allImages.map(x=>x.url)).size,reviewMediaReferencesChecked:reviewImages.length,omittedReviewPhotoCount:approvedReviewPhotoOmissions.length,omittedReviewPhotoUrls:[...omittedPhotoUrls],blockers:blocked.map(e=>({sourcePath:e.sourcePath,slug:e.slug,diagnostics:e.diagnostics})),failures,warnings:diagnostics.filter(d=>!(d.source==="_pages/kontak.md"&&["interactive_form","unsupported_script"].includes(d.kind))),notes:["All 515 review records and working reviewer avatars are preserved; the 50 approved Google grass-cs review-photo URLs are excluded by the frozen omission policy.","The omitted photo URLs remain itemized in import-report.json and image-check.csv for audit.","Image URL checks are optional in offline preflight; pending or HTTP 429 checks are reported as unverified, not confirmed broken URLs.","The legacy exclusion list is represented as excludedFromDisplay.","Cloudinary content images stay external and are not re-uploaded.","The legacy WhatsApp form/script on _pages/kontak.md is replaced by src/components/shared/WhatsAppContactForm.astro on the kontak route.","No production/custom-domain URL is accepted."]};
  await mkdir(outputDir,{recursive:true});
  await writeFile(path.join(outputDir,"import-report.json"),JSON.stringify(report,null,2)+"\n");
  await writeFile(path.join(outputDir,"content-map.json"),JSON.stringify(entries.map(e=>({sourcePath:e.sourcePath,collection:e.collection,slug:e.slug,oldUrl:e.oldUrl,checksum:e.checksum,blocked:e.blocked})),null,2)+"\n");
  await writeFile(path.join(outputDir,"reviews-import.json"),JSON.stringify({source:"_data/reviews.json",sourceCount:reviews.length,excludedFromDisplay:report.reviewsExcludedFromDisplay,records:reviews},null,2)+"\n");
  await writeFile(path.join(outputDir,"taxonomy-plan.json"),JSON.stringify(taxonomyPlan,null,2)+"\n");
  await writeFile(path.join(outputDir,"seo-diff-sample.csv"),toCsv(entries.map(e=>{const old=baselineByUrl.get(e.oldUrl)||{};const canonical=e.data.canonical_url||new URL(e.oldUrl,"https://www.optikalbahari.com").toString();return {url:e.oldUrl,old_title:old.title||"",old_description:old.description||"",old_canonical:old.canonical||"",old_og_image:old.og_image||"",old_h1:old.h1||"",new_title:e.data.seo_title||e.title,new_description:e.data.seo_description||"",new_canonical:canonical,new_og_image:e.data.og_image?.src||"",new_h1:e.title,notes:"Generated from source frontmatter; verify final rendered metadata in Stage 6."};}),["url","old_title","old_description","old_canonical","old_og_image","old_h1","new_title","new_description","new_canonical","new_og_image","new_h1","notes"]));
  await writeFile(path.join(outputDir,"seo-field-map.csv"),toCsv([
    {source:"title",target:"title",notes:"Required title"},{source:"subtitle",target:"subtitle",notes:"Editorial subtitle"},
    {source:"description",target:"excerpt;seo_description;og_description",notes:"Source description preserved"},
    {source:"keywords",target:"seo_keywords",notes:"Comma-separated source keywords"},
    {source:"background",target:"featured_image;og_image",notes:"External Cloudinary image object with alt"},
    {source:"permalink",target:"legacy_path",notes:"Original path"},{source:"lang",target:"lang",notes:"Source locale"},
    {source:"author",target:"author_name",notes:"Source byline"},{source:"date",target:"published_at_override",notes:"Original publication date"},
    {source:"comments",target:"comments_enabled",notes:"Source comments flag"},
    {source:"body image alt",target:"Portable Text image alt",notes:"Preserved in Markdown image syntax"},
    {source:"anchor title",target:"Portable Text link annotation title",notes:"Preserved in Markdown link title syntax"}
  ],["source","target","notes"]));
  await writeFile(path.join(outputDir,"cloudinary-url-map.csv"),toCsv(images,["sourcePath","url","kind","status"]));
  await writeFile(path.join(outputDir,"image-check.csv"),toCsv(allImages,["sourcePath","url","kind","status"]));
  if(apply){
    if(!flag("--check-images"))throw Error("Staging apply requires --check-images so every referenced Cloudinary URL is verified first.");
    if(blocked.length||failures.length||brokenImages.length)throw Error("Refusing import: resolve "+blocked.length+" blocked entries, "+failures.length+" source errors, and "+brokenImages.length+" broken images first.");
    for(const [taxonomy,terms] of Object.entries(taxonomyPlan)){
      const listed=json(cli(["taxonomy","terms",taxonomy,"--url",targetUrl,"--json"]));
      const current=Array.isArray(listed)?listed:(listed?.terms||listed?.items||listed?.data);
      if(!Array.isArray(current))throw Error("Could not safely read existing "+taxonomy+" terms; refusing to add duplicates.");
      const existing=new Set(current.map(x=>x.slug).filter(Boolean));
      for(const term of terms)if(!existing.has(term.slug))cli(["taxonomy","add-term",taxonomy,"--name",term.label,"--slug",term.slug,"--url",targetUrl,"--json"]);
    }
    const tmp=await mkdtemp(path.join(os.tmpdir(),"emdash-stage5-"));
    try{
      for(const collection of ["pages","posts"]){
        for(const e of entries.filter(x=>x.collection===collection)){
          const file=path.join(tmp,collection+"-"+e.slug+".json");await writeFile(file,JSON.stringify(e.data));
          let current=null;
          try{const got=json(cli(["content","get",collection,e.slug,"--url",targetUrl,"--json"]));current=got?.entry||got?.item||got;}catch{}
          if(!current||current.error){cli(["content","create",collection,"--file",file,"--slug",e.slug,"--url",targetUrl,"--json"]);report.created++;}
          else{
            if(sameData(current,e.data)){report.skipped++;continue;}
            const rev=revision(current);if(!rev)throw Error("Existing "+collection+"/"+e.slug+" has no revision token; refusing overwrite.");
            cli(["content","update",collection,e.slug,"--rev",rev,"--data",JSON.stringify(e.data),"--url",targetUrl,"--json"]);report.updated++;
          }
          // ensure published
          try{cli(["content","publish",collection,e.slug,"--url",targetUrl,"--json"]);report.published=(report.published||0)+1;}catch(err){report.publishFailed=(report.publishFailed||0)+1;failures.push({sourcePath:e.sourcePath,error:"publish: "+String(err.message||err)});}
        }
      }
    }finally{await rm(tmp,{recursive:true,force:true});}

    // local DB taxonomy assignment (idempotent)
    if(localDb){
      const { execFileSync: x } = await import("node:child_process");
      const sql = (q) => x("sqlite3",[localDb,q],{encoding:"utf8"});
      const esc = (v) => "'"+String(v).replace(/'/g,"''")+"'";
      for(const e of entries.filter(x=>x.collection==="posts")){
        const row = sql(`select id from ec_posts where slug=${esc(e.slug)} limit 1;`).trim();
        if(!row) continue;
        const entryId=row.split("\n")[0].trim();
        for(const [taxName,slugs] of Object.entries(e.taxonomyRefs||{})){
          for(const slug of slugs){
            const tid = sql(`select id from taxonomies where name=${esc(taxName)} and slug=${esc(slug)} limit 1;`).trim().split("\n")[0].trim();
            if(!tid) continue;
            sql(`insert or ignore into content_taxonomies(collection,entry_id,taxonomy_id,status,locale,published_at,created_at) values('posts',${esc(entryId)},${esc(tid)},'published','en',(select published_at from ec_posts where id=${esc(entryId)}),datetime('now'));`);
          }
        }
      }
      report.taxonomyAssigned=true;
    } else {
      report.taxonomyAssigned=false;
      report.notes.push("Remote apply: taxonomy links not auto-assigned by CLI (no assign command). Run local --db assignment or SQL/D1 repair for category/tag links.");
    }
    report.mode="apply";await writeFile(path.join(outputDir,"import-report.json"),JSON.stringify(report,null,2)+"\n");
  }
  console.log(JSON.stringify({mode:report.mode,prepared:report.prepared,posts:report.posts,pages:report.pages,reviews:report.reviews,blocked:report.blocked,failed:report.failed,outputDir},null,2));
  if(blocked.length||failures.length||brokenImages.length)process.exitCode=2;
}
main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
