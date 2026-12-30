import { EmDashWorker } from "@emdash-cms/cloudflare/worker";
import { reindexSearch } from "./utils/search/indexer";
import type { SearchDb } from "./utils/search/repository";

function createD1SearchDb(d1: D1Database): SearchDb {
	return {
		async all<T>(query: string, params: unknown[] = []): Promise<T[]> {
			const stmt = d1.prepare(query).bind(...params);
			const res = await stmt.all<T>();
			return (res.results ?? []) as T[];
		},
		async run(query: string, params: unknown[] = []): Promise<void> {
			await d1.prepare(query).bind(...params).run();
		},
	};
}

class SearchWorker extends EmDashWorker {
	async scheduled(controller: ScheduledController): Promise<void> {
		await super.scheduled(controller);
		const env = this.env as unknown as { DB?: D1Database; AI?: unknown };
		if (!env.DB) {
			console.warn("[search] DB binding missing; skip reindex");
			return;
		}
		const db = createD1SearchDb(env.DB);
		this.ctx.waitUntil(
			reindexSearch({ db, ai: (env.AI as any) ?? null, now: new Date() })
				.then((r) => console.log("[search] reindex", JSON.stringify(r)))
				.catch((err) => console.error("[search] reindex failed", err)),
		);
	}
}

export default SearchWorker;
export { PluginBridge } from "@emdash-cms/cloudflare/worker";
