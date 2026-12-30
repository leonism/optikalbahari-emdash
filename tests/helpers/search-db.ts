import { DatabaseSync } from "node:sqlite";
import type { SearchDb } from "@/utils/search/repository";

export function createSqliteSearchDb(db: DatabaseSync): SearchDb {
  return {
    async all<T>(query: string, params: unknown[] = []): Promise<T[]> {
      return db.prepare(query).all(...(params as any[])) as T[];
    },
    async run(query: string, params: unknown[] = []): Promise<void> {
      db.prepare(query).run(...(params as any[]));
    },
  };
}

export function createContentSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE ec_posts (
      id TEXT PRIMARY KEY,
      slug TEXT,
      title TEXT,
      excerpt TEXT,
      content TEXT,
      featured_image TEXT,
      status TEXT,
      published_at TEXT,
      published_at_override TEXT,
      scheduled_at TEXT,
      updated_at TEXT,
      deleted_at TEXT,
      locale TEXT
    );
    CREATE TABLE taxonomies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL,
      label TEXT NOT NULL,
      locale TEXT DEFAULT 'en'
    );
    CREATE TABLE content_taxonomies (
      collection TEXT NOT NULL,
      entry_id TEXT NOT NULL,
      taxonomy_id TEXT NOT NULL,
      status TEXT,
      scheduled_at TEXT,
      deleted_at TEXT,
      locale TEXT,
      published_at TEXT,
      created_at TEXT,
      PRIMARY KEY (collection, entry_id, taxonomy_id)
    );
  `);
}
