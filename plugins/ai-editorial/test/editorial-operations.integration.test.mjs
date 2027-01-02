import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin, generateArticle, generateOptionalImage, parseJsonObject } from "../src/index.ts";

test("integration: all plugin routes declare valid EmDash RBAC permissions", () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const validPermissions = new Set(["content:read", "content:create", "editorial:manage"]);
  for (const [routeName, route] of Object.entries(plugin.routes)) {
    assert.ok(validPermissions.has(route.permission), `${routeName} declares invalid RBAC permission: ${route.permission}`);
  }
});

function fakeKv(){
  const values = new Map();
  const revisions = new Map();
  return {
    get: async (key) => values.get(key) ?? null,
    set: async (key, value) => { values.set(key, value); },
    getVersioned: async (key) => values.has(key) ? { value:values.get(key), revision:revisions.get(key) } : null,
    compareAndSet: async (key, expected, next) => {
      const currentRevision = revisions.get(key) ?? null;
      if (currentRevision !== expected) return { applied:false };
      values.set(key, next);
      revisions.set(key, (currentRevision ?? 0) + 1);
      return { applied:true };
    }
  };
}

function context(kv, records = [], cron){
  const tasks = [];
  const cronApi = cron ?? {
    cancel:async (name) => { const index=tasks.findIndex((task) => task.name===name); if(index>=0) tasks.splice(index,1); },
    schedule:async (name, options) => {
      const existing = tasks.find((task) => task.name === name);
      if (existing) existing.schedule = options.schedule;
      else tasks.push({ name, schedule:options.schedule });
    },
    list:async () => tasks
  };
  return {
    kv,
    cron:cronApi,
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


test("integration: schedule save registers the daily cron and persists Jakarta time", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const kv = fakeKv();
  const scheduled = [];
  const cancelled = [];
  const tasks = [{name:"daily-editorial",schedule:"0 1 * * *"}];
  const ctx = context(kv, [], {
    cancel:async (name) => {
      cancelled.push(name);
      const index=tasks.findIndex((task) => task.name===name);
      if(index>=0) tasks.splice(index,1);
    },
    schedule:async (name, options) => {
      scheduled.push({ name, options });
      const existing = tasks.find((task) => task.name === name);
      if (existing) existing.schedule = options.schedule;
      else tasks.push({ name, schedule:options.schedule });
    },
    list:async () => tasks
  });
  const result = await plugin.routes["daily-schedule"].handler({ input:{ time:"09:15" }, ...ctx });
  assert.equal(result.ok,true);
  assert.equal(result.dailyAutomation.time,"09:15");
  assert.equal(result.dailyAutomation.timezone,"Asia/Jakarta");
  assert.equal(result.dailyAutomation.taskName,"daily-editorial-runner");
  assert.equal(scheduled.length,1);
  assert.deepEqual(cancelled,["daily-editorial"]);
  assert.equal(scheduled[0].name,"daily-editorial-runner");
  assert.equal(scheduled[0].options.schedule,"* * * * *");
  assert.deepEqual(tasks,[{name:"daily-editorial-runner",schedule:"* * * * *"}]);
  assert.equal((await kv.get("editorial:schedule")).time,"09:15");
});

test("integration: schedule save rejects an unavailable scheduler without claiming success", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const result = await plugin.routes["daily-schedule"].handler({
    input:{ time:"08:00" },
    kv:fakeKv(),
    content:{ list:async()=>({items:[]}) },
    log:{ error() {} }
  });
  assert.equal(result.ok,false);
  assert.match(result.error,/scheduler is unavailable/i);
});

test("integration: schedule save reports cron registration failures without an HTTP-style throw", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const kv = fakeKv();
  const result = await plugin.routes["daily-schedule"].handler({
    input:{ time:"08:30" },
    ...context(kv, [], { schedule:async () => { throw new Error("cron registration failed"); }, list:async () => [] })
  });
  assert.equal(result.ok,false);
  assert.match(result.error,/cron registration failed/i);
  assert.equal(await kv.get("editorial:schedule"),null);
});

test("integration: AI-search visibility observations persist and can be read back", async () => {
  const plugin = createPlugin({ accountId:"test-account" });
  const kv = fakeKv();
  const saved = await plugin.routes["performance/visibility"].handler({
    input:{ platform:"ChatGPT", query:"best optical store in Jakarta", mentioned:true, citedUrl:"https://www.optikalbahari.com/" },
    ...context(kv)
  });
  assert.equal(saved.ok,true);
  assert.equal(saved.observation.mentioned,true);
  const report = await plugin.routes.performance.handler(context(kv));
  assert.equal(report.visibilityObservations.length,1);
  assert.equal(report.visibilityObservations[0].id,saved.observation.id);
});


test("integration: AI article JSON parser accepts fenced and prose-wrapped complete objects", () => {
  const article = { title:"Frame {fit} guide", excerpt:"A useful guide", sections:[{heading:"Fit",paragraphs:["Use a comfortable fit."]}] };
  const parsed = parseJsonObject("Here is the article:\n\n```json\n"+JSON.stringify(article)+"\n```\n");
  assert.deepEqual(parsed,article);
});

test("integration: AI article JSON parser rejects truncated model output", () => {
  assert.throws(() => parseJsonObject('{"title":"Incomplete","sections":['), /malformed or incomplete article JSON/i);
});


test("integration: AI article generation retries once after malformed JSON", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    const content = calls===1
      ? '{"title":"truncated"'
      : JSON.stringify({title:"Valid article",excerpt:"A complete excerpt",sections:[{heading:"Overview",paragraphs:["A complete paragraph."]}]});
    return new Response(JSON.stringify({result:{choices:[{message:{content}}],usage:{prompt_tokens:100,completion_tokens:200}}}), {
      status:200,
      headers:{"content-type":"application/json"}
    });
  };
  try {
    const result = await generateArticle("00000000000000000000000000000000","test-token","Write a valid JSON article.");
    assert.equal(calls,2);
    assert.equal(result.article.title,"Valid article");
    assert.equal(result.neurons,16);
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("integration: failed AI JSON retries still report consumed usage", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({
      result:{choices:[{message:{content:'{"title":"still truncated"'}}],usage:{prompt_tokens:100,completion_tokens:200}}
    }),{status:200,headers:{"content-type":"application/json"}});
  };
  try {
    await assert.rejects(
      generateArticle("00000000000000000000000000000000","test-token","Write a valid JSON article."),
      (error) => {
        assert.equal(error.neurons,16);
        assert.match(error.message,/after one automatic retry/i);
        return true;
      }
    );
    assert.equal(calls,2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("integration: featured-image failure is non-fatal to article generation", async () => {
  const result = await generateOptionalImage(async () => {
    throw new Error("Workers AI image generation failed (HTTP 400). invalid image prompt");
  });
  assert.equal(result.value,null);
  assert.match(result.warning,/HTTP 400/);
  assert.match(result.warning,/invalid image prompt/);
});

test("integration: successful featured-image generation returns the uploaded media value", async () => {
  const media = {src:"https://res.cloudinary.com/example/image/upload/featured.jpg"};
  const result = await generateOptionalImage(async () => media);
  assert.deepEqual(result,{value:media,warning:null});
});
