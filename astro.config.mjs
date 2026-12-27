import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { Features } from "lightningcss";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "server",
  // The kickoff architecture intentionally excludes Astro session storage and KV.
  session: false,
  compressHTML: true,
  // Local development runs on Cloudflare's workerd runtime and uses the same
  // remote D1 binding declared in cloudflare.config.ts. No local SQLite DB.
  adapter: cloudflare({
    imageService: "compile",
    remoteBindings: true,
  }),
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
    css: {
      lightningcss: { exclude: Features.LightDark },
    },
  },
  integrations: [
    react(),
    emdash({
      database: d1({ binding: "DB" }),
      storage: r2({ binding: "MEDIA" }),
    }),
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
