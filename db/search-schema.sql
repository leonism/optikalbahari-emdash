-- Search-owned schema for hybrid D1 search (FTS5 + trigram + embeddings).
-- Idempotent. Apply to production and preview D1 before deploying code.

CREATE TABLE IF NOT EXISTS search_documents (
  id INTEGER PRIMARY KEY,
  document_id TEXT NOT NULL UNIQUE,
  collection TEXT NOT NULL,
  entry_id TEXT NOT NULL,
  slug TEXT NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  image TEXT,
  published_at TEXT,
  updated_at TEXT,
  locale TEXT NOT NULL DEFAULT 'en',
  content_hash TEXT NOT NULL,
  indexed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_search_documents_collection
  ON search_documents(collection, entry_id);
CREATE INDEX IF NOT EXISTS idx_search_documents_published
  ON search_documents(published_at DESC);

CREATE VIRTUAL TABLE IF NOT EXISTS search_fts USING fts5(
  title, excerpt, body,
  content='search_documents', content_rowid='id',
  tokenize='unicode61 remove_diacritics 2'
);

CREATE TRIGGER IF NOT EXISTS search_documents_ai AFTER INSERT ON search_documents BEGIN
  INSERT INTO search_fts(rowid, title, excerpt, body)
  VALUES (new.id, new.title, new.excerpt, new.body);
END;
CREATE TRIGGER IF NOT EXISTS search_documents_ad AFTER DELETE ON search_documents BEGIN
  INSERT INTO search_fts(search_fts, rowid, title, excerpt, body)
  VALUES ('delete', old.id, old.title, old.excerpt, old.body);
END;
CREATE TRIGGER IF NOT EXISTS search_documents_au
AFTER UPDATE OF title, excerpt, body ON search_documents BEGIN
  INSERT INTO search_fts(search_fts, rowid, title, excerpt, body)
  VALUES ('delete', old.id, old.title, old.excerpt, old.body);
  INSERT INTO search_fts(rowid, title, excerpt, body)
  VALUES (new.id, new.title, new.excerpt, new.body);
END;

CREATE TABLE IF NOT EXISTS search_document_terms (
  document_id TEXT NOT NULL,
  taxonomy TEXT NOT NULL CHECK (taxonomy IN ('category', 'tag')),
  term_id TEXT NOT NULL,
  term_name TEXT NOT NULL,
  term_slug TEXT NOT NULL,
  PRIMARY KEY (document_id, taxonomy, term_id)
);
CREATE INDEX IF NOT EXISTS idx_search_terms_slug
  ON search_document_terms(taxonomy, term_slug);

CREATE TABLE IF NOT EXISTS search_fuzzy (
  trigram TEXT NOT NULL,
  token TEXT NOT NULL,
  document_id TEXT NOT NULL,
  fields INTEGER NOT NULL,
  PRIMARY KEY (trigram, token, document_id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS idx_search_fuzzy_document
  ON search_fuzzy(document_id);

CREATE TABLE IF NOT EXISTS search_embeddings (
  document_id TEXT PRIMARY KEY,
  model TEXT NOT NULL,
  dimensions INTEGER NOT NULL,
  vector BLOB NOT NULL,
  content_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS search_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT OR IGNORE INTO search_meta(key, value) VALUES ('schema_version', '1');
