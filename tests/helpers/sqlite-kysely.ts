import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

export type SqliteDb = DatabaseSync;

export function createTestDb(): SqliteDb {
  return new DatabaseSync(":memory:");
}

export function loadSearchSchema(db: SqliteDb): void {
  const schemaPath = path.resolve(process.cwd(), "db/search-schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  db.exec(sql);
}
