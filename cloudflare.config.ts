import { bindings, defineConfig, exports, triggers } from "cf/config";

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

export default defineConfig(({ isPreview }) => {
  const isPreviewMode = Boolean(isPreview);
  const environment = isPreviewMode ? "preview" : "production";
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
      triggers: [
        triggers.scheduled({
          schedule: "* * * * *",
        }),
      ],
      env: {
        DB: bindings.d1({
          name: selectedResources.database,
        }),
        MEDIA: bindings.r2({
          name: selectedResources.media,
        }),
        SESSION: bindings.kv({
          id: selectedResources.sessionNamespace,
        }),
        AI: bindings.ai(),
        SEARCH_RATE_LIMIT: bindings.rateLimit({
          namespace: "search-semantic",
          simple: { limit: 30, period: 60 },
        }),
        ...(isPreviewMode
          ? {
              EMDASH_SITE_URL: bindings.text(previewUrl),
            }
          : {}),
      },
      exports: {
        EmDashRoom: exports.durableObject({
          state: "deleted",
        }),
      },
    },
  };
});
