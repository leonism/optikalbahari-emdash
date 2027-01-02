import node from "@astrojs/node";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { Features } from "lightningcss";
import tailwindcss from "@tailwindcss/vite";
import { cloudinaryMedia } from "./src/media/cloudinary.ts";
import { cloudinaryMediaTools } from "@optikalbahari/cloudinary-media-tools";
import { reviewsAdmin } from "@optikalbahari/reviews-admin";
// AI Editorial is an in-process EmDash plugin; it reuses the existing CMS Worker and bindings.
import { aiEditorial } from "@optikalbahari/ai-editorial";
import { seoContentIntelligence } from "@optikalbahari/seo-content-intelligence";

const isCF = process.env.DEPLOY_TARGET === "cloudflare";

export default defineConfig({
  output: "server",
  compressHTML: true,
  // DEPLOY_TARGET=cloudflare uses the Cloudflare runtime and shared remote D1/R2.
  // Default local dev uses Node + SQLite + local uploads (works on macOS 12.6).
  adapter: isCF
    ? cloudflare({
        imageService: "compile",
        remoteBindings: true,
      })
    : node({ mode: "standalone" }),
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  vite: {
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
        "@migration": new URL("./migration", import.meta.url).pathname,
        ...(isCF
          ? {}
          : {
              "cloudflare:workers": new URL(
                "./src/stubs/cloudflare-workers.ts",
                import.meta.url,
              ).pathname,
            }),
      },
    },
    plugins: [tailwindcss()],
    css: {
      lightningcss: { exclude: Features.LightDark },
    },
  },
  integrations: [
    react(),
    emdash(
      isCF
        ? {
            database: d1({ binding: "DB" }),
            storage: r2({ binding: "MEDIA" }),
            // Keep schema changes under an explicitly reviewed, manual migration process.
            migrations: { runtime: "manual" },
            mediaProviders: [cloudinaryMedia({ cloudName: "divkqrf7k", allowDelete: true })],
            plugins: [cloudinaryMediaTools(), reviewsAdmin(), seoContentIntelligence(), aiEditorial({ accountId: "281c94c282b3dbbc3feaaf8705972800" })],
          }
        : {
            database: sqlite({ url: "file:./data.db" }),
            storage: local({
              directory: "./uploads",
              baseUrl: "/_emdash/api/media/file",
            }),
            mediaProviders: [cloudinaryMedia({ cloudName: "divkqrf7k", allowDelete: true })],
            plugins: [cloudinaryMediaTools(), reviewsAdmin(), seoContentIntelligence(), aiEditorial({ accountId: "281c94c282b3dbbc3feaaf8705972800" })],
          },
    ),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: [400, 500, 600, 700],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [400, 500],
      fallbacks: ["monospace"],
    },
  ],
  devToolbar: { enabled: false },
});
