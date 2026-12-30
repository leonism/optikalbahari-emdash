import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "optikalbahari-emdash",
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
        name: "optikalbahari-emdashcms",
      }),
      MEDIA: bindings.r2({
        name: "optikalbahari-emdashcms-media",
      }),
      SESSION: bindings.kv({
        id: "99cfd0f15dbc4dcfb078178633219e2f",
      }),
    },
    exports: {
      EmDashRoom: exports.durableObject({
        state: "deleted",
      }),
    },
  },
}));
