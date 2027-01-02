import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

test("topic queue imports approved proposals and reconciles removed or rejected topics",async()=>{
 const plugin=createPlugin({accountId:"test-account"}),store=new Map();
 const ctx={input:{topics:[
  {id:"topic-a",topic:"Panduan memilih frame",primaryKeyword:"memilih frame",category:"Frame"},
  {id:"topic-b",topic:"Cara merawat lensa",primaryKeyword:"merawat lensa",category:"Lensa"}
 ]},kv:{get:async key=>store.get(key)??null,set:async(key,value)=>store.set(key,value)}};
 const imported=await plugin.routes["topic-queue/import"].handler(ctx);
 assert.equal(imported.ok,true);assert.equal(imported.imported,2);assert.equal(imported.topics.length,2);
 const replaced=await plugin.routes["topic-queue/import"].handler({...ctx,input:{replace:true,topics:[{id:"topic-b",topic:"Cara merawat lensa",primaryKeyword:"merawat lensa"}]}});
 assert.equal(replaced.topics.length,1);assert.equal(replaced.topics[0].id,"topic-b");
 const read=await plugin.routes["topic-queue"].handler(ctx);
 assert.equal(read.topics.length,1);assert.equal(read.topics[0].primaryKeyword,"merawat lensa");
});
