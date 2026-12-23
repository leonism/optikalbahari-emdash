import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "optikalbahari-emdash",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Site imports and exports need Workers Paid; Free's 10 ms CPU limit is unsuitable for media hashing.
		// For larger transfers, optionally set a higher CPU limit and redeploy after changing the plan or setting.
		// Trial: keep Free defaults (no limits.cpuMs, no LOADER).
		// limits: {
		// 	cpuMs: 300000,
		// },
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "optikalbahari-emdashcms",
			}),
			MEDIA: bindings.r2({
				name: "optikalbahari-emdashcms-media",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				worker: "optikalbahari-emdash",
				exportName: "EmDashRoom",
			}),
			SESSION: bindings.kv({
				id: "99cfd0f15dbc4dcfb078178633219e2f",
			}),
			// Sandboxed plugins require Worker Loader, available on Workers paid plans. Uncomment to enable:
			// LOADER: bindings.workerLoader(),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
