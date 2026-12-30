import { describe, expect, it } from "vitest";
import { createTestDb, loadSearchSchema } from "./helpers/sqlite-kysely";

function rows<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const r = result as { rows?: T[] };
  return r.rows ?? [];
}

describe("search schema", () => {
  it("creates tables and keeps FTS in sync with triggers", async () => {
    const db = createTestDb();
    loadSearchSchema(db);

    const tables = rows<{ name: string }>(
      db
        .prepare(
          "SELECT name FROM sqlite_master WHERE type IN ('table','trigger') ORDER BY name",
        )
        .all(),
    ).map((r) => r.name);

    expect(tables).toContain("search_documents");
    expect(tables).toContain("search_fts");
    expect(tables).toContain("search_document_terms");
    expect(tables).toContain("search_fuzzy");
    expect(tables).toContain("search_embeddings");
    expect(tables).toContain("search_meta");
    expect(tables).toContain("search_documents_ai");
    expect(tables).toContain("search_documents_ad");
    expect(tables).toContain("search_documents_au");

    db.prepare(
      `INSERT INTO search_documents
        (id, document_id, collection, entry_id, slug, url, title, excerpt, body, image, published_at, updated_at, locale, content_hash, indexed_at)
       VALUES (1,'posts:1','posts','1','kacamata','/kacamata/','Kācamata minus','ringan','frame nyaman',NULL,'2026-01-01T00:00:00.000Z','2026-01-01T00:00:00.000Z','en','hash1','2026-01-01T00:00:00.000Z')`,
    ).run();

    const match = rows<{ rowid: number }>(
      db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'kacamata'").all(),
    );
    expect(match.map((r) => r.rowid)).toEqual([1]);

    db.prepare(
      "UPDATE search_documents SET title='Lensa baru', excerpt='baru', body='body baru', content_hash='hash2' WHERE id=1",
    ).run();
    const oldMatch = rows<{ rowid: number }>(
      db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'kacamata'").all(),
    );
    const newMatch = rows<{ rowid: number }>(
      db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'lensa'").all(),
    );
    expect(oldMatch).toEqual([]);
    expect(newMatch.map((r) => r.rowid)).toEqual([1]);

    db.prepare("DELETE FROM search_documents WHERE id=1").run();
    const afterDelete = rows<{ rowid: number }>(
      db.prepare("SELECT rowid FROM search_fts WHERE search_fts MATCH 'lensa'").all(),
    );
    expect(afterDelete).toEqual([]);
  });
});
