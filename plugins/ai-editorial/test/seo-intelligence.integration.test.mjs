import test from "node:test";
import assert from "node:assert/strict";
import { createPlugin } from "../src/index.ts";

test("integration: analyze route reads both EmDash collections and returns all phase results without writes", async () => {
  const calls = [];
  const records = [
    { slug: "panduan-memilih-frame", status: "published", data: { title: "Panduan Memilih Frame Kacamata", excerpt: "Tips memilih frame kacamata." } },
    { slug: "perawatan-lensa", status: "published", data: { title: "Cara Merawat Lensa Kacamata", excerpt: "Panduan perawatan lensa." } },
    { slug: "draft-frame", status: "draft", data: { title: "Draft memilih frame", excerpt: "Draft only." } }
  ];
  const plugin = createPlugin({ accountId: "test-account" });
  const result = await plugin.routes.analyze.handler({
    input: {
      title: "Memilih frame kacamata",
      metaTitle: "Memilih Frame Kacamata | Optikal Bahari",
      metaDescription: "Panduan memilih frame kacamata yang nyaman untuk aktivitas harian dan kebutuhan penglihatan.",
      primaryKeyword: "memilih frame kacamata",
      secondaryKeywords: ["ukuran frame", "jenis lensa"],
      content: "## Pilih frame\nPertimbangkan ukuran frame.\n## Periksa bahan\nPilih bahan yang nyaman.\n## Coba frame\nPastikan pas. [Perawatan lensa](/perawatan-lensa/)"
    },
    content: {
      list: async (collection, options) => {
        calls.push({ collection, options });
        return { items: records };
      }
    },
    log: { error() {} }
  });
  assert.equal(result.ok, true);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls.map((call) => call.collection).sort(), ["pages", "posts"]);
  assert.ok(typeof result.analysis.score === "number");
  assert.ok(result.analysis.score >= 0 && result.analysis.score <= 100);
  assert.ok(Array.isArray(result.analysis.keywordClusters));
  assert.ok(Array.isArray(result.analysis.internalLinks));
  assert.ok(result.analysis.internalLinks.every((item) => item.slug !== "perawatan-lensa"));
  assert.ok(Array.isArray(result.analysis.orphanedContent));
  assert.ok(Array.isArray(result.analysis.brokenInternalLinks));
  assert.ok(Array.isArray(result.analysis.cannibalization));
  assert.ok(!result.analysis.orphanedContent.some((item) => item.slug === "draft-frame"));
});

test("integration: analyze route rejects incomplete briefs before reading EmDash content", async () => {
  const plugin = createPlugin({ accountId: "test-account" });
  let reads = 0;
  const result = await plugin.routes.analyze.handler({
    input: { title: "", primaryKeyword: "", content: "" },
    content: { list: async () => { reads++; return { items: [] }; } }
  });
  assert.equal(result.ok, false);
  assert.match(result.error, /Article title, primary keyword, and content are required/);
  assert.equal(reads, 0);
});
