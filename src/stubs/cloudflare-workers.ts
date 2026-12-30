// Stub for cloudflare:workers so Vite/Nitro can resolve the import
// during local Node.js development. The real module is provided by
// the Cloudflare Workers runtime (workerd).

export const env = {
	EMDASH_SITE_URL: process.env.EMDASH_SITE_URL || "http://localhost:4321",
	AI: undefined as unknown,
	SEARCH_RATE_LIMIT: undefined as unknown,
};
