import { describe, expect, it } from "vitest";
import { createTestDb, loadSearchSchema } from "./helpers/sqlite-kysely";
import { createContentSchema, createSqliteSearchDb } from "./helpers/search-db";
import { reindexSearch } from "@/utils/search/indexer";
import { searchPosts } from "@/utils/search/service";

function seed(db: any) {
  const posts = [
    ['p1','kacamata-minus','Kacamata Minus Nyaman','Panduan lensa minus untuk harian','[{"_type":"block","style":"normal","children":[{"_type":"span","text":"Frame ringan untuk mata minus"}]}]','{"src":"https://img.test/1.jpg"}','2026-01-01T00:00:00.000Z','2026-01-01T00:00:00.000Z'],
    ['p2','lensa-blue-light','Lensa Blue Light','Penjelasan lensa untuk layar','[{"_type":"block","style":"normal","children":[{"_type":"span","text":"Kurangi silau layar komputer"}]}]',null,'2026-01-02T00:00:00.000Z','2026-01-02T00:00:00.000Z'],
    ['p3','tips-merawat-frame','Tips Merawat Frame','Cara merawat frame agar awet','[{"_type":"block","style":"normal","children":[{"_type":"span","text":"Bersihkan frame dengan kain mikrofiber"}]}]',null,'2026-01-03T00:00:00.000Z','2026-01-03T00:00:00.000Z'],
    ['p4','gaya-kacamata-wajah','Gaya Kacamata Wajah','Padu padan gaya','[{"_type":"block","style":"normal","children":[{"_type":"span","text":"Bentuk wajah menentukan frame"}]}]',null,'2026-01-04T00:00:00.000Z','2026-01-04T00:00:00.000Z'],
  ];
  for (const p of posts) {
    db.prepare(`INSERT INTO ec_posts (id,slug,title,excerpt,content,featured_image,status,published_at,published_at_override,scheduled_at,updated_at,deleted_at,locale)
      VALUES (?,?,?,?,?,?, 'published', ?, NULL, NULL, ?, NULL, 'en')`).run(...p);
  }
  const terms = [
    ['t1','category','tips-kacamata','Tips Kacamata'],
    ['t2','tag','minus','Minus'],
    ['t3','tag','lensa','Lensa'],
    ['t4','category','gaya','Gaya'],
  ];
  for (const t of terms) db.prepare(`INSERT INTO taxonomies (id,name,slug,label,locale) VALUES (?,?,?,?, 'en')`).run(...t);
  const links = [
    ['posts','p1','t1'], ['posts','p1','t2'], ['posts','p2','t3'], ['posts','p3','t1'], ['posts','p4','t4'],
  ];
  for (const l of links) db.prepare(`INSERT INTO content_taxonomies (collection,entry_id,taxonomy_id,status,scheduled_at,deleted_at,locale,published_at,created_at) VALUES (?,?,?, 'published',NULL,NULL,'en','2026-01-01T00:00:00.000Z','2026-01-01T00:00:00.000Z')`).run(...l);
}

function fakeAi(vectorsByText: Record<string, number[]>) {
  return {
    run: async (_model: string, input: { text: string | string[] }) => {
      const texts = Array.isArray(input.text) ? input.text : [input.text];
      return { data: texts.map((t) => vectorsByText[t] ?? Array.from({ length: 1024 }, () => 0)) };
    },
  } as any;
}

function baseVector(axis: number): number[] {
  const v = Array.from({ length: 1024 }, () => 0);
  v[axis] = 1;
  return v;
}

