import test from "node:test";
import assert from "node:assert/strict";
import { analyzeEditorialContent } from "../src/seo-intelligence.ts";

test("integrity integration: combines post and page records without including drafts or duplicate targets", () => {
  const posts = [
    { slug: "panduan-memilih-frame", status: "published", data: { title: "Panduan Memilih Frame Kacamata", excerpt: "Tips memilih frame kacamata." } },
    { slug: "draft-frame", status: "draft", data: { title: "Draft memilih frame", excerpt: "Draft content." } }
  ];
  const pages = [
    { slug: "perawatan-lensa", status: "published", data: { title: "Cara Merawat Lensa Kacamata", excerpt: "Panduan perawatan lensa." } }
  ];
  const allRecords = [...posts, ...pages];
  const analysis = analyzeEditorialContent({
    title: "Panduan memilih frame kacamata",
    primaryKeyword: "memilih frame kacamata",
    content: "## Pilih frame\nPilih frame yang nyaman.\n## Periksa bahan\nSesuaikan bahan.\n## Rawat lensa\nBersihkan dengan benar. [Perawatan lensa](/perawatan-lensa/)"
  }, allRecords);

  assert.equal(analysis.corpus.analysedArticles, 3);
  assert.equal(analysis.corpus.publishedArticles, 2);
  assert.ok(analysis.cannibalization.some((item) => item.slug === "panduan-memilih-frame"));
  assert.ok(!analysis.orphanedContent.some((item) => item.slug === "draft-frame"));
  assert.ok(analysis.internalLinks.every((item) => item.slug !== "perawatan-lensa"));
  assert.ok(Array.isArray(analysis.brokenInternalLinks));
});

test("integrity integration: incomplete inputs are handled as empty analysis inputs without throwing", () => {
  const analysis = analyzeEditorialContent({}, []);
  assert.equal(analysis.score, 0);
  assert.equal(analysis.corpus.publishedArticles, 0);
  assert.deepEqual(analysis.internalLinks, []);
  assert.deepEqual(analysis.orphanedContent, []);
  assert.deepEqual(analysis.brokenInternalLinks, []);
});
