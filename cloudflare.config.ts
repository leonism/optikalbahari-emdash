import { bindings, defineConfig, exports, triggers } from "cf/config";

const workerName = "optikalbahari-emdash";
const resources = {
  database: "optikalbahari-emdashcms",
  media: "optikalbahari-emdashcms-media",
  sessionNamespace: "99cfd0f15dbc4dcfb078178633219e2f",
};

export default defineConfig(({ isPreview }) => {
  // Cloudflare Worker Previews use the existing Worker identity and its shared
  // application resources. Preview builds omit the co-editing Durable Object
  // binding because Worker Previews do not support Durable Object-managed state.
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
          name: resources.database,
          dev: { remote: true },
        }),
        MEDIA: bindings.r2({
          name: resources.media,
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
          id: resources.sessionNamespace,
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
