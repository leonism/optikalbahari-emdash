import { bindings, defineConfig, exports, triggers } from "cf/config";

<<<<<<< HEAD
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
=======
const workerNames = {
  production: "optikalbahari-emdash",
  preview: "optikalbahari-emdash-preview",
};

const resources = {
  production: {
    database: "optikalbahari-emdashcms",
    media: "optikalbahari-emdashcms-media",
    sessionNamespace: "99cfd0f15dbc4dcfb078178633219e2f",
  },
  preview: {
    database: "optikalbahari-emdashcms-preview",
    media: "optikalbahari-emdashcms-media-preview",
    sessionNamespace: "0fdc8dd438f04dd29acd8b36518c14e6",
  },
};

export default defineConfig(({ mode }) => {
  const isPreview = mode === "preview";
  const environment = isPreview ? "preview" : "production";
  const workerName = workerNames[environment];
  const selectedResources = resources[environment];
  const previewUrl =
    "https://optikalbahari-emdash-preview.gerryleonugroho.workers.dev";

  return {
    worker: {
      name: workerName,
      compatibilityDate: "2026-02-24",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "./src/worker.ts",
      ...(isPreview
        ? {}
        : {
            triggers: [
              triggers.scheduled({
                schedule: "* * * * *",
              }),
            ],
          }),
      env: {
        DB: bindings.d1({
          name: selectedResources.database,
        }),
        MEDIA: bindings.r2({
          name: selectedResources.media,
        }),
        EMDASH_ROOMS: bindings.durableObject({
          worker: workerName,
          exportName: "EmDashRoom",
        }),
        SESSION: bindings.kv({
          id: selectedResources.sessionNamespace,
        }),
        ...(isPreview
          ? {
              EMDASH_SITE_URL: bindings.text(previewUrl),
            }
          : {}),
      },
      exports: {
        EmDashRoom: exports.durableObject({
          storage: "sqlite",
        }),
      },
    },
  };
>>>>>>> dev
});
