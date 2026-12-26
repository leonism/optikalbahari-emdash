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
  // Workers Preview runs in single-editor mode, so keep the EmDashRoom binding production-only.
  // Cloudflare supplies isPreview explicitly; mode describes the build mode and is not a
  // reliable signal for selecting Preview-only resource bindings.
  const environment = isPreview ? "preview" : "production";
  const workerName = workerNames[environment];
  const selectedResources = resources[environment];
  const previewUrl =
    "https://optikalbahari-emdash-preview.gerryleonugroho.workers.dev";

  return {
    accountId: "281c94c282b3dbbc3feaaf8705972800",
    worker: {
      name: workerName,
      compatibilityDate: "2026-02-24",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "./src/worker.ts",
      ...(!isPreview
        ? {
            triggers: [
              triggers.scheduled({
                schedule: "* * * * *",
              }),
            ],
          }
        : {}),
      env: {
        DB: bindings.d1({
          name: selectedResources.database,
        }),
        MEDIA: bindings.r2({
          name: selectedResources.media,
        }),
        ...(!isPreview
          ? {
              EMDASH_ROOMS: bindings.durableObject({
                worker: workerName,
                exportName: "EmDashRoom",
              }),
            }
          : {}),
        SESSION: bindings.kv({
          id: selectedResources.sessionNamespace,
        }),
        ...(isPreview
          ? {
              EMDASH_SITE_URL: bindings.text(previewUrl),
            }
          : {}),
      },
      ...(!isPreview
        ? {
            exports: {
              EmDashRoom: exports.durableObject({
                storage: "sqlite",
              }),
            },
          }
        : {}),
    },
  };
});
