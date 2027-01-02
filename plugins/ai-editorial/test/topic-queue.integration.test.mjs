import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

test("topic queue imports approved proposals, preserves editor overrides, and supports removal",async()=>{
 const plugin=createPlugin({accountId:"test-account"}),store=new Map();
 const ctx={input:{topics:[
  {id:"topic-a",topic:"Panduan memilih frame",primaryKeyword:"memilih frame",category:"Frame",sourceUrls:["https://example.com/frame-guide"],contentBrief:{angle:"Explain fit and comfort",outline:[{heading:"Introduction",purpose:"Set context"}]}},
  {id:"topic-b",topic:"Cara merawat lensa",primaryKeyword:"merawat lensa",category:"Lensa"}
 ]},kv:{get:async key=>store.get(key)??null,set:async(key,value)=>store.set(key,value)}};
 const imported=await plugin.routes["topic-queue/import"].handler(ctx);
 assert.equal(imported.ok,true);assert.equal(imported.imported,2);assert.equal(imported.topics.length,2);
 assert.equal(imported.topics[0].source,"seo-content-intelligence");\n assert.deepEqual(imported.topics[0].sourceUrls,["https://example.com/frame-guide"]);\n assert.equal(imported.topics[0].contentBrief.angle,"Explain fit and comfort");
 const reordered=await plugin.routes["topic-queue/reorder"].handler({...ctx,input:{ids:["topic-b","topic-a"]}});
 assert.equal(reordered.ok,true);assert.equal(reordered.topics[0].id,"topic-b");

 const edited=await plugin.routes["topic-queue/update"].handler({...ctx,input:{id:"topic-a",topic:"Panduan frame pilihan editor",primaryKeyword:"frame pilihan editor"}});
 assert.equal(edited.ok,true);assert.equal(edited.topics.find(x=>x.id==="topic-a").source,"manual-override");
 const synced=await plugin.routes["topic-queue/import"].handler({...ctx,input:{topics:[{id:"topic-a",topic:"Original proposal title",primaryKeyword:"memilih frame"}]}});
 assert.equal(synced.imported,0);assert.equal(synced.updated,0);
 assert.equal(synced.topics.find(x=>x.id==="topic-a").topic,"Panduan frame pilihan editor");
 const protectedOverride=await plugin.routes["topic-queue/remove"].handler({...ctx,input:{id:"topic-a",source:"seo-content-intelligence"}});
 assert.equal(protectedOverride.ok,true);assert.equal(protectedOverride.removed,false);
 const removed=await plugin.routes["topic-queue/remove"].handler({...ctx,input:{id:"topic-b",source:"seo-content-intelligence"}});
 assert.equal(removed.ok,true);assert.equal(removed.removed,true);
 const read=await plugin.routes["topic-queue"].handler(ctx);
 assert.equal(read.topics.length,1);assert.equal(read.topics[0].primaryKeyword,"frame pilihan editor");
});
test("topic queue rejects duplicate primary keywords and invalid edits",async()=>{
 const plugin=createPlugin({accountId:"test-account"}),store=new Map();
 const ctx={input:{topics:[{id:"one",topic:"Topik satu",primaryKeyword:"frame"}]},kv:{get:async key=>store.get(key)??null,set:async(key,value)=>store.set(key,value)}};
 await plugin.routes["topic-queue/import"].handler(ctx);
 const duplicate=await plugin.routes["topic-queue/import"].handler({...ctx,input:{topics:[{id:"two",topic:"Topik dua",primaryKeyword:"FRAME"}]}});
 assert.equal(duplicate.imported,0);assert.equal(duplicate.topics.length,1);
 const invalid=await plugin.routes["topic-queue/update"].handler({...ctx,input:{id:"one",topic:"",primaryKeyword:""}});
 assert.equal(invalid.ok,false);
});

test("topic queue reorder requires every ID exactly once",async()=>{
 const plugin=createPlugin({accountId:"test-account"}),store=new Map();
 const ctx={input:{topics:[{id:"a",topic:"Topik A",primaryKeyword:"keyword a"},{id:"b",topic:"Topik B",primaryKeyword:"keyword b"}]},kv:{get:async key=>store.get(key)??null,set:async(key,value)=>store.set(key,value)}};
 await plugin.routes["topic-queue/import"].handler(ctx);
 const invalid=await plugin.routes["topic-queue/reorder"].handler({...ctx,input:{ids:["a"]}});
 assert.equal(invalid.ok,false);
 const valid=await plugin.routes["topic-queue/reorder"].handler({...ctx,input:{ids:["b","a"]}});
 assert.equal(valid.ok,true);assert.deepEqual(valid.topics.map(x=>x.id),["b","a"]);
});
