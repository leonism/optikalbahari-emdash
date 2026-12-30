import { describe, expect, it } from "vitest";
import { createTestDb, loadSearchSchema } from "./helpers/sqlite-kysely";
import { createContentSchema, createSqliteSearchDb } from "./helpers/search-db";
import { reindexSearch } from "@/utils/search/indexer";

function seed(db: any) {
  db.prepare(`INSERT INTO ec_posts (id,slug,title,excerpt,content,featured_image,status,published_at,published_at_override,scheduled_at,updated_at,deleted_at,locale)
    VALUES ('p1','kacamata-minus','Kacamata Minus','Pilihan lensa minus', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Frame nyaman untuk mata minus"}]}]}', '{"src":"https://img.test/a.jpg","alt":"a"}', 'published','2026-01-01T00:00:00.000Z',NULL,NULL,'2026-01-02T00:00:00.000Z',NULL,'en')`).run();
  db.prepare(`INSERT INTO ec_posts (id,slug,title,excerpt,content,featured_image,status,published_at,published_at_override,scheduled_at,updated_at,deleted_at,locale)
    VALUES ('p2','draft-post','Draft','rahasia','{"type":"doc","content":[]}',NULL,'draft',NULL,NULL,NULL,'2026-01-02T00:00:00.000Z',NULL,'en')`).run();
  db.prepare(`INSERT INTO ec_posts (id,slug,title,excerpt,content,featured_image,status,published_at,published_at_override,scheduled_at,updated_at,deleted_at,locale)
    VALUES ('p3','future-post','Future','nanti','{"type":"doc","content":[]}',NULL,'published','2099-01-01T00:00:00.000Z',NULL,NULL,'2026-01-02T00:00:00.000Z',NULL,'en')`).run();
  db.prepare(`INSERT INTO ec_posts (id,slug,title,excerpt,content,featured_image,status,published_at,published_at_override,scheduled_at,updated_at,deleted_at,locale)
    VALUES ('p4','deleted-post','Deleted','hapus','{"type":"doc","content":[]}',NULL,'published','2026-01-01T00:00:00.000Z',NULL,NULL,'2026-01-02T00:00:00.000Z','2026-01-03T00:00:00.000Z','en')`).run();

  db.prepare(`INSERT INTO taxonomies (id,name,slug,label,locale) VALUES ('t1','category','tips-kacamata','Tips Kacamata','en')`).run();
  db.prepare(`INSERT INTO taxonomies (id,name,slug,label,locale) VALUES ('t2','tag','minus','Minus','en')`).run();
  db.prepare(`INSERT INTO content_taxonomies (collection,entry_id,taxonomy_id,status,scheduled_at,deleted_at,locale,published_at,created_at)
    VALUES ('posts','p1','t1','published',NULL,NULL,'en','2026-01-01T00:00:00.000Z','2026-01-01T00:00:00.000Z')`).run();
  db.prepare(`INSERT INTO content_taxonomies (collection,entry_id,taxonomy_id,status,scheduled_at,deleted_at,locale,published_at,created_at)
    VALUES ('posts','p1','t2','published',NULL,NULL,'en','2026-01-01T00:00:00.000Z','2026-01-01T00:00:00.000Z')`).run();
}

const fakeAi = {
  run: async (_model: string, input: { text: string | string[] }) => {
    const texts = Array.isArray(input.text) ? input.text : [input.text];
    return { data: texts.map((t) => Array.from({ length: 1024 }, (_, i) => (t.length + i) % 7)) };
  },
};

describe("indexer", () => {
  it("indexes only public posts and is idempotent", async () => {
    const db = createTestDb();
    createContentSchema(db);
    loadSearchSchema(db);
    seed(db);
    const sdb = createSqliteSearchDb(db);
    const now = new Date("2026-02-01T00:00:00.000Z");

    const first = await reindexSearch({ db: sdb, ai: fakeAi as any, now });
    expect(first.indexed).toBe(1);
    expect(first.deleted).toBe(0);
    expect(first.total).toBe(1);
    expect(first.embedded).toBe(1);

    const rows = db.prepare("SELECT document_id, slug, url, title FROM search_documents").all() as any[];
    expect(rows).toEqual([
      { document_id: "posts:p1", slug: "kacamata-minus", url: "/kacamata-minus/", title: "Kacamata Minus" },
    ]);
    const termRows = db.prepare("SELECT taxonomy, term_slug FROM search_document_terms ORDER BY taxonomy").all() as any[];
    expect(termRows).toEqual([
      { taxonomy: "category", term_slug: "tips-kacamata" },
      { taxonomy: "tag", term_slug: "minus" },
    ]);
    const fts = db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'kacamata'").all() as any[];
    expect(fts.map((r) => r.rowid)).toEqual([1]);

    const second = await reindexSearch({ db: sdb, ai: fakeAi as any, now });
    expect(second.indexed).toBe(0);
    expect(second.deleted).toBe(0);
    expect(second.embedded).toBe(0);
  });

  it("updates changed posts and removes unpublished/deleted posts", async () => {
    const db = createTestDb();
    createContentSchema(db);
    loadSearchSchema(db);
    seed(db);
    const sdb = createSqliteSearchDb(db);
    const now = new Date("2026-02-01T00:00:00.000Z");
    await reindexSearch({ db: sdb, ai: fakeAi as any, now });

    db.prepare("UPDATE ec_posts SET title='Lensa Minus Baru', updated_at='2026-01-05T00:00:00.000Z' WHERE id='p1'").run();
    const updated = await reindexSearch({ db: sdb, ai: fakeAi as any, now });
    expect(updated.indexed).toBe(1);
    const oldMatch = db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'kacamata'").all() as any[];
    const newMatch = db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'lensa'").all() as any[];
    expect(oldMatch).toEqual([]);
    expect(newMatch.length).toBe(1);

    db.prepare("UPDATE ec_posts SET status='draft', updated_at='2026-01-06T00:00:00.000Z' WHERE id='p1'").run();
    const removed = await reindexSearch({ db: sdb, ai: fakeAi as any, now });
    expect(removed.deleted).toBe(1);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_documents").get() as any).c).toBe(0);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_fuzzy").get() as any).c).toBe(0);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_document_terms").get() as any).c).toBe(0);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_embeddings").get() as any).c).toBe(0);
  });

  it("keeps keyword index when embedding fails", async () => {
    const db = createTestDb();
    createContentSchema(db);
    loadSearchSchema(db);
    seed(db);
    const sdb = createSqliteSearchDb(db);
    const badAi = { run: async () => { throw new Error("ai down"); } };
    const result = await reindexSearch({ db: sdb, ai: badAi as any, now: new Date("2026-02-01T00:00:00.000Z") });
    expect(result.indexed).toBe(1);
    expect(result.failed).toBe(1);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_documents").get() as any).c).toBe(1);
    expect((db.prepare("SELECT COUNT(*) as c FROM search_embeddings").get() as any).c).toBe(0);
  });
});
