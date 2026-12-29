globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as Kysely } from "./kysely_obM_DQ66.mjs";
import { t as D1Dialect } from "./dist_CWNg6MMH.mjs";
// node_modules/@emdash-cms/cloudflare/dist/bridge-db-B9ycyhVb.mjs
var dialectModulePromise;
function loadDialectModule() {
	dialectModulePromise ??= import("./dialect_BktU0r__.mjs");
	return dialectModulePromise;
}
/** Each bridge RPC owns its connection, including all queries in multi-step writes. */
async function withBridgeDb(descriptor, fn, legacyDb) {
	if (!descriptor) {
		const db = new Kysely({ dialect: new D1Dialect({ database: legacyDb }) });
		try {
			return await fn(db);
		} finally {
			await db.destroy();
		}
	}
	const adapter = await loadDialectModule();
	const scope = adapter.createRequestScopedDb({
		config: descriptor.config,
		isAuthenticated: true,
		isWrite: true,
		cookies: {
			get: () => void 0,
			set: () => {}
		},
		url: new URL("https://emdash.invalid/_emdash/plugin-bridge")
	});
	if (!scope && !adapter.createDialect) throw new Error("Sandbox database adapter is not configured");
	const db = scope?.db ?? new Kysely({ dialect: await adapter.createDialect(descriptor.config) });
	try {
		return await fn(db);
	} finally {
		if (scope?.close) scope.close();
		else await db.destroy();
	}
}
export { withBridgeDb };
