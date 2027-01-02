import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  accountId: "281c94c282b3dbbc3feaaf8705972800",
  worker: {
    name: "optikalbahari-emdashcms",
    compatibilityDate: "2026-02-24",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    // Keep branch preview deployments reachable even when workers.dev is not the primary route.
    previewUrls: true,
    observability: {
      issues: { enabled: true },
      logs: { enabled: true },
      traces: { enabled: true },
    },
    // Cron triggers target production and are not supported by Worker Previews.
    // Keep the scheduled trigger in production config, but omit the field entirely for previews.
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
      CLOUDINARY_CLOUD_NAME: bindings.text("divkqrf7k"),
      DB: bindings.d1({
        id: "f113a341-19e1-4548-9661-8f06141d6199",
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
