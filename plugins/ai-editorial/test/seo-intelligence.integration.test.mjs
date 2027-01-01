import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

test("integration: analyze route reads EmDash posts and pages and returns all three phase results without writes", async () => {
  const calls = [];
  const records = [
    { slug: "panduan-memilih-frame", status: "published", data: { title: "Panduan Memilih Frame Kacamata", excerpt: "Tips memilih frame kacamata." } },
    { slug: "perawatan-lensa", status: "published", data: { title: "Cara Merawat Lensa Kacamata", excerpt: "Panduan perawatan lensa." } }
  ];
  const plugin = createPlugin({ accountId: "test-account" });
  const handler = plugin.routes.analyze.handler;
  const result = await handler({
    input: { title: "Memilih frame kacamata", primaryKeyword: "memilih frame kacamata",
      metaTitle: "Memilih Frame Kacamata | Optikal Bahari",
      metaDescription: "Panduan memilih frame kacamata yang nyaman untuk aktivitas harian dan kebutuhan penglihatan.",
      content: "## Pilih frame\nPertimbangkan ukuran frame.\n## Periksa bahan\nPilih bahan yang nyaman.\n## Coba frame\nPastikan pas." },
    content: { list: async (collection, options) => { calls.push({ collection, options }); return { items: records }; } },
    log: { error() {} }
  });
  assert.equal(result.ok, true);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls.map((call) => call.collection).sort(), ["pages", "posts"]);
  assert.ok(typeof result.analysis.score === "number");
  assert.ok(Array.isArray(result.analysis.keywordClusters));
  assert.ok(Array.isArray(result.analysis.internalLinks));
  assert.ok(Array.isArray(result.analysis.orphanedContent));
  assert.ok(Array.isArray(result.analysis.brokenInternalLinks));
});

test("integration: analyze route rejects incomplete briefs before reading content", async () => {
  const plugin = createPlugin({ accountId: "test-account" });
  await assert.rejects(
    () => plugin.routes.analyze.handler({ input: { title: "", primaryKeyword: "", content: "" }, content: { list: async () => { throw new Error("must not be called"); } } }),
    /Article title, primary keyword, and content are required/
  );
});
