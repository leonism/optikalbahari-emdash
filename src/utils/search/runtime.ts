import { env } from "cloudflare:workers";
import { reindexSearch } from "./indexer";
import type { SearchDb } from "./repository";
import type { SearchDeps } from "./types";

let lastLocalIndexMs = 0;
let localDb: SearchDb | null = null;

export function getClientKey(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "anonymous"
  );
}

async function getLocalSqliteDb(): Promise<SearchDb> {
  if (localDb) return localDb;
  const { DatabaseSync } = await import("node:sqlite");
  const fs = await import("node:fs");
  const path = await import("node:path");
  const dbPath = path.resolve(process.cwd(), "data.db");
  if (!fs.existsSync(dbPath)) {
    throw new Error("Local data.db not found. Run npm run db:pull first.");
  }
  const db = new DatabaseSync(dbPath);
  localDb = {
    async all<T>(query: string, params: unknown[] = []): Promise<T[]> {
      return db.prepare(query).all(...(params as any[])) as T[];
    },
    async run(query: string, params: unknown[] = []): Promise<void> {
      db.prepare(query).run(...(params as any[]));
    },
  };
  return localDb;
}

function createD1SearchDb(d1: any): SearchDb {
  return {
    async all<T>(query: string, params: unknown[] = []): Promise<T[]> {
      const res = await d1.prepare(query).bind(...params).all();
      return (res?.results ?? []) as T[];
    },
    async run(query: string, params: unknown[] = []): Promise<void> {
      await d1.prepare(query).bind(...params).run();
    },
  };
}

export async function getSearchDeps(headers?: Headers): Promise<SearchDeps> {
  const e = env as unknown as { AI?: unknown; SEARCH_RATE_LIMIT?: unknown; DB?: unknown };
  const dev = Boolean((import.meta as any).env?.DEV);
  const db: SearchDb = dev ? await getLocalSqliteDb() : createD1SearchDb((e as any).DB);

  const ai = (e.AI ?? null) as SearchDeps["ai"];
  const rateLimiter = (e.SEARCH_RATE_LIMIT ?? null) as SearchDeps["rateLimiter"];

  if (dev) {
    const now = Date.now();
    if (now - lastLocalIndexMs > 60_000) {
      lastLocalIndexMs = now;
      try {
        await reindexSearch({ db, ai: null, now: new Date(now) });
      } catch (err) {
        console.warn("[search] local reindex skipped", err);
      }
    }
  }

  return {
    db,
    ai,
    rateLimiter,
    clientKey: headers ? getClientKey(headers) : "anonymous",
    now: new Date(),
  };
}
