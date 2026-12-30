import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig(({ isPreview, mode }) => {
  const isStaging = isPreview || mode === "staging";

  return {
    accountId: "281c94c282b3dbbc3feaaf8705972800",
    worker: {
      name: isStaging ? "optikalbahari-emdash-staging" : "optikalbahari-emdash",
      ...(isStaging ? { workersDev: true, previewUrls: true } : {}),
      compatibilityDate: "2026-02-24",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "./src/worker.ts",
      ...(isStaging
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
          name: isStaging ? "optikalbahari-emdashcms-staging" : "optikalbahari-emdashcms",
        }),
        MEDIA: bindings.r2({
          name: isStaging ? "optikalbahari-emdashcms-media-staging" : "optikalbahari-emdashcms-media",
        }),
        SESSION: bindings.kv({
          id: isStaging ? "f69bdd3898624196a3a5eff94503933a" : "99cfd0f15dbc4dcfb078178633219e2f",
        }),
      },
      exports: {
        EmDashRoom: exports.durableObject({
          state: "deleted",
        }),
      },
    },
  };
});
