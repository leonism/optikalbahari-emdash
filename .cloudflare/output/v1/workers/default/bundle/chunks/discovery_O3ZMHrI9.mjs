globalThis.process ??= {};
globalThis.process.env ??= {};
import { A as stringLength, C as literal, D as resourceUriString, E as query, M as variant, N as __exportAll, O as safeParse, S as integerRange, T as optional, _ as datetimeString, b as handleString, c as simpleFetchHandler, d as array, f as arrayLength, g as constrain, h as cidString, i as Client, j as unknown, k as string, l as release_exports, m as bytes, n as mapListingStatus, p as boolean, r as registryLabelerPolicy, s as ok, u as profile_exports, v as didString, w as object, x as integer, y as genericUriString } from "./listing-policy_D6B9k-K9.mjs";
import "./dist_DQ41kcYn.mjs";
var labelSchema = /* @__PURE__ */ object({
	$type: /*#__PURE__*/ optional(/*#__PURE__*/ literal("com.atproto.label.defs#label")),
	/** Optionally, CID specifying the specific version of 'uri' resource this label applies to. */
	cid: /*#__PURE__*/ optional(/*#__PURE__*/ cidString()),
	/** Timestamp when this label was created. */
	cts: /*#__PURE__*/ datetimeString(),
	/** Timestamp at which this label expires (no longer applies). */
	exp: /*#__PURE__*/ optional(/*#__PURE__*/ datetimeString()),
	/** If true, this is a negation label, overwriting a previous label. */
	neg: /*#__PURE__*/ optional(/*#__PURE__*/ boolean()),
	/** Signature of dag-cbor encoded label. */
	sig: /*#__PURE__*/ optional(/*#__PURE__*/ bytes()),
	/** DID of the actor who created this label. */
	src: /*#__PURE__*/ didString(),
	/** AT URI of the record, repository (account), or other resource that this label applies to. */
	uri: /*#__PURE__*/ genericUriString(),
	/**
	* The short string name of the value or type of this label.
	*
	* @maxLength 128
	*/
	val: /*#__PURE__*/ constrain(/*#__PURE__*/ string(), [/*#__PURE__*/ stringLength(0, 128)]),
	/** The AT Protocol version of the label object. */
	ver: /*#__PURE__*/ optional(/*#__PURE__*/ integer())
});
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/defs.js
var _packageViewSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.aggregator.defs#packageView")),
	cid: /* @__PURE__ */ cidString(),
	did: /* @__PURE__ */ didString(),
	handle: /* @__PURE__ */ optional(/* @__PURE__ */ handleString()),
	historicalReleaseCount: /* @__PURE__ */ optional(/* @__PURE__ */ integer()),
	indexedAt: /* @__PURE__ */ datetimeString(),
	get labels() {
		return /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ array(labelSchema), [/* @__PURE__ */ arrayLength(0, 64)]));
	},
	latestVersion: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 64)])),
	profile: /* @__PURE__ */ unknown(),
	releaseHistoryComplete: /* @__PURE__ */ optional(/* @__PURE__ */ boolean()),
	slug: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)]),
	uri: /* @__PURE__ */ resourceUriString()
});
var _recordScopedBlobCacheSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.aggregator.defs#recordScopedBlobCache")),
	serviceEndpoint: /* @__PURE__ */ constrain(/* @__PURE__ */ genericUriString(), [/* @__PURE__ */ stringLength(0, 2048)])
});
var _releaseViewSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.aggregator.defs#releaseView")),
	get artifactCaches() {
		return /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ array(/* @__PURE__ */ variant([recordScopedBlobCacheSchema])), [/* @__PURE__ */ arrayLength(0, 4)]));
	},
	cid: /* @__PURE__ */ cidString(),
	did: /* @__PURE__ */ didString(),
	indexedAt: /* @__PURE__ */ datetimeString(),
	get labels() {
		return /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ array(labelSchema), [/* @__PURE__ */ arrayLength(0, 64)]));
	},
	package: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)]),
	release: /* @__PURE__ */ unknown(),
	uri: /* @__PURE__ */ resourceUriString(),
	version: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])
});
var packageViewSchema = _packageViewSchema;
var recordScopedBlobCacheSchema = _recordScopedBlobCacheSchema;
var releaseViewSchema = _releaseViewSchema;
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/getLatestRelease.js
var getLatestRelease_exports = /* @__PURE__ */ __exportAll({ mainSchema: () => mainSchema$4 });
var mainSchema$4 = /* @__PURE__ */ query("com.emdashcms.experimental.aggregator.getLatestRelease", {
	params: /* @__PURE__ */ object({
		did: /* @__PURE__ */ didString(),
		package: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])
	}),
	output: {
		type: "lex",
		get schema() {
			return releaseViewSchema;
		}
	}
});
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/getPackage.js
var getPackage_exports = /* @__PURE__ */ __exportAll({ mainSchema: () => mainSchema$3 });
var mainSchema$3 = /* @__PURE__ */ query("com.emdashcms.experimental.aggregator.getPackage", {
	params: /* @__PURE__ */ object({
		did: /* @__PURE__ */ didString(),
		slug: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])
	}),
	output: {
		type: "lex",
		get schema() {
			return packageViewSchema;
		}
	}
});
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/listReleases.js
var listReleases_exports = /* @__PURE__ */ __exportAll({ mainSchema: () => mainSchema$2 });
var mainSchema$2 = /* @__PURE__ */ query("com.emdashcms.experimental.aggregator.listReleases", {
	params: /* @__PURE__ */ object({
		cursor: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 1024)])),
		did: /* @__PURE__ */ didString(),
		limit: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ integer(), [/* @__PURE__ */ integerRange(1, 100)]), 25),
		package: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])
	}),
	output: {
		type: "lex",
		schema: /* @__PURE__ */ object({
			cursor: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 1024)])),
			get releases() {
				return /* @__PURE__ */ constrain(/* @__PURE__ */ array(releaseViewSchema), [/* @__PURE__ */ arrayLength(0, 100)]);
			}
		})
	}
});
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/resolvePackage.js
var resolvePackage_exports = /* @__PURE__ */ __exportAll({ mainSchema: () => mainSchema$1 });
var mainSchema$1 = /* @__PURE__ */ query("com.emdashcms.experimental.aggregator.resolvePackage", {
	params: /* @__PURE__ */ object({
		handle: /* @__PURE__ */ handleString(),
		slug: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])
	}),
	output: {
		type: "lex",
		get schema() {
			return packageViewSchema;
		}
	}
});
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/aggregator/searchPackages.js
var searchPackages_exports = /* @__PURE__ */ __exportAll({ mainSchema: () => mainSchema });
var mainSchema = /* @__PURE__ */ query("com.emdashcms.experimental.aggregator.searchPackages", {
	params: /* @__PURE__ */ object({
		capability: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(1, 64)])),
		cursor: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 1024)])),
		limit: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ integer(), [/* @__PURE__ */ integerRange(1, 100)]), 25),
		q: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 256)]))
	}),
	output: {
		type: "lex",
		schema: /* @__PURE__ */ object({
			cursor: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 1024)])),
			get packages() {
				return /* @__PURE__ */ constrain(/* @__PURE__ */ array(packageViewSchema), [/* @__PURE__ */ arrayLength(0, 100)]);
			}
		})
	}
});
// node_modules/@emdash-cms/registry-client/dist/discovery/index.js
/**
* Discovery client.
*
* Reads from an EmDash plugin registry aggregator. The aggregator implements
* the `com.emdashcms.experimental.aggregator.*` XRPC methods over plain HTTP,
* so this client works in any runtime that has `fetch` -- Node, Workers, the
* browser, the EmDash admin UI.
*
* No authentication is required for discovery: the aggregator is a public
* read-only index. The aggregator applies its required positive-label and
* hard-enforcement policy server-side. The client may send an
* `atproto-accept-labelers` declaration for policy and cache identity. The
* aggregator validates it but does not let it override the configured policy.
*/
/**
* Validate an untrusted, aggregator-supplied signed `profile` / `release`
* record against its lexicon. Returns the value when its known fields
* conform, or `null` when they don't (missing required fields, wrong types).
*
* This is the registry's read-side trust boundary: the aggregator hydrates
* signed records it does not author, so everything inside `profile` /
* `release` is untrusted until it passes here. Two limits callers must keep
* in mind:
*
*   - **Structure only.** The lexicon's `uri` format permits non-HTTP
*     schemes (including `javascript:`), so consumers rendering URLs in
*     markup MUST still apply their own scheme allow-list.
*   - **Non-stripping.** atcute validation does not remove unrecognised
*     keys (the lexicon objects are open). Extra keys pass through; they
*     are inert because consumers only read the typed lexicon fields. We
*     deliberately do not hand-roll a field whitelist to strip them — that
*     is the brittle per-record parsing this boundary exists to replace,
*     and unread keys are not a correctness or security risk.
*/
function validateProfile(raw) {
	const result = /* @__PURE__ */ safeParse(profile_exports.mainSchema, raw);
	return result.ok ? result.value : null;
}
function validateRelease(raw) {
	const result = /* @__PURE__ */ safeParse(release_exports.mainSchema, raw);
	return result.ok ? result.value : null;
}
function validateReleaseView(view) {
	return {
		...view,
		artifactCaches: view.artifactCaches ?? [],
		release: validateRelease(view.release)
	};
}
/**
* Read-only client over an EmDash plugin registry aggregator.
*
* Wraps `@atcute/client` with the aggregator URL pre-bound and the
* `atproto-accept-labelers` header threaded through every request. Method
* names mirror the aggregator's XRPC method names (without the NSID prefix).
*
* Two layers of validation run at this boundary (the aggregator is an
* untrusted remote index):
*
*   - The **response envelope** (`uri`, `did`, `slug`, `labels`, …) is
*     validated by `@atcute/client` against the aggregator method's output
*     lexicon. A non-conforming envelope throws `ClientValidationError`.
*   - The **embedded signed `profile` / `release` records** — which the
*     aggregator relays verbatim and types as `unknown` — are validated
*     against the package lexicons here; a non-conforming record is
*     surfaced as `null` (callers must null-check) rather than failing the
*     whole call, so one bad record doesn't blank a search page.
*
* @example
* ```ts
* const discovery = new DiscoveryClient({
*   aggregatorUrl: "https://registry.emdashcms.com",
* });
* const result = await discovery.searchPackages({ q: "gallery", limit: 10 });
* for (const pkg of result.packages) {
*   console.log(pkg.uri, pkg.profile?.name ?? pkg.slug);
* }
* ```
*/
var DiscoveryClient = class {
	aggregatorUrl;
	acceptLabelers;
	labelerPolicy;
	#client;
	constructor(options) {
		this.aggregatorUrl = options.aggregatorUrl;
		const configuredPolicy = registryLabelerPolicy(options.labelerPolicy?.acceptLabelers);
		const legacyPolicy = registryLabelerPolicy(options.acceptLabelers);
		if (configuredPolicy.acceptLabelers !== void 0 && legacyPolicy.acceptLabelers !== void 0 && configuredPolicy.acceptLabelers !== legacyPolicy.acceptLabelers) throw new TypeError("labelerPolicy.acceptLabelers must match acceptLabelers when both are set");
		this.labelerPolicy = registryLabelerPolicy(configuredPolicy.acceptLabelers ?? legacyPolicy.acceptLabelers);
		this.acceptLabelers = this.labelerPolicy.acceptLabelers;
		const baseHandler = simpleFetchHandler({
			service: options.aggregatorUrl,
			fetch: options.fetch ?? globalThis.fetch
		});
		const acceptLabelers = this.acceptLabelers;
		this.#client = new Client({ handler: acceptLabelers ? async (pathname, init) => {
			const headers = new Headers(init.headers);
			headers.set("atproto-accept-labelers", acceptLabelers);
			return baseHandler(pathname, {
				...init,
				headers
			});
		} : baseHandler });
	}
	/**
	* Search packages by free-text query and optional filters. Hard-takedown
	* results are filtered server-side; remaining results have label state
	* hydrated.
	*
	* Throws `ClientResponseError` (from `@atcute/client`) on a non-2xx
	* response (carrying `.error`, `.description`, `.status`, `.headers`), or
	* `ClientValidationError` if the aggregator returns a response whose
	* envelope does not match the method's output lexicon.
	*/
	async searchPackages(params) {
		const out = await ok(this.#client.call(searchPackages_exports, { params }));
		return {
			...out,
			packages: out.packages.map((p) => ({
				...p,
				profile: validateProfile(p.profile)
			}))
		};
	}
	/**
	* Fetch a single package's full hydrated view by its AT URI.
	*/
	async getPackage(params) {
		const out = await ok(this.#client.call(getPackage_exports, { params }));
		return {
			...out,
			profile: validateProfile(out.profile)
		};
	}
	/** Fetch a package while mapping the safe ListingUnavailable XRPC error. */
	getPackageStatus(params) {
		return mapListingStatus(this.getPackage(params));
	}
	/**
	* Resolve a package by publisher handle + slug (or DID + slug). Cheaper
	* than `getPackage` when you only have human-readable identifiers.
	*/
	async resolvePackage(params) {
		const out = await ok(this.#client.call(resolvePackage_exports, { params }));
		return {
			...out,
			profile: validateProfile(out.profile)
		};
	}
	/** Resolve a package while discarding all remote error text for unavailable listings. */
	resolvePackageStatus(params) {
		return mapListingStatus(this.resolvePackage(params));
	}
	/**
	* List releases for a package, paginated and ordered by descending
	* semver version (newest version first), not by time. Yanked releases
	* are interleaved by version. Use `getLatestRelease` for the
	* convention "give me the highest non-yanked version".
	*/
	async listReleases(params) {
		const out = await ok(this.#client.call(listReleases_exports, { params }));
		return {
			...out,
			releases: out.releases.map(validateReleaseView)
		};
	}
	/**
	* Fetch the package's latest non-yanked release. Convenience wrapper around
	* `listReleases` that the aggregator can implement more efficiently than
	* client-side max-version selection (the version constraint engine lives
	* on the aggregator).
	*/
	async getLatestRelease(params) {
		return validateReleaseView(await ok(this.#client.call(getLatestRelease_exports, { params })));
	}
};
export { DiscoveryClient, registryLabelerPolicy };
