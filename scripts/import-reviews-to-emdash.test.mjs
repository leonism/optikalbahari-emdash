import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();
const schema = JSON.parse(await readFile(path.join(ROOT, "migration/reviews-collection-schema.json"), "utf8"));

function runNode(args, env = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, args, {
      cwd: ROOT,
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => { stdout += String(d); });
    child.stderr.on("data", (d) => { stderr += String(d); });
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

function startServer(handler) {
  const server = http.createServer(handler);
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => {
    const { port } = server.address();
    resolve({ server, url: `http://127.0.0.1:${port}` });
  }));
}

async function writeReviews(dir, count = 2) {
  const records = Array.from({ length: count }, (_, i) => ({
    id: `R${i + 1}`,
    source: "Google",
    author: `User ${i + 1}`,
    rating: 5,
    text: "ok",
    translatedText: "",
    publishedAt: "2025-01-01T00:00:00Z",
    ownerResponse: "",
    ownerResponseAt: "",
    sourceUrl: `https://example.com/r/${i + 1}`,
    reviewerUrl: "",
    reviewerPhotoUrl: "",
    photos: [],
    originalLanguage: "en",
    translatedLanguage: "",
    isLocalGuide: false,
    reviewerNumberOfReviews: 0,
    excludedFromDisplay: false,
  }));
  await mkdir(path.join(dir, "migration/stage5-output"), { recursive: true });
  await writeFile(path.join(dir, "migration/stage5-output/reviews-import.json"), JSON.stringify({
    source: "test",
    placeUrl: "https://maps.example.com",
    syncedAt: "2025-01-01T00:00:00Z",
    mode: "full",
    sourceCount: records.length,
    excludedFromDisplay: 0,
    records,
  }, null, 2));
}

test("does not retry Cloudflare 1102 publish, continues, and reports review context", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "reviews-import-"));
  await writeReviews(dir, 2);
  const publishHits = new Map();
  const store = new Map();
  const { server, url } = await startServer((req, res) => {
    const u = new URL(req.url, "http://x");
    if (req.method === "GET" && u.pathname === "/_emdash/api/schema/collections/reviews") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { slug: "reviews", hidden: false, routable: false, fields: schema.fields } }));
      return;
    }
    if (req.method === "GET" && u.pathname === "/_emdash/api/content/reviews") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [...store.values()], total: store.size } }));
      return;
    }
    if (req.method === "POST" && u.pathname === "/_emdash/api/content/reviews") {
      let body = "";
      req.on("data", (c) => body += c);
      req.on("end", () => {
        const j = JSON.parse(body || "{}");
        const id = j?.data?.source_review_id === "R1" ? "E1" : "E2";
        const item = { id, slug: j.slug, status: "draft", data: j.data, _rev: "1" };
        store.set(id, item);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ success: true, data: item }));
      });
      return;
    }
    if (req.method === "GET" && /^\/_emdash\/api\/content\/reviews\/E\d+$/.test(u.pathname)) {
      const id = u.pathname.split("/").pop();
      const item = store.get(id) || { id, slug: id === "E1" ? "google-review-r1" : "google-review-r2", status: "draft", data: { source_review_id: id === "E1" ? "R1" : "R2", legacy_path: id === "E1" ? "/_reviews/R1" : "/_reviews/R2" }, _rev: "1" };
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: item }));
      return;
    }
    if (req.method === "POST" && /^\/_emdash\/api\/content\/reviews\/E\d+\/publish$/.test(u.pathname)) {
      const id = u.pathname.split("/").slice(-2)[0];
      publishHits.set(id, (publishHits.get(id) || 0) + 1);
      res.writeHead(503, { "content-type": "application/json" });
      res.end(JSON.stringify({ error_code: 1102, error_name: "worker_exceeded_resources", title: "Error 1102: Worker exceeded resource limits", detail: "Worker exceeded resource limits" }));
      return;
    }
    if (req.method === "GET" && u.pathname === "/_emdash/api/admin/bylines") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [{ id: "B1", slug: "optikal-bahari" }], nextCursor: null } }));
      return;
    }
    if (req.method === "GET" && (u.pathname === "/_emdash/api/content/pages" || u.pathname === "/_emdash/api/content/posts")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [], total: 0 } }));
      return;
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ success: false }));
  });

  const out = await runNode([
    "scripts/import-reviews-to-emdash.mjs",
    "--apply", "--confirm-staging",
    "--url", url,
    "--output", path.join(dir, "migration/stage5-output"),
  ], { EMDASH_TOKEN: "test-token", EMDASH_URL: url });

  server.close();
  const outText = out.stderr + out.stdout;
  assert.equal(out.code, 1);
  assert.deepEqual(Object.fromEntries(publishHits), { E1: 1, E2: 1 }, "1102 publish must not be retried per record");
  assert.match(outText, /Cloudflare 1102/);
  assert.match(outText, /not retryable/);
  assert.match(outText, /sourceId=R1/);
  assert.match(outText, /continuing/i);
  assert.match(outText, /Cloudflare 1102 failure\(s\)/);
});

test("retries transient 503 (non-1102) then succeeds", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "reviews-import-"));
  await writeReviews(dir, 1);
  let publishHits = 0;
  const store = new Map();
  const { server, url } = await startServer((req, res) => {
    const u = new URL(req.url, "http://x");
    if (req.method === "GET" && u.pathname === "/_emdash/api/schema/collections/reviews") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { slug: "reviews", hidden: false, routable: false, fields: schema.fields } }));
      return;
    }
    if (req.method === "GET" && u.pathname === "/_emdash/api/content/reviews") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [...store.values()], total: store.size } }));
      return;
    }
    if (req.method === "POST" && u.pathname === "/_emdash/api/content/reviews") {
      let body = ""; req.on("data", (c) => body += c); req.on("end", () => {
        const j = JSON.parse(body || "{}");
        const item = { id: "E1", slug: j.slug, status: "draft", data: j.data, _rev: "1" };
        store.set("E1", item);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ success: true, data: item }));
      }); return;
    }
    if (req.method === "GET" && u.pathname === "/_emdash/api/content/reviews/E1") {
      const item = store.get("E1") || { id: "E1", slug: "google-review-r1", status: "draft", data: { source_review_id: "R1", legacy_path: "/_reviews/R1" }, _rev: "1" };
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: item }));
      return;
    }
    if (req.method === "POST" && u.pathname === "/_emdash/api/content/reviews/E1/publish") {
      publishHits++;
      if (publishHits === 1) {
        res.writeHead(503, { "content-type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "temporary" }));
        return;
      }
      const item = store.get("E1"); if (item) item.status = "published";
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { ok: true } }));
      return;
    }
    if (req.method === "GET" && u.pathname === "/_emdash/api/admin/bylines") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [{ id: "B1", slug: "optikal-bahari" }], nextCursor: null } }));
      return;
    }
    if (req.method === "GET" && (u.pathname === "/_emdash/api/content/pages" || u.pathname === "/_emdash/api/content/posts")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ success: true, data: { items: [], total: 0 } }));
      return;
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ success: false }));
  });

  const out = await runNode([
    "scripts/import-reviews-to-emdash.mjs",
    "--apply", "--confirm-staging",
    "--url", url,
    "--output", path.join(dir, "migration/stage5-output"),
  ], { EMDASH_TOKEN: "test-token", EMDASH_URL: url });

  server.close();
  assert.equal(out.code, 0, out.stderr + out.stdout);
  assert.equal(publishHits, 2);
});
