import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

function context(records){
 const store=new Map();
 return {
  kv:{get:async key=>store.get(key)??null,set:async(key,value)=>{store.set(key,value);}},
  content:{list:async collection=>({items:records.filter(item=>item.collection===collection).map(({collection,...record})=>record)})}
 };
}
test("settings are persisted and discovery evaluates published posts and pages",async()=>{
 const plugin=createPlugin(),ctx=context([
  {collection:"posts",id:"p1",slug:"frame-guide",status:"published",data:{title:"Panduan memilih frame kacamata",content:"Ukuran frame dan kenyamanan."}},
  {collection:"pages",id:"pg1",slug:"service",status:"published",data:{title:"Layanan optik",content:"Konsultasi kebutuhan optik."}},
  {collection:"posts",id:"d1",slug:"draft",status:"draft",data:{title:"Lensa polycarbonate",content:"Draft"}}
 ]);
 const saved=await plugin.routes["settings/save"].handler({input:{businessFocus:"Optik dan lensa kacamata",categories:["Lensa"],focusKeywords:["lensa polycarbonate"],minimumOpportunityScore:0,approvalMode:"manual"} ,...ctx});
 assert.equal(saved.ok,true);
 const discovered=await plugin.routes.discover.handler({input:{},...ctx});
 assert.equal(discovered.ok,true);
 assert.equal(discovered.contentAnalysed,2);
 assert.equal(discovered.created,1);
 assert.equal(discovered.proposals[0].status,"proposed");
 assert.equal(discovered.proposals[0].evidence.demandEvidence,"not-connected");
});
test("automatic approval is configurable and approved proposals can be edited",async()=>{
 const plugin=createPlugin(),ctx=context([]);
 await plugin.routes["settings/save"].handler({input:{businessFocus:"optik",focusKeywords:["frame titanium"],minimumOpportunityScore:0,approvalMode:"automatic"},...ctx});
 const result=await plugin.routes.discover.handler({input:{},...ctx});
 assert.equal(result.proposals[0].status,"approved");
 const saved=await plugin.routes["proposal/save"].handler({input:{...result.proposals[0],title:"Panduan frame titanium"},...ctx});
 assert.equal(saved.ok,true);
 assert.equal(saved.proposal.title,"Panduan frame titanium");
});
test("inventory includes published posts and pages, not review records or drafts",async()=>{
 const plugin=createPlugin(),ctx=context([
  {collection:"posts",id:"1",slug:"post",status:"published",data:{title:"Post",categories:["Frames"],tags:["Fit"]}},
  {collection:"pages",id:"2",slug:"page",status:"published",data:{title:"Page"}},
  {collection:"posts",id:"3",slug:"draft",status:"draft",data:{title:"Draft"}}
 ]);
 const result=await plugin.routes.inventory.handler(ctx);
 assert.equal(result.published,2);
 assert.equal(result.items.length,2);
 assert.equal(result.items.find(item=>item.id==="1").collection,"posts" );
 assert.deepEqual(result.items.find(item=>item.id==="1").categories,["Frames"]);
 assert.deepEqual(result.items.find(item=>item.id==="1").tags,["Fit"]);
});

test("batch analysis reads the published corpus once and reports invalid records individually",async()=>{
 const plugin=createPlugin(),ctx=context([
  {collection:"posts",id:"post-1",slug:"frame-guide",status:"published",data:{title:"Panduan memilih frame kacamata",content:"Panduan ukuran frame, bahan, kenyamanan dan cara memilih frame kacamata yang sesuai kebutuhan."}},
  {collection:"pages",id:"page-1",slug:"layanan-optik",status:"published",data:{title:"Layanan optik",content:"Informasi layanan optik dan konsultasi pemilihan kacamata."}},
  {collection:"posts",id:"draft-1",slug:"draft",status:"draft",data:{title:"Draft"}}
 ]);
 const result=await plugin.routes["analyze-batch"].handler({input:{ids:["post-1","page-1","draft-1","missing"]},...ctx});
 assert.equal(result.ok,true);
 assert.equal(result.results.length,4);
 assert.equal(typeof result.results[0].score,"number");
 assert.equal(result.results.find(item=>item.id==="draft-1").error,"Only published posts and pages can be analyzed here.");
 assert.match(result.results.find(item=>item.id==="missing").error,/not found/);
});
test("free web research sources are attached to a proposal and a brief must be approved before hand-off",async()=>{
 const plugin=createPlugin(),ctx=context([]);
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async()=>new Response('<a class="result__a" href="https://example.com/guide">A practical frame guide</a><a class="result__snippet">A useful source excerpt.</a>',{status:200,headers:{"Content-Type":"text/html"}});
 try{
  const research=await plugin.routes["research/search"].handler({input:{query:"frame kacamata"},...ctx});
  assert.equal(research.ok,true);
  assert.equal(research.provider,"DuckDuckGo HTML search");
  assert.equal(research.sources.length,1);
  await plugin.routes["settings/save"].handler({input:{businessFocus:"Optik dan frame",audience:"Pembaca Indonesia",seedTopics:[],focusKeywords:[],minimumOpportunityScore:0},...ctx});
  const discovered=await plugin.routes.discover.handler({input:{webResearch:[research]},...ctx});
  assert.equal(discovered.created,1);
  const proposal=discovered.proposals[0];
  assert.equal(proposal.webSources.length,1);
  const generated=await plugin.routes["brief/generate"].handler({input:{id:proposal.id},...ctx});
  assert.equal(generated.proposal.briefStatus,"draft");
  assert.ok(generated.proposal.contentBrief.outline.length>=5);
  const approved=await plugin.routes["brief/approve"].handler({input:{id:proposal.id},...ctx});
  assert.equal(approved.proposal.status,"approved");
  assert.equal(approved.proposal.briefStatus,"approved");
 }finally{globalThis.fetch=originalFetch;}
});
test("analysis results are persisted and updated by content ID",async()=>{
 const plugin=createPlugin(),ctx=context([]);
 const saved=await plugin.routes["analysis/save"].handler({input:{results:[{id:"post-1",title:"Frame guide",score:72,analysedAt:"2027-01-02T00:00:00.000Z"}]},...ctx});
 assert.equal(saved.saved,1);
 const loaded=await plugin.routes["analysis/results"].handler(ctx);
 assert.equal(loaded.results.length,1);
 assert.equal(loaded.results[0].score,72);
});