describe("search service", () => {
  it("ranks title matches, supports typo/partial, filters/sorts, and returns snippets", async () => {
    const db = createTestDb();
    createContentSchema(db); loadSearchSchema(db); seed(db);
    const sdb = createSqliteSearchDb(db);
    await reindexSearch({ db: sdb, now: new Date("2026-02-01T00:00:00.000Z") });

    const title = await searchPosts({ q: "kacamata minus" }, { db: sdb });
    expect(title.results[0]?.slug).toBe("kacamata-minus");
    expect(title.results[0]?.titleHtml).toContain("<mark>");
    expect(title.results[0]?.categories[0]?.slug).toBe("tips-kacamata");

    const typo = await searchPosts({ q: "kacmata" }, { db: sdb });
    expect(typo.results.some((r) => r.slug === "kacamata-minus")).toBe(true);

    const partial = await searchPosts({ q: "kacam" }, { db: sdb });
    expect(partial.results.some((r) => r.slug === "kacamata-minus")).toBe(true);

    const filtered = await searchPosts({ q: "kacamata", category: ["tips-kacamata"], tag: ["minus"] }, { db: sdb });
    expect(filtered.results.map((r) => r.slug)).toEqual(["kacamata-minus"]);
    expect(filtered.facets.categories.some((c) => c.slug === "tips-kacamata")).toBe(true);

    const newest = await searchPosts({ q: "frame", sort: "newest" }, { db: sdb });
    const oldest = await searchPosts({ q: "frame", sort: "oldest" }, { db: sdb });
    expect(newest.results.length).toBeGreaterThan(0);
    expect(oldest.results[0]?.slug).not.toBe(undefined);
  });

  it("returns semantic related results when keywords miss and degrades safely", async () => {
    const db = createTestDb();
    createContentSchema(db); loadSearchSchema(db); seed(db);
    const sdb = createSqliteSearchDb(db);

    // Embed docs so p1 and p4 share "style" concept axis; query has no keyword overlap.
    const ai = fakeAi({
      "Kacamata Minus Nyaman\nPanduan lensa minus untuk harian\nFrame ringan untuk mata minus": baseVector(1),
      "Lensa Blue Light\nPenjelasan lensa untuk layar\nKurangi silau layar komputer": baseVector(2),
      "Tips Merawat Frame\nCara merawat frame agar awet\nBersihkan frame dengan kain mikrofiber": baseVector(3),
      "Gaya Kacamata Wajah\nPadu padan gaya\nBentuk wajah menentukan frame": baseVector(1),
      "tampil stylish": baseVector(1),
      "zzz tidak ada": baseVector(99),
    });
    await reindexSearch({ db: sdb, ai, now: new Date("2026-02-01T00:00:00.000Z") });

    const semanticOnly = await searchPosts({ q: "tampil stylish" }, { db: sdb, ai });
    expect(semanticOnly.semantic).toBe(true);
    expect(semanticOnly.semanticOnly).toBe(true);
    expect(semanticOnly.results.some((r) => r.slug === "kacamata-minus")).toBe(true);
    expect(semanticOnly.results[0]?.match === "semantic" || semanticOnly.results[0]?.match === "hybrid").toBe(true);

    const denied = await searchPosts({ q: "kacamata" }, { db: sdb, ai, rateLimiter: { limit: async () => ({ success: false }) }, clientKey: "ip" });
    expect(denied.semantic).toBe(false);
    expect(denied.results.some((r) => r.slug === "kacamata-minus")).toBe(true);

    const failingAi = { run: async () => { throw new Error("boom"); } } as any;
    const degraded = await searchPosts({ q: "kacamata" }, { db: sdb, ai: failingAi });
    expect(degraded.semantic).toBe(false);
    expect(degraded.results[0]?.slug).toBe("kacamata-minus");
  });

  it("validates limits and clamps page size", async () => {
    const db = createTestDb();
    createContentSchema(db); loadSearchSchema(db); seed(db);
    const sdb = createSqliteSearchDb(db);
    await reindexSearch({ db: sdb, now: new Date("2026-02-01T00:00:00.000Z") });

    const empty = await searchPosts({ q: "   " }, { db: sdb });
    expect(empty.total).toBe(0);

    const paged = await searchPosts({ q: "kacamata", pageSize: 999, page: -2 }, { db: sdb });
    expect(paged.pageSize).toBe(50);
    expect(paged.page).toBe(1);
  });
});
