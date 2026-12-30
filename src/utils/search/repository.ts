import { CompiledQuery } from "kysely";

export interface SearchDb {
  all<T>(query: string, params?: unknown[]): Promise<T[]>;
  run(query: string, params?: unknown[]): Promise<void>;
}

export function createKyselySearchDb(db: unknown): SearchDb {
  const k = db as { executeQuery: (q: CompiledQuery<unknown>) => Promise<{ rows: unknown[] }> };
  return {
    async all<T>(query: string, params: unknown[] = []): Promise<T[]> {
      const result = await k.executeQuery(CompiledQuery.raw(query, params));
      return (result.rows ?? []) as T[];
    },
    async run(query: string, params: unknown[] = []): Promise<void> {
      await k.executeQuery(CompiledQuery.raw(query, params));
    },
  };
}

export interface PublicPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: unknown;
  featured_image: unknown;
  published_at: string | null;
  published_at_override: string | null;
  updated_at: string | null;
  locale: string | null;
}

export interface PublicTermRow {
  entry_id: string;
  taxonomy: "category" | "tag";
  term_id: string;
  term_name: string;
  term_slug: string;
}

export interface SearchDocHashRow {
  document_id: string;
  content_hash: string;
  id: number;
}

export async function loadPublicPosts(db: SearchDb, nowIso: string, locale: string): Promise<PublicPostRow[]> {
  return db.all<PublicPostRow>(
    `SELECT id, slug, title, excerpt, content, featured_image,
            published_at, published_at_override, updated_at, locale
     FROM ec_posts
     WHERE status = 'published'
       AND deleted_at IS NULL
       AND (published_at IS NULL OR published_at <= ?)
       AND (scheduled_at IS NULL OR scheduled_at <= ?)
       AND locale = ?
     ORDER BY COALESCE(published_at_override, published_at, updated_at) DESC`,
    [nowIso, nowIso, locale],
  );
}

export async function loadPublicTerms(db: SearchDb, nowIso: string, locale: string): Promise<PublicTermRow[]> {
  return db.all<PublicTermRow>(
    `SELECT ct.entry_id,
            t.name as taxonomy,
            t.id as term_id,
            t.label as term_name,
            t.slug as term_slug
     FROM content_taxonomies ct
     JOIN taxonomies t ON t.id = ct.taxonomy_id
     WHERE ct.collection = 'posts'
       AND ct.status = 'published'
       AND ct.deleted_at IS NULL
       AND (ct.published_at IS NULL OR ct.published_at <= ?)
       AND (ct.scheduled_at IS NULL OR ct.scheduled_at <= ?)
       AND ct.locale = ?
       AND t.name IN ('category', 'tag')
       AND t.locale = ?
     ORDER BY t.name, t.label`,
    [nowIso, nowIso, locale, locale],
  );
}

export async function loadSearchDocHashes(db: SearchDb): Promise<SearchDocHashRow[]> {
  return db.all<SearchDocHashRow>("SELECT id, document_id, content_hash FROM search_documents");
}

export async function upsertSearchDocument(db: SearchDb, doc: {
  document_id: string;
  collection: string;
  entry_id: string;
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  body: string;
  image: string | null;
  published_at: string | null;
  updated_at: string | null;
  locale: string;
  content_hash: string;
  indexed_at: string;
}): Promise<void> {
  await db.run(
    `INSERT INTO search_documents
      (document_id, collection, entry_id, slug, url, title, excerpt, body, image, published_at, updated_at, locale, content_hash, indexed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(document_id) DO UPDATE SET
      collection=excluded.collection,
      entry_id=excluded.entry_id,
      slug=excluded.slug,
      url=excluded.url,
      title=excluded.title,
      excerpt=excluded.excerpt,
      body=excluded.body,
      image=excluded.image,
      published_at=excluded.published_at,
      updated_at=excluded.updated_at,
      locale=excluded.locale,
      content_hash=excluded.content_hash,
      indexed_at=excluded.indexed_at`,
    [
      doc.document_id, doc.collection, doc.entry_id, doc.slug, doc.url, doc.title, doc.excerpt, doc.body,
      doc.image, doc.published_at, doc.updated_at, doc.locale, doc.content_hash, doc.indexed_at,
    ],
  );
}

export async function replaceDocumentTerms(db: SearchDb, documentId: string, terms: PublicTermRow[]): Promise<void> {
  await db.run("DELETE FROM search_document_terms WHERE document_id = ?", [documentId]);
  for (const term of terms) {
    await db.run(
      `INSERT OR REPLACE INTO search_document_terms (document_id, taxonomy, term_id, term_name, term_slug)
       VALUES (?, ?, ?, ?, ?)`,
      [documentId, term.taxonomy, term.term_id, term.term_name, term.term_slug],
    );
  }
}

export async function replaceDocumentFuzzy(
  db: SearchDb,
  documentId: string,
  rows: Array<{ trigram: string; token: string; fields: number }>,
): Promise<void> {
  await db.run("DELETE FROM search_fuzzy WHERE document_id = ?", [documentId]);
  for (const row of rows) {
    await db.run(
      `INSERT OR REPLACE INTO search_fuzzy (trigram, token, document_id, fields)
       VALUES (?, ?, ?, ?)`,
      [row.trigram, row.token, documentId, row.fields],
    );
  }
}

export async function deleteSearchDocument(db: SearchDb, documentId: string): Promise<void> {
  await db.run("DELETE FROM search_document_terms WHERE document_id = ?", [documentId]);
  await db.run("DELETE FROM search_fuzzy WHERE document_id = ?", [documentId]);
  await db.run("DELETE FROM search_embeddings WHERE document_id = ?", [documentId]);
  await db.run("DELETE FROM search_documents WHERE document_id = ?", [documentId]);
}

export async function listStaleEmbeddingDocs(db: SearchDb, limit: number): Promise<Array<{ document_id: string; title: string; excerpt: string; body: string; content_hash: string }>> {
  return db.all(
    `SELECT d.document_id, d.title, d.excerpt, d.body, d.content_hash
     FROM search_documents d
     LEFT JOIN search_embeddings e ON e.document_id = d.document_id AND e.content_hash = d.content_hash
     WHERE e.document_id IS NULL
     ORDER BY d.id
     LIMIT ?`,
    [limit],
  );
}

export async function upsertEmbedding(db: SearchDb, row: {
  document_id: string;
  model: string;
  dimensions: number;
  vector: Uint8Array;
  content_hash: string;
  created_at: string;
}): Promise<void> {
  await db.run(
    `INSERT INTO search_embeddings (document_id, model, dimensions, vector, content_hash, created_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(document_id) DO UPDATE SET
      model=excluded.model,
      dimensions=excluded.dimensions,
      vector=excluded.vector,
      content_hash=excluded.content_hash,
      created_at=excluded.created_at`,
    [row.document_id, row.model, row.dimensions, row.vector, row.content_hash, row.created_at],
  );
}

export async function getDocumentIdSet(db: SearchDb): Promise<Set<string>> {
  const rows = await db.all<{ document_id: string }>("SELECT document_id FROM search_documents");
  return new Set(rows.map((r) => r.document_id));
}
