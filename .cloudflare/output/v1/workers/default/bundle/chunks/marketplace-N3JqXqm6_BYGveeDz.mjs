globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as encodeHexLowerCase } from "./hex_DqsEPNjd.mjs";
import { D as validatePluginIdentifier, E as validateJsonFieldName, O as validateStorageCollectionName, f as jsonExtractExpr, u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { t as PluginStateRepository } from "./state-Dvlr8TkX_Dw62ve_p.mjs";
import { a as pluginManifestSchema$1, i as normalizeManifestRoute$1, o as reconcileManifestAccess$1 } from "./manifest-schema-Ba8leXz7_BiaMZ29w.mjs";
import { n as configuredOrigin, o as hostFetch } from "./host-fetch-CyU4WbI__BD4w10aM.mjs";
import { n as tryPath, r as upstreamPath } from "./api-path_t4TRpQls.mjs";
import { n as readBodyWithLimit, t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { m as normalizeCapabilities } from "./dist_B5FOJ6ui.mjs";
import { r as unpackTar, t as createGzipDecoder } from "./web_MMKRnTIX.mjs";
import { i as withUnavailableReason } from "./types-CdwhxinM_GsxLOjnM.mjs";
import { n as warnDeprecatedPluginCapabilities } from "./types-ClZ64PiM_CMZqfyXY.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { n as sha256 } from "./sha2_Crn1rXGW.mjs";
import "./dist_yyQi1rcT.mjs";
// node_modules/emdash/dist/marketplace-DtFYvI5p.mjs
/**
* MarketplaceClient — HTTP client for the EmDash Plugin Marketplace
*
* Used by the install/update/proxy endpoints in EmDash core to communicate
* with the marketplace Worker. The marketplace is a distribution channel,
* not a runtime dependency — bundles are copied to site-local R2 at install time.
*/
var TRAILING_SLASHES = /\/+$/;
var LEADING_DOT_SLASH = /^\.\//;
var LEADING_PACKAGE = /^package\//;
var MarketplaceError = class extends Error {
	constructor(message, status, code) {
		super(message);
		this.status = status;
		this.code = code;
		this.name = "MarketplaceError";
	}
};
/**
* A marketplace API path for an ID, or a not-found error when the ID cannot be a path
* segment, which is how the marketplace answers for an ID it does not have.
*/
function marketplacePath(build) {
	const path = tryPath(build);
	if (path === void 0) throw new MarketplaceError("Marketplace item not found", 404, "NOT_FOUND");
	return path;
}
var MarketplaceUnavailableError = class extends MarketplaceError {
	constructor(cause) {
		super("Plugin marketplace is unavailable", void 0, "MARKETPLACE_UNAVAILABLE");
		if (cause) this.cause = cause;
	}
};
var MAX_REDIRECTS = 5;
/**
* Fetches a marketplace URL, following redirects only while they stay on
* that URL's origin. Throws a `MarketplaceError` coded
* `${codePrefix}_REDIRECT_UNTRUSTED` or `${codePrefix}_TOO_MANY_REDIRECTS`.
* `init` is sent with every hop.
*/
async function fetchWithinOrigin(url, label, codePrefix, init) {
	const origin = new URL(url).origin;
	const policy = configuredOrigin(origin);
	let currentUrl = url;
	let response = await hostFetch(currentUrl, policy, {
		...init,
		redirect: "manual",
		timeoutMs: null
	});
	for (let i = 0; i < MAX_REDIRECTS; i++) {
		if (response.status < 300 || response.status >= 400) break;
		const location = response.headers.get("location");
		if (!location) break;
		const target = new URL(location, currentUrl);
		if (target.origin !== origin) throw new MarketplaceError(`${label} redirected to untrusted host: ${target.origin}`, response.status, `${codePrefix}_REDIRECT_UNTRUSTED`);
		currentUrl = target.href;
		response = await hostFetch(currentUrl, policy, {
			...init,
			redirect: "manual",
			timeoutMs: null
		});
	}
	if (response.status >= 300 && response.status < 400) throw new MarketplaceError(`${label} exceeded maximum redirects (${MAX_REDIRECTS})`, response.status, `${codePrefix}_TOO_MANY_REDIRECTS`);
	return response;
}
var MarketplaceClientImpl = class {
	baseUrl;
	siteOrigin;
	constructor(baseUrl, siteOrigin) {
		this.baseUrl = baseUrl.replace(TRAILING_SLASHES, "");
		this.siteOrigin = siteOrigin;
	}
	async search(query, opts) {
		const params = new URLSearchParams();
		if (query) params.set("q", query);
		if (opts?.category) params.set("category", opts.category);
		if (opts?.capability) params.set("capability", opts.capability);
		if (opts?.sort) params.set("sort", opts.sort);
		if (opts?.cursor) params.set("cursor", opts.cursor);
		if (opts?.limit) params.set("limit", String(opts.limit));
		const qs = params.toString();
		const url = `${this.baseUrl}/api/v1/plugins${qs ? `?${qs}` : ""}`;
		return await this.fetchJson(url);
	}
	async getPlugin(id) {
		const url = `${this.baseUrl}${marketplacePath(() => upstreamPath`/api/v1/plugins/${id}`)}`;
		return this.fetchJson(url);
	}
	async getVersions(id) {
		const url = `${this.baseUrl}${marketplacePath(() => upstreamPath`/api/v1/plugins/${id}/versions`)}`;
		return (await this.fetchJson(url)).items;
	}
	async downloadBundle(id, version) {
		const bundleUrl = `${this.baseUrl}${marketplacePath(() => upstreamPath`/api/v1/plugins/${id}/versions/${version}/bundle`)}`;
		let response;
		try {
			response = await fetchWithinOrigin(bundleUrl, "Bundle download", "BUNDLE");
		} catch (err) {
			if (err instanceof MarketplaceError) throw err;
			throw new MarketplaceUnavailableError(err);
		}
		if (!response.ok) throw new MarketplaceError(`Failed to download bundle: ${response.status} ${response.statusText}`, response.status, "BUNDLE_DOWNLOAD_FAILED");
		let tarballBytes;
		try {
			tarballBytes = await readBodyWithLimit(response, MAX_BUNDLE_DOWNLOAD_BYTES);
		} catch (err) {
			if (!(err instanceof BodyTooLargeError)) throw err;
			throw new MarketplaceError(`Bundle download exceeds limit (${MAX_BUNDLE_DOWNLOAD_BYTES} bytes)`, void 0, "INVALID_BUNDLE");
		}
		try {
			return await extractBundle(tarballBytes);
		} catch (err) {
			if (err instanceof MarketplaceError) throw err;
			throw new MarketplaceError("Failed to extract plugin bundle", void 0, "BUNDLE_EXTRACT_FAILED");
		}
	}
	async reportInstall(id, version) {
		const siteHash = await generateSiteHash(this.siteOrigin);
		try {
			await hostFetch(`${this.baseUrl}${marketplacePath(() => upstreamPath`/api/v1/plugins/${id}/installs`)}`, configuredOrigin(this.baseUrl), {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					siteHash,
					version
				}),
				redirect: "manual"
			});
		} catch {}
	}
	async searchThemes(query, opts) {
		const params = new URLSearchParams();
		if (query) params.set("q", query);
		if (opts?.keyword) params.set("keyword", opts.keyword);
		if (opts?.sort) params.set("sort", opts.sort);
		if (opts?.cursor) params.set("cursor", opts.cursor);
		if (opts?.limit) params.set("limit", String(opts.limit));
		const qs = params.toString();
		const url = `${this.baseUrl}/api/v1/themes${qs ? `?${qs}` : ""}`;
		return this.fetchJson(url);
	}
	async getTheme(id) {
		const url = `${this.baseUrl}${marketplacePath(() => upstreamPath`/api/v1/themes/${id}`)}`;
		return this.fetchJson(url);
	}
	async fetchJson(url) {
		let response;
		try {
			response = await fetchWithinOrigin(url, "Marketplace request", "MARKETPLACE", { headers: { Accept: "application/json" } });
		} catch (err) {
			if (err instanceof MarketplaceError) throw err;
			throw new MarketplaceUnavailableError(err);
		}
		if (!response.ok) {
			let errorMessage = `Marketplace request failed: ${response.status}`;
			try {
				const body = await response.json();
				if (body.error) errorMessage = body.error;
			} catch {}
			throw new MarketplaceError(errorMessage, response.status);
		}
		return await response.json();
	}
};
/**
* Extract manifest + code files from a tarball.
*
* The tarball is a gzipped tar archive containing:
* - manifest.json
* - backend.js
* - admin.js (optional)
*
* We use a minimal tar parser since we only need to read a few small files.
*/
/**
* Exported so the experimental registry install handler can reuse the
* same parse / validate / hash primitive. Despite the file name, this
* function predates the marketplace-vs-registry split and is generic
* over plugin bundle tarballs regardless of distribution channel.
*/
var MAX_DECOMPRESSED_BUNDLE_BYTES = 262144;
/** Gzip can slightly enlarge incompressible input, so allow headroom over the decompressed cap. */
var MAX_BUNDLE_DOWNLOAD_BYTES = 2 * MAX_DECOMPRESSED_BUNDLE_BYTES;
var MAX_BUNDLE_TAR_ENTRIES = 32;
async function extractBundle(tarballBytes) {
	const reader = new ReadableStream({ start(controller) {
		controller.enqueue(tarballBytes);
		controller.close();
	} }).pipeThrough(createGzipDecoder()).getReader();
	const chunks = [];
	let total = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		if (!value) continue;
		total += value.byteLength;
		if (total > MAX_DECOMPRESSED_BUNDLE_BYTES) {
			try {
				await reader.cancel();
			} catch {}
			throw new MarketplaceError(`Bundle decompressed size exceeds limit (${MAX_DECOMPRESSED_BUNDLE_BYTES} bytes)`, void 0, "INVALID_BUNDLE");
		}
		chunks.push(value);
	}
	const decompressedBytes = new Uint8Array(total);
	{
		let offset = 0;
		for (const chunk of chunks) {
			decompressedBytes.set(chunk, offset);
			offset += chunk.byteLength;
		}
	}
	const entries = await unpackTar(new ReadableStream({ start(controller) {
		controller.enqueue(decompressedBytes);
		controller.close();
	} }));
	if (entries.length > MAX_BUNDLE_TAR_ENTRIES) throw new MarketplaceError(`Bundle has too many tar entries (${entries.length} > ${MAX_BUNDLE_TAR_ENTRIES})`, void 0, "INVALID_BUNDLE");
	const decoder = new TextDecoder();
	const files = /* @__PURE__ */ new Map();
	const seenPaths = /* @__PURE__ */ new Set();
	for (const entry of entries) if (entry.data && entry.header.type === "file") {
		const name = entry.header.name.replace(LEADING_DOT_SLASH, "");
		const normalizedName = name.replace(LEADING_PACKAGE, "");
		if (seenPaths.has(normalizedName)) throw new MarketplaceError(`Invalid bundle: duplicate or ambiguous path ${normalizedName}`, void 0, "INVALID_BUNDLE");
		seenPaths.add(normalizedName);
		files.set(name, decoder.decode(entry.data));
	}
	const manifestJson = files.get("manifest.json");
	const backendCode = files.get("backend.js");
	if (!manifestJson) throw new MarketplaceError("Invalid bundle: missing manifest.json", void 0, "INVALID_BUNDLE");
	if (!backendCode) throw new MarketplaceError("Invalid bundle: missing backend.js", void 0, "INVALID_BUNDLE");
	let manifest;
	try {
		const parsed = JSON.parse(manifestJson);
		const result = pluginManifestSchema$1.safeParse(parsed);
		if (!result.success) throw new MarketplaceError("Invalid bundle: manifest.json failed validation", void 0, "INVALID_BUNDLE");
		manifest = reconcileManifestAccess$1(result.data);
	} catch (err) {
		if (err instanceof MarketplaceError) throw err;
		throw new MarketplaceError("Invalid bundle: malformed manifest.json", void 0, "INVALID_BUNDLE");
	}
	const hashBuffer = await crypto.subtle.digest("SHA-256", tarballBytes);
	const hashArray = new Uint8Array(hashBuffer);
	const checksum = Array.from(hashArray, (b) => b.toString(16).padStart(2, "0")).join("");
	return {
		manifest,
		backendCode,
		adminCode: files.get("admin.js"),
		checksum
	};
}
/**
* Generate a stable non-identifying site hash from the site origin.
* The same origin always produces the same hash, so the marketplace
* installs table deduplicates correctly per (plugin_id, site_hash).
*/
async function generateSiteHash(siteOrigin) {
	const seed = siteOrigin ? `emdash-site:${siteOrigin}` : `emdash-anonymous`;
	try {
		const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed));
		const arr = new Uint8Array(hash);
		return Array.from(arr.slice(0, 8), (b) => b.toString(16).padStart(2, "0")).join("");
	} catch {
		let h = 0x811c9dc5;
		for (let i = 0; i < seed.length; i++) {
			h ^= seed.charCodeAt(i);
			h = Math.imul(h, 16777619);
		}
		const h2 = h ^ h >>> 16;
		return (h >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
	}
}
/**
* Create a MarketplaceClient for the given marketplace URL.
*
* @param baseUrl - The marketplace API base URL (e.g. "https://marketplace.emdashcms.com")
* @param siteOrigin - The origin of the EmDash site (e.g. "https://myblog.example.com").
*   Used to generate a stable, non-identifying site hash for install deduplication.
*/
function createMarketplaceClient(baseUrl, siteOrigin) {
	return new MarketplaceClientImpl(baseUrl, siteOrigin);
}
// node_modules/emdash/dist/marketplace-N3JqXqm6.mjs
function storageIndexHash(pluginId, collection, fields) {
	const identity = JSON.stringify([
		pluginId,
		collection,
		fields
	]);
	return encodeHexLowerCase(sha256(new TextEncoder().encode(identity))).slice(0, 32);
}
/** Preserve short lookup names; unique names must distinguish case-sensitive identities. */
function generateIndexName(pluginId, collection, fields, options) {
	const prefix = options?.unique ? "uidx" : "idx";
	const name = `${prefix}_plugin_${pluginId}_${collection}_${fields.join("_")}`;
	const parts = [
		pluginId,
		collection,
		...fields
	];
	if (name.length <= 63 && (!options?.unique || name === name.toLowerCase() && parts.every((part) => !part.includes("_")))) return name;
	return `${prefix}_plugin_${storageIndexHash(pluginId, collection, fields)}`;
}
/**
* Generate a Kysely sql expression for creating an expression index.
*
* Validates all inputs before interpolation. The collection uses the
* permissive manifest-key rules rather than SQL-identifier rules — it is
* stored as opaque text in index names and partial-index predicates.
*/
function generateCreateIndexSql(db, pluginId, collection, fields, options) {
	validatePluginIdentifier(pluginId, "plugin ID");
	validateStorageCollectionName(collection, "collection name");
	for (const field of fields) validateJsonFieldName(field, "index field name");
	const indexName = generateIndexName(pluginId, collection, fields, options);
	const expressions = fields.map((field) => {
		if (isPostgres(db)) return `(${jsonExtractExpr(db, "data", field)})`;
		return jsonExtractExpr(db, "data", field);
	}).join(", ");
	const createKeyword = options?.unique ? "CREATE UNIQUE INDEX" : "CREATE INDEX";
	const predicate = options?.unique ? sql`WHERE plugin_id = ${sql.lit(pluginId)} AND collection = ${sql.lit(collection)}` : sql``;
	return sql`${sql.raw(createKeyword)} IF NOT EXISTS ${sql.ref(indexName)}
		ON _plugin_storage(plugin_id, collection, ${sql.raw(expressions)})
		${predicate}
	`;
}
/**
* Generate a Kysely sql expression for dropping an index.
*
* Uses sql.ref() for safe identifier quoting.
*/
function generateDropIndexSql(indexName) {
	return sql`DROP INDEX IF EXISTS ${sql.ref(indexName)}`;
}
/**
* Normalize index declarations to arrays of field arrays
*/
function normalizeIndexes(indexes) {
	return indexes.map((index) => Array.isArray(index) ? index : [index]);
}
function getStorageIndexDefinitions(indexes, options) {
	const normalized = normalizeIndexes(indexes);
	const uniqueNormalized = normalizeIndexes(options?.uniqueIndexes ?? []);
	return [...[...new Map([...normalized, ...uniqueNormalized].map((fields) => [fields.join(","), fields])).values()].map((fields) => ({
		fields,
		unique: false
	})), ...uniqueNormalized.map((fields) => ({
		fields,
		unique: true
	}))];
}
/**
* Create all declared indexes for a plugin collection
*/
async function createStorageIndexes(db, pluginId, collection, indexes, options) {
	const allEntries = getStorageIndexDefinitions(indexes, options);
	const created = [];
	const errors = [];
	for (const entry of allEntries) {
		const { fields } = entry;
		const indexName = generateIndexName(pluginId, collection, fields, { unique: entry.unique });
		try {
			await generateCreateIndexSql(db, pluginId, collection, fields, { unique: entry.unique }).execute(db);
			const fieldsJson = JSON.stringify(fields);
			await db.insertInto("_plugin_indexes").values({
				plugin_id: pluginId,
				collection,
				index_name: indexName,
				fields: fieldsJson
			}).onConflict((oc) => oc.columns([
				"plugin_id",
				"collection",
				"index_name"
			]).doUpdateSet({ fields: fieldsJson }).whereRef("_plugin_indexes.fields", "!=", "excluded.fields")).execute();
			created.push(indexName);
		} catch (error) {
			errors.push({
				index: indexName,
				error: error instanceof Error ? error.message : String(error)
			});
		}
	}
	return {
		created,
		errors
	};
}
/**
* Remove indexes that are no longer declared
*/
async function removeOrphanedIndexes(db, pluginId, collection, currentIndexes, options) {
	const currentIndexNames = new Set(getStorageIndexDefinitions(currentIndexes, options).map((entry) => generateIndexName(pluginId, collection, entry.fields, { unique: entry.unique })));
	const existingIndexes = await db.selectFrom("_plugin_indexes").select(["index_name"]).where("plugin_id", "=", pluginId).where("collection", "=", collection).execute();
	const removed = [];
	const errors = [];
	for (const { index_name } of existingIndexes) if (!currentIndexNames.has(index_name)) try {
		const drop = () => generateDropIndexSql(index_name).execute(db);
		if (options?.trackDrop) await options.trackDrop(drop);
		else await drop();
		await db.deleteFrom("_plugin_indexes").where("plugin_id", "=", pluginId).where("collection", "=", collection).where("index_name", "=", index_name).execute();
		removed.push(index_name);
	} catch (error) {
		errors.push({
			index: index_name,
			error: error instanceof Error ? error.message : String(error)
		});
	}
	return {
		removed,
		errors
	};
}
/**
* Sync indexes for a plugin collection (create new, remove old)
*/
async function syncStorageIndexes(db, pluginId, collection, indexes, options) {
	const removeResult = await removeOrphanedIndexes(db, pluginId, collection, indexes, options);
	const createResult = await createStorageIndexes(db, pluginId, collection, indexes, options);
	return {
		created: createResult.created,
		removed: removeResult.removed,
		errors: [...createResult.errors, ...removeResult.errors]
	};
}
/**
* Materialize the storage indexes a set of plugins declare in their
* manifests. Failures are logged per collection and returned in the result so
* callers can decide whether to treat the sync as complete.
*/
async function syncDeclaredStorageIndexes(db, plugins, options) {
	const errors = [];
	for (const plugin of plugins) for (const [collection, config] of Object.entries(plugin.storage ?? {})) try {
		const result = await syncStorageIndexes(db, plugin.id, collection, config.indexes, {
			uniqueIndexes: config.uniqueIndexes,
			trackDrop: options?.trackDrop
		});
		for (const failure of result.errors) {
			console.error(`[plugins] Failed to sync storage index ${failure.index} for ${plugin.id}/${collection}: ${failure.error}`);
			errors.push({
				pluginId: plugin.id,
				collection,
				index: failure.index,
				error: failure.error
			});
		}
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		console.error(`[plugins] Failed to sync storage indexes for ${plugin.id}/${collection}:`, error);
		errors.push({
			pluginId: plugin.id,
			collection,
			index: "(sync)",
			error: message
		});
	}
	return {
		ok: errors.length === 0,
		errors
	};
}
/**
* Remove all indexes for a plugin
*/
async function removeAllPluginIndexes(db, pluginId) {
	const existingIndexes = await db.selectFrom("_plugin_indexes").select(["index_name", "collection"]).where("plugin_id", "=", pluginId).execute();
	const removed = [];
	const errors = [];
	for (const { index_name } of existingIndexes) try {
		await generateDropIndexSql(index_name).execute(db);
		removed.push(index_name);
	} catch (error) {
		errors.push({
			index: index_name,
			error: error instanceof Error ? error.message : String(error)
		});
	}
	await db.deleteFrom("_plugin_indexes").where("plugin_id", "=", pluginId).execute();
	return {
		removed,
		errors
	};
}
/** Semver-like pattern: digits, dots, hyphens, plus signs (e.g. 1.0.0, 1.0.0-beta.1) */
var VERSION_PATTERN = /^[a-z0-9][a-z0-9._+-]*$/i;
function validateVersion(version) {
	if (version.includes("..")) throw new Error("Invalid version format");
	if (!VERSION_PATTERN.test(version)) throw new Error("Invalid version format");
}
function getClient(marketplaceUrl, siteOrigin) {
	if (!marketplaceUrl) return null;
	return createMarketplaceClient(marketplaceUrl, siteOrigin);
}
function diffCapabilities(oldCaps, newCaps) {
	const oldNorm = normalizeCapabilities(oldCaps);
	const newNorm = normalizeCapabilities(newCaps);
	const oldSet = new Set(oldNorm);
	const newSet = new Set(newNorm);
	return {
		added: newNorm.filter((c) => !oldSet.has(c)),
		removed: oldNorm.filter((c) => !newSet.has(c))
	};
}
/**
* Diff route visibility between two manifests.
* Returns routes that changed from private to public (newly exposed).
*/
function diffRouteVisibility(oldManifest, newManifest) {
	const oldPublicRoutes = /* @__PURE__ */ new Set();
	if (oldManifest) for (const entry of oldManifest.routes) {
		const normalized = normalizeManifestRoute$1(entry);
		if (normalized.public === true) oldPublicRoutes.add(normalized.name);
	}
	const newlyPublic = [];
	for (const entry of newManifest.routes) {
		const normalized = normalizeManifestRoute$1(entry);
		if (normalized.public === true && !oldPublicRoutes.has(normalized.name)) newlyPublic.push(normalized.name);
	}
	return { newlyPublic };
}
async function resolveVersionMetadata(client, pluginId, pluginDetail, version) {
	if (pluginDetail.latestVersion?.version === version) return {
		version: pluginDetail.latestVersion.version,
		minEmDashVersion: pluginDetail.latestVersion.minEmDashVersion,
		bundleSize: pluginDetail.latestVersion.bundleSize,
		checksum: pluginDetail.latestVersion.checksum,
		changelog: pluginDetail.latestVersion.changelog,
		capabilities: pluginDetail.latestVersion.capabilities,
		status: pluginDetail.latestVersion.status,
		auditVerdict: pluginDetail.latestVersion.audit?.verdict ?? null,
		imageAuditVerdict: pluginDetail.latestVersion.imageAudit?.verdict ?? null,
		publishedAt: pluginDetail.latestVersion.publishedAt
	};
	return (await client.getVersions(pluginId)).find((v) => v.version === version) ?? null;
}
/** A null verdict means no audit ran, which is allowed; "fail" and "warn" are not. */
function checkAuditVerdict(versionMetadata) {
	if (versionMetadata.auditVerdict !== "fail" && versionMetadata.auditVerdict !== "warn") return null;
	return {
		success: false,
		error: {
			code: "AUDIT_FAILED",
			message: versionMetadata.auditVerdict === "fail" ? "Plugin failed security audit and cannot be installed or updated" : "Plugin audit was inconclusive and cannot be installed or updated until reviewed"
		}
	};
}
function validateBundleIdentity(bundle, pluginId, version) {
	if (bundle.manifest.id !== pluginId) return {
		success: false,
		error: {
			code: "MANIFEST_MISMATCH",
			message: `Bundle manifest ID (${bundle.manifest.id}) does not match requested plugin (${pluginId})`
		}
	};
	if (bundle.manifest.version !== version) return {
		success: false,
		error: {
			code: "MANIFEST_VERSION_MISMATCH",
			message: `Bundle manifest version (${bundle.manifest.version}) does not match requested version (${version})`
		}
	};
	return null;
}
function bundlePrefix(source, pluginId, version) {
	return `${source}/${pluginId}/${version}`;
}
async function storeBundleInR2(storage, pluginId, version, bundle, source = "marketplace") {
	validatePluginIdentifier(pluginId, "plugin ID");
	validateVersion(version);
	const prefix = bundlePrefix(source, pluginId, version);
	await storage.upload({
		key: `${prefix}/manifest.json`,
		body: new TextEncoder().encode(JSON.stringify(bundle.manifest)),
		contentType: "application/json"
	});
	await storage.upload({
		key: `${prefix}/backend.js`,
		body: new TextEncoder().encode(bundle.backendCode),
		contentType: "application/javascript"
	});
	if (bundle.adminCode) await storage.upload({
		key: `${prefix}/admin.js`,
		body: new TextEncoder().encode(bundle.adminCode),
		contentType: "application/javascript"
	});
}
/** Read a ReadableStream to string */
async function streamToText(stream) {
	return new Response(stream).text();
}
/**
* Load a plugin bundle from site-local R2 storage.
*
* `source` selects the R2 key prefix: marketplace plugins are stored
* under `marketplace/<id>/<version>/`, registry plugins under
* `registry/<id>/<version>/`. Defaults to `"marketplace"` for
* backwards compatibility with pre-registry call sites.
*/
async function loadBundleFromR2(storage, pluginId, version, source = "marketplace") {
	validatePluginIdentifier(pluginId, "plugin ID");
	validateVersion(version);
	const prefix = bundlePrefix(source, pluginId, version);
	try {
		const manifestResult = await storage.download(`${prefix}/manifest.json`);
		const backendResult = await storage.download(`${prefix}/backend.js`);
		const manifestText = await streamToText(manifestResult.body);
		const backendCode = await streamToText(backendResult.body);
		const parsed = JSON.parse(manifestText);
		const result = pluginManifestSchema$1.safeParse(parsed);
		if (!result.success) return null;
		const manifest = reconcileManifestAccess$1(result.data);
		warnDeprecatedPluginCapabilities(manifest.id, manifest.capabilities);
		let adminCode;
		try {
			adminCode = await streamToText((await storage.download(`${prefix}/admin.js`)).body);
		} catch {}
		return {
			manifest,
			backendCode,
			adminCode
		};
	} catch {
		return null;
	}
}
/** Delete a plugin bundle from site-local R2 storage */
async function deleteBundleFromR2(storage, pluginId, version, source = "marketplace") {
	validatePluginIdentifier(pluginId, "plugin ID");
	validateVersion(version);
	const prefix = bundlePrefix(source, pluginId, version);
	for (const file of [
		"manifest.json",
		"backend.js",
		"admin.js"
	]) try {
		await storage.delete(`${prefix}/${file}`);
	} catch {}
}
async function rollbackPluginUpdate(db, storage, previousState, failedVersion, source) {
	if (!storage) return {
		success: false,
		error: {
			code: "STORAGE_NOT_CONFIGURED",
			message: "Storage is required"
		}
	};
	if (previousState.source !== source) return {
		success: false,
		error: {
			code: "UPDATE_ROLLBACK_CONFLICT",
			message: "Plugin source changed during update"
		}
	};
	try {
		if (!await new PluginStateRepository(db).restoreIfVersion(failedVersion, previousState)) return {
			success: false,
			error: {
				code: "UPDATE_ROLLBACK_CONFLICT",
				message: "Plugin state changed before the failed update could be rolled back"
			}
		};
		await deleteBundleFromR2(storage, previousState.pluginId, failedVersion, source);
		return {
			success: true,
			data: {
				pluginId: previousState.pluginId,
				version: previousState.version
			}
		};
	} catch (error) {
		console.error("Failed to roll back plugin update:", error);
		return {
			success: false,
			error: {
				code: "UPDATE_ROLLBACK_FAILED",
				message: "Failed to roll back plugin update"
			}
		};
	}
}
async function handleMarketplaceUpdate(db, storage, sandboxRunner, marketplaceUrl, pluginId, opts) {
	const client = getClient(marketplaceUrl);
	if (!client) return {
		success: false,
		error: {
			code: "MARKETPLACE_NOT_CONFIGURED",
			message: "Marketplace is not configured"
		}
	};
	if (!storage) return {
		success: false,
		error: {
			code: "STORAGE_NOT_CONFIGURED",
			message: "Storage is required"
		}
	};
	if (!opts?.sandboxBypassed && (!sandboxRunner || !sandboxRunner.isAvailable())) return {
		success: false,
		error: {
			code: "SANDBOX_NOT_AVAILABLE",
			message: withUnavailableReason("Sandbox runner is required", sandboxRunner)
		}
	};
	try {
		const stateRepo = new PluginStateRepository(db);
		const existing = await stateRepo.get(pluginId);
		if (!existing || existing.source !== "marketplace") return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `No marketplace plugin found: ${pluginId}`
			}
		};
		const oldVersion = existing.marketplaceVersion ?? existing.version;
		const pluginDetail = await client.getPlugin(pluginId);
		const newVersion = opts?.version ?? pluginDetail.latestVersion?.version;
		if (!newVersion) return {
			success: false,
			error: {
				code: "NO_VERSION",
				message: "No newer version available"
			}
		};
		if (newVersion === oldVersion) return {
			success: false,
			error: {
				code: "ALREADY_UP_TO_DATE",
				message: "Plugin is already up to date"
			}
		};
		const versionMetadata = await resolveVersionMetadata(client, pluginId, pluginDetail, newVersion);
		if (!versionMetadata) return {
			success: false,
			error: {
				code: "NO_VERSION",
				message: `Version ${newVersion} was not found for plugin ${pluginId}`
			}
		};
		const auditError = checkAuditVerdict(versionMetadata);
		if (auditError) return auditError;
		const bundle = await client.downloadBundle(pluginId, newVersion);
		if (versionMetadata.checksum && bundle.checksum !== versionMetadata.checksum) return {
			success: false,
			error: {
				code: "CHECKSUM_MISMATCH",
				message: "Bundle checksum does not match marketplace record. Download may be corrupted."
			}
		};
		const bundleIdentityError = validateBundleIdentity(bundle, pluginId, newVersion);
		if (bundleIdentityError) return bundleIdentityError;
		const oldBundle = await loadBundleFromR2(storage, pluginId, oldVersion);
		const capabilityChanges = diffCapabilities(oldBundle?.manifest.capabilities ?? [], bundle.manifest.capabilities);
		const hasEscalation = capabilityChanges.added.length > 0;
		const routeVisibilityChanges = diffRouteVisibility(oldBundle?.manifest, bundle.manifest);
		const hasNewPublicRoutes = routeVisibilityChanges.newlyPublic.length > 0;
		const newlyPublicRoutes = routeVisibilityChanges.newlyPublic.toSorted();
		const acknowledgedPublicRoutes = (opts?.acknowledgedPublicRoutes ?? []).toSorted();
		const oldMcpTools = [...oldBundle?.manifest.mcp?.tools ?? []].toSorted((a, b) => a.name.localeCompare(b.name));
		const newMcpTools = [...bundle.manifest.mcp?.tools ?? []].toSorted((a, b) => a.name.localeCompare(b.name));
		const hasMcpChanges = JSON.stringify(oldMcpTools) !== JSON.stringify(newMcpTools);
		const mcpTools = newMcpTools.map(({ inputSchema: _, outputSchema: __, ...tool }) => tool);
		const consentDetails = {
			capabilityChanges,
			routeVisibilityChanges: hasNewPublicRoutes ? { newlyPublic: newlyPublicRoutes } : void 0,
			mcpTools: hasMcpChanges ? mcpTools : void 0
		};
		if (hasEscalation && !opts?.confirmCapabilityChanges) return {
			success: false,
			error: {
				code: "CAPABILITY_ESCALATION",
				message: "Plugin update requires new capabilities",
				details: consentDetails
			}
		};
		if (hasNewPublicRoutes && JSON.stringify(acknowledgedPublicRoutes) !== JSON.stringify(newlyPublicRoutes)) return {
			success: false,
			error: {
				code: "ROUTE_VISIBILITY_ESCALATION",
				message: "Plugin update exposes new public (unauthenticated) routes",
				details: consentDetails
			}
		};
		if (hasMcpChanges && !opts?.confirmMcpTools) return {
			success: false,
			error: {
				code: "MCP_TOOL_CONSENT_REQUIRED",
				message: "Plugin update changes its MCP tools",
				details: consentDetails
			}
		};
		await storeBundleInR2(storage, pluginId, newVersion, bundle);
		await stateRepo.upsert(pluginId, newVersion, existing.status, {
			source: "marketplace",
			marketplaceVersion: newVersion,
			displayName: pluginDetail.name,
			description: pluginDetail.description ?? void 0,
			mcpToolsEnabled: false,
			mcpToolsConsent: null
		});
		await syncDeclaredStorageIndexes(db, [bundle.manifest]);
		return {
			success: true,
			data: {
				pluginId,
				oldVersion,
				newVersion,
				capabilityChanges,
				routeVisibilityChanges: hasNewPublicRoutes ? routeVisibilityChanges : void 0
			}
		};
	} catch (err) {
		if (err instanceof MarketplaceUnavailableError) return {
			success: false,
			error: {
				code: "MARKETPLACE_UNAVAILABLE",
				message: "Marketplace is unavailable"
			}
		};
		if (err instanceof MarketplaceError) return {
			success: false,
			error: {
				code: err.code ?? "MARKETPLACE_ERROR",
				message: err.message
			}
		};
		console.error("Failed to update marketplace plugin:", err);
		return {
			success: false,
			error: {
				code: "UPDATE_FAILED",
				message: "Failed to update plugin"
			}
		};
	}
}
async function handleMarketplaceUninstall(db, storage, pluginId, opts) {
	try {
		const stateRepo = new PluginStateRepository(db);
		const existing = await stateRepo.get(pluginId);
		if (!existing || existing.source !== "marketplace") return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `No marketplace plugin found: ${pluginId}`
			}
		};
		const version = existing.marketplaceVersion ?? existing.version;
		await opts?.beforeDelete?.();
		let dataDeleted = false;
		if (opts?.deleteData && !opts.rollbackInstall) try {
			await db.deleteFrom("_plugin_storage").where("plugin_id", "=", pluginId).execute();
			await new OptionsRepository(db).deleteByPrefix(`plugin:${pluginId}:`);
			dataDeleted = true;
		} catch {}
		try {
			await removeAllPluginIndexes(db, pluginId);
		} catch {}
		await stateRepo.delete(pluginId);
		if (storage) await deleteBundleFromR2(storage, pluginId, version);
		return {
			success: true,
			data: {
				pluginId,
				dataDeleted
			}
		};
	} catch (err) {
		console.error("Failed to uninstall marketplace plugin:", err);
		return {
			success: false,
			error: {
				code: "UNINSTALL_FAILED",
				message: "Failed to uninstall plugin"
			}
		};
	}
}
async function handleMarketplaceUpdateCheck(db, marketplaceUrl) {
	const client = getClient(marketplaceUrl);
	if (!client) return {
		success: false,
		error: {
			code: "MARKETPLACE_NOT_CONFIGURED",
			message: "Marketplace is not configured"
		}
	};
	try {
		const marketplacePlugins = await new PluginStateRepository(db).getMarketplacePlugins();
		const items = [];
		for (const plugin of marketplacePlugins) try {
			const detail = await client.getPlugin(plugin.pluginId);
			const latest = detail.latestVersion?.version;
			const installed = plugin.marketplaceVersion ?? plugin.version;
			if (!latest) continue;
			const hasUpdate = latest !== installed;
			let capabilityChanges;
			let hasCapabilityChanges = false;
			if (hasUpdate && detail.latestVersion) {
				capabilityChanges = diffCapabilities(detail.capabilities ?? [], detail.latestVersion.capabilities ?? []);
				hasCapabilityChanges = capabilityChanges.added.length > 0 || capabilityChanges.removed.length > 0;
			}
			items.push({
				pluginId: plugin.pluginId,
				installed,
				latest: latest ?? installed,
				hasUpdate,
				hasCapabilityChanges,
				capabilityChanges: hasCapabilityChanges ? capabilityChanges : void 0,
				hasRouteVisibilityChanges: false
			});
		} catch (err) {
			console.warn(`Failed to check updates for ${plugin.pluginId}:`, err);
		}
		return {
			success: true,
			data: { items }
		};
	} catch (err) {
		if (err instanceof MarketplaceUnavailableError) return {
			success: false,
			error: {
				code: "MARKETPLACE_UNAVAILABLE",
				message: "Marketplace is unavailable"
			}
		};
		console.error("Failed to check marketplace updates:", err);
		return {
			success: false,
			error: {
				code: "UPDATE_CHECK_FAILED",
				message: "Failed to check for updates"
			}
		};
	}
}
export { getStorageIndexDefinitions as a, handleMarketplaceUpdateCheck as c, rollbackPluginUpdate as d, storeBundleInR2 as f, generateIndexName as i, loadBundleFromR2 as l, diffCapabilities as n, handleMarketplaceUninstall as o, syncDeclaredStorageIndexes as p, diffRouteVisibility as r, handleMarketplaceUpdate as s, deleteBundleFromR2 as t, removeAllPluginIndexes as u };
