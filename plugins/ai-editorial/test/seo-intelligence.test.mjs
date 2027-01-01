import test from "node:test";
import assert from "node:assert/strict";
import { analyzeEditorialContent } from "../src/seo-intelligence.ts";

const published = [
  { slug: "panduan-memilih-frame", status: "published", data: {
    title: "Panduan Memilih Frame Kacamata", excerpt: "Tips memilih frame kacamata yang nyaman untuk aktivitas sehari-hari.",
    content: [{ _type: "block", markDefs: [{ _type: "link", _key: "l1", href: "/perawatan-lensa/" }], children: [{ text: "Perawatan lensa", marks: ["l1"] }] }]
  } },
  { slug: "perawatan-lensa", status: "published", data: {
    title: "Cara Merawat Lensa Kacamata", excerpt: "Cara membersihkan dan merawat lensa kacamata agar tetap awet.",
    content: "Gunakan kain microfiber untuk membersihkan lensa."
  } },
  { slug: "memahami-lensa", status: "published", data: {
    title: "Memahami Jenis Lensa Kacamata", excerpt: "Panduan jenis lensa dan indeks lensa untuk kebutuhan harian.",
    content: "Pilih lensa sesuai resep."
  } },
  { slug: "draft-frame", status: "draft", data: { title: "Memilih frame kacamata", excerpt: "Draft yang tidak boleh masuk analisis publik." } }
];

test("Phase 1: produces a bounded SEO score and useful metadata suggestions", () => {
  const analysis = analyzeEditorialContent({
    title: "Panduan memilih kacamata untuk kebutuhan harian",
    metaTitle: "Panduan Memilih Kacamata untuk Kebutuhan Harian",
    metaDescription: "Memilih kacamata yang tepat membantu kenyamanan harian. Kenali ukuran frame, bahan, dan jenis lensa sebelum menentukan pilihan.",
    primaryKeyword: "memilih kacamata",
    secondaryKeywords: ["ukuran frame", "jenis lensa"],
    imageAlt: "Seseorang mencoba frame kacamata di optik",
    content: "## Tentukan kebutuhan\nMemilih kacamata harus sesuai aktivitas.\n## Periksa ukuran frame\nPastikan frame nyaman.\n## Pilih jenis lensa\nSesuaikan dengan resep."
  }, published);
  assert.equal(typeof analysis.score, "number");
  assert.ok(analysis.score >= 0 && analysis.score <= 100);
  assert.ok(analysis.suggestedMetaTitle.length <= 60);
  assert.ok(analysis.suggestedMetaDescription.length <= 160);
  assert.equal(analysis.secondaryKeywordCoverage.length, 2);
  assert.ok(analysis.checks.some((item) => item.key === "titleLength"));
});

test("Phase 2: groups recurring keyword phrases and flags possible cannibalisation", () => {
  const analysis = analyzeEditorialContent({
    title: "Cara memilih frame kacamata",
    primaryKeyword: "memilih frame kacamata",
    content: "## Pilih frame kacamata\nPertimbangkan ukuran frame dan bahan frame."
  }, published);
  assert.ok(Array.isArray(analysis.keywordClusters));
  assert.ok(analysis.keywordClusters.length > 0);
  assert.ok(analysis.topicSuggestions.length > 0);
  assert.ok(analysis.cannibalization.some((item) => item.score >= 70));
});

test("Phase 3: recommends relevant links, detects orphan candidates and unresolved internal links", () => {
  const analysis = analyzeEditorialContent({
    title: "Panduan memilih frame kacamata",
    primaryKeyword: "memilih frame kacamata",
    content: [
      { heading: "Memilih frame", paragraphs: ["Pilih frame yang nyaman."] },
      { _type: "block", markDefs: [{ _type: "link", _key: "a", href: "/perawatan-lensa/" }, { _type: "link", _key: "b", href: "/artikel-tidak-ada/" }], children: [{ text: "Perawatan lensa", marks: ["a"] }, { text: "Artikel hilang", marks: ["b"] }] }
    ]
  }, published);
  assert.ok(analysis.internalLinks.every((item) => !item.alreadyLinked));
  assert.ok(analysis.internalLinks.some((item) => item.slug === "panduan-memilih-frame"));
  assert.ok(analysis.orphanedContent.some((item) => item.slug === "memahami-lensa"));
  assert.ok(analysis.brokenInternalLinks.some((item) => item.path === "/artikel-tidak-ada"));
  assert.equal(analysis.brokenInternalLinks.some((item) => item.href.includes("example.com")), false);
});

test("integrity: ignores drafts, normalises host and trailing slash, and tolerates malformed link values", () => {
  const analysis = analyzeEditorialContent({
    title: "Perawatan lensa",
    primaryKeyword: "perawatan lensa",
    content: [{ href: "https://optikalbahari.com/perawatan-lensa/?utm_source=test" }, { href: "javascript:alert(1)" }]
  }, published);
  assert.equal(analysis.corpus.publishedArticles, 3);
  assert.equal(analysis.brokenInternalLinks.length, 0);
  assert.ok(analysis.orphanedContent.every((item) => item.slug !== "draft-frame"));
});
