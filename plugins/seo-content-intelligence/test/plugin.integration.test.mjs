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
  {collection:"posts",id:"1",slug:"post",status:"published",data:{title:"Post"}},
  {collection:"pages",id:"2",slug:"page",status:"published",data:{title:"Page"}},
  {collection:"posts",id:"3",slug:"draft",status:"draft",data:{title:"Draft"}}
 ]);
 const result=await plugin.routes.inventory.handler(ctx);
 assert.equal(result.published,2);
 assert.equal(result.items.length,2);
});
