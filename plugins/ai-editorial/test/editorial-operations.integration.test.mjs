import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

function fakeKv(){
  let value = null;
  let revision = 0;
  return {
    get: async () => value,
    getVersioned: async () => value === null ? null : { value, revision },
    compareAndSet: async (_key, expected, next) => {
      if ((value === null ? null : revision) !== expected) return { applied:false };
      value = next; revision++;
      return { applied:true };
    }
  };
}

function context(kv, records = []){
  return {
    kv,
    content: { list: async () => ({ items:records }) },
    log: { error() {} }
  };
}

test("integration: calendar save and read use existing KV with validated workflow state", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const kv = fakeKv();
  const saved = await plugin.routes["calendar/save"].handler({
    input:{ item:{ title:"Panduan memilih frame",primaryKeyword:"memilih frame kacamata",scheduledDate:"2027-02-10",status:"researching" } },
    ...context(kv)
  });
  assert.equal(saved.ok,true);
  assert.equal(saved.item.status,"researching");
  const listed = await plugin.routes.calendar.handler(context(kv));
  assert.equal(listed.items.length,1);
  assert.equal(listed.items[0].title,"Panduan memilih frame");
  const deleted = await plugin.routes["calendar/delete"].handler({ input:{id:saved.item.id},...context(kv) });
  assert.equal(deleted.ok,true);
  assert.equal((await plugin.routes.calendar.handler(context(kv))).items.length,0);
});

test("integration: performance import validates and persists page-level Search Console snapshots", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const kv = fakeKv();
  const imported = await plugin.routes["performance/import"].handler({
    input:{provider:"gsc",periodStart:"2026-12-01",periodEnd:"2026-12-31",rows:[{path:"/panduan-lensa",clicks:10,impressions:500,ctrPercent:2,averagePosition:9}]},
    ...context(kv)
  });
  assert.equal(imported.ok,true);
  assert.equal(imported.snapshot.rowCount,1);
  const report = await plugin.routes.performance.handler(context(kv));
  assert.equal(report.snapshots.length,1);
  assert.equal(report.snapshots[0].provider,"gsc");
  assert.equal(report.dataMode,"manual-import");
  assert.equal(report.geoReadiness.analysedPages,0);
});

test("integration: research route rejects non-HTTPS and local URLs without fetching", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const result = await plugin.routes.research.handler({
    input:{sourceUrls:["http://localhost/private"],claims:["This is a test claim."]},
    ...context(fakeKv())
  });
  assert.equal(result.ok,false);
  assert.match(result.error,/valid HTTPS source URL/);
});
