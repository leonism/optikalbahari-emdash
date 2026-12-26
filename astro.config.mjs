import node from "@astrojs/node";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { Features } from "lightningcss";
import tailwindcss from "@tailwindcss/vite";

const isCF = process.env.DEPLOY_TARGET === "cloudflare";

export default defineConfig({
	output: "server",
	compressHTML: true,
	// DEPLOY_TARGET=cloudflare uses Cloudflare worker build path (cloudflare.config.ts/src/worker.ts).
	// Default local dev uses node + sqlite.
	adapter: isCF ? cloudflare({
			imageService: "compile",
			platformProxy: { enabled: false },
		}) : node({ mode: "standalone" }),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	vite: {
		resolve: {
			alias: isCF ? {} : {
				"cloudflare:workers": new URL("./src/stubs/cloudflare-workers.ts", import.meta.url).pathname,
			},
		},
		plugins: [tailwindcss()],
		css: {
			// Keep light-dark() native so the footer theme switcher works in
			// production. For older browsers, Lightning CSS otherwise rewrites
			// it into variables that follow only prefers-color-scheme, which the
			// :root.light / :root.dark color-scheme rules in Base.astro can't
			// reach. Browsers without light-dark() get the light fallback in
			// tokens.css.
			lightningcss: { exclude: Features.LightDark },
		},
	},
	integrations: [
		react(),
		emdash(isCF ? {
			database: d1({ binding: "DB" }),
			storage: r2({ binding: "MEDIA" }),
		} : {
			database: sqlite({ url: "file:./data.db" }),
			storage: local({
				directory: "./uploads",
				baseUrl: "/_emdash/api/media/file",
			}),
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
