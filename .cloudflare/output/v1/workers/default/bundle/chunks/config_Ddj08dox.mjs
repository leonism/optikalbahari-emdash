globalThis.process ??= {};
globalThis.process.env ??= {};
// \0virtual:emdash/config
var config_default = {
	"database": {
		"entrypoint": "@emdash-cms/cloudflare/db/d1",
		"config": { "binding": "DB" },
		"type": "sqlite",
		"migrations": {
			"entrypoint": "@emdash-cms/cloudflare/internal/db/d1-migrations",
			"manifestConfig": { "binding": "DB" }
		},
		"supportsRequestScope": true,
		"supportsCoalescing": true,
		"supportsCollectionDeletionGuard": true
	},
	"migrations": { "runtime": "manual" },
	"storage": {
		"entrypoint": "@emdash-cms/cloudflare/storage/r2",
		"config": { "binding": "MEDIA" }
	},
	"objectCacheEnabled": false,
	"astroVersion": "7.5.2",
	"astroCspEnabled": false,
	"trailingSlash": "ignore",
	"robotsTxtOverridden": true,
	"imageRoute": "/_image",
	"sessionCookieName": "__Host-astro-session",
	"sessionCookieCarryOver": { "from": "astro-session" },
	"serverIslandRoute": "/_server-islands/[name]"
};
export { config_default as t };
