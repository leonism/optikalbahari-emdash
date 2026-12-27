import { bindings, defineConfig, triggers } from "cf/config";

const workerName = "optikalbahari-emdash";
const resources = {
  database: "optikalbahari-emdashcms",
  databaseId: "f113a341-19e1-4548-9661-8f06141d6199",
  media: "optikalbahari-emdashcms-media",
  sessionNamespace: "99cfd0f15dbc4dcfb078178633219e2f",
};

export default defineConfig(({ isPreview }) => {
  const previewUrl = "https://optikalbahari-emdash.gerryleonugroho.workers.dev";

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
        ...(isPreview
          ? {
              EMDASH_SITE_URL: bindings.text(previewUrl),
            }
          : {}),
      },
    },
  };
});
