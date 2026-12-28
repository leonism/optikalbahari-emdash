import { bindings, defineConfig, exports, triggers } from "cf/config";

const workerName = "optikalbahari-emdash";
const resources = {
  database: "optikalbahari-emdashcms",
  databaseId: "f113a341-19e1-4548-9661-8f06141d6199",
  media: "optikalbahari-emdashcms-media",
  sessionNamespace: "99cfd0f15dbc4dcfb078178633219e2f",
};

export default defineConfig(({ isPreview }) => {
  const previewUrl = "https://optikalbahari-emdash.gerryleonugroho.workers.dev";
  // Staging domain (no production cutover yet). Switch to https://www.optikalbahari.com only at authorized cutover.
  const siteUrl = "https://v2.optikalbahari.com";

  return {
    accountId: "281c94c282b3dbbc3feaaf8705972800",
    worker: {
      name: workerName,
      compatibilityDate: "2026-02-24",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "./src/worker.ts",
      exports: {
        EmDashRoom: exports.durableObject({ storage: "sqlite" }),
      },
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
          id: resources.databaseId,
          name: resources.database,
          dev: { remote: true },
        }),
        MEDIA: bindings.r2({
          name: resources.media,
        }),
        SESSION: bindings.kv({
          id: resources.sessionNamespace,
        }),
        EMDASH_SITE_URL: bindings.text(isPreview ? previewUrl : siteUrl),
        SITE_URL: bindings.text(isPreview ? previewUrl : siteUrl),
      },
    },
  };
});
