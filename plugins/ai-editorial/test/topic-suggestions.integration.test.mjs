import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

test("AI topic suggestions use existing Workers AI credentials and settle the shared usage budget",async()=>{
 const plugin=createPlugin({accountId:"test-account"}),store=new Map();
 let revision=0;
 const ctx={input:{businessFocus:"Optik ritel, frame dan lensa",audience:"Pembaca Indonesia",categories:["Frame","Lensa"],focusKeywords:["frame kacamata"],existingTitles:["Cara merawat frame"]},kv:{
  getVersioned:async key=>({value:store.get(key)??null,revision}),
  compareAndSet:async(key,expected,value)=>{if(expected!==revision)return {applied:false};store.set(key,value);revision++;return {applied:true};}
 }};
 const oldFetch=globalThis.fetch,oldToken=process.env.CLOUDFLARE_API_TOKEN;
 process.env.CLOUDFLARE_API_TOKEN="test-token";
 globalThis.fetch=async(input)=>{
  const url=String(input);
  if(url.includes("/graphql"))return new Response(JSON.stringify({data:{viewer:{accounts:[{aiInferenceAdaptiveGroups:[{sum:{totalNeurons:100}}]}]}}}),{status:200,headers:{"Content-Type":"application/json"}});
  return new Response(JSON.stringify({result:{choices:[{message:{content:JSON.stringify({suggestions:[{title:"Panduan memilih frame kacamata yang nyaman",primaryKeyword:"memilih frame kacamata",secondaryKeywords:["ukuran frame","bahan frame"],category:"Frame",searchIntent:"Informational",readerQuestion:"Bagaimana memilih frame yang pas?",rationale:"Membantu pembaca membandingkan kenyamanan dan ukuran frame."}]})}}],usage:{prompt_tokens:100,completion_tokens:200}}}),{status:200,headers:{"Content-Type":"application/json"}});
 };
 try{
  const result=await plugin.routes["topic-suggestions"].handler(ctx);
  assert.equal(result.ok,true);
  assert.equal(result.suggestions.length,1);
  assert.equal(result.suggestions[0].primaryKeyword,"memilih frame kacamata");
  const budget=store.get("editorial:budget");
  assert.ok(budget.usedNeurons>0);
  assert.equal(budget.reservedNeurons,0);
  assert.equal(budget.lastDraftDate,null);
 }finally{
  globalThis.fetch=oldFetch;
  if(oldToken===undefined)delete process.env.CLOUDFLARE_API_TOKEN;else process.env.CLOUDFLARE_API_TOKEN=oldToken;
 }
});
