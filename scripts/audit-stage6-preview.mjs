#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
const base=(process.env.PREVIEW_URL||"").replace(/\/$/,"");
if(!base) throw new Error("Set PREVIEW_URL to isolated preview Worker URL.");
const headers={};
if(process.env.CF_ACCESS_CLIENT_ID&&process.env.CF_ACCESS_CLIENT_SECRET){headers["CF-Access-Client-Id"]=process.env.CF_ACCESS_CLIENT_ID;headers["CF-Access-Client-Secret"]=process.env.CF_ACCESS_CLIENT_SECRET;}
const root=process.cwd(), timeout=Number(process.env.AUDIT_TIMEOUT_MS||20000), concurrency=Math.max(1,Math.min(8,Number(process.env.AUDIT_CONCURRENCY||4)));
function parseLine(line){const a=[];let v="",q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){v+='"';i++;}else if(c==='"')q=!q;else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function esc(v){const s=String(v??"");return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}
function csv(rows,cols){return [cols.join(","),...rows.map(r=>cols.map(c=>esc(r[c])).join(","))].join("\n")+"\n";}
function decode(s){return(s||"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");}
function meta(html,key,attrName){
 const tags=html.match(/<meta\b[^>]*>/gi)||[];
 for(const item of tags){
  const attrs=Object.fromEntries([...item.matchAll(/([a-zA-Z:-]+)=["']([^"']*)["']/g)].map(m=>[m[1].toLowerCase(),m[2]]));
  if((attrs[attrName]||"").toLowerCase()===key.toLowerCase())return decode(attrs.content||"");
 }
 return "";
}
function tag(html,name){return decode(((html.match(new RegExp("<"+name+"\\b[^>]*>([\\s\\S]*?)</"+name+">","i"))||[])[1]||"").replace(/<[^>]+>/g,"").trim());}
function canonical(html){
 const tags=html.match(/<link\b[^>]*>/gi)||[];
 for(const item of tags){
  const attrs=Object.fromEntries([...item.matchAll(/([a-zA-Z:-]+)=["']([^"']*)["']/g)].map(m=>[m[1].toLowerCase(),m[2]]));
  if((attrs.rel||"").toLowerCase().split(/\s+/).includes("canonical"))return decode(attrs.href||"");
 }
 return "";
}
async function get(url){const c=new AbortController(),t=setTimeout(()=>c.abort(),timeout);try{const r=await fetch(url,{headers,redirect:"manual",signal:c.signal});return{status:r.status,location:r.headers.get("location")||"",contentType:r.headers.get("content-type")||"",body:await r.text()};}finally{clearTimeout(t);}}
async function pool(items,fn){const out=new Array(items.length);let n=0;await Promise.all(Array.from({length:Math.min(concurrency,items.length)},async()=>{while(n<items.length){const i=n++;try{out[i]=await fn(items[i]);}catch(e){out[i]={error:String(e)};}}}));return out;}
async function main(){
 const lines=(await fs.readFile(path.join(root,"migration/url-map.csv"),"utf8")).trim().split(/\r?\n/),head=parseLine(lines.shift());
 const records=lines.filter(Boolean).map(l=>{const a=parseLine(l);return Object.fromEntries(head.map((h,i)=>[h,a[i]||""]));});
 const baseline=JSON.parse(await fs.readFile(path.join(root,"migration/baseline-live.json"),"utf8")),baseMap=new Map(baseline.map(x=>[x.url,x]));
 const audited=await pool(records,async r=>{const url=base+(r.new_url.startsWith("/")?r.new_url:"/"+r.new_url),x=await get(url),html=x.body||"",isHtml=/text\/html/i.test(x.contentType),old=baseMap.get(r.old_url)||{},access=x.status===401||/cloudflare access|access login/i.test(html);return{old_url:r.old_url,preview_url:url,status:x.status,location:x.location,content_type:x.contentType,title:isHtml?tag(html,"title"):"",description:isHtml?meta(html,"description","name"):"",canonical:isHtml?canonical(html):"",og_title:isHtml?meta(html,"og:title","property"):"",og_description:isHtml?meta(html,"og:description","property"):"",og_image:isHtml?meta(html,"og:image","property"):"",h1:isHtml?tag(html,"h1"):"",baseline_title:old.title||"",baseline_canonical:old.canonical||"",internalLinks:isHtml?[...new Set([...html.matchAll(/\bhref=["'](\/[^"'#?]*)/gi)].map(m=>m[1]))]:[],error:access?"Access authentication intercepted request":x.status>=500?"server error":""};});
 const redirectText=await fs.readFile(path.join(root,"migration/redirects-source.txt"),"utf8");
 const redirectRules=redirectText.split(/\r?\n/).map(line=>line.trim()).filter(line=>line&&!line.startsWith("#")).map(line=>line.split(/\s+/)).filter(parts=>parts.length>=3&&parts[0].startsWith("/")).map(parts=>({source:parts[0],destination:parts[1]}));
 const probes=redirectRules.filter(r=>!r.source.includes("*")).map(r=>r);
 for(const rule of redirectRules.filter(r=>r.source.includes("*"))){probes.push({source:rule.source.replace("*","stage6-probe"),destination:rule.destination.replace("*","stage6-probe")});}
 const redirects=await pool(probes,async r=>{const x=await get(base+r.source);let actual="";try{actual=new URL(x.location,base).pathname;}catch{}return{old_url:r.source,status:x.status,location:x.location,expected:r.destination,pass:x.status>=300&&x.status<400&&actual===r.destination};});
 const required=["/robots.txt","/llms.txt","/llms-full.txt","/sitemap.xml","/sitemap-images.xml","/.well-known/agent-card.json","/.well-known/oauth-protected-resource","/.well-known/mcp/server-card.json","/.well-known/api-catalog"];
 const endpoints=await pool(required,async p=>{const x=await get(base+p);return{path:p,status:x.status,content_type:x.contentType,pass:x.status>=200&&x.status<300};});
 const imageSet=new Set();for(const row of audited.filter(x=>x.status===200)){try{const x=await get(row.preview_url);for(const m of x.body.matchAll(/(?:src|content)=["'](https?:\/\/[^"']+)["']/gi))try{const imageUrl=new URL(m[1]);if(imageUrl.protocol==="https:"&&imageUrl.hostname!==new URL(base).hostname)imageSet.add(m[1]);}catch{}}catch{}}
 const images=await pool([...imageSet],async url=>{const x=await get(url);return{url,status:x.status,content_type:x.contentType,pass:x.status>=200&&x.status<400};});
 const linkTargets=[...new Set(audited.flatMap(x=>x.internalLinks||[]))];
 const links=await pool(linkTargets,async url=>{const x=await get(base+url);const access=x.status===401||/cloudflare access|access login/i.test(x.body||"");return{type:"internal-link",url,status:x.status,content_type:x.contentType,pass:x.status>=200&&x.status<400&&!access};});
 const imageRows=images.map(x=>({...x,type:"image"}));
 const assetRows=[...imageRows,...links];
 const badUrls=audited.filter(x=>x.error||(x.status!==200&&x.status!==301&&x.old_url!=="/404.html")),badRedirects=redirects.filter(x=>!x.pass),badImages=images.filter(x=>!x.pass),badLinks=links.filter(x=>!x.pass),badEndpoints=endpoints.filter(x=>!x.pass);
 const s={generatedAt:new Date().toISOString(),previewUrl:base,totalUrls:audited.length,urlFailures:badUrls.length,redirectsChecked:redirects.length,redirectFailures:badRedirects.length,imagesChecked:images.length,brokenImages:badImages.length,internalLinksChecked:links.length,brokenLinks:badLinks.length,endpointsChecked:endpoints.length,endpointFailures:badEndpoints.length,accessIntercepted:audited.some(x=>x.error.includes("Access"))||endpoints.some(x=>x.status===401),pass:!badUrls.length&&!badRedirects.length&&!badImages.length&&!badLinks.length&&!badEndpoints.length};
 await fs.writeFile(path.join(root,"migration/url-audit.csv"),csv(audited,["old_url","preview_url","status","location","content_type","title","description","canonical","og_title","og_description","og_image","h1","baseline_title","baseline_canonical","error"]));
 await fs.writeFile(path.join(root,"migration/redirect-audit.csv"),csv(redirects,["old_url","status","location","expected","pass"]));
 await fs.writeFile(path.join(root,"migration/broken-links-images.csv"),csv(assetRows,["type","url","status","content_type","pass"]));
 const report=["# Stage 6 preview parity audit","","Generated: "+s.generatedAt,"Preview: "+base,"","## Summary","","- Overall: "+(s.pass?"PASS":"FAIL"),"- URLs: "+s.totalUrls+", failures: "+s.urlFailures,"- Redirects: "+s.redirectsChecked+", failures: "+s.redirectFailures,"- Cloudinary images: "+s.imagesChecked+", broken: "+s.brokenImages,"- Internal links: "+s.internalLinksChecked+", broken: "+s.brokenLinks,"- Required endpoints: "+s.endpointsChecked+", failures: "+s.endpointFailures,"- Access intercepted: "+s.accessIntercepted,"","## Endpoints","",...endpoints.map(x=>"- "+(x.pass?"PASS":"FAIL")+" "+x.path+": HTTP "+x.status),"","## Failures","",...badUrls.map(x=>"- URL "+x.old_url+": HTTP "+x.status+" "+x.error),...badRedirects.map(x=>"- Redirect "+x.old_url+": HTTP "+x.status+" -> "+x.location+", expected "+x.expected),...badImages.map(x=>"- Image "+x.url+": HTTP "+x.status),...badLinks.map(x=>"- Internal link "+x.url+": HTTP "+x.status),...badEndpoints.map(x=>"- Endpoint "+x.path+": HTTP "+x.status),"","Automated first pass only. Visual review, GSC URLs, Rich Results validation, and human sign-off remain separate."].join("\n");
 await fs.writeFile(path.join(root,"migration/parity-report.md"),report+"\n");console.log(JSON.stringify(s,null,2));if(!s.pass)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
