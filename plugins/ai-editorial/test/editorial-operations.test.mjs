import test from "node:test";
import assert from "node:assert/strict";
import {
  buildGeoReadiness,
  buildPerformanceRecommendations,
  normalizePerformanceImport,\n  parsePerformanceCsv,
  parseCalendarItem,
  scoreClaimEvidence
} from "../src/editorial-operations.ts";

test("Phase 4: source evidence coverage is transparent and never claims a fact is verified", () => {
  const result = scoreClaimEvidence("polycarbonate lightweight eyewear material", [
    { url: "https://www.example.org/optics", title: "Polycarbonate lenses", text: "Polycarbonate is a lightweight material used for eyewear lenses." }
  ]);
  assert.ok(result.coveragePercent > 0);
  assert.equal(result.verdict, "manual_review_required");
  assert.equal(result.supportingSources[0].url, "https://www.example.org/optics");
});

test("Phase 5: calendar validation accepts supported workflow states and rejects impossible dates", () => {
  const item = parseCalendarItem({ title: "Panduan lensa", primaryKeyword: "lensa kacamata", scheduledDate: "2027-02-28", status: "researching" }, "2027-01-02T00:00:00.000Z");
  assert.equal(item.status, "researching");
  assert.equal(item.scheduledDate, "2027-02-28");
  assert.throws(() => parseCalendarItem({ title: "Bad date", primaryKeyword: "bad date", scheduledDate: "2027-02-31" }), /YYYY-MM-DD/);
  assert.throws(() => parseCalendarItem({ title: "", primaryKeyword: "", scheduledDate: "2027-02-01" }), /required/);
});

test("Phase 6: GSC imports normalize local URLs and derive click-through rate", () => {
  const snapshot = normalizePerformanceImport({
    provider: "gsc",
    periodStart: "2026-12-01",
    periodEnd: "2026-12-31",
    rows: [{ url: "https://www.optikalbahari.com/panduan-lensa/?utm_source=gsc", clicks: 12, impressions: 1000, position: 8 }]
  }, "2027-01-02T00:00:00.000Z");
  assert.equal(snapshot.rows[0].path, "/panduan-lensa");
  assert.equal(snapshot.rows[0].ctrPercent, 1.2);
  assert.throws(() => normalizePerformanceImport({ provider: "gsc", periodStart: "2026-12-01", periodEnd: "2026-12-31", rows: [{ url: "https://evil.example/path", clicks: 1, impressions: 10 }] }), /Only Optikal Bahari/);
});

test("Phase 6: GA4 imports and performance signals produce practical refresh actions", () => {
  const previousGsc = normalizePerformanceImport({ provider: "gsc", periodStart: "2026-10-01", periodEnd: "2026-10-31", rows: [{ path: "/frame", clicks: 100, impressions: 1000, ctrPercent: 10, averagePosition: 5 }] });
  const latestGsc = normalizePerformanceImport({ provider: "gsc", periodStart: "2026-11-01", periodEnd: "2026-11-30", rows: [{ path: "/frame", clicks: 60, impressions: 1200, ctrPercent: 1, averagePosition: 12 }] });
  const previousGa4 = normalizePerformanceImport({ provider: "ga4", periodStart: "2026-10-01", periodEnd: "2026-10-31", rows: [{ path: "/frame", sessions: 200, engagementRate: 0.6, keyEvents: 5 }] });
  const latestGa4 = normalizePerformanceImport({ provider: "ga4", periodStart: "2026-11-01", periodEnd: "2026-11-30", rows: [{ path: "/frame", sessions: 100, engagementRate: 0.4, keyEvents: 2 }] });
  const recommendations = buildPerformanceRecommendations([previousGsc, latestGsc, previousGa4, latestGa4]);
  assert.ok(recommendations.some((item) => item.path === "/frame" && item.priority === "high"));
  assert.ok(recommendations.some((item) => item.path === "/frame" && item.reason.includes("Sessions declined")));
});

test("Phase 6: GEO readiness evaluates content structure without claiming AI-search visibility", () => {
  const report = buildGeoReadiness([{ slug: "guide", status: "published", data: {
    title: "A detailed guide to choosing optical frames",
    excerpt: "A useful summary that explains how to choose optical frames for daily comfort and fit.",
    author_name: "Optikal Bahari Editorial",
    content: "## Fit\nFrame fit matters.\n## Materials\nChoose suitable materials.\n## Care\nClean lenses carefully.\n## FAQ\nCommon questions and answers. https://www.example.org/guide"
  } }]);
  assert.equal(report.analysedPages, 1);
  assert.ok(report.score >= 80);
  assert.match(report.note, /not a measurement of visibility/);
});

test("Phase 6: GEO readiness counts EmDash Portable Text heading styles", () => {
  const report = buildGeoReadiness([{ slug: "portable-guide", status: "published", data: {
    title: "Panduan memilih frame kacamata untuk kebutuhan harian",
    excerpt: "Ringkasan yang menjelaskan ukuran frame, bahan, dan kenyamanan untuk pembaca.",
    author_name: "Optikal Bahari Editorial",
    content: [
      { _type:"block", style:"h2", children:[{ text:"Memilih ukuran frame" }] },
      { _type:"block", style:"normal", children:[{ text:"Pastikan frame nyaman dan sesuai ukuran wajah." }] },
      { _type:"block", style:"h2", children:[{ text:"Mengenal bahan frame" }] },
      { _type:"block", style:"normal", children:[{ text:"Bahan frame memengaruhi bobot dan perawatan." }] },
      { _type:"block", style:"h2", children:[{ text:"Pertanyaan yang sering diajukan" }] },
      { _type:"block", style:"normal", markDefs:[{ _type:"link", href:"https://www.example.org/guide" }], children:[{ text:"Referensi dan jawaban untuk pembaca." }] }
    ]
  } }]);
  assert.equal(report.analysedPages,1);
  assert.ok(report.score >= 80);
  assert.equal(report.topImprovements.some((item) => item.recommendation.includes("section headings")),false);
});
\ntest("Phase 6: parses quoted Search Console and GA4 CSV headers", () => {
  const gsc = parsePerformanceCsv('Page,Clicks,Impressions,CTR,Position\\n"https://www.optikalbahari.com/frame/",12,1000,1.2%,8.4', "gsc");
  assert.equal(gsc[0].url, "https://www.optikalbahari.com/frame/");
  assert.equal(gsc[0].ctrPercent, 1.2);
  const ga4 = parsePerformanceCsv('Landing page + query string,Sessions,Engagement rate,Key events\\n/frame/,120,54.2%,4', "ga4");
  assert.equal(ga4[0].url, "/frame/");
  assert.equal(ga4[0].sessions, 120);
  assert.equal(ga4[0].engagementRate, 54.2);
});
