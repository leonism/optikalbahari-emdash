globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
import { n as cloudflareDohResolver, p as resolveAndValidateExternalUrlTarget } from "./validate-DcBphqcV_BdOplGqV.mjs";
import { i as createGuardedFetch, n as configuredOrigin, o as hostFetch, t as PUBLIC_HOSTS } from "./host-fetch-CyU4WbI__BD4w10aM.mjs";
import { t as ssrfSafeFetch } from "./ssrf-B4uhy1d6_AbMwi3dt.mjs";
import { _ as reconcileManifestAccess, d as isPluginSlug, f as isPluginVersion, g as pluginManifestSchema, o as canonicalizeDeclaredAccess } from "./dist_B5FOJ6ui.mjs";
import { a as pluginManifestSchema$1, o as reconcileManifestAccess$1 } from "./manifest-schema-Ba8leXz7_BiaMZ29w.mjs";
import { i as withUnavailableReason } from "./types-CdwhxinM_GsxLOjnM.mjs";
import { t as EmDashStorageError } from "./types-BSTW1Un3_BkYjFiCZ.mjs";
import { t as isDid } from "./did_Dp2rHjBZ.mjs";
import { A as stringLength, C as literal, N as __exportAll, O as safeParse, T as optional, a as ClientResponseError, d as array, f as arrayLength, g as constrain, k as string, l as release_exports, o as ClientValidationError, p as boolean, t as isProvenFirstRelease, u as profile_exports, v as didString, w as object, y as genericUriString } from "./listing-policy_D6B9k-K9.mjs";
import { a as compare, c as encodeUtf8, f as toSha256, i as allocUnsafe, l as encodeUtf8Into, o as concat, r as alloc, s as decodeUtf8From, t as NSID, u as getUtf8Length } from "./dist_DQ41kcYn.mjs";
import { a as releaseExemptFromMinimumAge, i as parseDurationSeconds, n as coerceRegistryConfig, s as validateAggregatorUrl, t as canonicalCapabilitiesForDriftCheck } from "./config-BdQzFtmR_Dze15Edm.mjs";
import { t as PluginStateRepository } from "./state-Dvlr8TkX_Dw62ve_p.mjs";
import { t as createGzipDecoder } from "./web_MMKRnTIX.mjs";
import { f as storeBundleInR2, l as loadBundleFromR2, n as diffCapabilities, p as syncDeclaredStorageIndexes, r as diffRouteVisibility, t as deleteBundleFromR2, u as removeAllPluginIndexes } from "./marketplace-N3JqXqm6_BYGveeDz.mjs";
import { a as fromString, c as fetchRegistryArtifactUrl, g as verifyMultihash$1, h as verificationError$1, i as fromDigest, l as fetchReleaseArtifact, n as decode$2, o as toString, p as computeArtifactDigestCandidates, r as fromBinary, s as toBase32, t as evaluateRegistryReleaseWithdrawal } from "./withdrawal_DI1AacI1.mjs";
import { h as extractDidMethod, i as PlcDidDocumentResolver, m as UnsupportedDidMethodError, r as AtprotoWebDidDocumentResolver } from "./dist_P6lUjcYt.mjs";
import { createRequire } from "node:module";
// node_modules/@atcute/uint8array/dist/sha256.js
var rotr = (x, n) => {
	return x >>> n | x << 32 - n;
};
var fraction = (x) => {
	return (x - Math.floor(x)) * 4294967296 | 0;
};
var [K, IV] = /*#__PURE__*/ (() => {
	const k = /* @__PURE__ */ new Int32Array(64);
	const iv = /* @__PURE__ */ new Int32Array(8);
	for (let n = 0, p = 2; n < 64; p++) {
		let prime = true;
		for (let d = 2; d * d <= p; d++) if (p % d === 0) {
			prime = false;
			break;
		}
		if (prime) {
			if (n < 8) iv[n] = fraction(Math.sqrt(p));
			k[n++] = fraction(Math.cbrt(p));
		}
	}
	return [k, iv];
})();
var H = /* @__PURE__ */ new Int32Array(8);
var W = /* @__PURE__ */ new Int32Array(16);
var TAIL = /* @__PURE__ */ new Uint8Array(128);
var compress = (buf, offset) => {
	let a = H[0];
	let b = H[1];
	let c = H[2];
	let d = H[3];
	let e = H[4];
	let f = H[5];
	let g = H[6];
	let h = H[7];
	for (let i = 0; i < 64; i++) {
		let w;
		if (i < 16) {
			const p = offset + (i << 2);
			w = buf[p] << 24 | buf[p + 1] << 16 | buf[p + 2] << 8 | buf[p + 3];
		} else {
			const x = W[i - 15 & 15];
			const y = W[i - 2 & 15];
			const s0 = rotr(x, 7) ^ rotr(x, 18) ^ x >>> 3;
			w = (rotr(y, 17) ^ rotr(y, 19) ^ y >>> 10) + W[i - 7 & 15] + s0 + W[i & 15] | 0;
		}
		W[i & 15] = w;
		const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
		const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
		const t1 = h + S1 + (g ^ e & (f ^ g)) + K[i] + w | 0;
		const t2 = S0 + (a & b | c & (a | b)) | 0;
		h = g;
		g = f;
		f = e;
		e = d + t1 | 0;
		d = c;
		c = b;
		b = a;
		a = t1 + t2 | 0;
	}
	H[0] += a;
	H[1] += b;
	H[2] += c;
	H[3] += d;
	H[4] += e;
	H[5] += f;
	H[6] += g;
	H[7] += h;
};
/**
* computes the SHA-256 digest of a buffer synchronously
*
* @param data message bytes
* @returns the 32-byte digest
*/
var toSha256Sync = (data) => {
	const len = data.length;
	const full = len & -64;
	H.set(IV);
	for (let offset = 0; offset < full; offset += 64) compress(data, offset);
	const rem = len - full;
	const size = rem < 56 ? 64 : 128;
	for (let i = 0; i < rem; i++) TAIL[i] = data[full + i];
	TAIL[rem] = 128;
	for (let i = rem + 1; i < size; i++) TAIL[i] = 0;
	TAIL[size - 5] = len / 536870912;
	TAIL[size - 4] = len >>> 21;
	TAIL[size - 3] = len >>> 13;
	TAIL[size - 2] = len >>> 5;
	TAIL[size - 1] = len << 3;
	compress(TAIL, 0);
	if (size === 128) compress(TAIL, 64);
	const digest = /* @__PURE__ */ new Uint8Array(32);
	for (let i = 0; i < 8; i++) {
		const word = H[i];
		const p = i << 2;
		digest[p] = word >>> 24;
		digest[p + 1] = word >>> 16;
		digest[p + 2] = word >>> 8;
		digest[p + 3] = word;
	}
	return digest;
};
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/package/profileExtension.js
var profileExtension_exports = /* @__PURE__ */ __exportAll({
	mainSchema: () => mainSchema$1,
	releasePolicySchema: () => releasePolicySchema
});
var _mainSchema$1 = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.profileExtension")),
	get releasePolicy() {
		return /* @__PURE__ */ optional(releasePolicySchema);
	},
	repository: /* @__PURE__ */ constrain(/* @__PURE__ */ genericUriString(), [/* @__PURE__ */ stringLength(0, 1024)])
});
var _releasePolicySchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.profileExtension#releasePolicy")),
	approvers: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ array(/* @__PURE__ */ didString()), [/* @__PURE__ */ arrayLength(0, 32)])),
	confirmation: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	requireProvenance: /* @__PURE__ */ optional(/* @__PURE__ */ boolean())
});
var mainSchema$1 = _mainSchema$1;
var releasePolicySchema = _releasePolicySchema;
// node_modules/@emdash-cms/registry-lexicons/dist/generated/types/com/emdashcms/experimental/package/releaseExtension.js
var releaseExtension_exports = /* @__PURE__ */ __exportAll({
	adminAccessSchema: () => adminAccessSchema,
	adminEditorDraftPatchConstraintsSchema: () => adminEditorDraftPatchConstraintsSchema,
	adminEditorDraftReadConstraintsSchema: () => adminEditorDraftReadConstraintsSchema,
	bylinesAccessSchema: () => bylinesAccessSchema,
	bylinesReadConstraintsSchema: () => bylinesReadConstraintsSchema,
	commentsAccessSchema: () => commentsAccessSchema,
	commentsModerateConstraintsSchema: () => commentsModerateConstraintsSchema,
	commentsReadConstraintsSchema: () => commentsReadConstraintsSchema,
	contentAccessSchema: () => contentAccessSchema,
	contentPolicyConstraintsSchema: () => contentPolicyConstraintsSchema,
	contentPublishConstraintsSchema: () => contentPublishConstraintsSchema,
	contentReadConstraintsSchema: () => contentReadConstraintsSchema,
	contentRestoreConstraintsSchema: () => contentRestoreConstraintsSchema,
	contentRevisionsReadConstraintsSchema: () => contentRevisionsReadConstraintsSchema,
	contentWriteConstraintsSchema: () => contentWriteConstraintsSchema,
	declaredAccessSchema: () => declaredAccessSchema,
	emailAccessSchema: () => emailAccessSchema,
	emailEventsConstraintsSchema: () => emailEventsConstraintsSchema,
	emailSendConstraintsSchema: () => emailSendConstraintsSchema,
	emailTransportConstraintsSchema: () => emailTransportConstraintsSchema,
	mainSchema: () => mainSchema,
	mediaAccessSchema: () => mediaAccessSchema,
	mediaBytesReadConstraintsSchema: () => mediaBytesReadConstraintsSchema,
	mediaMetadataWriteConstraintsSchema: () => mediaMetadataWriteConstraintsSchema,
	mediaReadConstraintsSchema: () => mediaReadConstraintsSchema,
	mediaWriteConstraintsSchema: () => mediaWriteConstraintsSchema,
	networkAccessSchema: () => networkAccessSchema,
	networkRequestConstraintsSchema: () => networkRequestConstraintsSchema,
	pageAccessSchema: () => pageAccessSchema,
	pageFragmentsConstraintsSchema: () => pageFragmentsConstraintsSchema,
	provenanceSchema: () => provenanceSchema,
	redirectsAccessSchema: () => redirectsAccessSchema,
	redirectsReadConstraintsSchema: () => redirectsReadConstraintsSchema,
	redirectsWriteConstraintsSchema: () => redirectsWriteConstraintsSchema,
	schemaAccessSchema: () => schemaAccessSchema,
	schemaReadConstraintsSchema: () => schemaReadConstraintsSchema,
	taxonomiesAccessSchema: () => taxonomiesAccessSchema,
	taxonomiesReadConstraintsSchema: () => taxonomiesReadConstraintsSchema,
	taxonomiesWriteConstraintsSchema: () => taxonomiesWriteConstraintsSchema,
	usersAccessSchema: () => usersAccessSchema,
	usersReadConstraintsSchema: () => usersReadConstraintsSchema
});
var _adminAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#adminAccess")),
	get editorDraftPatch() {
		return /* @__PURE__ */ optional(adminEditorDraftPatchConstraintsSchema);
	},
	get editorDraftRead() {
		return /* @__PURE__ */ optional(adminEditorDraftReadConstraintsSchema);
	}
});
var _adminEditorDraftPatchConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#adminEditorDraftPatchConstraints")) });
var _adminEditorDraftReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#adminEditorDraftReadConstraints")) });
var _bylinesAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#bylinesAccess")),
	get read() {
		return /* @__PURE__ */ optional(bylinesReadConstraintsSchema);
	}
});
var _bylinesReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#bylinesReadConstraints")) });
var _commentsAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#commentsAccess")),
	get moderate() {
		return /* @__PURE__ */ optional(commentsModerateConstraintsSchema);
	},
	get read() {
		return /* @__PURE__ */ optional(commentsReadConstraintsSchema);
	}
});
var _commentsModerateConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#commentsModerateConstraints")) });
var _commentsReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#commentsReadConstraints")) });
var _contentAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentAccess")),
	get policy() {
		return /* @__PURE__ */ optional(contentPolicyConstraintsSchema);
	},
	get publish() {
		return /* @__PURE__ */ optional(contentPublishConstraintsSchema);
	},
	get read() {
		return /* @__PURE__ */ optional(contentReadConstraintsSchema);
	},
	get restore() {
		return /* @__PURE__ */ optional(contentRestoreConstraintsSchema);
	},
	get revisionsRead() {
		return /* @__PURE__ */ optional(contentRevisionsReadConstraintsSchema);
	},
	get write() {
		return /* @__PURE__ */ optional(contentWriteConstraintsSchema);
	}
});
var _contentPolicyConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentPolicyConstraints")) });
var _contentPublishConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentPublishConstraints")) });
var _contentReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentReadConstraints")) });
var _contentRestoreConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentRestoreConstraints")) });
var _contentRevisionsReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentRevisionsReadConstraints")) });
var _contentWriteConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#contentWriteConstraints")) });
var _declaredAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#declaredAccess")),
	get admin() {
		return /* @__PURE__ */ optional(adminAccessSchema);
	},
	get bylines() {
		return /* @__PURE__ */ optional(bylinesAccessSchema);
	},
	get comments() {
		return /* @__PURE__ */ optional(commentsAccessSchema);
	},
	get content() {
		return /* @__PURE__ */ optional(contentAccessSchema);
	},
	get email() {
		return /* @__PURE__ */ optional(emailAccessSchema);
	},
	get media() {
		return /* @__PURE__ */ optional(mediaAccessSchema);
	},
	get network() {
		return /* @__PURE__ */ optional(networkAccessSchema);
	},
	get page() {
		return /* @__PURE__ */ optional(pageAccessSchema);
	},
	get redirects() {
		return /* @__PURE__ */ optional(redirectsAccessSchema);
	},
	get schema() {
		return /* @__PURE__ */ optional(schemaAccessSchema);
	},
	get taxonomies() {
		return /* @__PURE__ */ optional(taxonomiesAccessSchema);
	},
	get users() {
		return /* @__PURE__ */ optional(usersAccessSchema);
	}
});
var _emailAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#emailAccess")),
	get events() {
		return /* @__PURE__ */ optional(emailEventsConstraintsSchema);
	},
	get send() {
		return /* @__PURE__ */ optional(emailSendConstraintsSchema);
	},
	get transport() {
		return /* @__PURE__ */ optional(emailTransportConstraintsSchema);
	}
});
var _emailEventsConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#emailEventsConstraints")) });
var _emailSendConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#emailSendConstraints")) });
var _emailTransportConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#emailTransportConstraints")) });
var _mainSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension")),
	get declaredAccess() {
		return declaredAccessSchema;
	},
	get provenance() {
		return /* @__PURE__ */ optional(provenanceSchema);
	}
});
var _mediaAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#mediaAccess")),
	get bytesRead() {
		return /* @__PURE__ */ optional(mediaBytesReadConstraintsSchema);
	},
	get metadataWrite() {
		return /* @__PURE__ */ optional(mediaMetadataWriteConstraintsSchema);
	},
	get read() {
		return /* @__PURE__ */ optional(mediaReadConstraintsSchema);
	},
	get write() {
		return /* @__PURE__ */ optional(mediaWriteConstraintsSchema);
	}
});
var _mediaBytesReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#mediaBytesReadConstraints")) });
var _mediaMetadataWriteConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#mediaMetadataWriteConstraints")) });
var _mediaReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#mediaReadConstraints")) });
var _mediaWriteConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#mediaWriteConstraints")) });
var _networkAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#networkAccess")),
	get request() {
		return /* @__PURE__ */ optional(networkRequestConstraintsSchema);
	}
});
var _networkRequestConstraintsSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#networkRequestConstraints")),
	allowedHosts: /* @__PURE__ */ optional(/* @__PURE__ */ constrain(/* @__PURE__ */ array(/* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 256)])), [/* @__PURE__ */ arrayLength(1, 64)]))
});
var _pageAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#pageAccess")),
	get fragments() {
		return /* @__PURE__ */ optional(pageFragmentsConstraintsSchema);
	}
});
var _pageFragmentsConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#pageFragmentsConstraints")) });
var _provenanceSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#provenance")),
	builderId: /* @__PURE__ */ constrain(/* @__PURE__ */ genericUriString(), [/* @__PURE__ */ stringLength(0, 1024)]),
	checksum: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 256)]),
	predicateType: /* @__PURE__ */ constrain(/* @__PURE__ */ string(), [/* @__PURE__ */ stringLength(0, 1024)]),
	sourceRepository: /* @__PURE__ */ constrain(/* @__PURE__ */ genericUriString(), [/* @__PURE__ */ stringLength(0, 1024)]),
	url: /* @__PURE__ */ constrain(/* @__PURE__ */ genericUriString(), [/* @__PURE__ */ stringLength(0, 2048)])
});
var _redirectsAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#redirectsAccess")),
	get read() {
		return /* @__PURE__ */ optional(redirectsReadConstraintsSchema);
	},
	get write() {
		return /* @__PURE__ */ optional(redirectsWriteConstraintsSchema);
	}
});
var _redirectsReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#redirectsReadConstraints")) });
var _redirectsWriteConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#redirectsWriteConstraints")) });
var _schemaAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#schemaAccess")),
	get read() {
		return /* @__PURE__ */ optional(schemaReadConstraintsSchema);
	}
});
var _schemaReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#schemaReadConstraints")) });
var _taxonomiesAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#taxonomiesAccess")),
	get read() {
		return /* @__PURE__ */ optional(taxonomiesReadConstraintsSchema);
	},
	get write() {
		return /* @__PURE__ */ optional(taxonomiesWriteConstraintsSchema);
	}
});
var _taxonomiesReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#taxonomiesReadConstraints")) });
var _taxonomiesWriteConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#taxonomiesWriteConstraints")) });
var _usersAccessSchema = /* @__PURE__ */ object({
	$type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#usersAccess")),
	get read() {
		return /* @__PURE__ */ optional(usersReadConstraintsSchema);
	}
});
var _usersReadConstraintsSchema = /* @__PURE__ */ object({ $type: /* @__PURE__ */ optional(/* @__PURE__ */ literal("com.emdashcms.experimental.package.releaseExtension#usersReadConstraints")) });
var adminAccessSchema = _adminAccessSchema;
var adminEditorDraftPatchConstraintsSchema = _adminEditorDraftPatchConstraintsSchema;
var adminEditorDraftReadConstraintsSchema = _adminEditorDraftReadConstraintsSchema;
var bylinesAccessSchema = _bylinesAccessSchema;
var bylinesReadConstraintsSchema = _bylinesReadConstraintsSchema;
var commentsAccessSchema = _commentsAccessSchema;
var commentsModerateConstraintsSchema = _commentsModerateConstraintsSchema;
var commentsReadConstraintsSchema = _commentsReadConstraintsSchema;
var contentAccessSchema = _contentAccessSchema;
var contentPolicyConstraintsSchema = _contentPolicyConstraintsSchema;
var contentPublishConstraintsSchema = _contentPublishConstraintsSchema;
var contentReadConstraintsSchema = _contentReadConstraintsSchema;
var contentRestoreConstraintsSchema = _contentRestoreConstraintsSchema;
var contentRevisionsReadConstraintsSchema = _contentRevisionsReadConstraintsSchema;
var contentWriteConstraintsSchema = _contentWriteConstraintsSchema;
var declaredAccessSchema = _declaredAccessSchema;
var emailAccessSchema = _emailAccessSchema;
var emailEventsConstraintsSchema = _emailEventsConstraintsSchema;
var emailSendConstraintsSchema = _emailSendConstraintsSchema;
var emailTransportConstraintsSchema = _emailTransportConstraintsSchema;
var mainSchema = _mainSchema;
var mediaAccessSchema = _mediaAccessSchema;
var mediaBytesReadConstraintsSchema = _mediaBytesReadConstraintsSchema;
var mediaMetadataWriteConstraintsSchema = _mediaMetadataWriteConstraintsSchema;
var mediaReadConstraintsSchema = _mediaReadConstraintsSchema;
var mediaWriteConstraintsSchema = _mediaWriteConstraintsSchema;
var networkAccessSchema = _networkAccessSchema;
var networkRequestConstraintsSchema = _networkRequestConstraintsSchema;
var pageAccessSchema = _pageAccessSchema;
var pageFragmentsConstraintsSchema = _pageFragmentsConstraintsSchema;
var provenanceSchema = _provenanceSchema;
var redirectsAccessSchema = _redirectsAccessSchema;
var redirectsReadConstraintsSchema = _redirectsReadConstraintsSchema;
var redirectsWriteConstraintsSchema = _redirectsWriteConstraintsSchema;
var schemaAccessSchema = _schemaAccessSchema;
var schemaReadConstraintsSchema = _schemaReadConstraintsSchema;
var taxonomiesAccessSchema = _taxonomiesAccessSchema;
var taxonomiesReadConstraintsSchema = _taxonomiesReadConstraintsSchema;
var taxonomiesWriteConstraintsSchema = _taxonomiesWriteConstraintsSchema;
var usersAccessSchema = _usersAccessSchema;
var usersReadConstraintsSchema = _usersReadConstraintsSchema;
// node_modules/@atcute/multibase/dist/bases/base16-web-native.js
var toBase16$2 = (bytes) => {
	return bytes.toHex();
};
// node_modules/@atcute/multibase/dist/utils.js
var createRfc4648Encode = (alphabet, bitsPerChar, pad) => {
	return (bytes) => {
		const mask = (1 << bitsPerChar) - 1;
		let str = "";
		let bits = 0;
		let buffer = 0;
		for (let i = 0; i < bytes.length; ++i) {
			buffer = buffer << 8 | bytes[i];
			bits += 8;
			while (bits > bitsPerChar) {
				bits -= bitsPerChar;
				str += alphabet[mask & buffer >> bits];
			}
		}
		if (bits !== 0) str += alphabet[mask & buffer << bitsPerChar - bits];
		if (pad) while ((str.length * bitsPerChar & 7) !== 0) str += "=";
		return str;
	};
};
var createRfc4648Decode = (alphabet, bitsPerChar, pad) => {
	const codes = (/* @__PURE__ */ new Uint8Array(256)).fill(255);
	for (let i = 0; i < alphabet.length; ++i) codes[alphabet.charCodeAt(i)] = i;
	let gcd = bitsPerChar;
	let rem = 8;
	while (rem !== 0) {
		const next = gcd % rem;
		gcd = rem;
		rem = next;
	}
	const charsPerGroup = 8 / gcd;
	return (str) => {
		let end = str.length;
		if (pad && end !== 0) {
			if (end % charsPerGroup !== 0) throw new SyntaxError(`unexpected end of data`);
			let padding = 0;
			while (str.charCodeAt(end - 1) === 61) {
				--end;
				if (++padding >= charsPerGroup) throw new SyntaxError(`invalid base string`);
			}
		}
		const bytes = allocUnsafe(end * bitsPerChar / 8 | 0);
		let bits = 0;
		let buffer = 0;
		let written = 0;
		for (let i = 0; i < end; ++i) {
			const code = str.charCodeAt(i);
			const value = code < 256 ? codes[code] : 255;
			if (value === 255) throw new SyntaxError(`invalid base string`);
			buffer = buffer << bitsPerChar | value;
			bits += bitsPerChar;
			if (bits >= 8) {
				bits -= 8;
				bytes[written++] = 255 & buffer >> bits;
			}
		}
		if (bits >= bitsPerChar || (255 & buffer << 8 - bits) !== 0) throw new SyntaxError("unexpected end of data");
		return bytes;
	};
};
var createBtcBaseEncode = (alphabet) => {
	if (alphabet.length >= 255) throw new RangeError(`alphabet too long`);
	const BASE = alphabet.length;
	const LEADER = alphabet.charAt(0);
	const iFACTOR = Math.log(256) / Math.log(BASE);
	return (source) => {
		if (source.length === 0) return "";
		let zeroes = 0;
		let length = 0;
		let pbegin = 0;
		const pend = source.length;
		while (pbegin !== pend && source[pbegin] === 0) {
			pbegin++;
			zeroes++;
		}
		const dataLen = pend - pbegin;
		const size = dataLen * iFACTOR + 1 >>> 0;
		const bN = alloc(size);
		{
			const tripleEnd = pend - dataLen % 3;
			while (pbegin < tripleEnd) {
				let carry = source[pbegin] << 16 | source[pbegin + 1] << 8 | source[pbegin + 2];
				let i = 0;
				for (let it1 = size - 1; (carry !== 0 || i < length) && it1 !== -1; it1--, i++) {
					carry = carry + 16777216 * bN[it1];
					const q = carry / BASE | 0;
					bN[it1] = carry - q * BASE;
					carry = q;
				}
				length = i;
				pbegin += 3;
			}
		}
		while (pbegin !== pend) {
			let carry = source[pbegin];
			let i = 0;
			for (let it1 = size - 1; (carry !== 0 || i < length) && it1 !== -1; it1--, i++) {
				carry = carry + 256 * bN[it1];
				const q = carry / BASE | 0;
				bN[it1] = carry - q * BASE;
				carry = q;
			}
			length = i;
			pbegin++;
		}
		let it2 = size - length;
		while (it2 !== size && bN[it2] === 0) it2++;
		let str = LEADER.repeat(zeroes);
		for (; it2 < size; ++it2) str += alphabet.charAt(bN[it2]);
		return str;
	};
};
var createBtcBaseDecode = (alphabet) => {
	if (alphabet.length >= 255) throw new RangeError(`alphabet too long`);
	const BASE_MAP = (/* @__PURE__ */ new Uint8Array(128)).fill(255);
	for (let i = 0; i < alphabet.length; i++) {
		const xc = alphabet.charCodeAt(i);
		if (xc >= 128) throw new RangeError(`non-ASCII character in alphabet`);
		if (BASE_MAP[xc] !== 255) throw new RangeError(`${alphabet[i]} is ambiguous`);
		BASE_MAP[xc] = i;
	}
	const BASE = alphabet.length;
	const BASE2 = BASE * BASE;
	const LEADER = alphabet.charAt(0);
	const FACTOR = Math.log(BASE) / Math.log(256);
	return (source) => {
		if (source.length === 0) return allocUnsafe(0);
		let psz = 0;
		let zeroes = 0;
		let length = 0;
		while (source[psz] === LEADER) {
			zeroes++;
			psz++;
		}
		const remaining = source.length - psz;
		const size = remaining * FACTOR + 1 >>> 0;
		const b256 = alloc(size);
		{
			const rem = remaining & 1;
			const pairEnd = source.length - rem;
			while (psz < pairEnd) {
				const k0 = source.charCodeAt(psz);
				const k1 = source.charCodeAt(psz + 1);
				if ((k0 | k1) & -128) throw new Error(`invalid string`);
				const c0 = BASE_MAP[k0];
				const c1 = BASE_MAP[k1];
				if (c0 === 255 || c1 === 255) throw new Error(`invalid string`);
				let carry = c0 * BASE + c1;
				let i = 0;
				for (let it3 = size - 1; (carry !== 0 || i < length) && it3 !== -1; it3--, i++) {
					carry += BASE2 * b256[it3];
					b256[it3] = carry;
					carry >>>= 8;
				}
				if (carry !== 0) throw new Error("non-zero carry");
				length = i;
				psz += 2;
			}
		}
		if (psz < source.length) {
			const k0 = source.charCodeAt(psz);
			if (k0 & -128) throw new Error(`invalid string`);
			let carry = BASE_MAP[k0];
			if (carry === 255) throw new Error(`invalid string`);
			let i = 0;
			for (let it3 = size - 1; (carry !== 0 || i < length) && it3 !== -1; it3--, i++) {
				carry += BASE * b256[it3];
				b256[it3] = carry;
				carry >>>= 8;
			}
			if (carry !== 0) throw new Error("non-zero carry");
			length = i;
		}
		let it4 = size - length;
		while (it4 !== size && b256[it4] === 0) it4++;
		if (it4 === zeroes) return b256;
		const vch = allocUnsafe(zeroes + (size - it4));
		vch.fill(0, 0, zeroes);
		vch.set(b256.subarray(it4), zeroes);
		return vch;
	};
};
var toBase16$1 = /*#__PURE__*/ createRfc4648Encode("0123456789abcdef", 4, false);
var toBase16 = !("fromHex" in Uint8Array) ? toBase16$1 : toBase16$2;
// node_modules/@atcute/multibase/dist/bases/base64-web-native.js
var CHAR_VALUES = /*#__PURE__*/ (() => {
	const t = (/* @__PURE__ */ new Uint8Array(128)).fill(255);
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	for (let i = 0; i < 62; i++) t[alphabet.charCodeAt(i)] = i;
	t[43] = t[45] = 62;
	t[47] = t[95] = 63;
	return t;
})();
var REM_LEN = [
	0,
	2,
	3
];
var assertCanonicalUnpadded = (str, n) => {
	const rem = n % 3;
	if (str.length !== (n / 3 | 0) * 4 + REM_LEN[rem]) throw new SyntaxError(`invalid base64 string`);
	if (rem !== 0 && (CHAR_VALUES[str.charCodeAt(str.length - 1)] & (rem === 1 ? 15 : 3)) !== 0) throw new SyntaxError(`invalid base64 string`);
};
var assertCanonicalPadded = (str, n) => {
	if (str.length !== ((n + 2) / 3 | 0) * 4) throw new SyntaxError(`invalid base64 string`);
};
var fromBase64$2 = (str) => {
	const bytes = Uint8Array.fromBase64(str, {
		alphabet: "base64",
		lastChunkHandling: "loose"
	});
	assertCanonicalUnpadded(str, bytes.length);
	return bytes;
};
var toBase64$2 = (bytes) => {
	return bytes.toBase64({
		alphabet: "base64",
		omitPadding: true
	});
};
var fromBase64Pad$2 = (str) => {
	const bytes = Uint8Array.fromBase64(str, {
		alphabet: "base64",
		lastChunkHandling: "strict"
	});
	assertCanonicalPadded(str, bytes.length);
	return bytes;
};
var toBase64Url$2 = (bytes) => {
	return bytes.toBase64({
		alphabet: "base64url",
		omitPadding: true
	});
};
// node_modules/@atcute/multibase/dist/bases/base64-web-polyfill.js
var BASE64_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var BASE64URL_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
var fromBase64$1 = /*#__PURE__*/ createRfc4648Decode(BASE64_CHARSET, 6, false);
var toBase64$1 = /*#__PURE__*/ createRfc4648Encode(BASE64_CHARSET, 6, false);
var fromBase64Pad$1 = /*#__PURE__*/ createRfc4648Decode(BASE64_CHARSET, 6, true);
var toBase64Url$1 = /*#__PURE__*/ createRfc4648Encode(BASE64URL_CHARSET, 6, false);
// node_modules/@atcute/multibase/dist/bases/base64-web.js
var HAS_NATIVE_SUPPORT = "fromBase64" in Uint8Array;
var fromBase64 = !HAS_NATIVE_SUPPORT ? fromBase64$1 : fromBase64$2;
var toBase64 = !HAS_NATIVE_SUPPORT ? toBase64$1 : toBase64$2;
var fromBase64Pad = !HAS_NATIVE_SUPPORT ? fromBase64Pad$1 : fromBase64Pad$2;
var toBase64Url = !HAS_NATIVE_SUPPORT ? toBase64Url$1 : toBase64Url$2;
// node_modules/@atcute/multibase/dist/bases/base58.js
var BASE58BTC_CHARSET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var fromBase58Btc = /*#__PURE__*/ createBtcBaseDecode(BASE58BTC_CHARSET);
var toBase58Btc = /*#__PURE__*/ createBtcBaseEncode(BASE58BTC_CHARSET);
// node_modules/@noble/secp256k1/index.js
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
/**
* 5KB JS implementation of secp256k1 ECDSA / Schnorr signatures & ECDH.
* Compliant with RFC6979 & BIP340.
* @module
*/
/**
* Curve params from SEC 2 v2 §2.4.1.
* secp256k1 is a short Weierstrass / Koblitz curve with equation
* `y² == x³ + ax + b`.
* * P = `2n**256n - 2n**32n - 977n` // field over which calculations are done
* * N = `2n**256n - 0x14551231950b75fc4402da1732fc9bebfn` // group order, amount of curve points
* * h = `1n` // cofactor
* * a = `0n` // equation param
* * b = `7n` // equation param
* * Gx, Gy are coordinates of Generator / base point
*/
var freeze = Object.freeze;
var P = 115792089237316195423570985008687907853269984665640564039457584007908834671663n;
var N = 115792089237316195423570985008687907852837564279074904382605163141518161494337n;
var Gx = 55066263022277343669578718895168534326250603453777594175500187360389116729240n;
var Gy = 32670510020758816978083085130507043184471273380659243275938904335757337482424n;
var secp256k1_CURVE = freeze({
	p: P,
	n: N,
	h: 1n,
	a: 0n,
	b: 7n,
	Gx,
	Gy
});
var L = 32;
/** Checks if something is Uint8Array. Be careful: nodejs Buffer will return true. */
var isBytes$1 = (a) => {
	return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && a.BYTES_PER_ELEMENT === 1;
};
/** Asserts something is Uint8Array. */
var abytes = (value, length, title = "") => {
	if (isBytes$1(value) && (length === void 0 || value.length === length)) return value;
	const bytes = isBytes$1(value);
	const ofLen = length !== void 0 ? ` of length ${length}` : "";
	const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
	const message = (title ? `"${title}" ` : "") + "expected Uint8Array" + ofLen + ", got " + got;
	if (!bytes) throw new TypeError(message);
	throw new RangeError(message);
};
/** Asserts something is a real boolean; no truthiness coercion. */
var abool = (value, title) => {
	if (typeof value !== "boolean") throw new TypeError(`"${title}" expected boolean, got type=${typeof value}`);
	return value;
};
var cloneBytes = (value) => Uint8Array.from(value);
var snapshotBytes = (value, title, length) => cloneBytes(abytes(value, length, title));
var padh = (n, pad) => n.toString(16).padStart(pad, "0");
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => padh(i, 2));
/** Convert byte array to hex string. */
var bytesToHex = (bytes) => {
	const batch = [];
	let hex = "";
	for (const byte of abytes(bytes)) {
		batch.push(hexes[byte]);
		if (batch.length === 4096) {
			hex += batch.join("");
			batch.length = 0;
		}
	}
	return hex + batch.join("");
};
/** Convert hex string to byte array. */
var hexToBytes = (hex) => {
	const e = "hex invalid";
	if (typeof hex !== "string") throw new TypeError(e);
	if (hex.length % 2 || !/^[\da-f]*$/i.test(hex)) throw new RangeError(e);
	const array = new Uint8Array(hex.length / 2);
	for (let ai = 0, hi = 0; ai < array.length; ai++, hi += 2) {
		const n1 = hex.charCodeAt(hi);
		const n2 = hex.charCodeAt(hi + 1);
		array[ai] = ((n1 & 15) + (n1 >> 6) * 9) * 16 + (n2 & 15) + (n2 >> 6) * 9;
	}
	return array;
};
var subtle = () => {
	const s = globalThis?.crypto?.subtle;
	if (s) return s;
	throw new Error("crypto.subtle must be defined, consider polyfill");
};
/** Copies several Uint8Arrays into one. */
var concatBytes = (...arrays) => {
	let sum = 0;
	for (const a of arrays) sum += abytes(a).length;
	const res = new Uint8Array(sum);
	let pad = 0;
	for (const a of arrays) {
		res.set(a, pad);
		pad += a.length;
	}
	return res;
};
var big = BigInt;
var arange = (n, min, max, msg = "bad number: out of range") => {
	if (typeof n !== "bigint") throw new TypeError("bad number: expected bigint, got " + typeof n);
	if (min <= n && n < max) return n;
	throw new RangeError(msg);
};
/** Canonical modular reduction. Callers must provide a positive modulus. */
var M = (a, b = P) => (a %= b) >= 0n ? a : b + a;
var modN = (a) => M(a, N);
/** Modular inversion using extended euclidean GCD. Variable-time (non-CT). */
var invert = (number, modulo) => {
	if (number === 0n) throw new Error("invert: expected non-zero number");
	if (modulo <= 1n) throw new Error("invert: expected modulus > 1, got " + modulo);
	let a = M(number, modulo);
	let b = modulo;
	let x = 0n, u = 1n;
	while (a !== 0n) {
		const q = b / a;
		const r = b - a * q;
		const m = x - u * q;
		b = a, a = r, x = u, u = m;
	}
	if (b !== 1n) throw new Error("invert: does not exist");
	return M(x, modulo);
};
var _hash = (name) => {
	const fn = hashes[name];
	if (typeof fn !== "function") throw new Error("hashes." + name + " not set");
	return fn;
};
var callHash = (name, a, b) => abytes(_hash(name)(a, b), L, "digest");
var callHashAsync = async (name, a, b) => abytes(await _hash(name)(a, b), L, "digest");
var apoint = (p) => {
	if (p instanceof Point) return p;
	throw new TypeError("Point expected");
};
var E_BADPOINT = "bad point: not on curve";
/**
* secp256k1 formula. Koblitz curves are subclass of weierstrass curves with a=0,
* making it x³+b; callers validate x first.
*/
var koblitz = (x) => M(M(x * x) * x + 7n);
/** assert is element of field mod P (incl. 0 for projective infinity coordinates) */
var FpIsValid = (n) => arange(n, 0n, P);
/** assert is element of field mod P (excl. 0 where current callers need a non-zero coordinate) */
var FpIsValidNot0 = (n) => arange(n, 1n, P);
/** assert is element of field mod N (excl. 0), matching the shared BIP340 scalar-failure rule used here.
* There is deliberately no FnIsValid: no caller accepts the scalar 0. */
var FnIsValidNot0 = (n) => arange(n, 1n, N);
var isEven = (y) => !(y & 1n);
/** SEC 1 compressed-prefix helper. Parity only: callers validate y before asking for the prefix byte. */
var getPrefix = (y) => Uint8Array.of(isEven(y) ? 2 : 3);
/** lift_x from BIP340 returns the unique point with x and an even square root of x³+7.
* SEC 1 callers still negate it for the odd-prefix branch. */
var lift_x = (x) => {
	const c = koblitz(FpIsValidNot0(x));
	let r = 1n;
	for (let num = c, e = 115792089237316195423570985008687907853269984665640564039457584007908834671664n / 4n; e > 0n; e >>= 1n) {
		if (e & 1n) r = r * num % P;
		num = num * num % P;
	}
	if (M(r * r) !== c) throw new Error("sqrt invalid");
	return new Point(x, isEven(r) ? r : M(-r), 1n);
};
/**
* Point in 3d xyz projective coordinates. 3d takes less inversions than 2d.
* @param X - X coordinate.
* @param Y - Y coordinate.
* @param Z - projective Z coordinate.
* @example
* Do point arithmetic with the base point and encode the result as hex.
* ```ts
* import { Point } from '@noble/secp256k1';
* const hex = Point.BASE.double().toHex();
* ```
*/
var Point = class Point {
	static BASE;
	static ZERO;
	X;
	Y;
	Z;
	constructor(X, Y, Z) {
		this.X = FpIsValid(X);
		this.Y = FpIsValidNot0(Y);
		this.Z = FpIsValid(Z);
		freeze(this);
	}
	/** Returns the shared curve metadata object by reference.
	* It is readonly only at type level, and mutating it won't retarget arithmetic,
	* which already uses module-load snapshots. */
	static CURVE() {
		return secp256k1_CURVE;
	}
	/** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
	static fromAffine(ap) {
		const { x, y } = ap;
		return x === 0n && y === 0n ? I : new Point(x, y, 1n);
	}
	/** Convert Uint8Array or hex string to Point. */
	static fromBytes(bytes) {
		abytes(bytes);
		const length = bytes.length;
		const head = bytes[0];
		const x = sliceBytesNumBE(bytes, 1, 33);
		try {
			if (length === 33 && (head === 2 || head === 3)) {
				const p = lift_x(x);
				return head === 3 ? p.negate() : p;
			}
			if (length === 65 && head === 4) return new Point(x, sliceBytesNumBE(bytes, 33, 65), 1n).assertValidity();
		} catch (error) {
			throw new Error(E_BADPOINT);
		}
		throw new Error(E_BADPOINT);
	}
	static fromHex(hex) {
		return Point.fromBytes(hexToBytes(hex));
	}
	get x() {
		return this.toAffine().x;
	}
	get y() {
		return this.toAffine().y;
	}
	/** Equality check: compare points P&Q. */
	equals(other) {
		const { X: X1, Y: Y1, Z: Z1 } = this;
		const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
		return M(X1 * Z2) === M(X2 * Z1) && M(Y1 * Z2) === M(Y2 * Z1);
	}
	is0() {
		return this.Z === 0n;
	}
	/** Flip point over y coordinate. */
	negate() {
		return new Point(this.X, M(-this.Y), this.Z);
	}
	/** Point doubling: P+P, complete formula. */
	double() {
		return this.add(this);
	}
	/**
	* Point addition: P+Q, complete, exception-free formula
	* (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
	* Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
	*/
	add(other) {
		const { X: X1, Y: Y1, Z: Z1 } = this;
		const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
		const a = 0n;
		const b = 7n;
		let X3 = 0n, Y3 = 0n, Z3 = 0n;
		const b3 = M(b * 3n);
		let t0 = M(X1 * X2), t1 = M(Y1 * Y2), t2 = M(Z1 * Z2), t3 = M(X1 + Y1);
		let t4 = M(X2 + Y2);
		t3 = M(t3 * t4);
		t4 = M(t0 + t1);
		t3 = M(t3 - t4);
		t4 = M(X1 + Z1);
		let t5 = M(X2 + Z2);
		t4 = M(t4 * t5);
		t5 = M(t0 + t2);
		t4 = M(t4 - t5);
		t5 = M(Y1 + Z1);
		X3 = M(Y2 + Z2);
		t5 = M(t5 * X3);
		X3 = M(t1 + t2);
		t5 = M(t5 - X3);
		Z3 = M(a * t4);
		X3 = M(b3 * t2);
		Z3 = M(X3 + Z3);
		X3 = M(t1 - Z3);
		Z3 = M(t1 + Z3);
		Y3 = M(X3 * Z3);
		t1 = M(t0 + t0);
		t1 = M(t1 + t0);
		t2 = M(a * t2);
		t4 = M(b3 * t4);
		t1 = M(t1 + t2);
		t2 = M(t0 - t2);
		t2 = M(a * t2);
		t4 = M(t4 + t2);
		t0 = M(t1 * t4);
		Y3 = M(Y3 + t0);
		t0 = M(t5 * t4);
		X3 = M(t3 * X3);
		X3 = M(X3 - t0);
		t0 = M(t3 * t1);
		Z3 = M(t5 * Z3);
		Z3 = M(Z3 + t0);
		return new Point(X3, Y3, Z3);
	}
	subtract(other) {
		return this.add(apoint(other).negate());
	}
	/**
	* Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
	* Uses {@link wNAF} for base point.
	* Uses fake point to mitigate leakage shape in JS, not as a hard constant-time guarantee.
	* @param n scalar by which point is multiplied
	* @param safe safe mode guards against timing attacks; unsafe mode is faster
	*/
	multiply(n, safe = true) {
		abool(safe, "safe");
		if (!safe && n === 0n) return I;
		FnIsValidNot0(n);
		if (n === 1n) return this;
		if (this.equals(G)) return wNAF(n).p;
		let p = I;
		let f = I;
		let d = this;
		for (let i = 0; safe ? i < 256 : n > 0n; i++) {
			if (n & 1n) p = p.add(d);
			else if (safe) f = f.add(d);
			d = d.double();
			n >>= 1n;
		}
		return p;
	}
	multiplyUnsafe(scalar) {
		return this.multiply(scalar, false);
	}
	/** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
	toAffine() {
		const { X: x, Y: y, Z: z } = this;
		if (z === 0n) return {
			x: 0n,
			y: 0n
		};
		if (z === 1n) return {
			x,
			y
		};
		const iz = invert(z, P);
		if (M(z * iz) !== 1n) throw new Error("inverse invalid");
		return {
			x: M(x * iz),
			y: M(y * iz)
		};
	}
	/** Checks if the point is valid and on-curve. */
	assertValidity() {
		if (this.is0()) throw new RangeError("bad point: ZERO");
		const { x, y } = this.toAffine();
		FpIsValidNot0(x);
		FpIsValidNot0(y);
		if (M(y * y) !== koblitz(x)) throw new RangeError(E_BADPOINT);
		return this;
	}
	/** Converts point to 33/65-byte Uint8Array. */
	toBytes(isCompressed = true) {
		abool(isCompressed, "isCompressed");
		const { x, y } = this.assertValidity().toAffine();
		const x32b = numTo32b(x);
		if (isCompressed) return concatBytes(getPrefix(y), x32b);
		return concatBytes(Uint8Array.of(4), x32b, numTo32b(y));
	}
	toHex(isCompressed) {
		return bytesToHex(this.toBytes(isCompressed));
	}
};
/** Generator / base point */
var G = new Point(Gx, Gy, 1n);
/** Identity / zero point */
var I = new Point(0n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I;
/** `Q = u1⋅G + u2⋅R`. Verifies Q is not ZERO. Unsafe: non-CT. */
var doubleScalarMulUns = (R, u1, u2) => {
	return G.multiply(u1, false).add(R.multiply(u2, false)).assertValidity();
};
var bytesToNumBE = (b) => big("0x" + (bytesToHex(b) || "0"));
var sliceBytesNumBE = (b, from, to) => bytesToNumBE(b.subarray(from, to));
/** Generic 32-byte big-endian encoder. Must be 0 <= num < 2²⁵⁶; call sites need not be field/scalar elements. */
var numTo32b = (num) => hexToBytes(padh(arange(num, 0n, 2n ** 256n), 64));
/** For signature malleability, checks the strict upper-half predicate s > floor(N/2). */
var highS = (n) => n > N >> 1n;
var getRecoveryBit = (x, y, r) => (x === r ? 0 : 2) | Number(y & 1n);
var assertRecoveryBit = (recovery) => {
	if (recovery != null && [
		0,
		1,
		2,
		3
	].includes(recovery)) return recovery;
	throw new Error("invalid recovery id");
};
var assertSigFormat = (format) => {
	if (format === void 0) return;
	if (typeof format !== "string") throw new TypeError("\"format\" expected string, got type=" + typeof format);
	if (format === "der") throw new RangeError("Signature format \"der\" is not supported: switch to noble-curves");
	if (format !== SIG_COMPACT && format !== SIG_RECOVERED) throw new RangeError("Signature format must be one of: compact, recovered, der");
};
var assertSigLength = (sig, format = SIG_COMPACT) => {
	assertSigFormat(format);
	if (sig instanceof Signature) throw new TypeError("Signature must be in Uint8Array, use .toBytes()");
	return abytes(sig, 64 + Number(format === SIG_RECOVERED), "signature");
};
/**
* ECDSA Signature class. Supports only compact 64-byte representation, not DER.
* @param r - signature `r` scalar.
* @param s - signature `s` scalar.
* @param recovery - optional recovery id.
* @example
* Build a recovered-format signature object and serialize it.
* ```ts
* import { Signature } from '@noble/secp256k1';
* const bytes = new Signature(1n, 2n, 0).toBytes('recovered');
* ```
*/
var Signature = class Signature {
	r;
	s;
	recovery;
	constructor(r, s, recovery) {
		this.r = FnIsValidNot0(r);
		this.s = FnIsValidNot0(s);
		if (recovery != null) this.recovery = assertRecoveryBit(recovery);
		freeze(this);
	}
	static fromBytes(b, format = SIG_COMPACT) {
		b = assertSigLength(b, format);
		let rec;
		if (format === SIG_RECOVERED) {
			rec = b[0];
			b = b.subarray(1);
		}
		const r = sliceBytesNumBE(b, 0, L);
		const s = sliceBytesNumBE(b, L, 64);
		return new Signature(r, s, rec);
	}
	addRecoveryBit(bit) {
		return new Signature(this.r, this.s, bit);
	}
	hasHighS() {
		return highS(this.s);
	}
	toBytes(format = SIG_COMPACT) {
		assertSigFormat(format);
		const { r, s, recovery } = this;
		const res = concatBytes(numTo32b(r), numTo32b(s));
		if (format === SIG_RECOVERED) return concatBytes(Uint8Array.of(assertRecoveryBit(recovery)), res);
		return res;
	}
};
/**
* RFC6979: ensure ECDSA msg is X bytes, convert to BigInt.
* RFC 6979 §2.3.2 says bits2int keeps the leftmost qlen bits and discards the rest.
* FIPS 186-4 4.6 gives the same leftmost-bit truncation rule. bits2int can produce res>N.
*/
var MAX_PREHASHED_BYTES = 8192;
var E_MSGBIG = "input is too large";
var oversizedMsg = (bytes, prehash) => !prehash && bytes.length > MAX_PREHASHED_BYTES;
var bits2int = (bytes) => {
	if (oversizedMsg(bytes)) throw new Error(E_MSGBIG);
	const delta = bytes.length * 8 - 256;
	const num = bytesToNumBE(bytes);
	return delta > 0 ? num >> big(delta) : num;
};
/** int2octets can't be used; pads small msgs with 0: BAD for truncation as per RFC vectors */
var bits2int_modN = (bytes) => modN(bits2int(abytes(bytes)));
var SIG_COMPACT = "compact";
var SIG_RECOVERED = "recovered";
var _sha = "SHA-256";
/**
* Hash implementations used by the synchronous and async ECDSA / Schnorr helpers.
* All slots are configurable API surface; wrapper helpers revalidate that SHA-256 and HMAC-SHA256
* providers still return exact 32-byte Uint8Array digests. An async provider must keep its
* output stable until its caller consumes it, including when calls overlap.
* @example
* Provide sync hash helpers before calling the synchronous signing API.
* ```ts
* import * as secp from '@noble/secp256k1';
* import { hmac } from '@noble/hashes/hmac.js';
* import { sha256 } from '@noble/hashes/sha2.js';
* secp.hashes.sha256 = sha256;
* secp.hashes.hmacSha256 = (key, msg) => hmac(sha256, key, msg);
* const secretKey = secp.utils.randomSecretKey();
* const sig = secp.sign(new Uint8Array([1, 2, 3]), secretKey);
* ```
*/
var hashes = {
	hmacSha256Async: async (key, message) => {
		abytes(key, void 0, "key");
		const s = subtle();
		const m = snapshotBytes(message, "message");
		try {
			const algo = {
				name: "HMAC",
				hash: _sha,
				length: key.length * 8
			};
			const k = await s.importKey("raw", key, algo, false, ["sign"]);
			return new Uint8Array(await s.sign("HMAC", k, m));
		} finally {
			m.fill(0);
		}
	},
	hmacSha256: void 0,
	sha256Async: async (msg) => new Uint8Array(await subtle().digest(_sha, abytes(msg, void 0, "message"))),
	sha256: void 0
};
var prepMsg = (msg, prehash, async_) => {
	const message = abytes(msg, void 0, "message");
	if (!prehash) return message;
	return async_ ? callHashAsync("sha256Async", message) : callHash("sha256", message);
};
var _verify = (sig, messageHash, publicKey, opts) => {
	const [lowS, , format] = opts;
	assertSigLength(sig, format);
	abytes(publicKey, void 0, "publicKey");
	try {
		const { r, s, recovery } = Signature.fromBytes(sig, format);
		const h = bits2int_modN(messageHash);
		const Q = Point.fromBytes(publicKey);
		if (lowS && highS(s)) return false;
		const is = invert(s, N);
		const { x, y } = doubleScalarMulUns(Q, modN(h * is), modN(r * is)).toAffine();
		if (modN(x) !== r) return false;
		return format !== SIG_RECOVERED || recovery === getRecoveryBit(x, y, r);
	} catch (error) {
		return false;
	}
};
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var getOption = (opts, key) => {
	if (hasOwn(opts, key)) return opts[key];
	if (!(key in opts)) return void 0;
	for (let p = Object.getPrototypeOf(opts); p !== null; p = Object.getPrototypeOf(p)) {
		if (!hasOwn(p, key)) continue;
		if (p === Object.prototype) return void 0;
		throw new TypeError(`"${key}" option must be an own property`);
	}
};
var boolOption = (opts, key) => {
	const value = getOption(opts, key);
	return value === void 0 ? true : abool(value, key);
};
var setDefaults = (opts, own = false) => {
	if (typeof opts !== "object" || opts === null || Array.isArray(opts) || ArrayBuffer.isView(opts) || Object.prototype.toString.call(opts) !== "[object Object]") throw new TypeError("expected valid options object");
	const e = getOption(opts, "extraEntropy");
	const format = getOption(opts, "format");
	assertSigFormat(format);
	return [
		boolOption(opts, "lowS"),
		boolOption(opts, "prehash"),
		format ?? SIG_COMPACT,
		own && e !== void 0 && typeof e !== "boolean" ? snapshotBytes(e, "extraEntropy") : e
	];
};
/**
* Verify a signature using secp256k1. Sync: uses `hashes.sha256` and `hashes.hmacSha256`.
* @param signature - default is 64-byte `compact` format; also see {@link ECDSASignatureFormat}.
* @param message - message which was signed. Keep in mind `prehash` from opts.
* @param publicKey - public key that should verify the signature.
* @param opts - See {@link ECDSAVerifyOpts} for details.
* @returns `true` when the signature is valid. Malformed inputs — wrong signature length for
* the chosen format, non-Uint8Array arguments, unsupported format — throw instead of
* returning `false`. This is intentional, so caller bugs fail loudly; only well-formed
* signatures failing cryptographic checks return `false`.
* @example
* Verify a signature using secp256k1.
* ```ts
* import * as secp from '@noble/secp256k1';
* import { hmac } from '@noble/hashes/hmac.js';
* import { sha256 } from '@noble/hashes/sha2.js';
* import { keccak_256 } from '@noble/hashes/sha3.js';
* secp.hashes.sha256 = sha256;
* secp.hashes.hmacSha256 = (key, msg) => hmac(sha256, key, msg);
* const secretKey = secp.utils.randomSecretKey();
* const msg = new TextEncoder().encode('hello noble');
* const publicKey = secp.getPublicKey(secretKey);
* const sig = secp.sign(msg, secretKey);
* const sigr = secp.sign(msg, secretKey, { format: 'recovered' });
* secp.verify(sig, msg, publicKey);
* secp.verify(sig, keccak_256(msg), publicKey, { prehash: false });
* secp.verify(sig, msg, publicKey, { lowS: false });
* secp.verify(sigr, msg, publicKey, { format: 'recovered' });
* ```
*/
var verify = (signature, message, publicKey, opts = {}) => {
	const o = setDefaults(opts);
	return _verify(signature, prepMsg(message, o[1], false), publicKey, o);
};
var precompute = () => {
	const points = [];
	let p = G;
	let b = p;
	for (let w = 0; w < 33; w++) {
		b = p;
		points.push(b);
		for (let i = 1; i < 128; i++) {
			b = b.add(p);
			points.push(b);
		}
		p = b.double();
	}
	return points;
};
var Gpows = void 0;
var ctneg = (cnd, p) => {
	const n = p.negate();
	return cnd ? n : p;
};
/**
* Precomputes give 12x faster getPublicKey(), 10x sign(), 2x verify() by
* caching multiples of G (base point). Cache is stored in 32MB of RAM.
* Any time `G.multiply` is done, precomputes are used.
* Not used for getSharedSecret, which instead multiplies random pubkey `P.multiply`.
*
* w-ary non-adjacent form (wNAF) precomputation method is 10% slower than windowed method,
* but takes 2x less RAM. RAM reduction is possible by utilizing `.subtract`.
*
* !! Precomputes can be disabled by commenting-out call of the wNAF() inside Point#multiply().
*/
var wNAF = (n) => {
	const comp = Gpows || (Gpows = precompute());
	let p = I;
	let f = G;
	for (let w = 0; w < 33; w++) {
		let wbits = Number(n & 255n);
		n >>= 8n;
		if (wbits > 128) {
			wbits -= 256;
			n += 1n;
		}
		const off = w * 128;
		const offP = off + Math.abs(wbits) - 1;
		const isOddW = w % 2 !== 0;
		const isNeg = wbits < 0;
		if (wbits === 0) f = f.add(ctneg(isOddW, comp[off]));
		else p = p.add(ctneg(isNeg, comp[offP]));
	}
	if (n !== 0n) throw new Error("invalid wnaf");
	return {
		p,
		f
	};
};
// node_modules/@atcute/crypto/dist/utils.js
var getSignatureS = (sig) => {
	let len;
	let s = 0n;
	for (let i = 1; i <= (len = sig.length) >> 1; i++) s |= BigInt(sig[len - i]) << BigInt(8 * (i - 1));
	return s;
};
var isSignatureNormalized = (sig, curveOrder) => {
	return getSignatureS(sig) <= curveOrder >> 1n;
};
var isCompressedPoint = (coords) => {
	return coords[0] === 2 || coords[0] === 3;
};
var isUncompressedPoint = (coords) => {
	return coords[0] === 4;
};
var compressPoint = (coords) => {
	assertType(isUncompressedPoint(coords), `not an uncompressed point`);
	const maxIdx = coords.length - 1;
	const n = maxIdx >> 1;
	const compressed = coords.slice(0, n + 1);
	compressed[0] = 2 + (coords[maxIdx] & 1);
	return compressed;
};
new Uint8Array([
	98,
	110,
	117,
	121,
	32,
	114,
	32,
	113,
	116,
	32,
	58,
	51
]);
var toMultikey = (prefix, keyBytes) => {
	return `z${toBase58Btc(concat([prefix, keyBytes]))}`;
};
var assertType = (condition, message) => {
	if (!condition) throw new TypeError(message);
};
var assertSyntax = (condition, message) => {
	if (!condition) throw new SyntaxError(message);
};
var assertUnreachable = (_, message) => {
	throw new Error(message);
};
// node_modules/@atcute/crypto/dist/keypairs/secp256k1-web.js
var SECP256K1_PUBLIC_PREFIX = Uint8Array.from([231, 1]);
Uint8Array.from([129, 38]);
var toJsonWebKey = (publicKey, privateKey) => {
	const point = Point.fromBytes(publicKey).toBytes(false);
	const key = {
		kty: "EC",
		crv: "secp256k1",
		alg: "ES256K",
		x: toBase64Url(point.subarray(1, 33)),
		y: toBase64Url(point.subarray(33, 65)),
		key_ops: ["verify", "sign"]
	};
	if (privateKey) Object.assign(key, { d: toBase64Url(privateKey) });
	return key;
};
var Secp256k1PublicKey = class Secp256k1PublicKey {
	type = "secp256k1";
	jwtAlg = "ES256K";
	/** @internal */
	_publicKey;
	/** @internal */
	constructor(publicKey) {
		this._publicKey = publicKey;
	}
	static async importRaw(publicKeyBytes) {
		return new Secp256k1PublicKey(publicKeyBytes);
	}
	async verify(sig, data, options) {
		if (sig.length !== 64) return false;
		const allowMalleable = options?.allowMalleableSig ?? false;
		return verify(sig, await toSha256(data), this._publicKey, {
			lowS: !allowMalleable,
			prehash: false
		});
	}
	async exportPublicKey(format) {
		const publicKeyBytes = this._publicKey;
		if (format === "jwk") return toJsonWebKey(publicKeyBytes);
		switch (format) {
			case "did": return `did:key:${toMultikey(SECP256K1_PUBLIC_PREFIX, publicKeyBytes)}`;
			case "multikey": return toMultikey(SECP256K1_PUBLIC_PREFIX, publicKeyBytes);
			case "raw": return publicKeyBytes;
			case "rawHex": return toBase16(publicKeyBytes);
		}
		assertUnreachable(format, `unknown "${format}" export format`);
	}
};
// node_modules/@atcute/crypto/dist/utils-p256.js
var P256_P = 115792089210356248762697446949407573530086143415290314195533631308867097853951n;
var P256_A = 115792089210356248762697446949407573530086143415290314195533631308867097853948n;
var P256_B = 41058363725152142129326129780047268409114441015993725554835256314039467401291n;
var P256_P_PLUS_ONE_OVER_4 = 115792089210356248762697446949407573530086143415290314195533631308867097853952n / 4n;
var BEu8toBigInt = (buf) => {
	return buf.reduce((a, n, i) => a + (BigInt(n) << BigInt(8 * (buf.length - i - 1))), 0n);
};
var BigIntToBEu8 = (n, length) => {
	return Uint8Array.from(Array.from({ length }, (_, i) => Number(BigInt.asUintN(8, n >> BigInt((length - i - 1) * 8)))));
};
var pow16mod = (a, n) => {
	a = a * a % n;
	a = a * a % n;
	a = a * a % n;
	a = a * a % n;
	return a;
};
var powmod = (a, b, n) => {
	const a_lut = [1n];
	for (let i = 0; i < 15; i++) a_lut.push(a_lut[i] * a % n);
	return Array.from(b.toString(16)).reduce((acc, bi) => pow16mod(acc, n) * a_lut[parseInt(bi, 16)] % n, 1n);
};
var uncompressP256Point = (coords) => {
	assertType(isCompressedPoint(coords), `not a compressed point`);
	assertType(coords.length === 33, `invalid compressed point length`);
	const x = BEu8toBigInt(coords.subarray(1));
	const y_squared = (x ** 3n + P256_A * x + P256_B) % P256_P;
	let y = powmod(y_squared, P256_P_PLUS_ONE_OVER_4, P256_P);
	assertType(y * y % P256_P === y_squared, `invalid curve point`);
	if ((coords[0] ^ Number(BigInt.asUintN(1, y))) & 1) y = P256_P - y;
	const res = /* @__PURE__ */ new Uint8Array(65);
	res[0] = 4;
	res.set(BigIntToBEu8(x, 32), 1);
	res.set(BigIntToBEu8(y, 32), 33);
	return res;
};
// node_modules/@atcute/crypto/dist/keypairs/p256.js
var P256_PUBLIC_PREFIX = Uint8Array.from([128, 36]);
Uint8Array.from([134, 38]);
var ECDSA_ALG = {
	name: "ECDSA",
	namedCurve: "P-256",
	hash: "SHA-256"
};
var IS_COMPRESSED_POINT_SUPPORTED;
var importPublicKey = async (publicKeyBytes, extractable, usages) => {
	if (IS_COMPRESSED_POINT_SUPPORTED === true || isUncompressedPoint(publicKeyBytes)) return crypto.subtle.importKey("raw", publicKeyBytes, ECDSA_ALG, extractable, usages);
	if (IS_COMPRESSED_POINT_SUPPORTED === false) return crypto.subtle.importKey("raw", uncompressP256Point(publicKeyBytes), ECDSA_ALG, extractable, usages);
	try {
		const key = await crypto.subtle.importKey("raw", publicKeyBytes, ECDSA_ALG, extractable, usages);
		IS_COMPRESSED_POINT_SUPPORTED = true;
		return key;
	} catch {
		const key = await crypto.subtle.importKey("raw", uncompressP256Point(publicKeyBytes), ECDSA_ALG, extractable, usages);
		IS_COMPRESSED_POINT_SUPPORTED = false;
		return key;
	}
};
var ASN1_ALGORITHM_IDENTIFIER = Uint8Array.from([
	...[48, 19],
	...[6, 7],
	...[
		42,
		134,
		72,
		206,
		61,
		2,
		1
	],
	...[6, 8],
	...[
		42,
		134,
		72,
		206,
		61,
		3,
		1,
		7
	]
]);
Uint8Array.from([
	...[48, 65],
	...[
		2,
		1,
		0
	],
	...ASN1_ALGORITHM_IDENTIFIER,
	...[4, 39],
	...[48, 37],
	...[
		2,
		1,
		1
	],
	...[4, 32]
]);
var P256PublicKey = class P256PublicKey {
	type = "p256";
	jwtAlg = "ES256";
	/** @internal */
	_publicKey;
	/** @internal */
	constructor(publicKey) {
		this._publicKey = publicKey;
	}
	static async importRaw(publicKeyBytes) {
		const imported = await importPublicKey(publicKeyBytes, true, ["verify"]);
		return new P256PublicKey(imported);
	}
	static async importCryptoKey(publicKey) {
		assertType(publicKey.algorithm.namedCurve === "P-256", "not an ECDSA P-256 key");
		assertType(publicKey.type === "public", "not a public key");
		assertType(publicKey.extractable, "key must be extractable");
		return new P256PublicKey(publicKey);
	}
	async verify(sig, data, options) {
		if (sig.length !== 64) return false;
		if (!options?.allowMalleableSig && !isSignatureNormalized(sig, 115792089210356248762697446949407573529996955224135760342422259061068512044369n)) return false;
		return await crypto.subtle.verify(ECDSA_ALG, this._publicKey, sig, data);
	}
	async exportPublicKey(format) {
		if (format === "jwk") return await crypto.subtle.exportKey("jwk", this._publicKey);
		const buffer = await crypto.subtle.exportKey("raw", this._publicKey);
		const publicKeyBytes = compressPoint(new Uint8Array(buffer));
		switch (format) {
			case "did": return `did:key:${toMultikey(P256_PUBLIC_PREFIX, publicKeyBytes)}`;
			case "multikey": return toMultikey(P256_PUBLIC_PREFIX, publicKeyBytes);
			case "raw": return publicKeyBytes;
			case "rawHex": return toBase16(publicKeyBytes);
		}
		assertUnreachable(format, `unknown "${format}" export format`);
	}
};
// node_modules/@atcute/crypto/dist/multibase.js
var extractMultibase = (key) => {
	assertSyntax(key.length >= 2 && key[0] === "z", `not a multibase base58btc string`);
	return fromBase58Btc(key.slice(1));
};
var parsePublicMultikey = (key) => {
	const bytes = extractMultibase(key);
	assertSyntax(bytes.length >= 3, `multikey too short`);
	const type = bytes[0] << 8 | bytes[1];
	const publicKey = bytes.subarray(2);
	switch (type) {
		case 32804: return {
			type: "p256",
			jwtAlg: "ES256",
			publicKeyBytes: publicKey
		};
		case 59137: return {
			type: "secp256k1",
			jwtAlg: "ES256K",
			publicKeyBytes: publicKey
		};
	}
	assertType(false, `unsupported key type (0x${type.toString(16).padStart(4, "0")})`);
};
var getPublicKeyFromDidController = (controller) => {
	const publicKeyMultibase = controller.publicKeyMultibase;
	switch (controller.type) {
		case "Multikey": return parsePublicMultikey(publicKeyMultibase);
		case "EcdsaSecp256r1VerificationKey2019": return {
			type: "p256",
			jwtAlg: "ES256",
			publicKeyBytes: extractMultibase(publicKeyMultibase)
		};
		case "EcdsaSecp256k1VerificationKey2019": return {
			type: "secp256k1",
			jwtAlg: "ES256K",
			publicKeyBytes: extractMultibase(publicKeyMultibase)
		};
	}
	assertType(false, `unsupported controller type (${controller.type})`);
};
// node_modules/@atcute/identity/dist/utils.js
var isUrlParseSupported = "parse" in URL;
var isAtprotoServiceEndpoint = (input) => {
	let url = null;
	if (isUrlParseSupported) url = URL.parse(input);
	else try {
		url = new URL(input);
	} catch {}
	return url !== null && (url.protocol === "https:" || url.protocol === "http:") && url.pathname === "/" && url.search === "" && url.hash === "";
};
var getVerificationMaterial = (doc, id) => {
	const verificationMethods = doc.verificationMethod;
	if (!verificationMethods) return;
	const expectedId = `${doc.id}${id}`;
	for (let idx = 0, len = verificationMethods.length; idx < len; idx++) {
		const { id: methodId, type, publicKeyMultibase } = verificationMethods[idx];
		if (methodId !== id && methodId !== expectedId) continue;
		if (publicKeyMultibase === void 0) continue;
		return {
			type,
			publicKeyMultibase
		};
	}
};
var getAtprotoVerificationMaterial = (doc) => {
	return getVerificationMaterial(doc, "#atproto");
};
var getAtprotoServiceEndpoint = (doc, predicate) => {
	const services = doc.service;
	if (!services) return;
	for (let idx = 0, len = services.length; idx < len; idx++) {
		const { id, type, serviceEndpoint } = services[idx];
		if (id !== predicate.id && id !== doc.id + predicate.id) continue;
		if (predicate.type !== void 0) {
			if (Array.isArray(type)) {
				if (!type.includes(predicate.type)) continue;
			} else if (type !== predicate.type) continue;
		}
		if (typeof serviceEndpoint !== "string" || !isAtprotoServiceEndpoint(serviceEndpoint)) continue;
		return serviceEndpoint;
	}
};
var getPdsEndpoint = (doc) => {
	return getAtprotoServiceEndpoint(doc, {
		id: "#atproto_pds",
		type: "AtprotoPersonalDataServer"
	});
};
// node_modules/@atcute/identity-resolver/dist/did/composite.js
var CompositeDidDocumentResolver = class {
	#methods;
	constructor({ methods }) {
		this.#methods = new Map(Object.entries(methods));
	}
	async resolve(did, options) {
		const method = extractDidMethod(did);
		const resolver = this.#methods.get(method);
		if (resolver === void 0) throw new UnsupportedDidMethodError(did);
		return await resolver.resolve(did, options);
	}
};
// node_modules/@atcute/cid/dist/cid-link.js
var CID_LINK_SYMBOL = Symbol.for("@atcute/cid-link-wrapper");
var CidLinkWrapper = class {
	/** @internal */
	[CID_LINK_SYMBOL] = true;
	bytes;
	constructor(bytes) {
		this.bytes = bytes;
	}
	get $link() {
		const link = `b${toBase32(this.bytes)}`;
		Object.defineProperty(this, "$link", {
			value: link,
			enumerable: true
		});
		return link;
	}
	toJSON() {
		return { $link: this.$link };
	}
};
var isCidLink = (value) => {
	const val = value;
	return val instanceof CidLinkWrapper || val !== null && typeof val === "object" && typeof val.$link === "string";
};
var toCidLink = (cid) => {
	return new CidLinkWrapper(cid.bytes);
};
/**
* returns a CID link's raw bytes; wrapped links return their existing buffer without validation
*
* @param link the CID link
* @returns raw CID bytes
* @throws {SyntaxError} if an unwrapped link has an invalid CID string
* @throws {RangeError} if an unwrapped link decodes to invalid CID bytes
*/
var toLinkBytes = (link) => {
	if (link instanceof CidLinkWrapper) return link.bytes;
	return fromString(link.$link).bytes;
};
// node_modules/@atcute/cbor/dist/bytes.js
var BYTES_SYMBOL = Symbol.for("@atcute/bytes-wrapper");
var BytesWrapper = class {
	/** @internal */
	[BYTES_SYMBOL] = true;
	buf;
	constructor(buf) {
		this.buf = buf;
	}
	get $bytes() {
		return toBase64(this.buf);
	}
	toJSON() {
		return { $bytes: this.$bytes };
	}
};
var isBytes = (value) => {
	const val = value;
	return val instanceof BytesWrapper || val !== null && typeof val === "object" && typeof val.$bytes === "string";
};
var toBytes = (buf) => {
	return new BytesWrapper(buf);
};
var fromBytes = (bytes) => {
	if (bytes instanceof BytesWrapper) return bytes.buf;
	const $bytes = bytes.$bytes;
	return $bytes.charCodeAt($bytes.length - 1) === 61 ? fromBase64Pad($bytes) : fromBase64($bytes);
};
// node_modules/@atcute/cbor/dist/decode.js
var MAX_RETAINED_BUFFER_RATIO = 8;
var requireBytes = (state, needed) => {
	if (needed > state.b.length - state.p) throw new RangeError(`unexpected end of input`);
};
var readArgument = (state, info) => {
	if (info < 24) return info;
	let arg;
	switch (info) {
		case 24:
			requireBytes(state, 1);
			arg = readUint8(state);
			if (arg < 24) throw new TypeError(`non-canonical argument encoding`);
			break;
		case 25:
			requireBytes(state, 2);
			arg = readUint16(state);
			if (arg < 256) throw new TypeError(`non-canonical argument encoding`);
			break;
		case 26:
			requireBytes(state, 4);
			arg = readUint32(state);
			if (arg < 65536) throw new TypeError(`non-canonical argument encoding`);
			break;
		case 27:
			requireBytes(state, 8);
			arg = readUint53(state);
			if (arg < 4294967296) throw new TypeError(`non-canonical argument encoding`);
			break;
		default: throw new Error(`invalid argument encoding; got ${info}`);
	}
	return arg;
};
var readFloat64 = (state) => {
	requireBytes(state, 8);
	const value = (state.v ??= new DataView(state.b.buffer, state.b.byteOffset, state.b.byteLength)).getFloat64(state.p);
	if (!Number.isFinite(value)) throw new RangeError(`NaN and Infinity values not supported`);
	state.p += 8;
	return value;
};
var readUint8 = (state) => {
	return state.b[state.p++];
};
var readUint16 = (state) => {
	let pos = state.p;
	const buf = state.b;
	const value = buf[pos++] << 8 | buf[pos++];
	state.p = pos;
	return value;
};
var readUint32 = (state) => {
	let pos = state.p;
	const buf = state.b;
	const value = (buf[pos++] << 24 | buf[pos++] << 16 | buf[pos++] << 8 | buf[pos++]) >>> 0;
	state.p = pos;
	return value;
};
var readUint53 = (state) => {
	const hi = readUint32(state);
	const lo = readUint32(state);
	if (hi > 2097151) throw new RangeError(`can't decode integers beyond safe integer range`);
	return hi * 2 ** 32 + lo;
};
var readString = (state, length) => {
	requireBytes(state, length);
	const string = decodeUtf8From(state.b, state.p, length);
	state.p += length;
	return string;
};
var readBytes = (state, length) => {
	requireBytes(state, length);
	const slice = state.b.subarray(state.p, state.p += length);
	return toBytes(length * MAX_RETAINED_BUFFER_RATIO <= slice.buffer.byteLength ? new Uint8Array(slice) : slice);
};
var readCid$1 = (state, length) => {
	requireBytes(state, length);
	const buf = state.b;
	const pos = state.p;
	if (length !== 37 || buf[pos] !== 0 || buf[pos + 1] !== 1 || buf[pos + 2] !== 113 && buf[pos + 2] !== 85 || buf[pos + 3] !== 18 || buf[pos + 4] !== 32) return new CidLinkWrapper(fromBinary(new Uint8Array(buf.subarray(pos, state.p += length))).bytes);
	const bytes = /* @__PURE__ */ new Uint8Array(36);
	for (let i = 0; i < 36; i++) bytes[i] = buf[pos + 1 + i];
	state.p = pos + length;
	return new CidLinkWrapper(bytes);
};
var decodeStringKey = (state) => {
	requireBytes(state, 1);
	const prelude = readUint8(state);
	const type = prelude >> 5;
	if (type !== 3) throw new TypeError(`expected map to only have string keys; got type ${type}`);
	const info = prelude & 31;
	const length = info < 24 ? info : readArgument(state, info);
	state.ks = state.p;
	state.kl = length;
	return readString(state, length);
};
var decodeFirst = (buf) => {
	const len = buf.length;
	const state = {
		b: buf,
		v: null,
		p: 0,
		ks: 0,
		kl: 0
	};
	let stack = null;
	let value;
	jump: while (state.p < len) {
		const prelude = readUint8(state);
		const type = prelude >> 5;
		const info = prelude & 31;
		const arg = type === 7 ? 0 : info < 24 ? info : readArgument(state, info);
		switch (type) {
			case 0:
				value = arg;
				break;
			case 1:
				value = -1 - arg;
				if (value < Number.MIN_SAFE_INTEGER) throw new RangeError(`can't decode integers beyond safe integer range`);
				break;
			case 2:
				value = readBytes(state, arg);
				break;
			case 3:
				value = readString(state, arg);
				break;
			case 4:
				if (arg > 0) {
					requireBytes(state, arg);
					stack = {
						t: 1,
						c: value = new Array(arg),
						k: null,
						r: arg,
						n: stack
					};
					continue jump;
				}
				value = [];
				break;
			case 5:
				value = {};
				if (arg > 0) {
					const first = decodeStringKey(state);
					stack = {
						t: 0,
						c: value,
						k: first,
						ks: state.ks,
						kl: state.kl,
						r: arg,
						n: stack
					};
					continue jump;
				}
				break;
			case 6:
				switch (arg) {
					case 42: {
						requireBytes(state, 1);
						const prelude = readUint8(state);
						const type = prelude >> 5;
						const info = prelude & 31;
						if (type !== 2) throw new TypeError(`expected cid-link to be type 2 (bytes); got type ${type}`);
						value = readCid$1(state, readArgument(state, info));
						break;
					}
					default: throw new TypeError(`unsupported tag; got ${arg}`);
				}
				break;
			case 7:
				switch (info) {
					case 20:
					case 21:
						value = info === 21;
						break;
					case 22:
						value = null;
						break;
					case 27:
						value = readFloat64(state);
						break;
					default: throw new Error(`invalid simple value; got ${info}`);
				}
				break;
			default: throw new TypeError(`invalid type; got ${type}`);
		}
		while (stack !== null) {
			switch (stack.t) {
				case 0: {
					const obj = stack.c;
					const key = stack.k;
					if (key === "__proto__") Object.defineProperty(obj, key, {
						enumerable: true,
						configurable: true,
						writable: true
					});
					obj[key] = value;
					break;
				}
				case 1: {
					const arr = stack.c;
					const index = arr.length - stack.r;
					arr[index] = value;
					break;
				}
			}
			if (--stack.r) {
				if (!stack.t) {
					const prevStart = stack.ks;
					const prevLength = stack.kl;
					stack.k = decodeStringKey(state);
					const curStart = state.ks;
					const curLength = state.kl;
					let cmp = curLength - prevLength;
					if (cmp === 0) {
						const buf = state.b;
						for (let i = 0; i < curLength; i++) {
							cmp = buf[curStart + i] - buf[prevStart + i];
							if (cmp !== 0) break;
						}
					}
					if (cmp <= 0) throw new TypeError(`map keys are not in canonical order or contain duplicates`);
					stack.ks = curStart;
					stack.kl = curLength;
				}
				continue jump;
			}
			value = stack.c;
			stack = stack.n;
		}
		return [value, buf.subarray(state.p)];
	}
	throw new RangeError(`unexpected end of input`);
};
var decode$1 = (buf) => {
	const [value, remainder] = decodeFirst(buf);
	if (remainder.length !== 0) throw new Error(`decoded value contains remainder`);
	return value;
};
// node_modules/@atcute/cbor/dist/encode.js
var MAX_TYPE_ARG_LEN = 9;
var CHUNK_SIZE = 1024;
var NATIVE_SORT_THRESHOLD = 32;
var _max = Math.max;
var _isInteger = Number.isInteger;
var _isFinite = Number.isFinite;
var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
var MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;
var resizeIfNeeded = (state, needed) => {
	const buf = state.b;
	const pos = state.p;
	if (buf.byteLength < pos + needed) {
		if (pos > 0) {
			state.c.push(buf.subarray(0, pos));
			state.l += pos;
		}
		state.b = allocUnsafe(_max(CHUNK_SIZE, needed));
		state.v = null;
		state.p = 0;
	}
};
var getTypeInfoLength = (arg) => {
	return arg < 24 ? 1 : arg < 256 ? 2 : arg < 65536 ? 3 : arg < 4294967296 ? 5 : 9;
};
var writeFloat64 = (state, val) => {
	const buf = state.b;
	(state.v ??= new DataView(buf.buffer, buf.byteOffset, buf.byteLength)).setFloat64(state.p, val);
	state.p += 8;
};
var writeUint8 = (state, val) => {
	state.b[state.p++] = val;
};
var writeUint16 = (state, val) => {
	let pos = state.p;
	const buf = state.b;
	buf[pos++] = val >>> 8;
	buf[pos++] = val & 255;
	state.p = pos;
};
var writeUint32 = (state, val) => {
	let pos = state.p;
	const buf = state.b;
	buf[pos++] = val >>> 24;
	buf[pos++] = val >>> 16 & 255;
	buf[pos++] = val >>> 8 & 255;
	buf[pos++] = val & 255;
	state.p = pos;
};
var writeUint53 = (state, val) => {
	let pos = state.p;
	const buf = state.b;
	const hi = val / 2 ** 32 | 0;
	const lo = val >>> 0;
	buf[pos++] = hi >>> 24;
	buf[pos++] = hi >>> 16 & 255;
	buf[pos++] = hi >>> 8 & 255;
	buf[pos++] = hi & 255;
	buf[pos++] = lo >>> 24;
	buf[pos++] = lo >>> 16 & 255;
	buf[pos++] = lo >>> 8 & 255;
	buf[pos++] = lo & 255;
	state.p = pos;
};
var writeTypeAndArgument = (state, type, arg) => {
	if (arg < 24) writeUint8(state, type << 5 | arg);
	else if (arg < 256) {
		writeUint8(state, type << 5 | 24);
		writeUint8(state, arg);
	} else if (arg < 65536) {
		writeUint8(state, type << 5 | 25);
		writeUint16(state, arg);
	} else if (arg < 4294967296) {
		writeUint8(state, type << 5 | 26);
		writeUint32(state, arg);
	} else {
		writeUint8(state, type << 5 | 27);
		writeUint53(state, arg);
	}
};
var writeInteger = (state, val) => {
	resizeIfNeeded(state, MAX_TYPE_ARG_LEN);
	if (val < 0) writeTypeAndArgument(state, 1, -val - 1);
	else writeTypeAndArgument(state, 0, val);
};
var writeFloat = (state, val) => {
	resizeIfNeeded(state, 9);
	writeUint8(state, 251);
	writeFloat64(state, val);
};
var writeNumber = (state, val) => {
	if (!_isFinite(val)) throw new RangeError(`NaN and Infinity values not supported`);
	if (val > MAX_SAFE_INTEGER || val < MIN_SAFE_INTEGER) throw new RangeError(`can't encode numbers beyond safe integer range`);
	if (_isInteger(val)) writeInteger(state, val);
	else writeFloat(state, val);
};
var writeString = (state, val) => {
	const strLength = val.length;
	if (strLength === 0) {
		resizeIfNeeded(state, 1);
		writeUint8(state, 96);
		return;
	}
	if (strLength >= CHUNK_SIZE) {
		const len = getUtf8Length(val);
		resizeIfNeeded(state, len + getTypeInfoLength(len));
		writeTypeAndArgument(state, 3, len);
		encodeUtf8Into(state.b, val, state.p, len);
		state.p += len;
		return;
	}
	resizeIfNeeded(state, strLength * 3 + MAX_TYPE_ARG_LEN);
	ascii: {
		const ptr = state.p + getTypeInfoLength(strLength);
		const first = val.charCodeAt(0);
		if (first > 127) break ascii;
		state.b[ptr] = first;
		let i = 1;
		for (; i + 3 < strLength; i += 4) {
			const a = val.charCodeAt(i);
			const b = val.charCodeAt(i + 1);
			const c = val.charCodeAt(i + 2);
			const d = val.charCodeAt(i + 3);
			if ((a | b | c | d) & 65408) break ascii;
			state.b[ptr + i] = a;
			state.b[ptr + i + 1] = b;
			state.b[ptr + i + 2] = c;
			state.b[ptr + i + 3] = d;
		}
		for (; i < strLength; i++) {
			const code = val.charCodeAt(i);
			if (code > 127) break ascii;
			state.b[ptr + i] = code;
		}
		writeTypeAndArgument(state, 3, strLength);
		state.p += strLength;
		return;
	}
	const estimatedHeaderSize = getTypeInfoLength(strLength * 2);
	const estimatedPosition = state.p + estimatedHeaderSize;
	const len = encodeUtf8Into(state.b, val, estimatedPosition);
	const headerSize = getTypeInfoLength(len);
	if (estimatedHeaderSize !== headerSize) state.b.copyWithin(state.p + headerSize, estimatedPosition, estimatedPosition + len);
	writeTypeAndArgument(state, 3, len);
	state.p += len;
};
var writeBytes = (state, val) => {
	const buf = fromBytes(val);
	const len = buf.byteLength;
	resizeIfNeeded(state, len + getTypeInfoLength(len));
	writeTypeAndArgument(state, 2, len);
	state.b.set(buf, state.p);
	state.p += len;
};
var writeCid = (state, val) => {
	const buf = toLinkBytes(val);
	const len = buf.byteLength + 1;
	resizeIfNeeded(state, len + 18);
	writeTypeAndArgument(state, 6, 42);
	writeTypeAndArgument(state, 2, len);
	state.b[state.p] = 0;
	state.b.set(buf, state.p + 1);
	state.p += len;
};
var writeValue = (state, val) => {
	switch (typeof val) {
		case "boolean":
			resizeIfNeeded(state, 1);
			return writeUint8(state, 244 + +val);
		case "number": return writeNumber(state, val);
		case "string": return writeString(state, val);
		case "object":
			if (val === null) {
				resizeIfNeeded(state, 1);
				return writeUint8(state, 246);
			}
			if (Array.isArray(val)) {
				const len = val.length;
				resizeIfNeeded(state, MAX_TYPE_ARG_LEN);
				writeTypeAndArgument(state, 4, len);
				for (let idx = 0; idx < len; idx++) writeValue(state, val[idx]);
				return;
			}
			if (val.constructor === Object) {
				const keys = getOrderedObjectKeys(val);
				const len = keys.length;
				if (len === 1) {
					const key = keys[0];
					if (key === "$link") {
						if (typeof val.$link === "string") {
							writeCid(state, val);
							return;
						}
						throw new TypeError(`unexpected cid-link value`);
					}
					if (key === "$bytes") {
						if (typeof val.$bytes === "string") {
							writeBytes(state, val);
							return;
						}
						throw new TypeError(`unexpected bytes value`);
					}
				}
				resizeIfNeeded(state, MAX_TYPE_ARG_LEN);
				writeTypeAndArgument(state, 5, len);
				for (let idx = 0; idx < len; idx++) {
					const key = keys[idx];
					writeString(state, key);
					writeValue(state, val[key]);
				}
				return;
			}
			if ("$link" in val) {
				if (val instanceof CidLinkWrapper || typeof val.$link === "string") {
					writeCid(state, val);
					return;
				}
				throw new TypeError(`unexpected cid-link value`);
			}
			if ("$bytes" in val) {
				if (val instanceof BytesWrapper || typeof val.$bytes === "string") {
					writeBytes(state, val);
					return;
				}
				throw new TypeError(`unexpected bytes value`);
			}
	}
	throw new TypeError(`unsupported type: ${val}`);
};
var createState = () => {
	return {
		c: [],
		b: allocUnsafe(CHUNK_SIZE),
		v: null,
		p: 0,
		l: 0
	};
};
var encode = (value) => {
	const state = createState();
	writeValue(state, value);
	const final = state.b.subarray(0, state.p);
	if (!state.c.length) return final;
	state.c.push(final);
	return concat(state.c, state.l + state.p);
};
var sortUtf8Keys = (keys) => {
	const len = keys.length;
	if (len > NATIVE_SORT_THRESHOLD) {
		const info = /* @__PURE__ */ new Map();
		for (let i = 0; i < len; i++) {
			const key = keys[i];
			info.set(key, { length: getUtf8Length(key) });
		}
		keys.sort((keyA, keyB) => {
			const infoA = info.get(keyA);
			const infoB = info.get(keyB);
			return infoA.length - infoB.length || compare(infoA.bytes ??= encodeUtf8(keyA), infoB.bytes ??= encodeUtf8(keyB));
		});
		return;
	}
	const lengths = new Array(len);
	const bytes = new Array(len);
	for (let i = 0; i < len; i++) lengths[i] = getUtf8Length(keys[i]);
	for (let i = 1; i < len; i++) {
		const keyA = keys[i];
		const lenA = lengths[i];
		let bytesA = bytes[i];
		let j = i - 1;
		for (; j >= 0; j--) {
			let cmp = lenA - lengths[j];
			if (cmp === 0) cmp = compare(bytesA ??= encodeUtf8(keyA), bytes[j] ??= encodeUtf8(keys[j]));
			if (cmp > 0) break;
			keys[j + 1] = keys[j];
			lengths[j + 1] = lengths[j];
			bytes[j + 1] = bytes[j];
		}
		keys[j + 1] = keyA;
		lengths[j + 1] = lenA;
		bytes[j + 1] = bytesA;
	}
};
/** @internal */
var getOrderedObjectKeys = (obj) => {
	const keys = Object.keys(obj);
	let len = 0;
	let ascii = true;
	const useNativeSort = keys.length > NATIVE_SORT_THRESHOLD;
	for (let i = 0; i < keys.length; i++) {
		const valA = keys[i];
		if (obj[valA] === void 0) continue;
		if (ascii) {
			for (let k = 0; k < valA.length; k++) if (valA.charCodeAt(k) > 127) {
				ascii = false;
				break;
			}
		}
		if (useNativeSort) {
			keys[len++] = valA;
			continue;
		}
		const lenA = valA.length;
		let j = len - 1;
		for (; j >= 0; j--) {
			const valB = keys[j];
			if (lenA > valB.length || lenA === valB.length && valA > valB) break;
			keys[j + 1] = valB;
		}
		keys[j + 1] = valA;
		len++;
	}
	keys.length = len;
	if (ascii && useNativeSort) keys.sort((keyA, keyB) => keyA.length - keyB.length || (keyA < keyB ? -1 : 1));
	else if (!ascii) sortUtf8Keys(keys);
	return keys;
};
// node_modules/@atcute/repo/dist/types.js
var RepoEntry = class {
	/** the collection this record belongs to */
	collection;
	/** record key */
	rkey;
	/** CID of this record */
	cid;
	/** the associated CarEntry for this record */
	carEntry;
	/** @internal */
	constructor(collection, rkey, cid, carEntry) {
		this.collection = collection;
		this.rkey = rkey;
		this.cid = cid;
		this.carEntry = carEntry;
	}
	/** raw contents of this record */
	get bytes() {
		return this.carEntry.bytes;
	}
	/** decoded contents of this record */
	get record() {
		return decode$1(this.bytes);
	}
};
/**
* checks if value is a valid commit object
*
* @param value value to check
* @returns true if the value is a valid commit object, false otherwise
*/
var isCommit = (value) => {
	if (value === null || typeof value !== "object") return false;
	const obj = value;
	return obj.version === 3 && typeof obj.did === "string" && isCidLink(obj.data) && typeof obj.rev === "string" && (obj.prev === null || isCidLink(obj.prev)) && isBytes(obj.sig);
};
// node_modules/@atcute/varint/dist/index.js
var MSB = 128;
var REST = 127;
var N4 = 2 ** 28;
var N5 = 2 ** 35;
var N6 = 2 ** 42;
var N7 = 2 ** 49;
var _min = Math.min;
/**
* decodes a minimal unsigned varint and returns the value with the next byte offset
*
* @param buf buffer to read from
* @param offset starting position on the buffer
* @param length maximum bytes to consume from offset
* @returns decoded value and the next offset
* @throws {RangeError} if the input is truncated, non-minimal, exceeds `length`, or exceeds
*   `Number.MAX_SAFE_INTEGER`
*/
var decode = (buf, offset = 0, length = buf.length) => {
	const end = _min(offset + length, buf.length);
	let counter = offset;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	let b = buf[counter++];
	let res = b & REST;
	if (b < MSB) return {
		value: res,
		nextOffset: counter
	};
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res | b << 7,
			nextOffset: counter
		};
	}
	res |= (b & REST) << 7;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res | b << 14,
			nextOffset: counter
		};
	}
	res |= (b & REST) << 14;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res | b << 21,
			nextOffset: counter
		};
	}
	res |= (b & REST) << 21;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res + b * N4,
			nextOffset: counter
		};
	}
	res += (b & REST) * N4;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res + b * N5,
			nextOffset: counter
		};
	}
	res += (b & REST) * N5;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		return {
			value: res + b * N6,
			nextOffset: counter
		};
	}
	res += (b & REST) * N6;
	if (counter >= end) throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
	b = buf[counter++];
	if (b < MSB) {
		if (b === 0) throw new RangeError("non-minimal varint");
		if (b > 15) throw new RangeError("varint exceeds maximum safe integer");
		return {
			value: res + b * N7,
			nextOffset: counter
		};
	}
	throw new RangeError(counter >= buf.length ? "unexpected end of data" : "varint too long");
};
// node_modules/@atcute/car/dist/types.js
var isCarV1Header = (value) => {
	if (value === null || typeof value !== "object") return false;
	const { version, roots } = value;
	return version === 1 && Array.isArray(roots) && roots.every((root) => root instanceof CidLinkWrapper);
};
// node_modules/@atcute/car/dist/errors.js
/** thrown when a block's bytes do not match its CID */
var CarBlockMismatchError = class extends Error {
	/** expected CID */
	cid;
	/** CID computed from the block's bytes */
	actual;
	constructor(cid, actual) {
		super(`car block does not match its cid; expected=${cid}; actual=${actual}`);
		this.cid = cid;
		this.actual = actual;
	}
};
// node_modules/@atcute/car/dist/verify.js
/**
* verifies a block's bytes against its CID
*
* readers call this unless `verifyBlocks` is false.
*
* @param cid the CID the block is listed under
* @param bytes the block's contents
* @throws {CarBlockMismatchError} if the bytes do not hash to the CID
*/
var verifyBlock = (cid, bytes) => {
	const expected = cid.digest.contents;
	const actual = toSha256Sync(bytes);
	for (let i = 0; i < 32; i++) if (actual[i] !== expected[i]) {
		const codec = cid.codec;
		throw new CarBlockMismatchError(toString(cid), toString(fromDigest(codec, actual)));
	}
};
// node_modules/@atcute/car/dist/reader.js
/**
* reads a CAR archive from a buffer
*
* verifies each block against its CID during iteration unless `verifyBlocks` is false.
*
* @param buffer the CAR archive bytes
* @param options reader options
* @returns the archive header and an iterable of blocks
* @throws if the header is malformed
* @throws during iteration if a block is malformed or does not match its CID (`CarBlockMismatchError`)
*/
var fromUint8Array = (buffer, options) => {
	const verifyBlocks = options?.verifyBlocks ?? true;
	const maxBytes = options?.maxBytes;
	const maxBlocks = options?.maxBlocks;
	if (maxBytes !== void 0) {
		if (!(maxBytes >= 0)) throw new RangeError(`invalid maxBytes limit; got=${maxBytes}`);
		if (buffer.byteLength > maxBytes) throw new RangeError(`car archive exceeds maxBytes limit; limit=${maxBytes}; got=${buffer.byteLength}`);
	}
	if (maxBlocks !== void 0 && !(maxBlocks >= 0)) throw new RangeError(`invalid maxBlocks limit; got=${maxBlocks}`);
	const { header, nextOffset: headerOffset } = readHeader(buffer, 0);
	return {
		header,
		roots: header.data.roots,
		[Symbol.iterator]() {
			let pos = headerOffset;
			let blockCount = 0;
			return {
				next() {
					if (pos >= buffer.length) return {
						done: true,
						value: void 0
					};
					if (maxBlocks !== void 0 && blockCount >= maxBlocks) throw new RangeError(`car archive exceeds maxBlocks limit; limit=${maxBlocks}`);
					blockCount++;
					const entryStart = pos;
					const { value: entryLength, nextOffset: lengthOffset } = decode(buffer, pos, 8);
					pos = lengthOffset;
					if (entryLength < 36) throw new RangeError(`invalid car block; length=${entryLength}`);
					const cidStart = pos;
					const { cid, nextOffset: cidOffset } = readCid(buffer, pos);
					pos = cidOffset;
					const bytesStart = pos;
					const bytesSize = entryLength - 36;
					if (bytesStart + bytesSize > buffer.length) throw new RangeError("unexpected end of data");
					const bytesEnd = bytesStart + bytesSize;
					const bytes = buffer.subarray(bytesStart, bytesEnd);
					pos = bytesEnd;
					if (verifyBlocks) verifyBlock(cid, bytes);
					return {
						done: false,
						value: {
							cid,
							bytes,
							entryStart,
							entryEnd: bytesEnd,
							cidStart,
							cidEnd: bytesStart,
							bytesStart,
							bytesEnd
						}
					};
				},
				[Symbol.iterator]() {
					return this;
				}
			};
		}
	};
};
var readHeader = (source, offset) => {
	const headerStart = offset;
	const { value: length, nextOffset: lengthOffset } = decode(source, offset, 8);
	if (length === 0) throw new RangeError(`invalid car header; length=0`);
	const dataStart = lengthOffset;
	const dataEnd = dataStart + length;
	if (dataEnd > source.length) throw new RangeError("unexpected end of data");
	const data = decode$1(source.subarray(dataStart, dataEnd));
	if (!isCarV1Header(data)) throw new TypeError(`expected a car v1 archive`);
	return {
		header: {
			data,
			headerStart,
			headerEnd: dataEnd,
			dataStart,
			dataEnd
		},
		nextOffset: dataEnd
	};
};
var readCid = (source, offset) => {
	const cidEnd = offset + 36;
	if (cidEnd > source.length) throw new RangeError("unexpected end of data");
	const bytes = source.subarray(offset, cidEnd);
	const version = bytes[0];
	const codec = bytes[1];
	const digestType = bytes[2];
	const digestSize = bytes[3];
	if (version !== 1) throw new RangeError(`incorrect cid version (got v${version})`);
	if (codec !== 113 && codec !== 85) throw new RangeError(`incorrect cid codec (got 0x${codec.toString(16)})`);
	if (digestType !== 18) throw new RangeError(`incorrect cid digest type (got 0x${digestType.toString(16)})`);
	if (digestSize !== 32) throw new RangeError(`incorrect cid digest size (got ${digestSize})`);
	return {
		cid: {
			version,
			codec,
			digest: {
				codec: digestType,
				contents: bytes.subarray(4, 36)
			},
			bytes
		},
		nextOffset: cidEnd
	};
};
// node_modules/@atcute/car/dist/streamed-reader.js
/**
* reads a CAR archive from a stream
*
* verifies each block against its CID during iteration unless `verifyBlocks` is false.
*
* @param stream the CAR archive byte stream
* @param options reader options
* @returns a reader for the header and blocks
* @throws during reads or iteration if the archive is malformed or a block does not match its CID
*   (`CarBlockMismatchError`)
*/
var fromStream$1 = (stream, options) => {
	const verifyBlocks = options?.verifyBlocks ?? true;
	const maxBytes = options?.maxBytes;
	const maxBlocks = options?.maxBlocks;
	if (maxBytes !== void 0 && !(maxBytes >= 0)) throw new RangeError(`invalid maxBytes limit; got=${maxBytes}`);
	if (maxBlocks !== void 0 && !(maxBlocks >= 0)) throw new RangeError(`invalid maxBlocks limit; got=${maxBlocks}`);
	let chunk = /* @__PURE__ */ new Uint8Array(0);
	let chunkPos = 0;
	let offset = 0;
	let receivedBytes = 0;
	let _header;
	const reader = stream.getReader();
	const refill = async () => {
		while (chunkPos >= chunk.length) {
			const { value, done } = await reader.read();
			if (done) return false;
			receivedBytes += value.byteLength;
			if (maxBytes !== void 0 && receivedBytes > maxBytes) throw new RangeError(`car archive exceeds maxBytes limit; limit=${maxBytes}`);
			chunk = value;
			chunkPos = 0;
		}
		return true;
	};
	const readVarint = async () => {
		let value = 0;
		let shift = 0;
		let bytes = 0;
		const MSB = 128;
		const REST = 127;
		while (true) {
			if (++bytes > 8) throw new RangeError(`varint too long`);
			if (chunkPos >= chunk.length && !await refill()) throw new Error(`unexpected eof while decoding varint`);
			const byte = chunk[chunkPos++];
			offset++;
			value += shift < 28 ? (byte & REST) << shift : (byte & REST) * 2 ** shift;
			shift += 7;
			if ((byte & MSB) === 0) return value;
		}
	};
	const readExact = async (n) => {
		if (maxBytes !== void 0 && offset + n > maxBytes) throw new RangeError(`car archive exceeds maxBytes limit; limit=${maxBytes}`);
		if (chunkPos + n <= chunk.length) {
			const buffer = chunk.subarray(chunkPos, chunkPos + n);
			chunkPos += n;
			offset += n;
			return buffer;
		}
		const buffer = new Uint8Array(n);
		let written = 0;
		while (written < n) {
			if (chunkPos >= chunk.length && !await refill()) throw new Error("unexpected eof while reading data");
			const taken = Math.min(n - written, chunk.length - chunkPos);
			buffer.set(chunk.subarray(chunkPos, chunkPos + taken), written);
			written += taken;
			chunkPos += taken;
		}
		offset += n;
		return buffer;
	};
	const readCid = async () => {
		const bytes = await readExact(36);
		const version = bytes[0];
		const codec = bytes[1];
		const digestType = bytes[2];
		const digestSize = bytes[3];
		if (version !== 1) throw new RangeError(`incorrect cid version (got v${version})`);
		if (codec !== 113 && codec !== 85) throw new RangeError(`incorrect cid codec (got 0x${codec.toString(16)})`);
		if (digestType !== 18) throw new RangeError(`incorrect cid digest type (got 0x${digestType.toString(16)})`);
		if (digestSize !== 32) throw new RangeError(`incorrect cid digest size (got ${digestSize})`);
		return {
			version,
			codec,
			digest: {
				codec: digestType,
				contents: bytes.subarray(4, 36)
			},
			bytes
		};
	};
	return {
		[Symbol.asyncDispose]() {
			return this.dispose();
		},
		async dispose() {
			await reader.cancel();
		},
		async header() {
			if (_header !== void 0) return _header;
			const headerStart = offset;
			const headerSize = await readVarint();
			if (headerSize === 0) throw new RangeError(`invalid car header; length=0`);
			const dataStart = offset;
			const data = decode$1(await readExact(headerSize));
			if (!isCarV1Header(data)) throw new TypeError(`expected a car v1 archive`);
			return _header = {
				data,
				headerStart,
				headerEnd: offset,
				dataStart,
				dataEnd: offset
			};
		},
		async roots() {
			return (await this.header()).data.roots;
		},
		async *[Symbol.asyncIterator]() {
			if (_header === void 0) await this.header();
			let blockCount = 0;
			while (true) {
				if (!await refill()) return;
				if (maxBlocks !== void 0 && blockCount >= maxBlocks) throw new RangeError(`car archive exceeds maxBlocks limit; limit=${maxBlocks}`);
				blockCount++;
				const entryStart = offset;
				const entrySize = await readVarint();
				if (entrySize < 36) throw new RangeError(`invalid car block; length=${entrySize}`);
				const cidStart = offset;
				const cid = await readCid();
				const bytesStart = offset;
				const bytesSize = entrySize - 36;
				const bytes = await readExact(bytesSize);
				if (verifyBlocks) verifyBlock(cid, bytes);
				const cidEnd = bytesStart;
				const bytesEnd = offset;
				yield {
					cid,
					bytes,
					entryStart,
					entryEnd: bytesEnd,
					cidStart,
					cidEnd,
					bytesStart,
					bytesEnd
				};
			}
		}
	};
};
// node_modules/@atcute/mst/dist/types.js
/**
* validates that an unknown value is a valid TreeEntry
*
* @param value the value to check
* @returns true if value is a TreeEntry, false otherwise
*/
var isTreeEntry = (value) => {
	if (value === null || typeof value !== "object") return false;
	const obj = value;
	return typeof obj.p === "number" && isBytes(obj.k) && isCidLink(obj.v) && (obj.t === null || isCidLink(obj.t));
};
/**
* validates that an unknown value is valid NodeData
*
* @param value the value to check
* @returns true if value is NodeData, false otherwise
*/
var isNodeData = (value) => {
	if (value === null || typeof value !== "object") return false;
	const obj = value;
	return (obj.l === null || isCidLink(obj.l)) && Array.isArray(obj.e) && obj.e.every(isTreeEntry);
};
// node_modules/@atcute/mst/dist/key.js
var MST_KEY_RE = /^[a-zA-Z0-9_~.:-]+\/[a-zA-Z0-9_~.:-]+$/;
/**
* checks if the string is a valid MST key
*
* @param str the string to validate
* @returns true if valid MST key format
*/
var isMstKey = (str) => {
	return str.length >= 3 && str.length <= 1024 && MST_KEY_RE.test(str);
};
// node_modules/@atcute/repo/dist/utils.js
var assert = (condition, message) => {
	if (!condition) throw new Error(message);
};
// node_modules/@atcute/repo/dist/utils/cid-map.js
/**
* a map keyed by raw CID bytes, avoiding base32 encoding on non-colliding lookups
*
* @internal
*/
var CidMap = class {
	#map = /* @__PURE__ */ new Map();
	get(cid) {
		const slot = this.#map.get(keyOf(cid));
		if (slot === void 0) return;
		if (slot instanceof Map) return slot.get(cidString(cid));
		return isSameCid(slot.c, cid) ? slot.v : void 0;
	}
	set(cid, value) {
		const key = keyOf(cid);
		const slot = this.#map.get(key);
		if (slot instanceof Map) slot.set(cidString(cid), value);
		else if (slot === void 0 || isSameCid(slot.c, cid)) this.#map.set(key, {
			c: cid,
			v: value
		});
		else {
			const collided = /* @__PURE__ */ new Map();
			collided.set(cidString(slot.c), slot.v);
			collided.set(cidString(cid), value);
			this.#map.set(key, collided);
		}
	}
	delete(cid) {
		const key = keyOf(cid);
		const slot = this.#map.get(key);
		if (slot instanceof Map) slot.delete(cidString(cid));
		else if (slot !== void 0 && isSameCid(slot.c, cid)) this.#map.delete(key);
	}
	/** iterates over the entries as CID strings and values */
	*entries() {
		for (const slot of this.#map.values()) if (slot instanceof Map) yield* slot;
		else yield [cidString(slot.c), slot.v];
	}
};
var keyOf = (cid) => {
	return cid[4] | cid[5] << 8 | cid[6] << 16 | (cid[7] & 63) << 24;
};
var isSameCid = (a, b) => {
	for (let i = 0; i < 36; i++) if (a[i] !== b[i]) return false;
	return true;
};
var cidString = (cid) => {
	return toString(decode$2(cid));
};
// node_modules/@atcute/repo/dist/utils/mst.js
/**
* maximum number of entries in a single MST node. bounds per-node work against key-mining attacks that pack
* many entries into one node to amplify storage and processing cost.
*/
var MAX_NODE_ENTRIES = 8192;
/**
* splits a validated MST key into its collection and record key. the key must already be validated (see
* {@link decodeMstKey}, which enforces {@link isMstKey}).
*
* @param key the full MST key (`collection/rkey`)
* @returns the collection and record key
* @internal
*/
var parseMstKey = (key) => {
	const slash = key.indexOf("/");
	return {
		collection: key.slice(0, slash),
		rkey: key.slice(slash + 1)
	};
};
/**
* reconstructs and validates an MST key from its prefix-compressed tree entry. the prefix length must be in
* range, the resulting key must be a valid repo path, the prefix compaction must be maximal (deterministic),
* and keys must be strictly increasing within a node.
*
* @param prevKey the previous entry's key in the same node (empty string for the first entry)
* @param entry the tree entry to decode
* @returns the full key for this entry
* @throws if the entry's prefix length, repo path, prefix compaction, or sort order is invalid
* @internal
*/
var decodeMstKey = (prevKey, entry) => {
	const prefixLen = entry.p;
	if (!(Number.isInteger(prefixLen) && prefixLen >= 0 && prefixLen <= prevKey.length)) throw new Error(`invalid mst node; key prefix length out of range; p=${prefixLen}`);
	const bytes = fromBytes(entry.k);
	let suffix = "";
	for (let i = 0, il = bytes.length; i < il; i++) suffix += String.fromCharCode(bytes[i]);
	assert(prevKey[prefixLen] !== suffix[0], `invalid mst node; suboptimal key prefix length`);
	const key = prevKey.slice(0, prefixLen) + suffix;
	if (!isMstKey(key)) throw new Error(`invalid repo path; key=${key}`);
	assert(key > prevKey, `invalid mst node; keys are out of order`);
	return key;
};
// node_modules/@mary-ext/ds-queue/dist/index.mjs
var createNode = (value, next) => {
	return {
		value,
		next
	};
};
/** a queue data structure (fifo) */
var Queue = class {
	#head;
	#tail;
	#size = 0;
	/** size of the queue */
	get size() {
		return this.#size;
	}
	/** clear the queue */
	clear() {
		this.#head = void 0;
		this.#tail = void 0;
		this.#size = 0;
	}
	/**
	* adds a value to the end of the queue
	*
	* @param value value to add
	* @returns the queue instance
	*/
	enqueue(value) {
		const tail = this.#tail;
		const node = createNode(value, void 0);
		if (tail !== void 0) tail.next = node;
		else this.#head = node;
		this.#tail = node;
		this.#size++;
		return this;
	}
	/**
	* adds a value to the front of the queue
	*
	* @param value value to add
	* @returns the queue instance
	*/
	enqueueFront(value) {
		const head = this.#head;
		const node = createNode(value, head);
		if (head === void 0) this.#tail = node;
		this.#head = node;
		this.#size++;
		return this;
	}
	/**
	* removes the first value from the queue
	*
	* @returns first queued value, or undefined if empty
	*/
	dequeue() {
		const head = this.#head;
		if (!head) return;
		const next = head.next;
		this.#head = next;
		if (next === void 0) this.#tail = void 0;
		this.#size--;
		return head.value;
	}
	/**
	* get the first value without removing from queue
	*
	* @returns first queued value, or undefined if empty
	*/
	peek() {
		return this.#head?.value;
	}
	/** returns an iterator that drains all values from the queue */
	drain() {
		return {
			next: () => {
				const head = this.#head;
				if (!head) return {
					done: true,
					value: void 0
				};
				const next = head.next;
				this.#head = next;
				if (next === void 0) this.#tail = void 0;
				this.#size--;
				return {
					done: false,
					value: head.value
				};
			},
			[Symbol.iterator]() {
				return this;
			}
		};
	}
	/** iterates over the queue without draining */
	[Symbol.iterator]() {
		let current = this.#head;
		return { next() {
			if (current === void 0) return {
				done: true,
				value: void 0
			};
			const value = current.value;
			current = current.next;
			return {
				done: false,
				value
			};
		} };
	}
};
// node_modules/@atcute/repo/dist/streamed-reader.js
/**
* reads the records of a repository CAR from a stream
*
* @param stream the CAR archive byte stream
* @param options reader options
* @returns an async iterable of records reachable from the root commit
* @throws during iteration if the archive or repository structure is malformed, or
*   {@link CAR.CarBlockMismatchError} if a block's bytes do not match its CID
*/
var fromStream = (stream, options) => {
	let missingBlocks = [];
	return {
		get missingBlocks() {
			return missingBlocks;
		},
		async dispose() {},
		[Symbol.asyncDispose]() {
			return this.dispose();
		},
		async *[Symbol.asyncIterator]() {
			const car = fromStream$1(stream, options);
			try {
				const pending = new CidMap();
				const strays = new CidMap();
				const queue = new Queue();
				const request = (link, meta) => {
					const cid = toLinkBytes(link);
					const entry = strays.get(cid);
					if (entry !== void 0) {
						strays.delete(cid);
						queue.enqueue({
							e: entry,
							m: meta
						});
					} else {
						const metas = pending.get(cid);
						if (metas !== void 0) metas.push(meta);
						else pending.set(cid, [meta]);
					}
				};
				{
					const roots = await car.roots();
					assert(roots.length >= 1, `expected at least 1 root in the car archive; got=${roots.length}`);
					request(roots[0], { t: 0 });
				}
				for await (const entry of car) {
					{
						const cid = entry.cid.bytes;
						const metas = pending.get(cid);
						if (metas !== void 0) {
							pending.delete(cid);
							for (let i = 0, il = metas.length; i < il; i++) queue.enqueue({
								e: entry,
								m: metas[i]
							});
						} else strays.set(cid, entry);
					}
					let task;
					while (task = queue.dequeue()) {
						const { e: entry, m: meta } = task;
						switch (meta.t) {
							case 0: {
								const commit = decode$1(entry.bytes);
								if (!isCommit(commit)) throw new Error(`expected commit block; cid=${toString(entry.cid)}`);
								request(commit.data, { t: 1 });
								break;
							}
							case 1: {
								const node = decode$1(entry.bytes);
								if (!isNodeData(node)) throw new Error(`expected mst node block; cid=${toString(entry.cid)}`);
								const entries = node.e;
								const left = node.l;
								if (entries.length > 8192) throw new Error(`mst node has too many entries; count=${entries.length}`);
								let lastKey = "";
								if (left !== null) request(left, meta);
								for (let i = 0, il = entries.length; i < il; i++) {
									const entry = entries[i];
									const next = entry.t;
									const key = decodeMstKey(lastKey, entry);
									lastKey = key;
									request(entry.v, {
										t: 2,
										k: key
									});
									if (next !== null) request(next, { t: 1 });
								}
								break;
							}
							case 2: {
								const { collection, rkey } = parseMstKey(meta.k);
								yield new RepoEntry(collection, rkey, toCidLink(entry.cid), entry);
								break;
							}
						}
					}
				}
				{
					const missing = [];
					for (const [cid, metas] of pending.entries()) for (let i = 0, il = metas.length; i < il; i++) {
						const meta = metas[i];
						switch (meta.t) {
							case 0:
								missing.push({
									cid,
									type: "commit"
								});
								break;
							case 1:
								missing.push({
									cid,
									type: "mst-node"
								});
								break;
							case 2: missing.push({
								cid,
								type: "record",
								key: meta.k
							});
						}
					}
					missingBlocks = missing;
				}
			} finally {
				await car.dispose();
			}
		}
	};
};
// node_modules/@atcute/repo/dist/verify.js
/**
* verifies that a record is committed at `collection/rkey` in a repository CAR, and returns it.
*
* the CAR may be a full repository export or a compact inclusion proof (as returned by
* `com.atproto.sync.getRecord`). authenticity rests on three things: every block read is checked against its
* CID, the commit is signed (when a public key is given), and the walk descends only by CIDs reachable from
* the signed commit. it does not validate the overall tree shape (depth layering, sibling ordering) — that is
* a separate, whole-repo concern and is not required to prove a single record's inclusion.
*
* @param options.did expected repository DID; rejected if the commit's DID differs
* @param options.collection collection of the target record
* @param options.rkey record key of the target record
* @param options.publicKey signing key to verify the commit signature against; skipped if omitted
* @param options.carBytes the CAR archive bytes
* @returns the target record's CID and decoded data
* @throws if the CAR is malformed, the DID or signature is invalid, or the record cannot be found
* @throws {CAR.CarBlockMismatchError} if a block on the record's path does not match its CID
*/
var verifyRecord = async ({ did, collection, rkey, publicKey, carBytes }) => {
	const reader = fromUint8Array(carBytes, { verifyBlocks: false });
	assert(reader.header.data.roots.length >= 1, `car must have at least one root`);
	const blockmap = new CidMap();
	let count = 0;
	for (const entry of reader) {
		blockmap.set(entry.cid.bytes, entry);
		count++;
	}
	assert(count >= 1, `car must have at least one block`);
	const root = reader.header.data.roots[0];
	const commitEntry = loadVerified(blockmap, root);
	assert(commitEntry !== void 0, `cid not found in blockmap; cid=${root.$link}`);
	const commit = decode$1(commitEntry.bytes);
	assert(isCommit(commit), `expected commit block`);
	if (did !== void 0) assert(commit.did === did, `did in commit does not match expected did`);
	if (publicKey) {
		const { sig, ...unsigned } = commit;
		const data = encode(unsigned);
		assert(await publicKey.verify(fromBytes(sig), data), `signature verification failed`);
	}
	const targetKey = `${collection}/${rkey}`;
	const found = descend(blockmap, commit.data, targetKey);
	assert(found !== null, `could not find record in car`);
	return found;
};
/**
* looks up a block and verifies that its bytes hash to its CID
*
* @param blockmap CAR entries keyed by CID
* @param link the CID link to read
* @returns the verified entry, or undefined if the block is absent
* @throws {CAR.CarBlockMismatchError} if the block's bytes do not match its CID
* @internal
*/
var loadVerified = (blockmap, link) => {
	const entry = blockmap.get(toLinkBytes(link));
	if (entry !== void 0) verifyBlock(entry.cid, entry.bytes);
	return entry;
};
/**
* descends an MST toward a target key, following only the sub-tree whose key range can contain it
*
* @param blockmap CAR entries keyed by CID
* @param pointer a CID link to the current MST node
* @param targetKey the full repo path being located
* @param depth current traversal depth, used to bound recursion
* @returns the record if found, or null if it is not present on the descended path
* @internal
*/
var descend = (blockmap, pointer, targetKey, depth = 0) => {
	assert(depth <= 256, `mst is too deep; depth=${depth}`);
	const block = loadVerified(blockmap, pointer);
	if (block === void 0) return null;
	const node = decode$1(block.bytes);
	assert(isNodeData(node), `invalid mst node; cid=${pointer.$link}`);
	const entries = node.e;
	assert(entries.length <= MAX_NODE_ENTRIES, `mst node has too many entries; count=${entries.length}`);
	let lastKey = "";
	let subtree = node.l;
	for (let i = 0, il = entries.length; i < il; i++) {
		const entry = entries[i];
		const key = decodeMstKey(lastKey, entry);
		lastKey = key;
		if (key === targetKey) return loadRecord(blockmap, entry.v);
		if (key > targetKey) break;
		subtree = entry.t;
	}
	return subtree !== null ? descend(blockmap, subtree, targetKey, depth + 1) : null;
};
/**
* reads and verifies a record block
*
* @param blockmap CAR entries keyed by CID
* @param pointer a CID link to the record block
* @returns the record if present, or null if its block is absent
* @internal
*/
var loadRecord = (blockmap, pointer) => {
	const block = loadVerified(blockmap, pointer);
	if (block === void 0) return null;
	return {
		cid: pointer.$link,
		record: decode$1(block.bytes)
	};
};
var MAX_TIMEOUT_MS = 0x7fffffff;
var DIGITS$1 = /^[0-9]+$/;
var PACKAGE_SLUG = /^[a-z][a-z0-9_-]{0,63}$/;
var DirectPdsReadError = class extends Error {
	code;
	status;
	constructor(code, message, status) {
		super(message);
		this.name = "DirectPdsReadError";
		this.code = code;
		this.status = status;
	}
};
var DirectPdsClient = class {
	did;
	#fetch;
	#resolver;
	#resolvedPublisher;
	constructor(options) {
		if (!isAtprotoDid(options.did)) throw new TypeError("did must be a valid did:plc or did:web identifier");
		const requestTimeoutMs = options.requestTimeoutMs ?? 1e4;
		const maxResponseBytes = options.maxResponseBytes ?? 5242880;
		validatePositiveSafeInteger(requestTimeoutMs, "requestTimeoutMs");
		if (requestTimeoutMs > MAX_TIMEOUT_MS) throw new RangeError(`requestTimeoutMs must not exceed ${MAX_TIMEOUT_MS}`);
		validatePositiveSafeInteger(maxResponseBytes, "maxResponseBytes");
		this.did = options.did;
		this.#fetch = createBoundedFetch(options.fetch, {
			requestTimeoutMs,
			maxResponseBytes,
			signal: options.signal
		});
		this.#resolver = options.didDocumentResolver ?? new CompositeDidDocumentResolver({ methods: {
			plc: new PlcDidDocumentResolver({ fetch: this.#fetch }),
			web: new AtprotoWebDidDocumentResolver({ fetch: this.#fetch })
		} });
	}
	async getPackageProfile(packageSlug) {
		validatePackageSlug(packageSlug);
		const record = await this.#getVerifiedRecord(NSID.packageProfile, packageSlug);
		const parsed = /* @__PURE__ */ safeParse(profile_exports.mainSchema, record.value);
		if (!parsed.ok) throw new DirectPdsReadError("PROFILE_LEXICON_INVALID", "The publisher repository contains a malformed package profile.");
		return {
			uri: `at://${this.did}/${NSID.packageProfile}/${packageSlug}`,
			cid: record.cid,
			rkey: packageSlug,
			value: parsed.value
		};
	}
	async getPackageRelease(packageSlug, version) {
		validatePackageSlug(packageSlug);
		const rkey = `${packageSlug}:${version}`;
		const record = await this.#getVerifiedRecord(NSID.packageRelease, rkey);
		const parsed = /* @__PURE__ */ safeParse(release_exports.mainSchema, record.value);
		if (!parsed.ok) throw new DirectPdsReadError("RELEASE_LEXICON_INVALID", "The publisher repository contains a malformed package release.");
		return {
			uri: `at://${this.did}/${NSID.packageRelease}/${rkey}`,
			cid: record.cid,
			rkey,
			value: parsed.value
		};
	}
	async getPackageRepository(packageSlug) {
		validatePackageSlug(packageSlug);
		const publisher = await this.#getResolvedPublisher();
		const url = new URL("/xrpc/com.atproto.sync.getRepo", publisher.pds);
		url.searchParams.set("did", this.did);
		const response = await this.#fetch(url, {
			method: "GET",
			headers: { Accept: "application/vnd.ipld.car" }
		});
		if (response.status === 404) throw new DirectPdsReadError("REPOSITORY_NOT_FOUND", "The publisher PDS does not contain the requested repository.", 404);
		if (!response.ok) throw new DirectPdsReadError("PDS_REQUEST_FAILED", `The publisher PDS returned HTTP ${response.status}.`, response.status);
		if (response.headers.get("content-type")?.split(";", 1)[0]?.trim() !== "application/vnd.ipld.car") throw new DirectPdsReadError("PDS_RESPONSE_TYPE_INVALID", "The publisher PDS did not return an AT Protocol repository export.");
		const carBytes = new Uint8Array(await response.arrayBuffer());
		try {
			let profilePresent = false;
			const releases = [];
			const stream = new Response(carBytes).body;
			if (stream === null) throw new Error("Repository export is empty");
			for await (const entry of fromStream(stream)) {
				if (entry.collection === NSID.packageProfile && entry.rkey === packageSlug) {
					profilePresent = true;
					continue;
				}
				if (entry.collection !== NSID.packageRelease) continue;
				const prefix = `${packageSlug}:`;
				if (!entry.rkey.startsWith(prefix)) continue;
				const parsedRelease = /* @__PURE__ */ safeParse(release_exports.mainSchema, entry.record);
				if (!parsedRelease.ok || parsedRelease.value.package !== packageSlug || entry.rkey !== `${packageSlug}:${parsedRelease.value.version}`) throw new DirectPdsReadError("RELEASE_LEXICON_INVALID", "The publisher repository contains a malformed package release.");
				releases.push({
					uri: `at://${this.did}/${NSID.packageRelease}/${entry.rkey}`,
					cid: entry.cid.$link,
					rkey: entry.rkey,
					value: parsedRelease.value
				});
			}
			if (!profilePresent) throw new DirectPdsReadError("RECORD_NOT_FOUND", "The publisher repository does not contain the requested package profile.");
			const verifiedProfile = await verifyRecord({
				did: this.did,
				collection: NSID.packageProfile,
				rkey: packageSlug,
				publicKey: publisher.publicKey,
				carBytes
			});
			const parsedProfile = /* @__PURE__ */ safeParse(profile_exports.mainSchema, verifiedProfile.record);
			if (!parsedProfile.ok) throw new DirectPdsReadError("PROFILE_LEXICON_INVALID", "The publisher repository contains a malformed package profile.");
			return {
				profile: {
					uri: `at://${this.did}/${NSID.packageProfile}/${packageSlug}`,
					cid: verifiedProfile.cid,
					rkey: packageSlug,
					value: parsedProfile.value
				},
				releases
			};
		} catch (error) {
			if (error instanceof DirectPdsReadError) throw error;
			throw new DirectPdsReadError("RECORD_PROOF_INVALID", "The publisher repository export or commit signature is invalid.");
		}
	}
	async #getResolvedPublisher() {
		this.#resolvedPublisher ??= this.#resolvePublisher();
		const pendingPublisher = this.#resolvedPublisher;
		try {
			return await pendingPublisher;
		} catch (error) {
			if (this.#resolvedPublisher === pendingPublisher) this.#resolvedPublisher = void 0;
			throw error;
		}
	}
	async #resolvePublisher() {
		let document;
		try {
			document = await this.#resolver.resolve(this.did);
		} catch (error) {
			if (error instanceof DirectPdsReadError) throw error;
			throw new DirectPdsReadError("DID_RESOLUTION_FAILED", "The publisher DID document could not be resolved.");
		}
		if (document.id !== this.did) throw new DirectPdsReadError("DID_DOCUMENT_INVALID", "The resolved DID document does not match the publisher DID.");
		const endpoint = getPdsEndpoint(document);
		if (!endpoint) throw new DirectPdsReadError("PDS_ENDPOINT_MISSING", "The publisher DID document has no AT Protocol PDS endpoint.");
		const pds = parsePdsEndpoint(endpoint);
		const material = getAtprotoVerificationMaterial(document);
		if (!material) throw new DirectPdsReadError("DID_SIGNING_KEY_MISSING", "The publisher DID document has no AT Protocol signing key.");
		try {
			const found = getPublicKeyFromDidController(material);
			if (found.type === "p256") return {
				pds,
				publicKey: await P256PublicKey.importRaw(found.publicKeyBytes)
			};
			if (found.type === "secp256k1") return {
				pds,
				publicKey: await Secp256k1PublicKey.importRaw(found.publicKeyBytes)
			};
			throw new Error(`Unsupported signing key: ${String(found)}`);
		} catch {
			throw new DirectPdsReadError("DID_SIGNING_KEY_INVALID", "The publisher DID document contains an unsupported signing key.");
		}
	}
	async #getVerifiedRecord(collection, rkey) {
		const publisher = await this.#getResolvedPublisher();
		const url = new URL("/xrpc/com.atproto.sync.getRecord", publisher.pds);
		url.searchParams.set("did", this.did);
		url.searchParams.set("collection", collection);
		url.searchParams.set("rkey", rkey);
		const response = await this.#fetch(url, {
			method: "GET",
			headers: { Accept: "application/vnd.ipld.car" }
		});
		if (response.status === 404) throw new DirectPdsReadError("RECORD_NOT_FOUND", "The publisher repository does not contain the requested record.", 404);
		if (!response.ok) throw new DirectPdsReadError("PDS_REQUEST_FAILED", `The publisher PDS returned HTTP ${response.status}.`, response.status);
		if (response.headers.get("content-type")?.split(";", 1)[0]?.trim() !== "application/vnd.ipld.car") throw new DirectPdsReadError("PDS_RESPONSE_TYPE_INVALID", "The publisher PDS did not return an AT Protocol repository proof.");
		const carBytes = new Uint8Array(await response.arrayBuffer());
		try {
			const verified = await verifyRecord({
				did: this.did,
				collection,
				rkey,
				publicKey: publisher.publicKey,
				carBytes
			});
			return {
				cid: verified.cid,
				value: verified.record
			};
		} catch {
			throw new DirectPdsReadError("RECORD_PROOF_INVALID", "The publisher repository proof or commit signature is invalid.");
		}
	}
};
function isAtprotoDid(value) {
	return /* @__PURE__ */ isDid(value) && (value.startsWith("did:plc:") || value.startsWith("did:web:"));
}
function parsePdsEndpoint(value) {
	let url;
	try {
		url = new URL(value);
	} catch {
		throw invalidPdsEndpoint();
	}
	if (url.protocol !== "https:" || url.username !== "" || url.password !== "" || url.pathname !== "/" || url.search !== "" || url.hash !== "") throw invalidPdsEndpoint();
	return url;
}
function invalidPdsEndpoint() {
	return new DirectPdsReadError("PDS_ENDPOINT_INVALID", "The publisher DID document contains an invalid PDS endpoint.");
}
function validatePackageSlug(value) {
	if (!PACKAGE_SLUG.test(value)) throw new TypeError("packageSlug is invalid");
}
function createBoundedFetch(fetchImplementation, options) {
	return async (input, init = {}) => {
		const controller = new AbortController();
		let timedOut = false;
		const cleanupSignals = forwardAbortSignals([options.signal, init.signal].filter((signal) => signal !== void 0), controller);
		const timeout = setTimeout(() => {
			timedOut = true;
			controller.abort();
		}, options.requestTimeoutMs);
		try {
			if (controller.signal.aborted) throw new DOMException("Aborted", "AbortError");
			const response = await withAbortSignal(Promise.resolve().then(() => fetchImplementation(input, {
				...init,
				signal: controller.signal
			})), controller.signal);
			const contentLength = response.headers.get("content-length");
			if (contentLength !== null) {
				const declaredLength = Number(contentLength);
				if (!DIGITS$1.test(contentLength) || !Number.isSafeInteger(declaredLength) || declaredLength > options.maxResponseBytes) {
					response.body?.cancel().catch(() => void 0);
					throw responseTooLarge();
				}
			}
			const body = await readBoundedBody(response.body, options.maxResponseBytes, controller.signal);
			return new Response(body.length === 0 ? null : body, {
				status: response.status,
				statusText: response.statusText,
				headers: response.headers
			});
		} catch (error) {
			if (error instanceof DirectPdsReadError) throw error;
			if (timedOut) throw new DirectPdsReadError("PDS_REQUEST_TIMEOUT", "The direct PDS request timed out.");
			if (controller.signal.aborted) throw new DirectPdsReadError("PDS_REQUEST_ABORTED", "The direct PDS request was aborted.");
			throw new DirectPdsReadError("PDS_REQUEST_FAILED", "The direct PDS request failed.");
		} finally {
			clearTimeout(timeout);
			cleanupSignals();
		}
	};
}
async function readBoundedBody(body, maximumBytes, signal) {
	if (body === null) return /* @__PURE__ */ new Uint8Array();
	const reader = body.getReader();
	const chunks = [];
	let length = 0;
	let completed = false;
	try {
		for (;;) {
			const chunk = await withAbortSignal(reader.read(), signal);
			if (chunk.done) {
				completed = true;
				break;
			}
			length += chunk.value.length;
			if (length > maximumBytes) throw responseTooLarge();
			chunks.push(chunk.value);
		}
	} finally {
		if (!completed) reader.cancel().catch(() => void 0);
		reader.releaseLock();
	}
	const bytes = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.length;
	}
	return bytes;
}
function withAbortSignal(operation, signal) {
	return new Promise((resolve, reject) => {
		const abort = () => reject(new DOMException("Aborted", "AbortError"));
		if (signal.aborted) abort();
		else signal.addEventListener("abort", abort, { once: true });
		operation.then((value) => {
			signal.removeEventListener("abort", abort);
			resolve(value);
		}, (error) => {
			signal.removeEventListener("abort", abort);
			reject(error);
		});
	});
}
function forwardAbortSignals(signals, controller) {
	const abort = () => controller.abort();
	for (const signal of signals) if (signal.aborted) controller.abort();
	else signal.addEventListener("abort", abort, { once: true });
	return () => {
		for (const signal of signals) signal.removeEventListener("abort", abort);
	};
}
function validatePositiveSafeInteger(value, name) {
	if (!Number.isSafeInteger(value) || value < 1) throw new RangeError(`${name} must be a positive safe integer`);
}
function responseTooLarge() {
	return new DirectPdsReadError("PDS_RESPONSE_TOO_LARGE", "The direct PDS response exceeded its byte limit.");
}
// node_modules/emdash/dist/authoritative-records-9YZLjBgt.mjs
var __commonJSMin$1 = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __require = /* @__PURE__ */ createRequire("file:///C:/emdash-registry-verification.js");
function verificationError(code, message, details) {
	return {
		success: false,
		error: {
			code,
			message,
			...details === void 0 ? {} : { details }
		}
	};
}
var SHA2_256_CODE = 18;
var SHA2_256_LENGTH = 32;
var BASE32_ALPHABET$1 = "abcdefghijklmnopqrstuvwxyz234567";
/** Derive the required artifact checksum from a raw sha2-256 blob CID. */
function multihashFromBlobCid(value) {
	if (!value.startsWith("b")) return verificationError("BLOB_REF_INVALID", "The blob reference CID is malformed.");
	const bytes = decodeBase32(value.slice(1));
	if (bytes === null || bytes.length !== 36 || bytes[0] !== 1 || bytes[1] !== 85) return verificationError("BLOB_REF_INVALID", "Blob references must use a CIDv1 raw sha2-256 CID.");
	const checksum = `b${encodeBase32(bytes.slice(2))}`;
	if (!decodeMultihash(checksum).success) return verificationError("BLOB_REF_INVALID", "Blob references must use a CIDv1 raw sha2-256 CID.");
	return {
		success: true,
		value: checksum
	};
}
/** Decodes a lowercase base32 multibase-encoded multihash. */
function decodeMultihash(value) {
	if (!value.startsWith("b")) return verificationError("INVALID_MULTIHASH", "Checksums must be lowercase base32 multibase-encoded multihashes.");
	const bytes = decodeBase32(value.slice(1));
	if (bytes === null) return verificationError("INVALID_MULTIHASH", "The multibase checksum is malformed.");
	const code = readVarint(bytes, 0);
	if (code === null) return verificationError("INVALID_MULTIHASH", "The multihash algorithm code is malformed.");
	const length = readVarint(bytes, code.nextOffset);
	if (length === null || length.value !== bytes.length - length.nextOffset) return verificationError("INVALID_MULTIHASH", "The multihash digest length is malformed.");
	if (code.value !== SHA2_256_CODE) return verificationError("UNSUPPORTED_MULTIHASH", "The multihash algorithm is not supported.");
	if (length.value !== SHA2_256_LENGTH) return verificationError("INVALID_MULTIHASH", "The sha2-256 digest must be 32 bytes.");
	return {
		success: true,
		value: {
			algorithm: "sha2-256",
			digest: bytes.slice(length.nextOffset)
		}
	};
}
async function verifyMultihash(bytes, expected) {
	const decoded = decodeMultihash(expected);
	if (!decoded.success) return decoded;
	const actual = await computeDigest(bytes, decoded.value.algorithm);
	if (!actual.success) return actual;
	if (!compareDigestBytes(actual.value, decoded.value.digest)) return verificationError("CHECKSUM_MISMATCH", "The resource bytes do not match the expected checksum.");
	return {
		success: true,
		value: true
	};
}
/**
* Compare public checksum digest bytes without early exit. Digests are public
* integrity metadata, so a portable byte loop is preferable to a Node-only
* timing primitive while still avoiding an ordinary equality short circuit.
*/
function compareDigestBytes(left, right) {
	let difference = left.length ^ right.length;
	const maximumLength = Math.max(left.length, right.length);
	for (let index = 0; index < maximumLength; index += 1) difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
	return difference === 0;
}
async function computeDigest(bytes, algorithm) {
	if (algorithm !== "sha2-256") return verificationError("UNSUPPORTED_MULTIHASH", "The multihash algorithm is not supported.");
	try {
		return {
			success: true,
			value: new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(bytes)))
		};
	} catch {
		return verificationError("UNSUPPORTED_MULTIHASH", "The sha2-256 algorithm is unavailable.");
	}
}
function readVarint(bytes, offset) {
	let value = 0;
	let shift = 0;
	for (let index = offset; index < bytes.length && index < offset + 5; index += 1) {
		const byte = bytes[index];
		if (byte === void 0) return null;
		value |= (byte & 127) << shift;
		if ((byte & 128) === 0) return {
			value,
			nextOffset: index + 1
		};
		shift += 7;
	}
	return null;
}
function encodeBase32(bytes) {
	let result = "";
	let buffer = 0;
	let bits = 0;
	for (const byte of bytes) {
		buffer = buffer << 8 | byte;
		bits += 8;
		while (bits >= 5) {
			result += BASE32_ALPHABET$1[buffer >>> bits - 5 & 31] ?? "";
			bits -= 5;
		}
	}
	if (bits > 0) result += BASE32_ALPHABET$1[buffer << 5 - bits & 31] ?? "";
	return result;
}
function decodeBase32(value) {
	if (value.length === 0) return null;
	let buffer = 0;
	let bits = 0;
	const output = [];
	for (const character of value) {
		const digit = BASE32_ALPHABET$1.indexOf(character);
		if (digit === -1) return null;
		buffer = buffer << 5 | digit;
		bits += 5;
		if (bits >= 8) {
			output.push(buffer >>> bits - 8 & 255);
			bits -= 8;
		}
	}
	if (bits > 0 && (buffer & (1 << bits) - 1) !== 0) return null;
	return new Uint8Array(output);
}
var UNSUPPORTED_AUTH_MESSAGE = "This release requires an authentication method the client does not support.";
function unsupportedAuthDetails(auth) {
	if (!isRecord$3(auth) || typeof auth.hint_url !== "string" || auth.hint_url.length > 2048) return;
	try {
		const url = new URL(auth.hint_url);
		if (url.protocol !== "https:" || url.username || url.password) return void 0;
		return { hintUrl: url.href };
	} catch {
		return;
	}
}
function isRecord$3(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
var DIGITS = /^\d+$/;
var IPV4_LITERAL = /^\d{1,3}(?:\.\d{1,3}){3}$/;
var IPV4_PART = /^\d{1,3}$/;
var IPV6_PART = /^[0-9a-f]{1,4}$/i;
var TRAILING_DOT = /\.+$/;
var DEFAULT_FETCH_LIMITS = {
	headerTimeoutMs: 1e4,
	totalTimeoutMs: 3e4,
	maxBytes: 26214400,
	maxRedirects: 3
};
async function fetchVerifiedResource(value, options) {
	const limits = {
		headerTimeoutMs: options.headerTimeoutMs ?? DEFAULT_FETCH_LIMITS.headerTimeoutMs,
		totalTimeoutMs: options.totalTimeoutMs ?? DEFAULT_FETCH_LIMITS.totalTimeoutMs,
		maxBytes: options.maxBytes ?? DEFAULT_FETCH_LIMITS.maxBytes,
		maxRedirects: options.maxRedirects ?? DEFAULT_FETCH_LIMITS.maxRedirects
	};
	if (!areValidLimits(limits)) return verificationError("INVALID_URL", "Fetch limits must be positive integers.");
	const startedAt = Date.now();
	let currentUrl = parseAndValidateUrl(value, void 0, options.allowHttpLocalhost === true);
	if (!currentUrl.success) return currentUrl;
	for (let redirects = 0;; redirects += 1) {
		const remaining = limits.totalTimeoutMs - (Date.now() - startedAt);
		if (remaining <= 0) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		const host = isAllowedLoopback(currentUrl.value, options.allowHttpLocalhost === true) ? {
			success: true,
			value: true
		} : await validateHost(currentUrl.value, options.resolveHostname, remaining);
		if (!host.success) return host;
		const remainingAfterResolution = limits.totalTimeoutMs - (Date.now() - startedAt);
		if (remainingAfterResolution <= 0) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		const response = await fetchResponse(options.fetch, currentUrl.value, Math.min(remainingAfterResolution, limits.headerTimeoutMs));
		if (!response.success) return response;
		if (isRedirect(response.value.status)) {
			if (redirects >= limits.maxRedirects) return verificationError("REDIRECT_LIMIT_EXCEEDED", "The resource exceeded the redirect limit.");
			const location = response.value.headers.get("location");
			if (location === null) return verificationError("REDIRECT_LOCATION_MISSING", "The redirect response has no location header.");
			currentUrl = parseAndValidateUrl(location, currentUrl.value, options.allowHttpLocalhost === true);
			if (!currentUrl.success) return currentUrl;
			continue;
		}
		if (!response.value.ok && !options.allowedStatuses?.includes(response.value.status)) return verificationError("RESOURCE_STATUS_ERROR", `The resource returned HTTP ${response.value.status}.`);
		const contentLength = response.value.headers.get("content-length");
		if (contentLength !== null && (!DIGITS.test(contentLength) || Number(contentLength) > limits.maxBytes)) return verificationError("RESOURCE_SIZE_EXCEEDED", "The resource exceeds the byte limit.");
		const bytes = await readResponse(response.value, limits.maxBytes, startedAt, limits.totalTimeoutMs);
		if (!bytes.success) return bytes;
		return {
			success: true,
			value: {
				bytes: bytes.value,
				url: currentUrl.value,
				status: response.value.status,
				headers: response.value.headers
			}
		};
	}
}
function parseAndValidateUrl(value, base, allowHttpLocalhost = false) {
	let url;
	try {
		url = new URL(value, base);
	} catch {
		return verificationError("INVALID_URL", "The resource URL is invalid.");
	}
	if (url.protocol !== "https:" && !isAllowedLoopback(url, allowHttpLocalhost) || url.username !== "" || url.password !== "") return verificationError("INVALID_URL", "Resource URLs must use HTTPS and cannot include credentials.");
	if (!isAllowedLoopback(url, allowHttpLocalhost) && (isIpLiteral(url.hostname) || isLocalHostname(url.hostname))) return verificationError("HOST_REJECTED", "The resource host is not permitted.");
	return {
		success: true,
		value: url
	};
}
function isAllowedLoopback(url, enabled) {
	if (!enabled || url.protocol !== "http:" && url.protocol !== "https:") return false;
	const hostname = url.hostname.toLowerCase().replace(TRAILING_DOT, "");
	return hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
}
async function validateHost(url, resolver, timeoutMs) {
	try {
		const addresses = await withTimeout(Promise.resolve().then(() => resolver(url.hostname)), timeoutMs);
		if (addresses.length === 0 || addresses.some(isForbiddenAddress)) return verificationError("HOST_REJECTED", "The resource host resolved to a forbidden address.");
		return {
			success: true,
			value: true
		};
	} catch (error) {
		if (isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		return verificationError("HOST_REJECTED", "The resource host could not be validated.");
	}
}
async function fetchResponse(fetchImplementation, url, timeoutMs) {
	const controller = new AbortController();
	try {
		return {
			success: true,
			value: await withTimeout(Promise.resolve().then(() => fetchImplementation(url, {
				method: "GET",
				redirect: "manual",
				signal: controller.signal
			})), timeoutMs, () => controller.abort())
		};
	} catch (error) {
		if (controller.signal.aborted || isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource response headers timed out.");
		return verificationError("FETCH_FAILED", "The resource request failed.");
	}
}
async function readResponse(response, maximumBytes, startedAt, totalTimeoutMs) {
	if (response.body === null) return {
		success: true,
		value: /* @__PURE__ */ new Uint8Array()
	};
	const reader = response.body.getReader();
	const chunks = [];
	let length = 0;
	try {
		for (;;) {
			const remaining = totalTimeoutMs - (Date.now() - startedAt);
			if (remaining <= 0) {
				await reader.cancel();
				return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
			}
			const chunk = await readWithTimeout(reader, remaining);
			if (!chunk.success) {
				await reader.cancel();
				return chunk;
			}
			if (chunk.value.done) break;
			const value = chunk.value.value;
			length += value.length;
			if (length > maximumBytes) {
				await reader.cancel();
				return verificationError("RESOURCE_SIZE_EXCEEDED", "The resource exceeds the byte limit.");
			}
			chunks.push(value);
		}
	} catch {
		return verificationError("FETCH_FAILED", "The resource response could not be read.");
	} finally {
		reader.releaseLock();
	}
	const output = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		output.set(chunk, offset);
		offset += chunk.length;
	}
	return {
		success: true,
		value: output
	};
}
async function readWithTimeout(reader, timeoutMs) {
	try {
		return {
			success: true,
			value: await withTimeout(Promise.resolve().then(() => reader.read()), timeoutMs)
		};
	} catch (error) {
		if (isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		return verificationError("FETCH_FAILED", "The resource response could not be read.");
	}
}
/**
* Every operation has both fulfillment and rejection handlers, so an operation
* that loses the timeout race cannot later become an unhandled rejection.
*/
function withTimeout(operation, timeoutMs, onTimeout) {
	return new Promise((resolve, reject) => {
		let settled = false;
		const timeout = setTimeout(() => {
			if (settled) return;
			settled = true;
			onTimeout?.();
			reject(new DOMException("Timed out", "AbortError"));
		}, timeoutMs);
		operation.then((value) => {
			if (settled) return void 0;
			settled = true;
			clearTimeout(timeout);
			resolve(value);
		}, (error) => {
			if (settled) return void 0;
			settled = true;
			clearTimeout(timeout);
			reject(error);
		});
	});
}
function areValidLimits(limits) {
	return Object.values(limits).every((value) => Number.isSafeInteger(value) && value > 0);
}
function isRedirect(status) {
	return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}
function isAbortError(error) {
	return error instanceof DOMException && error.name === "AbortError";
}
function isIpLiteral(hostname) {
	return IPV4_LITERAL.test(hostname) || hostname.includes(":");
}
function isLocalHostname(hostname) {
	const normalized = hostname.toLowerCase();
	return normalized === "localhost" || normalized.endsWith(".localhost") || normalized.endsWith(".local") || normalized.endsWith(".internal");
}
function isForbiddenAddress(address) {
	const ipv4 = parseIpv4(address);
	if (ipv4 !== null) {
		const [a, b] = ipv4;
		return a === 0 || a === 10 || a === 127 || a === 100 && b >= 64 && b <= 127 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && (b === 0 || b === 168) || a === 198 && (b === 18 || b === 19) || a >= 224;
	}
	const ipv6 = parseIpv6(address);
	if (ipv6 === null) return true;
	const first = ipv6[0];
	const isUnspecified = ipv6.every((part) => part === 0);
	const isLoopback = ipv6.slice(0, 7).every((part) => part === 0) && ipv6[7] === 1;
	const isPrivate = (first & 65024) === 64512;
	const isLinkLocal = (first & 65472) === 65152;
	const isMulticast = (first & 65280) === 65280;
	if (ipv6.slice(0, 5).every((part) => part === 0) && ipv6[5] === 65535) return isForbiddenAddress(`${ipv6[6] >>> 8}.${ipv6[6] & 255}.${ipv6[7] >>> 8}.${ipv6[7] & 255}`);
	return isUnspecified || isLoopback || isPrivate || isLinkLocal || isMulticast;
}
function parseIpv4(value) {
	const parts = value.split(".");
	if (parts.length !== 4) return null;
	const numbers = parts.map((part) => IPV4_PART.test(part) ? Number(part) : NaN);
	if (numbers.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return null;
	return [
		numbers[0],
		numbers[1],
		numbers[2],
		numbers[3]
	];
}
function parseIpv6(value) {
	if (value.includes(":::") || value.split("::").length > 2) return null;
	const [before = "", after = ""] = value.split("::");
	const head = before === "" ? [] : before.split(":");
	const tail = after === "" ? [] : after.split(":");
	const parts = [...head, ...tail];
	if (parts.some((part) => !IPV6_PART.test(part)) || parts.length > 8) return null;
	if (!value.includes("::") && parts.length !== 8) return null;
	const zeroes = value.includes("::") ? 8 - parts.length : 0;
	return [
		...head,
		...Array.from({ length: zeroes }).fill("0"),
		...tail
	].map((part) => Number.parseInt(part, 16));
}
new TextDecoder("utf-8", {
	fatal: true,
	ignoreBOM: false
});
var require_envelope = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Signature = exports.Envelope = void 0;
	exports.Envelope = {
		fromJSON(object) {
			return {
				payload: isSet(object.payload) ? Buffer.from(bytesFromBase64(object.payload)) : Buffer.alloc(0),
				payloadType: isSet(object.payloadType) ? globalThis.String(object.payloadType) : "",
				signatures: globalThis.Array.isArray(object?.signatures) ? object.signatures.map((e) => exports.Signature.fromJSON(e)) : []
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.payload.length !== 0) obj.payload = base64FromBytes(message.payload);
			if (message.payloadType !== "") obj.payloadType = message.payloadType;
			if (message.signatures?.length) obj.signatures = message.signatures.map((e) => exports.Signature.toJSON(e));
			return obj;
		}
	};
	exports.Signature = {
		fromJSON(object) {
			return {
				sig: isSet(object.sig) ? Buffer.from(bytesFromBase64(object.sig)) : Buffer.alloc(0),
				keyid: isSet(object.keyid) ? globalThis.String(object.keyid) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.sig.length !== 0) obj.sig = base64FromBytes(message.sig);
			if (message.keyid !== "") obj.keyid = message.keyid;
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_timestamp$2 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Timestamp = void 0;
	exports.Timestamp = {
		fromJSON(object) {
			return {
				seconds: isSet(object.seconds) ? globalThis.String(object.seconds) : "0",
				nanos: isSet(object.nanos) ? globalThis.Number(object.nanos) : 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.seconds !== "0") obj.seconds = message.seconds;
			if (message.nanos !== 0) obj.nanos = Math.round(message.nanos);
			return obj;
		}
	};
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_sigstore_common = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.TimeRange = exports.X509CertificateChain = exports.SubjectAlternativeName = exports.X509Certificate = exports.DistinguishedName = exports.ObjectIdentifierValuePair = exports.ObjectIdentifier = exports.PublicKeyIdentifier = exports.PublicKey = exports.RFC3161SignedTimestamp = exports.LogId = exports.MessageSignature = exports.HashOutput = exports.SubjectAlternativeNameType = exports.PublicKeyDetails = exports.HashAlgorithm = void 0;
	exports.hashAlgorithmFromJSON = hashAlgorithmFromJSON;
	exports.hashAlgorithmToJSON = hashAlgorithmToJSON;
	exports.publicKeyDetailsFromJSON = publicKeyDetailsFromJSON;
	exports.publicKeyDetailsToJSON = publicKeyDetailsToJSON;
	exports.subjectAlternativeNameTypeFromJSON = subjectAlternativeNameTypeFromJSON;
	exports.subjectAlternativeNameTypeToJSON = subjectAlternativeNameTypeToJSON;
	const timestamp_1 = require_timestamp$2();
	/**
	* Only a subset of the secure hash standard algorithms are supported.
	* See <https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf> for more
	* details.
	* UNSPECIFIED SHOULD not be used, primary reason for inclusion is to force
	* any proto JSON serialization to emit the used hash algorithm, as default
	* option is to *omit* the default value of an enum (which is the first
	* value, represented by '0'.
	*/
	var HashAlgorithm;
	(function(HashAlgorithm) {
		HashAlgorithm[HashAlgorithm["HASH_ALGORITHM_UNSPECIFIED"] = 0] = "HASH_ALGORITHM_UNSPECIFIED";
		HashAlgorithm[HashAlgorithm["SHA2_256"] = 1] = "SHA2_256";
		HashAlgorithm[HashAlgorithm["SHA2_384"] = 2] = "SHA2_384";
		HashAlgorithm[HashAlgorithm["SHA2_512"] = 3] = "SHA2_512";
		/**
		* SHA3_256 - Used for LMS
		*
		* @deprecated
		*/
		HashAlgorithm[HashAlgorithm["SHA3_256"] = 4] = "SHA3_256";
		/**
		* SHA3_384 - Used for LMS
		*
		* @deprecated
		*/
		HashAlgorithm[HashAlgorithm["SHA3_384"] = 5] = "SHA3_384";
	})(HashAlgorithm || (exports.HashAlgorithm = HashAlgorithm = {}));
	function hashAlgorithmFromJSON(object) {
		switch (object) {
			case 0:
			case "HASH_ALGORITHM_UNSPECIFIED": return HashAlgorithm.HASH_ALGORITHM_UNSPECIFIED;
			case 1:
			case "SHA2_256": return HashAlgorithm.SHA2_256;
			case 2:
			case "SHA2_384": return HashAlgorithm.SHA2_384;
			case 3:
			case "SHA2_512": return HashAlgorithm.SHA2_512;
			case 4:
			case "SHA3_256": return HashAlgorithm.SHA3_256;
			case 5:
			case "SHA3_384": return HashAlgorithm.SHA3_384;
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum HashAlgorithm");
		}
	}
	function hashAlgorithmToJSON(object) {
		switch (object) {
			case HashAlgorithm.HASH_ALGORITHM_UNSPECIFIED: return "HASH_ALGORITHM_UNSPECIFIED";
			case HashAlgorithm.SHA2_256: return "SHA2_256";
			case HashAlgorithm.SHA2_384: return "SHA2_384";
			case HashAlgorithm.SHA2_512: return "SHA2_512";
			case HashAlgorithm.SHA3_256: return "SHA3_256";
			case HashAlgorithm.SHA3_384: return "SHA3_384";
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum HashAlgorithm");
		}
	}
	/**
	* Details of a specific public key, capturing the the key encoding method,
	* and signature algorithm.
	*
	* PublicKeyDetails captures the public key/hash algorithm combinations
	* recommended in the Sigstore ecosystem.
	*
	* This is modelled as a linear set as we want to provide a small number of
	* opinionated options instead of allowing every possible permutation.
	*
	* Any changes to this enum MUST be reflected in the algorithm registry.
	*
	* See: <https://github.com/sigstore/architecture-docs/blob/main/algorithm-registry.md>
	*
	* To avoid the possibility of contradicting formats such as PKCS1 with
	* ED25519 the valid permutations are listed as a linear set instead of a
	* cartesian set (i.e one combined variable instead of two, one for encoding
	* and one for the signature algorithm).
	*/
	var PublicKeyDetails;
	(function(PublicKeyDetails) {
		PublicKeyDetails[PublicKeyDetails["PUBLIC_KEY_DETAILS_UNSPECIFIED"] = 0] = "PUBLIC_KEY_DETAILS_UNSPECIFIED";
		/**
		* PKCS1_RSA_PKCS1V5 - RSA
		*
		* @deprecated
		*/
		PublicKeyDetails[PublicKeyDetails["PKCS1_RSA_PKCS1V5"] = 1] = "PKCS1_RSA_PKCS1V5";
		/**
		* PKCS1_RSA_PSS - See RFC8017
		*
		* @deprecated
		*/
		PublicKeyDetails[PublicKeyDetails["PKCS1_RSA_PSS"] = 2] = "PKCS1_RSA_PSS";
		/** @deprecated */
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PKCS1V5"] = 3] = "PKIX_RSA_PKCS1V5";
		/** @deprecated */
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PSS"] = 4] = "PKIX_RSA_PSS";
		/** PKIX_RSA_PKCS1V15_2048_SHA256 - RSA public key in PKIX format, PKCS#1v1.5 signature */
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PKCS1V15_2048_SHA256"] = 9] = "PKIX_RSA_PKCS1V15_2048_SHA256";
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PKCS1V15_3072_SHA256"] = 10] = "PKIX_RSA_PKCS1V15_3072_SHA256";
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PKCS1V15_4096_SHA256"] = 11] = "PKIX_RSA_PKCS1V15_4096_SHA256";
		/** PKIX_RSA_PSS_2048_SHA256 - RSA public key in PKIX format, RSASSA-PSS signature */
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PSS_2048_SHA256"] = 16] = "PKIX_RSA_PSS_2048_SHA256";
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PSS_3072_SHA256"] = 17] = "PKIX_RSA_PSS_3072_SHA256";
		PublicKeyDetails[PublicKeyDetails["PKIX_RSA_PSS_4096_SHA256"] = 18] = "PKIX_RSA_PSS_4096_SHA256";
		/**
		* PKIX_ECDSA_P256_HMAC_SHA_256 - ECDSA
		*
		* @deprecated
		*/
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P256_HMAC_SHA_256"] = 6] = "PKIX_ECDSA_P256_HMAC_SHA_256";
		/** PKIX_ECDSA_P256_SHA_256 - See NIST FIPS 186-4 */
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P256_SHA_256"] = 5] = "PKIX_ECDSA_P256_SHA_256";
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P384_SHA_384"] = 12] = "PKIX_ECDSA_P384_SHA_384";
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P521_SHA_512"] = 13] = "PKIX_ECDSA_P521_SHA_512";
		/** PKIX_ED25519 - Ed 25519 */
		PublicKeyDetails[PublicKeyDetails["PKIX_ED25519"] = 7] = "PKIX_ED25519";
		PublicKeyDetails[PublicKeyDetails["PKIX_ED25519_PH"] = 8] = "PKIX_ED25519_PH";
		/**
		* PKIX_ECDSA_P384_SHA_256 - These algorithms are deprecated and should not be used, but they
		* were/are being used by most Sigstore clients implementations.
		*
		* @deprecated
		*/
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P384_SHA_256"] = 19] = "PKIX_ECDSA_P384_SHA_256";
		/** @deprecated */
		PublicKeyDetails[PublicKeyDetails["PKIX_ECDSA_P521_SHA_256"] = 20] = "PKIX_ECDSA_P521_SHA_256";
		/**
		* LMS_SHA256 - LMS and LM-OTS
		*
		* These algorithms are deprecated and should not be used.
		* There are no plans to support SLH-DSA at this time.
		*
		* USER WARNING: LMS and LM-OTS are both stateful signature schemes.
		* Using them correctly requires discretion and careful consideration
		* to ensure that individual secret keys are not used more than once.
		* In addition, LM-OTS is a single-use scheme, meaning that it
		* MUST NOT be used for more than one signature per LM-OTS key.
		* If you cannot maintain these invariants, you MUST NOT use these
		* schemes.
		*
		* @deprecated
		*/
		PublicKeyDetails[PublicKeyDetails["LMS_SHA256"] = 14] = "LMS_SHA256";
		/** @deprecated */
		PublicKeyDetails[PublicKeyDetails["LMOTS_SHA256"] = 15] = "LMOTS_SHA256";
		/**
		* ML_DSA_44 - ML-DSA
		*
		* These ML_DSA_44, ML_DSA_65 and ML-DSA_87 algorithms are the pure variants
		* that take data to sign rather than the prehash variants (HashML-DSA), which
		* take digests. While considered quantum-resistant, their usage
		* involves tradeoffs in that signatures and keys are much larger, and
		* this makes deployments more costly.
		*
		* USER WARNING: ML_DSA_44, ML_DSA_65 and ML_DSA_87 are experimental algorithms.
		* In the future they MAY be used by private Sigstore deployments, but
		* they are not yet fully functional. This warning will be removed when
		* these algorithms are widely supported by Sigstore clients and servers,
		* but care should still be taken for production environments.
		*
		* See NIST FIPS 204, RFC 9881 for algorithm identifiers
		*/
		PublicKeyDetails[PublicKeyDetails["ML_DSA_44"] = 23] = "ML_DSA_44";
		PublicKeyDetails[PublicKeyDetails["ML_DSA_65"] = 21] = "ML_DSA_65";
		PublicKeyDetails[PublicKeyDetails["ML_DSA_87"] = 22] = "ML_DSA_87";
	})(PublicKeyDetails || (exports.PublicKeyDetails = PublicKeyDetails = {}));
	function publicKeyDetailsFromJSON(object) {
		switch (object) {
			case 0:
			case "PUBLIC_KEY_DETAILS_UNSPECIFIED": return PublicKeyDetails.PUBLIC_KEY_DETAILS_UNSPECIFIED;
			case 1:
			case "PKCS1_RSA_PKCS1V5": return PublicKeyDetails.PKCS1_RSA_PKCS1V5;
			case 2:
			case "PKCS1_RSA_PSS": return PublicKeyDetails.PKCS1_RSA_PSS;
			case 3:
			case "PKIX_RSA_PKCS1V5": return PublicKeyDetails.PKIX_RSA_PKCS1V5;
			case 4:
			case "PKIX_RSA_PSS": return PublicKeyDetails.PKIX_RSA_PSS;
			case 9:
			case "PKIX_RSA_PKCS1V15_2048_SHA256": return PublicKeyDetails.PKIX_RSA_PKCS1V15_2048_SHA256;
			case 10:
			case "PKIX_RSA_PKCS1V15_3072_SHA256": return PublicKeyDetails.PKIX_RSA_PKCS1V15_3072_SHA256;
			case 11:
			case "PKIX_RSA_PKCS1V15_4096_SHA256": return PublicKeyDetails.PKIX_RSA_PKCS1V15_4096_SHA256;
			case 16:
			case "PKIX_RSA_PSS_2048_SHA256": return PublicKeyDetails.PKIX_RSA_PSS_2048_SHA256;
			case 17:
			case "PKIX_RSA_PSS_3072_SHA256": return PublicKeyDetails.PKIX_RSA_PSS_3072_SHA256;
			case 18:
			case "PKIX_RSA_PSS_4096_SHA256": return PublicKeyDetails.PKIX_RSA_PSS_4096_SHA256;
			case 6:
			case "PKIX_ECDSA_P256_HMAC_SHA_256": return PublicKeyDetails.PKIX_ECDSA_P256_HMAC_SHA_256;
			case 5:
			case "PKIX_ECDSA_P256_SHA_256": return PublicKeyDetails.PKIX_ECDSA_P256_SHA_256;
			case 12:
			case "PKIX_ECDSA_P384_SHA_384": return PublicKeyDetails.PKIX_ECDSA_P384_SHA_384;
			case 13:
			case "PKIX_ECDSA_P521_SHA_512": return PublicKeyDetails.PKIX_ECDSA_P521_SHA_512;
			case 7:
			case "PKIX_ED25519": return PublicKeyDetails.PKIX_ED25519;
			case 8:
			case "PKIX_ED25519_PH": return PublicKeyDetails.PKIX_ED25519_PH;
			case 19:
			case "PKIX_ECDSA_P384_SHA_256": return PublicKeyDetails.PKIX_ECDSA_P384_SHA_256;
			case 20:
			case "PKIX_ECDSA_P521_SHA_256": return PublicKeyDetails.PKIX_ECDSA_P521_SHA_256;
			case 14:
			case "LMS_SHA256": return PublicKeyDetails.LMS_SHA256;
			case 15:
			case "LMOTS_SHA256": return PublicKeyDetails.LMOTS_SHA256;
			case 23:
			case "ML_DSA_44": return PublicKeyDetails.ML_DSA_44;
			case 21:
			case "ML_DSA_65": return PublicKeyDetails.ML_DSA_65;
			case 22:
			case "ML_DSA_87": return PublicKeyDetails.ML_DSA_87;
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum PublicKeyDetails");
		}
	}
	function publicKeyDetailsToJSON(object) {
		switch (object) {
			case PublicKeyDetails.PUBLIC_KEY_DETAILS_UNSPECIFIED: return "PUBLIC_KEY_DETAILS_UNSPECIFIED";
			case PublicKeyDetails.PKCS1_RSA_PKCS1V5: return "PKCS1_RSA_PKCS1V5";
			case PublicKeyDetails.PKCS1_RSA_PSS: return "PKCS1_RSA_PSS";
			case PublicKeyDetails.PKIX_RSA_PKCS1V5: return "PKIX_RSA_PKCS1V5";
			case PublicKeyDetails.PKIX_RSA_PSS: return "PKIX_RSA_PSS";
			case PublicKeyDetails.PKIX_RSA_PKCS1V15_2048_SHA256: return "PKIX_RSA_PKCS1V15_2048_SHA256";
			case PublicKeyDetails.PKIX_RSA_PKCS1V15_3072_SHA256: return "PKIX_RSA_PKCS1V15_3072_SHA256";
			case PublicKeyDetails.PKIX_RSA_PKCS1V15_4096_SHA256: return "PKIX_RSA_PKCS1V15_4096_SHA256";
			case PublicKeyDetails.PKIX_RSA_PSS_2048_SHA256: return "PKIX_RSA_PSS_2048_SHA256";
			case PublicKeyDetails.PKIX_RSA_PSS_3072_SHA256: return "PKIX_RSA_PSS_3072_SHA256";
			case PublicKeyDetails.PKIX_RSA_PSS_4096_SHA256: return "PKIX_RSA_PSS_4096_SHA256";
			case PublicKeyDetails.PKIX_ECDSA_P256_HMAC_SHA_256: return "PKIX_ECDSA_P256_HMAC_SHA_256";
			case PublicKeyDetails.PKIX_ECDSA_P256_SHA_256: return "PKIX_ECDSA_P256_SHA_256";
			case PublicKeyDetails.PKIX_ECDSA_P384_SHA_384: return "PKIX_ECDSA_P384_SHA_384";
			case PublicKeyDetails.PKIX_ECDSA_P521_SHA_512: return "PKIX_ECDSA_P521_SHA_512";
			case PublicKeyDetails.PKIX_ED25519: return "PKIX_ED25519";
			case PublicKeyDetails.PKIX_ED25519_PH: return "PKIX_ED25519_PH";
			case PublicKeyDetails.PKIX_ECDSA_P384_SHA_256: return "PKIX_ECDSA_P384_SHA_256";
			case PublicKeyDetails.PKIX_ECDSA_P521_SHA_256: return "PKIX_ECDSA_P521_SHA_256";
			case PublicKeyDetails.LMS_SHA256: return "LMS_SHA256";
			case PublicKeyDetails.LMOTS_SHA256: return "LMOTS_SHA256";
			case PublicKeyDetails.ML_DSA_44: return "ML_DSA_44";
			case PublicKeyDetails.ML_DSA_65: return "ML_DSA_65";
			case PublicKeyDetails.ML_DSA_87: return "ML_DSA_87";
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum PublicKeyDetails");
		}
	}
	var SubjectAlternativeNameType;
	(function(SubjectAlternativeNameType) {
		SubjectAlternativeNameType[SubjectAlternativeNameType["SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED"] = 0] = "SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED";
		SubjectAlternativeNameType[SubjectAlternativeNameType["EMAIL"] = 1] = "EMAIL";
		SubjectAlternativeNameType[SubjectAlternativeNameType["URI"] = 2] = "URI";
		/**
		* OTHER_NAME - OID 1.3.6.1.4.1.57264.1.7
		* See https://github.com/sigstore/fulcio/blob/main/docs/oid-info.md#1361415726417--othername-san
		* for more details.
		*/
		SubjectAlternativeNameType[SubjectAlternativeNameType["OTHER_NAME"] = 3] = "OTHER_NAME";
	})(SubjectAlternativeNameType || (exports.SubjectAlternativeNameType = SubjectAlternativeNameType = {}));
	function subjectAlternativeNameTypeFromJSON(object) {
		switch (object) {
			case 0:
			case "SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED": return SubjectAlternativeNameType.SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED;
			case 1:
			case "EMAIL": return SubjectAlternativeNameType.EMAIL;
			case 2:
			case "URI": return SubjectAlternativeNameType.URI;
			case 3:
			case "OTHER_NAME": return SubjectAlternativeNameType.OTHER_NAME;
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum SubjectAlternativeNameType");
		}
	}
	function subjectAlternativeNameTypeToJSON(object) {
		switch (object) {
			case SubjectAlternativeNameType.SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED: return "SUBJECT_ALTERNATIVE_NAME_TYPE_UNSPECIFIED";
			case SubjectAlternativeNameType.EMAIL: return "EMAIL";
			case SubjectAlternativeNameType.URI: return "URI";
			case SubjectAlternativeNameType.OTHER_NAME: return "OTHER_NAME";
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum SubjectAlternativeNameType");
		}
	}
	exports.HashOutput = {
		fromJSON(object) {
			return {
				algorithm: isSet(object.algorithm) ? hashAlgorithmFromJSON(object.algorithm) : 0,
				digest: isSet(object.digest) ? Buffer.from(bytesFromBase64(object.digest)) : Buffer.alloc(0)
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.algorithm !== 0) obj.algorithm = hashAlgorithmToJSON(message.algorithm);
			if (message.digest.length !== 0) obj.digest = base64FromBytes(message.digest);
			return obj;
		}
	};
	exports.MessageSignature = {
		fromJSON(object) {
			return {
				messageDigest: isSet(object.messageDigest) ? exports.HashOutput.fromJSON(object.messageDigest) : void 0,
				signature: isSet(object.signature) ? Buffer.from(bytesFromBase64(object.signature)) : Buffer.alloc(0)
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.messageDigest !== void 0) obj.messageDigest = exports.HashOutput.toJSON(message.messageDigest);
			if (message.signature.length !== 0) obj.signature = base64FromBytes(message.signature);
			return obj;
		}
	};
	exports.LogId = {
		fromJSON(object) {
			return { keyId: isSet(object.keyId) ? Buffer.from(bytesFromBase64(object.keyId)) : Buffer.alloc(0) };
		},
		toJSON(message) {
			const obj = {};
			if (message.keyId.length !== 0) obj.keyId = base64FromBytes(message.keyId);
			return obj;
		}
	};
	exports.RFC3161SignedTimestamp = {
		fromJSON(object) {
			return { signedTimestamp: isSet(object.signedTimestamp) ? Buffer.from(bytesFromBase64(object.signedTimestamp)) : Buffer.alloc(0) };
		},
		toJSON(message) {
			const obj = {};
			if (message.signedTimestamp.length !== 0) obj.signedTimestamp = base64FromBytes(message.signedTimestamp);
			return obj;
		}
	};
	exports.PublicKey = {
		fromJSON(object) {
			return {
				rawBytes: isSet(object.rawBytes) ? Buffer.from(bytesFromBase64(object.rawBytes)) : void 0,
				keyDetails: isSet(object.keyDetails) ? publicKeyDetailsFromJSON(object.keyDetails) : 0,
				validFor: isSet(object.validFor) ? exports.TimeRange.fromJSON(object.validFor) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.rawBytes !== void 0) obj.rawBytes = base64FromBytes(message.rawBytes);
			if (message.keyDetails !== 0) obj.keyDetails = publicKeyDetailsToJSON(message.keyDetails);
			if (message.validFor !== void 0) obj.validFor = exports.TimeRange.toJSON(message.validFor);
			return obj;
		}
	};
	exports.PublicKeyIdentifier = {
		fromJSON(object) {
			return { hint: isSet(object.hint) ? globalThis.String(object.hint) : "" };
		},
		toJSON(message) {
			const obj = {};
			if (message.hint !== "") obj.hint = message.hint;
			return obj;
		}
	};
	exports.ObjectIdentifier = {
		fromJSON(object) {
			return { id: globalThis.Array.isArray(object?.id) ? object.id.map((e) => globalThis.Number(e)) : [] };
		},
		toJSON(message) {
			const obj = {};
			if (message.id?.length) obj.id = message.id.map((e) => Math.round(e));
			return obj;
		}
	};
	exports.ObjectIdentifierValuePair = {
		fromJSON(object) {
			return {
				oid: isSet(object.oid) ? exports.ObjectIdentifier.fromJSON(object.oid) : void 0,
				value: isSet(object.value) ? Buffer.from(bytesFromBase64(object.value)) : Buffer.alloc(0)
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.oid !== void 0) obj.oid = exports.ObjectIdentifier.toJSON(message.oid);
			if (message.value.length !== 0) obj.value = base64FromBytes(message.value);
			return obj;
		}
	};
	exports.DistinguishedName = {
		fromJSON(object) {
			return {
				organization: isSet(object.organization) ? globalThis.String(object.organization) : "",
				commonName: isSet(object.commonName) ? globalThis.String(object.commonName) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.organization !== "") obj.organization = message.organization;
			if (message.commonName !== "") obj.commonName = message.commonName;
			return obj;
		}
	};
	exports.X509Certificate = {
		fromJSON(object) {
			return { rawBytes: isSet(object.rawBytes) ? Buffer.from(bytesFromBase64(object.rawBytes)) : Buffer.alloc(0) };
		},
		toJSON(message) {
			const obj = {};
			if (message.rawBytes.length !== 0) obj.rawBytes = base64FromBytes(message.rawBytes);
			return obj;
		}
	};
	exports.SubjectAlternativeName = {
		fromJSON(object) {
			return {
				type: isSet(object.type) ? subjectAlternativeNameTypeFromJSON(object.type) : 0,
				identity: isSet(object.regexp) ? {
					$case: "regexp",
					regexp: globalThis.String(object.regexp)
				} : isSet(object.value) ? {
					$case: "value",
					value: globalThis.String(object.value)
				} : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.type !== 0) obj.type = subjectAlternativeNameTypeToJSON(message.type);
			if (message.identity?.$case === "regexp") obj.regexp = message.identity.regexp;
			else if (message.identity?.$case === "value") obj.value = message.identity.value;
			return obj;
		}
	};
	exports.X509CertificateChain = {
		fromJSON(object) {
			return { certificates: globalThis.Array.isArray(object?.certificates) ? object.certificates.map((e) => exports.X509Certificate.fromJSON(e)) : [] };
		},
		toJSON(message) {
			const obj = {};
			if (message.certificates?.length) obj.certificates = message.certificates.map((e) => exports.X509Certificate.toJSON(e));
			return obj;
		}
	};
	exports.TimeRange = {
		fromJSON(object) {
			return {
				start: isSet(object.start) ? fromJsonTimestamp(object.start) : void 0,
				end: isSet(object.end) ? fromJsonTimestamp(object.end) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.start !== void 0) obj.start = message.start.toISOString();
			if (message.end !== void 0) obj.end = message.end.toISOString();
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function fromTimestamp(t) {
		let millis = (globalThis.Number(t.seconds) || 0) * 1e3;
		millis += (t.nanos || 0) / 1e6;
		return new globalThis.Date(millis);
	}
	function fromJsonTimestamp(o) {
		if (o instanceof globalThis.Date) return o;
		else if (typeof o === "string") return new globalThis.Date(o);
		else return fromTimestamp(timestamp_1.Timestamp.fromJSON(o));
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_sigstore_rekor = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.TransparencyLogEntry = exports.InclusionPromise = exports.InclusionProof = exports.Checkpoint = exports.KindVersion = void 0;
	const sigstore_common_1 = require_sigstore_common();
	exports.KindVersion = {
		fromJSON(object) {
			return {
				kind: isSet(object.kind) ? globalThis.String(object.kind) : "",
				version: isSet(object.version) ? globalThis.String(object.version) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.kind !== "") obj.kind = message.kind;
			if (message.version !== "") obj.version = message.version;
			return obj;
		}
	};
	exports.Checkpoint = {
		fromJSON(object) {
			return { envelope: isSet(object.envelope) ? globalThis.String(object.envelope) : "" };
		},
		toJSON(message) {
			const obj = {};
			if (message.envelope !== "") obj.envelope = message.envelope;
			return obj;
		}
	};
	exports.InclusionProof = {
		fromJSON(object) {
			return {
				logIndex: isSet(object.logIndex) ? globalThis.String(object.logIndex) : "0",
				rootHash: isSet(object.rootHash) ? Buffer.from(bytesFromBase64(object.rootHash)) : Buffer.alloc(0),
				treeSize: isSet(object.treeSize) ? globalThis.String(object.treeSize) : "0",
				hashes: globalThis.Array.isArray(object?.hashes) ? object.hashes.map((e) => Buffer.from(bytesFromBase64(e))) : [],
				checkpoint: isSet(object.checkpoint) ? exports.Checkpoint.fromJSON(object.checkpoint) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.logIndex !== "0") obj.logIndex = message.logIndex;
			if (message.rootHash.length !== 0) obj.rootHash = base64FromBytes(message.rootHash);
			if (message.treeSize !== "0") obj.treeSize = message.treeSize;
			if (message.hashes?.length) obj.hashes = message.hashes.map((e) => base64FromBytes(e));
			if (message.checkpoint !== void 0) obj.checkpoint = exports.Checkpoint.toJSON(message.checkpoint);
			return obj;
		}
	};
	exports.InclusionPromise = {
		fromJSON(object) {
			return { signedEntryTimestamp: isSet(object.signedEntryTimestamp) ? Buffer.from(bytesFromBase64(object.signedEntryTimestamp)) : Buffer.alloc(0) };
		},
		toJSON(message) {
			const obj = {};
			if (message.signedEntryTimestamp.length !== 0) obj.signedEntryTimestamp = base64FromBytes(message.signedEntryTimestamp);
			return obj;
		}
	};
	exports.TransparencyLogEntry = {
		fromJSON(object) {
			return {
				logIndex: isSet(object.logIndex) ? globalThis.String(object.logIndex) : "0",
				logId: isSet(object.logId) ? sigstore_common_1.LogId.fromJSON(object.logId) : void 0,
				kindVersion: isSet(object.kindVersion) ? exports.KindVersion.fromJSON(object.kindVersion) : void 0,
				integratedTime: isSet(object.integratedTime) ? globalThis.String(object.integratedTime) : "0",
				inclusionPromise: isSet(object.inclusionPromise) ? exports.InclusionPromise.fromJSON(object.inclusionPromise) : void 0,
				inclusionProof: isSet(object.inclusionProof) ? exports.InclusionProof.fromJSON(object.inclusionProof) : void 0,
				canonicalizedBody: isSet(object.canonicalizedBody) ? Buffer.from(bytesFromBase64(object.canonicalizedBody)) : Buffer.alloc(0)
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.logIndex !== "0") obj.logIndex = message.logIndex;
			if (message.logId !== void 0) obj.logId = sigstore_common_1.LogId.toJSON(message.logId);
			if (message.kindVersion !== void 0) obj.kindVersion = exports.KindVersion.toJSON(message.kindVersion);
			if (message.integratedTime !== "0") obj.integratedTime = message.integratedTime;
			if (message.inclusionPromise !== void 0) obj.inclusionPromise = exports.InclusionPromise.toJSON(message.inclusionPromise);
			if (message.inclusionProof !== void 0) obj.inclusionProof = exports.InclusionProof.toJSON(message.inclusionProof);
			if (message.canonicalizedBody.length !== 0) obj.canonicalizedBody = base64FromBytes(message.canonicalizedBody);
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_sigstore_bundle = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Bundle = exports.VerificationMaterial = exports.TimestampVerificationData = void 0;
	const envelope_1 = require_envelope();
	const sigstore_common_1 = require_sigstore_common();
	const sigstore_rekor_1 = require_sigstore_rekor();
	exports.TimestampVerificationData = {
		fromJSON(object) {
			return { rfc3161Timestamps: globalThis.Array.isArray(object?.rfc3161Timestamps) ? object.rfc3161Timestamps.map((e) => sigstore_common_1.RFC3161SignedTimestamp.fromJSON(e)) : [] };
		},
		toJSON(message) {
			const obj = {};
			if (message.rfc3161Timestamps?.length) obj.rfc3161Timestamps = message.rfc3161Timestamps.map((e) => sigstore_common_1.RFC3161SignedTimestamp.toJSON(e));
			return obj;
		}
	};
	exports.VerificationMaterial = {
		fromJSON(object) {
			return {
				content: isSet(object.publicKey) ? {
					$case: "publicKey",
					publicKey: sigstore_common_1.PublicKeyIdentifier.fromJSON(object.publicKey)
				} : isSet(object.x509CertificateChain) ? {
					$case: "x509CertificateChain",
					x509CertificateChain: sigstore_common_1.X509CertificateChain.fromJSON(object.x509CertificateChain)
				} : isSet(object.certificate) ? {
					$case: "certificate",
					certificate: sigstore_common_1.X509Certificate.fromJSON(object.certificate)
				} : void 0,
				tlogEntries: globalThis.Array.isArray(object?.tlogEntries) ? object.tlogEntries.map((e) => sigstore_rekor_1.TransparencyLogEntry.fromJSON(e)) : [],
				timestampVerificationData: isSet(object.timestampVerificationData) ? exports.TimestampVerificationData.fromJSON(object.timestampVerificationData) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.content?.$case === "publicKey") obj.publicKey = sigstore_common_1.PublicKeyIdentifier.toJSON(message.content.publicKey);
			else if (message.content?.$case === "x509CertificateChain") obj.x509CertificateChain = sigstore_common_1.X509CertificateChain.toJSON(message.content.x509CertificateChain);
			else if (message.content?.$case === "certificate") obj.certificate = sigstore_common_1.X509Certificate.toJSON(message.content.certificate);
			if (message.tlogEntries?.length) obj.tlogEntries = message.tlogEntries.map((e) => sigstore_rekor_1.TransparencyLogEntry.toJSON(e));
			if (message.timestampVerificationData !== void 0) obj.timestampVerificationData = exports.TimestampVerificationData.toJSON(message.timestampVerificationData);
			return obj;
		}
	};
	exports.Bundle = {
		fromJSON(object) {
			return {
				mediaType: isSet(object.mediaType) ? globalThis.String(object.mediaType) : "",
				verificationMaterial: isSet(object.verificationMaterial) ? exports.VerificationMaterial.fromJSON(object.verificationMaterial) : void 0,
				content: isSet(object.messageSignature) ? {
					$case: "messageSignature",
					messageSignature: sigstore_common_1.MessageSignature.fromJSON(object.messageSignature)
				} : isSet(object.dsseEnvelope) ? {
					$case: "dsseEnvelope",
					dsseEnvelope: envelope_1.Envelope.fromJSON(object.dsseEnvelope)
				} : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.mediaType !== "") obj.mediaType = message.mediaType;
			if (message.verificationMaterial !== void 0) obj.verificationMaterial = exports.VerificationMaterial.toJSON(message.verificationMaterial);
			if (message.content?.$case === "messageSignature") obj.messageSignature = sigstore_common_1.MessageSignature.toJSON(message.content.messageSignature);
			else if (message.content?.$case === "dsseEnvelope") obj.dsseEnvelope = envelope_1.Envelope.toJSON(message.content.dsseEnvelope);
			return obj;
		}
	};
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_sigstore_trustroot = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ClientTrustConfig = exports.ServiceConfiguration = exports.Service = exports.SigningConfig = exports.TrustedRoot = exports.CertificateAuthority = exports.TransparencyLogInstance = exports.ServiceSelector = void 0;
	exports.serviceSelectorFromJSON = serviceSelectorFromJSON;
	exports.serviceSelectorToJSON = serviceSelectorToJSON;
	const sigstore_common_1 = require_sigstore_common();
	/**
	* ServiceSelector specifies how a client SHOULD select a set of
	* Services to connect to. A client SHOULD throw an error if
	* the value is SERVICE_SELECTOR_UNDEFINED.
	*/
	var ServiceSelector;
	(function(ServiceSelector) {
		ServiceSelector[ServiceSelector["SERVICE_SELECTOR_UNDEFINED"] = 0] = "SERVICE_SELECTOR_UNDEFINED";
		/**
		* ALL - Clients SHOULD select all Services based on supported API version
		* and validity window.
		*/
		ServiceSelector[ServiceSelector["ALL"] = 1] = "ALL";
		/**
		* ANY - Clients SHOULD select one Service based on supported API version
		* and validity window. It is up to the client implementation to
		* decide how to select the Service, e.g. random or round-robin.
		*/
		ServiceSelector[ServiceSelector["ANY"] = 2] = "ANY";
		/**
		* EXACT - Clients SHOULD select a specific number of Services based on
		* supported API version and validity window, using the provided
		* `count`. It is up to the client implementation to decide how to
		* select the Service, e.g. random or round-robin.
		*/
		ServiceSelector[ServiceSelector["EXACT"] = 3] = "EXACT";
	})(ServiceSelector || (exports.ServiceSelector = ServiceSelector = {}));
	function serviceSelectorFromJSON(object) {
		switch (object) {
			case 0:
			case "SERVICE_SELECTOR_UNDEFINED": return ServiceSelector.SERVICE_SELECTOR_UNDEFINED;
			case 1:
			case "ALL": return ServiceSelector.ALL;
			case 2:
			case "ANY": return ServiceSelector.ANY;
			case 3:
			case "EXACT": return ServiceSelector.EXACT;
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum ServiceSelector");
		}
	}
	function serviceSelectorToJSON(object) {
		switch (object) {
			case ServiceSelector.SERVICE_SELECTOR_UNDEFINED: return "SERVICE_SELECTOR_UNDEFINED";
			case ServiceSelector.ALL: return "ALL";
			case ServiceSelector.ANY: return "ANY";
			case ServiceSelector.EXACT: return "EXACT";
			default: throw new globalThis.Error("Unrecognized enum value " + object + " for enum ServiceSelector");
		}
	}
	exports.TransparencyLogInstance = {
		fromJSON(object) {
			return {
				baseUrl: isSet(object.baseUrl) ? globalThis.String(object.baseUrl) : "",
				hashAlgorithm: isSet(object.hashAlgorithm) ? (0, sigstore_common_1.hashAlgorithmFromJSON)(object.hashAlgorithm) : 0,
				publicKey: isSet(object.publicKey) ? sigstore_common_1.PublicKey.fromJSON(object.publicKey) : void 0,
				logId: isSet(object.logId) ? sigstore_common_1.LogId.fromJSON(object.logId) : void 0,
				checkpointKeyId: isSet(object.checkpointKeyId) ? sigstore_common_1.LogId.fromJSON(object.checkpointKeyId) : void 0,
				operator: isSet(object.operator) ? globalThis.String(object.operator) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.baseUrl !== "") obj.baseUrl = message.baseUrl;
			if (message.hashAlgorithm !== 0) obj.hashAlgorithm = (0, sigstore_common_1.hashAlgorithmToJSON)(message.hashAlgorithm);
			if (message.publicKey !== void 0) obj.publicKey = sigstore_common_1.PublicKey.toJSON(message.publicKey);
			if (message.logId !== void 0) obj.logId = sigstore_common_1.LogId.toJSON(message.logId);
			if (message.checkpointKeyId !== void 0) obj.checkpointKeyId = sigstore_common_1.LogId.toJSON(message.checkpointKeyId);
			if (message.operator !== "") obj.operator = message.operator;
			return obj;
		}
	};
	exports.CertificateAuthority = {
		fromJSON(object) {
			return {
				subject: isSet(object.subject) ? sigstore_common_1.DistinguishedName.fromJSON(object.subject) : void 0,
				uri: isSet(object.uri) ? globalThis.String(object.uri) : "",
				certChain: isSet(object.certChain) ? sigstore_common_1.X509CertificateChain.fromJSON(object.certChain) : void 0,
				validFor: isSet(object.validFor) ? sigstore_common_1.TimeRange.fromJSON(object.validFor) : void 0,
				operator: isSet(object.operator) ? globalThis.String(object.operator) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.subject !== void 0) obj.subject = sigstore_common_1.DistinguishedName.toJSON(message.subject);
			if (message.uri !== "") obj.uri = message.uri;
			if (message.certChain !== void 0) obj.certChain = sigstore_common_1.X509CertificateChain.toJSON(message.certChain);
			if (message.validFor !== void 0) obj.validFor = sigstore_common_1.TimeRange.toJSON(message.validFor);
			if (message.operator !== "") obj.operator = message.operator;
			return obj;
		}
	};
	exports.TrustedRoot = {
		fromJSON(object) {
			return {
				mediaType: isSet(object.mediaType) ? globalThis.String(object.mediaType) : "",
				tlogs: globalThis.Array.isArray(object?.tlogs) ? object.tlogs.map((e) => exports.TransparencyLogInstance.fromJSON(e)) : [],
				certificateAuthorities: globalThis.Array.isArray(object?.certificateAuthorities) ? object.certificateAuthorities.map((e) => exports.CertificateAuthority.fromJSON(e)) : [],
				ctlogs: globalThis.Array.isArray(object?.ctlogs) ? object.ctlogs.map((e) => exports.TransparencyLogInstance.fromJSON(e)) : [],
				timestampAuthorities: globalThis.Array.isArray(object?.timestampAuthorities) ? object.timestampAuthorities.map((e) => exports.CertificateAuthority.fromJSON(e)) : []
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.mediaType !== "") obj.mediaType = message.mediaType;
			if (message.tlogs?.length) obj.tlogs = message.tlogs.map((e) => exports.TransparencyLogInstance.toJSON(e));
			if (message.certificateAuthorities?.length) obj.certificateAuthorities = message.certificateAuthorities.map((e) => exports.CertificateAuthority.toJSON(e));
			if (message.ctlogs?.length) obj.ctlogs = message.ctlogs.map((e) => exports.TransparencyLogInstance.toJSON(e));
			if (message.timestampAuthorities?.length) obj.timestampAuthorities = message.timestampAuthorities.map((e) => exports.CertificateAuthority.toJSON(e));
			return obj;
		}
	};
	exports.SigningConfig = {
		fromJSON(object) {
			return {
				mediaType: isSet(object.mediaType) ? globalThis.String(object.mediaType) : "",
				caUrls: globalThis.Array.isArray(object?.caUrls) ? object.caUrls.map((e) => exports.Service.fromJSON(e)) : [],
				oidcUrls: globalThis.Array.isArray(object?.oidcUrls) ? object.oidcUrls.map((e) => exports.Service.fromJSON(e)) : [],
				rekorTlogUrls: globalThis.Array.isArray(object?.rekorTlogUrls) ? object.rekorTlogUrls.map((e) => exports.Service.fromJSON(e)) : [],
				rekorTlogConfig: isSet(object.rekorTlogConfig) ? exports.ServiceConfiguration.fromJSON(object.rekorTlogConfig) : void 0,
				tsaUrls: globalThis.Array.isArray(object?.tsaUrls) ? object.tsaUrls.map((e) => exports.Service.fromJSON(e)) : [],
				tsaConfig: isSet(object.tsaConfig) ? exports.ServiceConfiguration.fromJSON(object.tsaConfig) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.mediaType !== "") obj.mediaType = message.mediaType;
			if (message.caUrls?.length) obj.caUrls = message.caUrls.map((e) => exports.Service.toJSON(e));
			if (message.oidcUrls?.length) obj.oidcUrls = message.oidcUrls.map((e) => exports.Service.toJSON(e));
			if (message.rekorTlogUrls?.length) obj.rekorTlogUrls = message.rekorTlogUrls.map((e) => exports.Service.toJSON(e));
			if (message.rekorTlogConfig !== void 0) obj.rekorTlogConfig = exports.ServiceConfiguration.toJSON(message.rekorTlogConfig);
			if (message.tsaUrls?.length) obj.tsaUrls = message.tsaUrls.map((e) => exports.Service.toJSON(e));
			if (message.tsaConfig !== void 0) obj.tsaConfig = exports.ServiceConfiguration.toJSON(message.tsaConfig);
			return obj;
		}
	};
	exports.Service = {
		fromJSON(object) {
			return {
				url: isSet(object.url) ? globalThis.String(object.url) : "",
				majorApiVersion: isSet(object.majorApiVersion) ? globalThis.Number(object.majorApiVersion) : 0,
				validFor: isSet(object.validFor) ? sigstore_common_1.TimeRange.fromJSON(object.validFor) : void 0,
				operator: isSet(object.operator) ? globalThis.String(object.operator) : ""
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.url !== "") obj.url = message.url;
			if (message.majorApiVersion !== 0) obj.majorApiVersion = Math.round(message.majorApiVersion);
			if (message.validFor !== void 0) obj.validFor = sigstore_common_1.TimeRange.toJSON(message.validFor);
			if (message.operator !== "") obj.operator = message.operator;
			return obj;
		}
	};
	exports.ServiceConfiguration = {
		fromJSON(object) {
			return {
				selector: isSet(object.selector) ? serviceSelectorFromJSON(object.selector) : 0,
				count: isSet(object.count) ? globalThis.Number(object.count) : 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.selector !== 0) obj.selector = serviceSelectorToJSON(message.selector);
			if (message.count !== 0) obj.count = Math.round(message.count);
			return obj;
		}
	};
	exports.ClientTrustConfig = {
		fromJSON(object) {
			return {
				mediaType: isSet(object.mediaType) ? globalThis.String(object.mediaType) : "",
				trustedRoot: isSet(object.trustedRoot) ? exports.TrustedRoot.fromJSON(object.trustedRoot) : void 0,
				signingConfig: isSet(object.signingConfig) ? exports.SigningConfig.fromJSON(object.signingConfig) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.mediaType !== "") obj.mediaType = message.mediaType;
			if (message.trustedRoot !== void 0) obj.trustedRoot = exports.TrustedRoot.toJSON(message.trustedRoot);
			if (message.signingConfig !== void 0) obj.signingConfig = exports.SigningConfig.toJSON(message.signingConfig);
			return obj;
		}
	};
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_sigstore_verification = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Input = exports.Artifact = exports.ArtifactVerificationOptions_ObserverTimestampOptions = exports.ArtifactVerificationOptions_TlogIntegratedTimestampOptions = exports.ArtifactVerificationOptions_TimestampAuthorityOptions = exports.ArtifactVerificationOptions_CtlogOptions = exports.ArtifactVerificationOptions_TlogOptions = exports.ArtifactVerificationOptions = exports.PublicKeyIdentities = exports.CertificateIdentities = exports.CertificateIdentity = void 0;
	const sigstore_bundle_1 = require_sigstore_bundle();
	const sigstore_common_1 = require_sigstore_common();
	const sigstore_trustroot_1 = require_sigstore_trustroot();
	exports.CertificateIdentity = {
		fromJSON(object) {
			return {
				issuer: isSet(object.issuer) ? globalThis.String(object.issuer) : "",
				san: isSet(object.san) ? sigstore_common_1.SubjectAlternativeName.fromJSON(object.san) : void 0,
				oids: globalThis.Array.isArray(object?.oids) ? object.oids.map((e) => sigstore_common_1.ObjectIdentifierValuePair.fromJSON(e)) : []
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.issuer !== "") obj.issuer = message.issuer;
			if (message.san !== void 0) obj.san = sigstore_common_1.SubjectAlternativeName.toJSON(message.san);
			if (message.oids?.length) obj.oids = message.oids.map((e) => sigstore_common_1.ObjectIdentifierValuePair.toJSON(e));
			return obj;
		}
	};
	exports.CertificateIdentities = {
		fromJSON(object) {
			return { identities: globalThis.Array.isArray(object?.identities) ? object.identities.map((e) => exports.CertificateIdentity.fromJSON(e)) : [] };
		},
		toJSON(message) {
			const obj = {};
			if (message.identities?.length) obj.identities = message.identities.map((e) => exports.CertificateIdentity.toJSON(e));
			return obj;
		}
	};
	exports.PublicKeyIdentities = {
		fromJSON(object) {
			return { publicKeys: globalThis.Array.isArray(object?.publicKeys) ? object.publicKeys.map((e) => sigstore_common_1.PublicKey.fromJSON(e)) : [] };
		},
		toJSON(message) {
			const obj = {};
			if (message.publicKeys?.length) obj.publicKeys = message.publicKeys.map((e) => sigstore_common_1.PublicKey.toJSON(e));
			return obj;
		}
	};
	exports.ArtifactVerificationOptions = {
		fromJSON(object) {
			return {
				signers: isSet(object.certificateIdentities) ? {
					$case: "certificateIdentities",
					certificateIdentities: exports.CertificateIdentities.fromJSON(object.certificateIdentities)
				} : isSet(object.publicKeys) ? {
					$case: "publicKeys",
					publicKeys: exports.PublicKeyIdentities.fromJSON(object.publicKeys)
				} : void 0,
				tlogOptions: isSet(object.tlogOptions) ? exports.ArtifactVerificationOptions_TlogOptions.fromJSON(object.tlogOptions) : void 0,
				ctlogOptions: isSet(object.ctlogOptions) ? exports.ArtifactVerificationOptions_CtlogOptions.fromJSON(object.ctlogOptions) : void 0,
				tsaOptions: isSet(object.tsaOptions) ? exports.ArtifactVerificationOptions_TimestampAuthorityOptions.fromJSON(object.tsaOptions) : void 0,
				integratedTsOptions: isSet(object.integratedTsOptions) ? exports.ArtifactVerificationOptions_TlogIntegratedTimestampOptions.fromJSON(object.integratedTsOptions) : void 0,
				observerOptions: isSet(object.observerOptions) ? exports.ArtifactVerificationOptions_ObserverTimestampOptions.fromJSON(object.observerOptions) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.signers?.$case === "certificateIdentities") obj.certificateIdentities = exports.CertificateIdentities.toJSON(message.signers.certificateIdentities);
			else if (message.signers?.$case === "publicKeys") obj.publicKeys = exports.PublicKeyIdentities.toJSON(message.signers.publicKeys);
			if (message.tlogOptions !== void 0) obj.tlogOptions = exports.ArtifactVerificationOptions_TlogOptions.toJSON(message.tlogOptions);
			if (message.ctlogOptions !== void 0) obj.ctlogOptions = exports.ArtifactVerificationOptions_CtlogOptions.toJSON(message.ctlogOptions);
			if (message.tsaOptions !== void 0) obj.tsaOptions = exports.ArtifactVerificationOptions_TimestampAuthorityOptions.toJSON(message.tsaOptions);
			if (message.integratedTsOptions !== void 0) obj.integratedTsOptions = exports.ArtifactVerificationOptions_TlogIntegratedTimestampOptions.toJSON(message.integratedTsOptions);
			if (message.observerOptions !== void 0) obj.observerOptions = exports.ArtifactVerificationOptions_ObserverTimestampOptions.toJSON(message.observerOptions);
			return obj;
		}
	};
	exports.ArtifactVerificationOptions_TlogOptions = {
		fromJSON(object) {
			return {
				threshold: isSet(object.threshold) ? globalThis.Number(object.threshold) : 0,
				performOnlineVerification: isSet(object.performOnlineVerification) ? globalThis.Boolean(object.performOnlineVerification) : false,
				disable: isSet(object.disable) ? globalThis.Boolean(object.disable) : false
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.threshold !== 0) obj.threshold = Math.round(message.threshold);
			if (message.performOnlineVerification !== false) obj.performOnlineVerification = message.performOnlineVerification;
			if (message.disable !== false) obj.disable = message.disable;
			return obj;
		}
	};
	exports.ArtifactVerificationOptions_CtlogOptions = {
		fromJSON(object) {
			return {
				threshold: isSet(object.threshold) ? globalThis.Number(object.threshold) : 0,
				disable: isSet(object.disable) ? globalThis.Boolean(object.disable) : false
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.threshold !== 0) obj.threshold = Math.round(message.threshold);
			if (message.disable !== false) obj.disable = message.disable;
			return obj;
		}
	};
	exports.ArtifactVerificationOptions_TimestampAuthorityOptions = {
		fromJSON(object) {
			return {
				threshold: isSet(object.threshold) ? globalThis.Number(object.threshold) : 0,
				disable: isSet(object.disable) ? globalThis.Boolean(object.disable) : false
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.threshold !== 0) obj.threshold = Math.round(message.threshold);
			if (message.disable !== false) obj.disable = message.disable;
			return obj;
		}
	};
	exports.ArtifactVerificationOptions_TlogIntegratedTimestampOptions = {
		fromJSON(object) {
			return {
				threshold: isSet(object.threshold) ? globalThis.Number(object.threshold) : 0,
				disable: isSet(object.disable) ? globalThis.Boolean(object.disable) : false
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.threshold !== 0) obj.threshold = Math.round(message.threshold);
			if (message.disable !== false) obj.disable = message.disable;
			return obj;
		}
	};
	exports.ArtifactVerificationOptions_ObserverTimestampOptions = {
		fromJSON(object) {
			return {
				threshold: isSet(object.threshold) ? globalThis.Number(object.threshold) : 0,
				disable: isSet(object.disable) ? globalThis.Boolean(object.disable) : false
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.threshold !== 0) obj.threshold = Math.round(message.threshold);
			if (message.disable !== false) obj.disable = message.disable;
			return obj;
		}
	};
	exports.Artifact = {
		fromJSON(object) {
			return { data: isSet(object.artifactUri) ? {
				$case: "artifactUri",
				artifactUri: globalThis.String(object.artifactUri)
			} : isSet(object.artifact) ? {
				$case: "artifact",
				artifact: Buffer.from(bytesFromBase64(object.artifact))
			} : isSet(object.artifactDigest) ? {
				$case: "artifactDigest",
				artifactDigest: sigstore_common_1.HashOutput.fromJSON(object.artifactDigest)
			} : void 0 };
		},
		toJSON(message) {
			const obj = {};
			if (message.data?.$case === "artifactUri") obj.artifactUri = message.data.artifactUri;
			else if (message.data?.$case === "artifact") obj.artifact = base64FromBytes(message.data.artifact);
			else if (message.data?.$case === "artifactDigest") obj.artifactDigest = sigstore_common_1.HashOutput.toJSON(message.data.artifactDigest);
			return obj;
		}
	};
	exports.Input = {
		fromJSON(object) {
			return {
				artifactTrustRoot: isSet(object.artifactTrustRoot) ? sigstore_trustroot_1.TrustedRoot.fromJSON(object.artifactTrustRoot) : void 0,
				artifactVerificationOptions: isSet(object.artifactVerificationOptions) ? exports.ArtifactVerificationOptions.fromJSON(object.artifactVerificationOptions) : void 0,
				bundle: isSet(object.bundle) ? sigstore_bundle_1.Bundle.fromJSON(object.bundle) : void 0,
				artifact: isSet(object.artifact) ? exports.Artifact.fromJSON(object.artifact) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.artifactTrustRoot !== void 0) obj.artifactTrustRoot = sigstore_trustroot_1.TrustedRoot.toJSON(message.artifactTrustRoot);
			if (message.artifactVerificationOptions !== void 0) obj.artifactVerificationOptions = exports.ArtifactVerificationOptions.toJSON(message.artifactVerificationOptions);
			if (message.bundle !== void 0) obj.bundle = sigstore_bundle_1.Bundle.toJSON(message.bundle);
			if (message.artifact !== void 0) obj.artifact = exports.Artifact.toJSON(message.artifact);
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_dist$3 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __exportStar = exports && exports.__exportStar || function(m, exports$2) {
		for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$2, p)) __createBinding(exports$2, m, p);
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	__exportStar(require_envelope(), exports);
	__exportStar(require_sigstore_bundle(), exports);
	__exportStar(require_sigstore_common(), exports);
	__exportStar(require_sigstore_rekor(), exports);
	__exportStar(require_sigstore_trustroot(), exports);
	__exportStar(require_sigstore_verification(), exports);
}));
var require_bundle$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.BUNDLE_V03_MEDIA_TYPE = exports.BUNDLE_V03_LEGACY_MEDIA_TYPE = exports.BUNDLE_V02_MEDIA_TYPE = exports.BUNDLE_V01_MEDIA_TYPE = void 0;
	exports.isBundleWithCertificateChain = isBundleWithCertificateChain;
	exports.isBundleWithPublicKey = isBundleWithPublicKey;
	exports.isBundleWithMessageSignature = isBundleWithMessageSignature;
	exports.isBundleWithDsseEnvelope = isBundleWithDsseEnvelope;
	exports.BUNDLE_V01_MEDIA_TYPE = "application/vnd.dev.sigstore.bundle+json;version=0.1";
	exports.BUNDLE_V02_MEDIA_TYPE = "application/vnd.dev.sigstore.bundle+json;version=0.2";
	exports.BUNDLE_V03_LEGACY_MEDIA_TYPE = "application/vnd.dev.sigstore.bundle+json;version=0.3";
	exports.BUNDLE_V03_MEDIA_TYPE = "application/vnd.dev.sigstore.bundle.v0.3+json";
	function isBundleWithCertificateChain(b) {
		return b.verificationMaterial.content.$case === "x509CertificateChain";
	}
	function isBundleWithPublicKey(b) {
		return b.verificationMaterial.content.$case === "publicKey";
	}
	function isBundleWithMessageSignature(b) {
		return b.content.$case === "messageSignature";
	}
	function isBundleWithDsseEnvelope(b) {
		return b.content.$case === "dsseEnvelope";
	}
}));
var require_build = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.toMessageSignatureBundle = toMessageSignatureBundle;
	exports.toDSSEBundle = toDSSEBundle;
	const protobuf_specs_1 = require_dist$3();
	const bundle_1 = require_bundle$1();
	function toMessageSignatureBundle(options) {
		return {
			mediaType: options.certificateChain ? bundle_1.BUNDLE_V02_MEDIA_TYPE : bundle_1.BUNDLE_V03_MEDIA_TYPE,
			content: {
				$case: "messageSignature",
				messageSignature: {
					messageDigest: {
						algorithm: protobuf_specs_1.HashAlgorithm.SHA2_256,
						digest: options.digest
					},
					signature: options.signature
				}
			},
			verificationMaterial: toVerificationMaterial(options)
		};
	}
	function toDSSEBundle(options) {
		return {
			mediaType: options.certificateChain ? bundle_1.BUNDLE_V02_MEDIA_TYPE : bundle_1.BUNDLE_V03_MEDIA_TYPE,
			content: {
				$case: "dsseEnvelope",
				dsseEnvelope: toEnvelope(options)
			},
			verificationMaterial: toVerificationMaterial(options)
		};
	}
	function toEnvelope(options) {
		return {
			payloadType: options.artifactType,
			payload: options.artifact,
			signatures: [toSignature(options)]
		};
	}
	function toSignature(options) {
		return {
			keyid: options.keyHint || "",
			sig: options.signature
		};
	}
	function toVerificationMaterial(options) {
		return {
			content: toKeyContent(options),
			tlogEntries: [],
			timestampVerificationData: { rfc3161Timestamps: [] }
		};
	}
	function toKeyContent(options) {
		if (options.certificate) if (options.certificateChain) return {
			$case: "x509CertificateChain",
			x509CertificateChain: { certificates: [{ rawBytes: options.certificate }] }
		};
		else return {
			$case: "certificate",
			certificate: { rawBytes: options.certificate }
		};
		else return {
			$case: "publicKey",
			publicKey: { hint: options.keyHint || "" }
		};
	}
}));
var require_error$3 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ValidationError = void 0;
	var ValidationError = class extends Error {
		fields;
		constructor(message, fields) {
			super(message);
			this.fields = fields;
		}
	};
	exports.ValidationError = ValidationError;
}));
var require_validate = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.assertBundle = assertBundle;
	exports.assertBundleV01 = assertBundleV01;
	exports.isBundleV01 = isBundleV01;
	exports.assertBundleV02 = assertBundleV02;
	exports.assertBundleLatest = assertBundleLatest;
	const error_1 = require_error$3();
	function assertBundle(b) {
		const invalidValues = validateBundleBase(b);
		if (invalidValues.length > 0) throw new error_1.ValidationError("invalid bundle", invalidValues);
	}
	function assertBundleV01(b) {
		const invalidValues = [];
		invalidValues.push(...validateBundleBase(b));
		invalidValues.push(...validateInclusionPromise(b));
		if (invalidValues.length > 0) throw new error_1.ValidationError("invalid v0.1 bundle", invalidValues);
	}
	function isBundleV01(b) {
		try {
			assertBundleV01(b);
			return true;
		} catch (e) {
			return false;
		}
	}
	function assertBundleV02(b) {
		const invalidValues = [];
		invalidValues.push(...validateBundleBase(b));
		invalidValues.push(...validateInclusionProof(b));
		if (invalidValues.length > 0) throw new error_1.ValidationError("invalid v0.2 bundle", invalidValues);
	}
	function assertBundleLatest(b) {
		const invalidValues = [];
		invalidValues.push(...validateBundleBase(b));
		invalidValues.push(...validateInclusionProof(b));
		invalidValues.push(...validateNoCertificateChain(b));
		if (invalidValues.length > 0) throw new error_1.ValidationError("invalid bundle", invalidValues);
	}
	function validateBundleBase(b) {
		const invalidValues = [];
		if (b.mediaType === void 0 || !b.mediaType.match(/^application\/vnd\.dev\.sigstore\.bundle\+json;version=\d\.\d/) && !b.mediaType.match(/^application\/vnd\.dev\.sigstore\.bundle\.v\d\.\d\+json/)) invalidValues.push("mediaType");
		if (b.content === void 0) invalidValues.push("content");
		else switch (b.content.$case) {
			case "messageSignature":
				if (b.content.messageSignature.messageDigest === void 0) invalidValues.push("content.messageSignature.messageDigest");
				else if (b.content.messageSignature.messageDigest.digest.length === 0) invalidValues.push("content.messageSignature.messageDigest.digest");
				if (b.content.messageSignature.signature.length === 0) invalidValues.push("content.messageSignature.signature");
				break;
			case "dsseEnvelope":
				if (b.content.dsseEnvelope.payload.length === 0) invalidValues.push("content.dsseEnvelope.payload");
				if (b.content.dsseEnvelope.signatures.length !== 1) invalidValues.push("content.dsseEnvelope.signatures");
				else if (b.content.dsseEnvelope.signatures[0].sig.length === 0) invalidValues.push("content.dsseEnvelope.signatures[0].sig");
		}
		if (b.verificationMaterial === void 0) invalidValues.push("verificationMaterial");
		else {
			if (b.verificationMaterial.content === void 0) invalidValues.push("verificationMaterial.content");
			else switch (b.verificationMaterial.content.$case) {
				case "x509CertificateChain":
					if (b.verificationMaterial.content.x509CertificateChain.certificates.length === 0) invalidValues.push("verificationMaterial.content.x509CertificateChain.certificates");
					b.verificationMaterial.content.x509CertificateChain.certificates.forEach((cert, i) => {
						if (cert.rawBytes.length === 0) invalidValues.push(`verificationMaterial.content.x509CertificateChain.certificates[${i}].rawBytes`);
					});
					break;
				case "certificate": if (b.verificationMaterial.content.certificate.rawBytes.length === 0) invalidValues.push("verificationMaterial.content.certificate.rawBytes");
			}
			if (b.verificationMaterial.tlogEntries === void 0) invalidValues.push("verificationMaterial.tlogEntries");
			else if (b.verificationMaterial.tlogEntries.length > 0) b.verificationMaterial.tlogEntries.forEach((entry, i) => {
				if (entry.logId === void 0) invalidValues.push(`verificationMaterial.tlogEntries[${i}].logId`);
				if (entry.kindVersion === void 0) invalidValues.push(`verificationMaterial.tlogEntries[${i}].kindVersion`);
			});
		}
		return invalidValues;
	}
	function validateInclusionPromise(b) {
		const invalidValues = [];
		if (b.verificationMaterial && b.verificationMaterial.tlogEntries?.length > 0) b.verificationMaterial.tlogEntries.forEach((entry, i) => {
			if (entry.inclusionPromise === void 0) invalidValues.push(`verificationMaterial.tlogEntries[${i}].inclusionPromise`);
		});
		return invalidValues;
	}
	function validateInclusionProof(b) {
		const invalidValues = [];
		if (b.verificationMaterial && b.verificationMaterial.tlogEntries?.length > 0) b.verificationMaterial.tlogEntries.forEach((entry, i) => {
			if (entry.inclusionProof === void 0) invalidValues.push(`verificationMaterial.tlogEntries[${i}].inclusionProof`);
			else if (entry.inclusionProof.checkpoint === void 0) invalidValues.push(`verificationMaterial.tlogEntries[${i}].inclusionProof.checkpoint`);
		});
		return invalidValues;
	}
	function validateNoCertificateChain(b) {
		const invalidValues = [];
		/* istanbul ignore next */
		if (b.verificationMaterial?.content?.$case === "x509CertificateChain") invalidValues.push("verificationMaterial.content.$case");
		return invalidValues;
	}
}));
var require_serialized = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.envelopeToJSON = exports.envelopeFromJSON = exports.bundleToJSON = exports.bundleFromJSON = void 0;
	const protobuf_specs_1 = require_dist$3();
	const bundle_1 = require_bundle$1();
	const validate_1 = require_validate();
	const bundleFromJSON = (obj) => {
		const bundle = protobuf_specs_1.Bundle.fromJSON(obj);
		switch (bundle.mediaType) {
			case bundle_1.BUNDLE_V01_MEDIA_TYPE:
				(0, validate_1.assertBundleV01)(bundle);
				break;
			case bundle_1.BUNDLE_V02_MEDIA_TYPE:
				(0, validate_1.assertBundleV02)(bundle);
				break;
			default: (0, validate_1.assertBundleLatest)(bundle);
		}
		return bundle;
	};
	exports.bundleFromJSON = bundleFromJSON;
	const bundleToJSON = (bundle) => {
		return protobuf_specs_1.Bundle.toJSON(bundle);
	};
	exports.bundleToJSON = bundleToJSON;
	const envelopeFromJSON = (obj) => {
		return protobuf_specs_1.Envelope.fromJSON(obj);
	};
	exports.envelopeFromJSON = envelopeFromJSON;
	const envelopeToJSON = (envelope) => {
		return protobuf_specs_1.Envelope.toJSON(envelope);
	};
	exports.envelopeToJSON = envelopeToJSON;
}));
var require_dist$2 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.isBundleV01 = exports.assertBundleV02 = exports.assertBundleV01 = exports.assertBundleLatest = exports.assertBundle = exports.envelopeToJSON = exports.envelopeFromJSON = exports.bundleToJSON = exports.bundleFromJSON = exports.ValidationError = exports.isBundleWithPublicKey = exports.isBundleWithMessageSignature = exports.isBundleWithDsseEnvelope = exports.isBundleWithCertificateChain = exports.BUNDLE_V03_MEDIA_TYPE = exports.BUNDLE_V03_LEGACY_MEDIA_TYPE = exports.BUNDLE_V02_MEDIA_TYPE = exports.BUNDLE_V01_MEDIA_TYPE = exports.toMessageSignatureBundle = exports.toDSSEBundle = void 0;
	var build_1 = require_build();
	Object.defineProperty(exports, "toDSSEBundle", {
		enumerable: true,
		get: function() {
			return build_1.toDSSEBundle;
		}
	});
	Object.defineProperty(exports, "toMessageSignatureBundle", {
		enumerable: true,
		get: function() {
			return build_1.toMessageSignatureBundle;
		}
	});
	var bundle_1 = require_bundle$1();
	Object.defineProperty(exports, "BUNDLE_V01_MEDIA_TYPE", {
		enumerable: true,
		get: function() {
			return bundle_1.BUNDLE_V01_MEDIA_TYPE;
		}
	});
	Object.defineProperty(exports, "BUNDLE_V02_MEDIA_TYPE", {
		enumerable: true,
		get: function() {
			return bundle_1.BUNDLE_V02_MEDIA_TYPE;
		}
	});
	Object.defineProperty(exports, "BUNDLE_V03_LEGACY_MEDIA_TYPE", {
		enumerable: true,
		get: function() {
			return bundle_1.BUNDLE_V03_LEGACY_MEDIA_TYPE;
		}
	});
	Object.defineProperty(exports, "BUNDLE_V03_MEDIA_TYPE", {
		enumerable: true,
		get: function() {
			return bundle_1.BUNDLE_V03_MEDIA_TYPE;
		}
	});
	Object.defineProperty(exports, "isBundleWithCertificateChain", {
		enumerable: true,
		get: function() {
			return bundle_1.isBundleWithCertificateChain;
		}
	});
	Object.defineProperty(exports, "isBundleWithDsseEnvelope", {
		enumerable: true,
		get: function() {
			return bundle_1.isBundleWithDsseEnvelope;
		}
	});
	Object.defineProperty(exports, "isBundleWithMessageSignature", {
		enumerable: true,
		get: function() {
			return bundle_1.isBundleWithMessageSignature;
		}
	});
	Object.defineProperty(exports, "isBundleWithPublicKey", {
		enumerable: true,
		get: function() {
			return bundle_1.isBundleWithPublicKey;
		}
	});
	var error_1 = require_error$3();
	Object.defineProperty(exports, "ValidationError", {
		enumerable: true,
		get: function() {
			return error_1.ValidationError;
		}
	});
	var serialized_1 = require_serialized();
	Object.defineProperty(exports, "bundleFromJSON", {
		enumerable: true,
		get: function() {
			return serialized_1.bundleFromJSON;
		}
	});
	Object.defineProperty(exports, "bundleToJSON", {
		enumerable: true,
		get: function() {
			return serialized_1.bundleToJSON;
		}
	});
	Object.defineProperty(exports, "envelopeFromJSON", {
		enumerable: true,
		get: function() {
			return serialized_1.envelopeFromJSON;
		}
	});
	Object.defineProperty(exports, "envelopeToJSON", {
		enumerable: true,
		get: function() {
			return serialized_1.envelopeToJSON;
		}
	});
	var validate_1 = require_validate();
	Object.defineProperty(exports, "assertBundle", {
		enumerable: true,
		get: function() {
			return validate_1.assertBundle;
		}
	});
	Object.defineProperty(exports, "assertBundleLatest", {
		enumerable: true,
		get: function() {
			return validate_1.assertBundleLatest;
		}
	});
	Object.defineProperty(exports, "assertBundleV01", {
		enumerable: true,
		get: function() {
			return validate_1.assertBundleV01;
		}
	});
	Object.defineProperty(exports, "assertBundleV02", {
		enumerable: true,
		get: function() {
			return validate_1.assertBundleV02;
		}
	});
	Object.defineProperty(exports, "isBundleV01", {
		enumerable: true,
		get: function() {
			return validate_1.isBundleV01;
		}
	});
}));
var require_stream = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ByteStream = void 0;
	var StreamError = class extends Error {};
	exports.ByteStream = class ByteStream {
		static BLOCK_SIZE = 1024;
		buf;
		view;
		start = 0;
		constructor(buffer) {
			if (buffer) {
				this.buf = buffer;
				this.view = Buffer.from(buffer);
			} else {
				this.buf = Buffer.alloc(0);
				this.view = Buffer.from(this.buf);
			}
		}
		get buffer() {
			return this.view.subarray(0, this.start);
		}
		get length() {
			return this.view.byteLength;
		}
		get position() {
			return this.start;
		}
		seek(position) {
			this.start = position;
		}
		slice(start, len) {
			const end = start + len;
			if (end > this.length) throw new StreamError("request past end of buffer");
			return this.view.subarray(start, end);
		}
		appendChar(char) {
			this.ensureCapacity(1);
			this.view[this.start] = char;
			this.start += 1;
		}
		appendUint16(num) {
			this.ensureCapacity(2);
			const value = new Uint16Array([num]);
			const view = new Uint8Array(value.buffer);
			this.view[this.start] = view[1];
			this.view[this.start + 1] = view[0];
			this.start += 2;
		}
		appendUint24(num) {
			this.ensureCapacity(3);
			const value = new Uint32Array([num]);
			const view = new Uint8Array(value.buffer);
			this.view[this.start] = view[2];
			this.view[this.start + 1] = view[1];
			this.view[this.start + 2] = view[0];
			this.start += 3;
		}
		appendView(view) {
			this.ensureCapacity(view.length);
			this.view.set(view, this.start);
			this.start += view.length;
		}
		getBlock(size) {
			if (size <= 0) return Buffer.alloc(0);
			if (this.start + size > this.view.length) throw new Error("request past end of buffer");
			const result = this.view.subarray(this.start, this.start + size);
			this.start += size;
			return result;
		}
		getUint8() {
			return this.getBlock(1)[0];
		}
		getUint16() {
			const block = this.getBlock(2);
			return block[0] << 8 | block[1];
		}
		ensureCapacity(size) {
			if (this.start + size > this.view.byteLength) {
				const blockSize = ByteStream.BLOCK_SIZE + (size > ByteStream.BLOCK_SIZE ? size : 0);
				this.realloc(this.view.byteLength + blockSize);
			}
		}
		realloc(size) {
			const newArray = Buffer.alloc(size);
			const newView = Buffer.from(newArray);
			newView.set(this.view);
			this.buf = newArray;
			this.view = newView;
		}
	};
}));
var require_error$2 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ASN1TypeError = exports.ASN1ParseError = void 0;
	var ASN1ParseError = class extends Error {};
	exports.ASN1ParseError = ASN1ParseError;
	var ASN1TypeError = class extends Error {};
	exports.ASN1TypeError = ASN1TypeError;
}));
var require_length = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.decodeLength = decodeLength;
	exports.encodeLength = encodeLength;
	const error_1 = require_error$2();
	function decodeLength(stream) {
		const buf = stream.getUint8();
		if ((buf & 128) === 0) return buf;
		const byteCount = buf & 127;
		if (byteCount > 6) throw new error_1.ASN1ParseError("length exceeds 6 byte limit");
		let len = 0;
		for (let i = 0; i < byteCount; i++) {
			const byte = stream.getUint8();
			if (i === 0 && byte === 0) throw new error_1.ASN1ParseError("non-minimal length encoding");
			len = len * 256 + byte;
		}
		if (len === 0) throw new error_1.ASN1ParseError("indefinite length encoding not supported");
		if (len < 128) throw new error_1.ASN1ParseError("non-minimal length encoding");
		return len;
	}
	function encodeLength(len) {
		if (len < 128) return Buffer.from([len]);
		let val = BigInt(len);
		const bytes = [];
		while (val > 0n) {
			bytes.unshift(Number(val & 255n));
			val = val >> 8n;
		}
		return Buffer.from([128 | bytes.length, ...bytes]);
	}
}));
var require_parse$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.parseInteger = parseInteger;
	exports.parseStringASCII = parseStringASCII;
	exports.parseTime = parseTime;
	exports.parseOID = parseOID;
	exports.parseBoolean = parseBoolean;
	exports.parseBitString = parseBitString;
	const error_1 = require_error$2();
	const RE_TIME_SHORT_YEAR = /^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\.\d{3})?Z$/;
	const RE_TIME_LONG_YEAR = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\.\d{3})?Z$/;
	function parseInteger(buf) {
		let pos = 0;
		const end = buf.length;
		let val = buf[pos];
		const neg = val > 127;
		const pad = neg ? 255 : 0;
		while (val == pad && ++pos < end) val = buf[pos];
		if (end - pos === 0) return BigInt(neg ? -1 : 0);
		val = neg ? val - 256 : val;
		let n = BigInt(val);
		for (let i = pos + 1; i < end; ++i) n = n * BigInt(256) + BigInt(buf[i]);
		return n;
	}
	function parseStringASCII(buf) {
		return buf.toString("ascii");
	}
	function parseTime(buf, shortYear) {
		const timeStr = parseStringASCII(buf);
		const m = shortYear ? RE_TIME_SHORT_YEAR.exec(timeStr) : RE_TIME_LONG_YEAR.exec(timeStr);
		if (!m) throw new Error("invalid time");
		if (shortYear) {
			let year = Number(m[1]);
			year += year >= 50 ? 1900 : 2e3;
			m[1] = year.toString();
		}
		return /* @__PURE__ */ new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`);
	}
	function parseOID(buf) {
		let pos = 0;
		const end = buf.length;
		let n = buf[pos++];
		let oid = `${Math.floor(n / 40)}.${n % 40}`;
		let val = 0n;
		for (; pos < end; ++pos) {
			n = buf[pos];
			val = (val << 7n) + BigInt(n & 127);
			if ((n & 128) === 0) {
				oid += `.${val}`;
				val = 0n;
			}
		}
		return oid;
	}
	function parseBoolean(buf) {
		if (buf.length !== 1) throw new error_1.ASN1ParseError("invalid boolean");
		switch (buf[0]) {
			case 0: return false;
			case 255: return true;
			default: throw new error_1.ASN1ParseError("invalid boolean");
		}
	}
	function parseBitString(buf) {
		const unused = buf[0];
		if (unused > 7) throw new error_1.ASN1ParseError("invalid bit string");
		const start = 1;
		const end = buf.length;
		const bits = [];
		for (let i = start; i < end; ++i) {
			const byte = buf[i];
			const skip = i === end - 1 ? unused : 0;
			for (let j = 7; j >= skip; --j) bits.push(byte >> j & 1);
		}
		return bits;
	}
}));
var require_tag = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ASN1Tag = void 0;
	const error_1 = require_error$2();
	const UNIVERSAL_TAG = {
		BOOLEAN: 1,
		INTEGER: 2,
		BIT_STRING: 3,
		OCTET_STRING: 4,
		OBJECT_IDENTIFIER: 6,
		SEQUENCE: 16,
		SET: 17,
		PRINTABLE_STRING: 19,
		UTC_TIME: 23,
		GENERALIZED_TIME: 24
	};
	const TAG_CLASS = {
		UNIVERSAL: 0,
		APPLICATION: 1,
		CONTEXT_SPECIFIC: 2,
		PRIVATE: 3
	};
	var ASN1Tag = class {
		number;
		constructed;
		class;
		constructor(enc) {
			this.number = enc & 31;
			this.constructed = (enc & 32) === 32;
			this.class = enc >> 6;
			if (this.number === 31) throw new error_1.ASN1ParseError("long form tags not supported");
			if (this.class === TAG_CLASS.UNIVERSAL && this.number === 0) throw new error_1.ASN1ParseError("unsupported tag 0x00");
		}
		isUniversal() {
			return this.class === TAG_CLASS.UNIVERSAL;
		}
		isContextSpecific(num) {
			const res = this.class === TAG_CLASS.CONTEXT_SPECIFIC;
			return num !== void 0 ? res && this.number === num : res;
		}
		isBoolean() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.BOOLEAN;
		}
		isInteger() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.INTEGER;
		}
		isBitString() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.BIT_STRING;
		}
		isOctetString() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.OCTET_STRING;
		}
		isOID() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.OBJECT_IDENTIFIER;
		}
		isUTCTime() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.UTC_TIME;
		}
		isGeneralizedTime() {
			return this.isUniversal() && this.number === UNIVERSAL_TAG.GENERALIZED_TIME;
		}
		toDER() {
			return this.number | (this.constructed ? 32 : 0) | this.class << 6;
		}
	};
	exports.ASN1Tag = ASN1Tag;
}));
var require_obj = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ASN1Obj = void 0;
	const stream_1 = require_stream();
	const error_1 = require_error$2();
	const length_1 = require_length();
	const parse_1 = require_parse$1();
	const tag_1 = require_tag();
	var ASN1Obj = class {
		tag;
		subs;
		value;
		constructor(tag, value, subs) {
			this.tag = tag;
			this.value = value;
			this.subs = subs;
		}
		static parseBuffer(buf) {
			const stream = new stream_1.ByteStream(buf);
			const obj = parseStream(stream);
			if (stream.position !== stream.length) throw new error_1.ASN1ParseError("invalid trailing data");
			return obj;
		}
		toDER() {
			const valueStream = new stream_1.ByteStream();
			if (this.subs.length > 0) for (const sub of this.subs) valueStream.appendView(sub.toDER());
			else valueStream.appendView(this.value);
			const value = valueStream.buffer;
			const obj = new stream_1.ByteStream();
			obj.appendChar(this.tag.toDER());
			obj.appendView((0, length_1.encodeLength)(value.length));
			obj.appendView(value);
			return obj.buffer;
		}
		toBoolean() {
			if (!this.tag.isBoolean()) throw new error_1.ASN1TypeError("not a boolean");
			return (0, parse_1.parseBoolean)(this.value);
		}
		toInteger() {
			if (!this.tag.isInteger()) throw new error_1.ASN1TypeError("not an integer");
			return (0, parse_1.parseInteger)(this.value);
		}
		toOID() {
			if (!this.tag.isOID()) throw new error_1.ASN1TypeError("not an OID");
			return (0, parse_1.parseOID)(this.value);
		}
		toDate() {
			switch (true) {
				case this.tag.isUTCTime(): return (0, parse_1.parseTime)(this.value, true);
				case this.tag.isGeneralizedTime(): return (0, parse_1.parseTime)(this.value, false);
				default: throw new error_1.ASN1TypeError("not a date");
			}
		}
		toBitString() {
			if (!this.tag.isBitString()) throw new error_1.ASN1TypeError("not a bit string");
			return (0, parse_1.parseBitString)(this.value);
		}
	};
	exports.ASN1Obj = ASN1Obj;
	const MAX_DEPTH = 100;
	function parseStream(stream, depth = 0) {
		if (depth > MAX_DEPTH) throw new error_1.ASN1ParseError("maximum nesting depth exceeded");
		const tag = new tag_1.ASN1Tag(stream.getUint8());
		const len = (0, length_1.decodeLength)(stream);
		const value = stream.slice(stream.position, len);
		const start = stream.position;
		let subs = [];
		if (tag.constructed) subs = collectSubs(stream, len, depth);
		else if (tag.isOctetString()) try {
			subs = collectSubs(stream, len, depth);
		} catch (e) {}
		if (subs.length === 0) stream.seek(start + len);
		return new ASN1Obj(tag, value, subs);
	}
	function collectSubs(stream, len, depth) {
		const end = stream.position + len;
		/* istanbul ignore if */
		if (end > stream.length) throw new error_1.ASN1ParseError("invalid length");
		const subs = [];
		while (stream.position < end) subs.push(parseStream(stream, depth + 1));
		if (stream.position !== end) throw new error_1.ASN1ParseError("invalid length");
		return subs;
	}
}));
var require_asn1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.ASN1Obj = void 0;
	var obj_1 = require_obj();
	Object.defineProperty(exports, "ASN1Obj", {
		enumerable: true,
		get: function() {
			return obj_1.ASN1Obj;
		}
	});
}));
var require_crypto = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __importDefault = exports && exports.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.createPublicKey = createPublicKey;
	exports.digest = digest;
	exports.verify = verify;
	exports.bufferEqual = bufferEqual;
	const crypto_1 = __importDefault(__require("crypto"));
	function createPublicKey(key, type = "spki") {
		if (typeof key === "string") if (key.startsWith("-----")) return crypto_1.default.createPublicKey(key);
		else return crypto_1.default.createPublicKey({
			key: Buffer.from(key, "base64"),
			format: "der",
			type
		});
		else return crypto_1.default.createPublicKey({
			key,
			format: "der",
			type
		});
	}
	function digest(algorithm, ...data) {
		const hash = crypto_1.default.createHash(algorithm);
		for (const d of data) hash.update(d);
		return hash.digest();
	}
	function algorithmForKey(key) {
		if (!(key instanceof crypto_1.default.KeyObject) || key.type !== "public") return false;
		switch (key.asymmetricKeyType) {
			case "ec": switch (key.asymmetricKeyDetails?.namedCurve) {
				case "prime256v1": return "sha256";
				case "secp384r1": return "sha384";
				case "secp521r1": return "sha512";
				default: return false;
			}
			case "ed25519": return;
			default: return false;
		}
	}
	function verify(data, key, signature, algorithm) {
		try {
			if (algorithm === void 0) {
				algorithm = algorithmForKey(key);
				if (algorithm === false) return false;
			}
			return crypto_1.default.verify(algorithm, data, key, signature);
		} catch (e) {
			/* istanbul ignore next */
			return false;
		}
	}
	function bufferEqual(a, b) {
		try {
			return crypto_1.default.timingSafeEqual(a, b);
		} catch {
			/* istanbul ignore next */
			return false;
		}
	}
}));
var require_dsse$3 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.preAuthEncoding = preAuthEncoding;
	const PAE_PREFIX = "DSSEv1";
	function preAuthEncoding(payloadType, payload) {
		const typeBytes = Buffer.from(payloadType, "utf-8");
		return Buffer.concat([
			Buffer.from(`${PAE_PREFIX} ${typeBytes.length} `, "ascii"),
			typeBytes,
			Buffer.from(` ${payload.length} `, "ascii"),
			payload
		]);
	}
}));
var require_encoding = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.base64Encode = base64Encode;
	exports.base64Decode = base64Decode;
	const BASE64_ENCODING = "base64";
	const UTF8_ENCODING = "utf-8";
	function base64Encode(str) {
		return Buffer.from(str, UTF8_ENCODING).toString(BASE64_ENCODING);
	}
	function base64Decode(str) {
		return Buffer.from(str, BASE64_ENCODING).toString(UTF8_ENCODING);
	}
}));
var require_json = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.canonicalize = canonicalize;
	function canonicalize(object) {
		let buffer = "";
		if (object === null || typeof object !== "object" || object.toJSON != null) buffer += JSON.stringify(object);
		else if (Array.isArray(object)) {
			buffer += "[";
			let first = true;
			object.forEach((element) => {
				if (!first) buffer += ",";
				first = false;
				buffer += canonicalize(element);
			});
			buffer += "]";
		} else {
			buffer += "{";
			let first = true;
			Object.keys(object).sort().forEach((property) => {
				if (!first) buffer += ",";
				first = false;
				buffer += JSON.stringify(property);
				buffer += ":";
				buffer += canonicalize(object[property]);
			});
			buffer += "}";
		}
		return buffer;
	}
}));
var require_pem = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.toDER = toDER;
	exports.fromDER = fromDER;
	const PEM_HEADER = /-----BEGIN (.*)-----/;
	const PEM_FOOTER = /-----END (.*)-----/;
	function toDER(certificate) {
		let der = "";
		certificate.split("\n").forEach((line) => {
			if (line.match(PEM_HEADER) || line.match(PEM_FOOTER)) return;
			der += line;
		});
		return Buffer.from(der, "base64");
	}
	function fromDER(certificate, type = "CERTIFICATE") {
		const lines = certificate.toString("base64").match(/.{1,64}/g) || "";
		return [
			`-----BEGIN ${type}-----`,
			...lines,
			`-----END ${type}-----`
		].join("\n").concat("\n");
	}
}));
var require_oid = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.SHA2_HASH_ALGOS = exports.RSA_SIGNATURE_ALGOS = exports.ECDSA_SIGNATURE_ALGOS = void 0;
	exports.ECDSA_SIGNATURE_ALGOS = {
		"1.2.840.10045.4.3.1": "sha224",
		"1.2.840.10045.4.3.2": "sha256",
		"1.2.840.10045.4.3.3": "sha384",
		"1.2.840.10045.4.3.4": "sha512"
	};
	exports.RSA_SIGNATURE_ALGOS = {
		"1.2.840.113549.1.1.14": "sha224",
		"1.2.840.113549.1.1.11": "sha256",
		"1.2.840.113549.1.1.12": "sha384",
		"1.2.840.113549.1.1.13": "sha512"
	};
	exports.SHA2_HASH_ALGOS = {
		"2.16.840.1.101.3.4.2.1": "sha256",
		"2.16.840.1.101.3.4.2.2": "sha384",
		"2.16.840.1.101.3.4.2.3": "sha512"
	};
}));
var require_error$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.RFC3161TimestampVerificationError = void 0;
	var RFC3161TimestampVerificationError = class extends Error {};
	exports.RFC3161TimestampVerificationError = RFC3161TimestampVerificationError;
}));
var require_tstinfo = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	});
	var __importStar = exports && exports.__importStar || (function() {
		var ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		return function(mod) {
			if (mod && mod.__esModule) return mod;
			var result = {};
			if (mod != null) {
				for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
			}
			__setModuleDefault(result, mod);
			return result;
		};
	})();
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.TSTInfo = void 0;
	const crypto = __importStar(require_crypto());
	const oid_1 = require_oid();
	const error_1 = require_error$1();
	var TSTInfo = class {
		root;
		constructor(asn1) {
			this.root = asn1;
		}
		get version() {
			return this.root.subs[0].toInteger();
		}
		get genTime() {
			return this.root.subs[4].toDate();
		}
		get messageImprintHashAlgorithm() {
			const oid = this.messageImprintObj.subs[0].subs[0].toOID();
			return oid_1.SHA2_HASH_ALGOS[oid];
		}
		get messageImprintHashedMessage() {
			return this.messageImprintObj.subs[1].value;
		}
		get raw() {
			return this.root.toDER();
		}
		verify(data) {
			const digest = crypto.digest(this.messageImprintHashAlgorithm, data);
			if (!crypto.bufferEqual(digest, this.messageImprintHashedMessage)) throw new error_1.RFC3161TimestampVerificationError("message imprint does not match artifact");
		}
		get messageImprintObj() {
			return this.root.subs[2];
		}
	};
	exports.TSTInfo = TSTInfo;
}));
var require_timestamp$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	});
	var __importStar = exports && exports.__importStar || (function() {
		var ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		return function(mod) {
			if (mod && mod.__esModule) return mod;
			var result = {};
			if (mod != null) {
				for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
			}
			__setModuleDefault(result, mod);
			return result;
		};
	})();
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.RFC3161Timestamp = void 0;
	const asn1_1 = require_asn1();
	const crypto = __importStar(require_crypto());
	const oid_1 = require_oid();
	const error_1 = require_error$1();
	const tstinfo_1 = require_tstinfo();
	const OID_PKCS9_CONTENT_TYPE_SIGNED_DATA = "1.2.840.113549.1.7.2";
	const OID_PKCS9_CONTENT_TYPE_TSTINFO = "1.2.840.113549.1.9.16.1.4";
	const OID_PKCS9_MESSAGE_DIGEST_KEY = "1.2.840.113549.1.9.4";
	exports.RFC3161Timestamp = class RFC3161Timestamp {
		root;
		constructor(asn1) {
			this.root = asn1;
		}
		static parse(der) {
			return new RFC3161Timestamp(asn1_1.ASN1Obj.parseBuffer(der));
		}
		get status() {
			return this.pkiStatusInfoObj.subs[0].toInteger();
		}
		get contentType() {
			return this.contentTypeObj.toOID();
		}
		get eContentType() {
			return this.eContentTypeObj.toOID();
		}
		get signingTime() {
			return this.tstInfo.genTime;
		}
		get signerIssuer() {
			return this.signerSidObj.subs[0].value;
		}
		get signerSerialNumber() {
			return this.signerSidObj.subs[1].value;
		}
		get signerDigestAlgorithm() {
			const oid = this.signerDigestAlgorithmObj.subs[0].toOID();
			return oid_1.SHA2_HASH_ALGOS[oid];
		}
		get signatureAlgorithm() {
			const oid = this.signatureAlgorithmObj.subs[0].toOID();
			return oid_1.ECDSA_SIGNATURE_ALGOS[oid];
		}
		get signatureValue() {
			return this.signatureValueObj.value;
		}
		get tstInfo() {
			return new tstinfo_1.TSTInfo(this.eContentObj.subs[0].subs[0]);
		}
		verify(data, publicKey) {
			if (!this.timeStampTokenObj) throw new error_1.RFC3161TimestampVerificationError("timeStampToken is missing");
			if (this.contentType !== OID_PKCS9_CONTENT_TYPE_SIGNED_DATA) throw new error_1.RFC3161TimestampVerificationError(`incorrect content type: ${this.contentType}`);
			if (this.eContentType !== OID_PKCS9_CONTENT_TYPE_TSTINFO) throw new error_1.RFC3161TimestampVerificationError(`incorrect encapsulated content type: ${this.eContentType}`);
			this.tstInfo.verify(data);
			this.verifyMessageDigest();
			this.verifySignature(publicKey);
		}
		verifyMessageDigest() {
			const tstInfoDigest = crypto.digest(this.signerDigestAlgorithm, this.tstInfo.raw);
			const expectedDigest = this.messageDigestAttributeObj.subs[1].subs[0].value;
			if (!crypto.bufferEqual(tstInfoDigest, expectedDigest)) throw new error_1.RFC3161TimestampVerificationError("signed data does not match tstInfo");
		}
		verifySignature(key) {
			const signedAttrs = this.signedAttrsObj.toDER();
			signedAttrs[0] = 49;
			if (!crypto.verify(signedAttrs, key, this.signatureValue, this.signatureAlgorithm)) throw new error_1.RFC3161TimestampVerificationError("signature verification failed");
		}
		get pkiStatusInfoObj() {
			return this.root.subs[0];
		}
		get timeStampTokenObj() {
			return this.root.subs[1];
		}
		get contentTypeObj() {
			return this.timeStampTokenObj.subs[0];
		}
		get signedDataObj() {
			return this.timeStampTokenObj.subs.find((sub) => sub.tag.isContextSpecific(0)).subs[0];
		}
		get encapContentInfoObj() {
			return this.signedDataObj.subs[2];
		}
		get signerInfosObj() {
			const sd = this.signedDataObj;
			return sd.subs[sd.subs.length - 1];
		}
		get signerInfoObj() {
			return this.signerInfosObj.subs[0];
		}
		get eContentTypeObj() {
			return this.encapContentInfoObj.subs[0];
		}
		get eContentObj() {
			return this.encapContentInfoObj.subs[1];
		}
		get signedAttrsObj() {
			return this.signerInfoObj.subs.find((sub) => sub.tag.isContextSpecific(0));
		}
		get messageDigestAttributeObj() {
			return this.signedAttrsObj.subs.find((sub) => sub.subs[0].tag.isOID() && sub.subs[0].toOID() === OID_PKCS9_MESSAGE_DIGEST_KEY);
		}
		get signerSidObj() {
			return this.signerInfoObj.subs[1];
		}
		get signerDigestAlgorithmObj() {
			return this.signerInfoObj.subs[2];
		}
		get signatureAlgorithmObj() {
			return this.signerInfoObj.subs[4];
		}
		get signatureValueObj() {
			return this.signerInfoObj.subs[5];
		}
	};
}));
var require_rfc3161 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.RFC3161Timestamp = void 0;
	var timestamp_1 = require_timestamp$1();
	Object.defineProperty(exports, "RFC3161Timestamp", {
		enumerable: true,
		get: function() {
			return timestamp_1.RFC3161Timestamp;
		}
	});
}));
var require_sct$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	});
	var __importStar = exports && exports.__importStar || (function() {
		var ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		return function(mod) {
			if (mod && mod.__esModule) return mod;
			var result = {};
			if (mod != null) {
				for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
			}
			__setModuleDefault(result, mod);
			return result;
		};
	})();
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.SignedCertificateTimestamp = void 0;
	const crypto = __importStar(require_crypto());
	const stream_1 = require_stream();
	exports.SignedCertificateTimestamp = class SignedCertificateTimestamp {
		version;
		logID;
		timestamp;
		extensions;
		hashAlgorithm;
		signatureAlgorithm;
		signature;
		constructor(options) {
			this.version = options.version;
			this.logID = options.logID;
			this.timestamp = options.timestamp;
			this.extensions = options.extensions;
			this.hashAlgorithm = options.hashAlgorithm;
			this.signatureAlgorithm = options.signatureAlgorithm;
			this.signature = options.signature;
		}
		get datetime() {
			return new Date(Number(this.timestamp.readBigInt64BE()));
		}
		get algorithm() {
			switch (this.hashAlgorithm) {
				case 0: return "none";
				case 1: return "md5";
				case 2: return "sha1";
				case 3: return "sha224";
				case 4: return "sha256";
				case 5: return "sha384";
				case 6: return "sha512";
				default: return "unknown";
			}
		}
		verify(preCert, key) {
			const stream = new stream_1.ByteStream();
			stream.appendChar(this.version);
			stream.appendChar(0);
			stream.appendView(this.timestamp);
			stream.appendUint16(1);
			stream.appendView(preCert);
			stream.appendUint16(this.extensions.byteLength);
			/* istanbul ignore next - extensions are very uncommon */
			if (this.extensions.byteLength > 0) stream.appendView(this.extensions);
			return crypto.verify(stream.buffer, key, this.signature, this.algorithm);
		}
		static parse(buf) {
			const stream = new stream_1.ByteStream(buf);
			const version = stream.getUint8();
			const logID = stream.getBlock(32);
			const timestamp = stream.getBlock(8);
			const extenstionLength = stream.getUint16();
			const extensions = stream.getBlock(extenstionLength);
			const hashAlgorithm = stream.getUint8();
			const signatureAlgorithm = stream.getUint8();
			const sigLength = stream.getUint16();
			const signature = stream.getBlock(sigLength);
			if (stream.position !== buf.length) throw new Error("SCT buffer length mismatch");
			return new SignedCertificateTimestamp({
				version,
				logID,
				timestamp,
				extensions,
				hashAlgorithm,
				signatureAlgorithm,
				signature
			});
		}
	};
}));
var require_ext = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.X509SCTExtension = exports.X509SubjectKeyIDExtension = exports.X509AuthorityKeyIDExtension = exports.X509SubjectAlternativeNameExtension = exports.X509KeyUsageExtension = exports.X509BasicConstraintsExtension = exports.X509Extension = void 0;
	const stream_1 = require_stream();
	const sct_1 = require_sct$1();
	var X509Extension = class {
		root;
		constructor(asn1) {
			this.root = asn1;
		}
		get oid() {
			return this.root.subs[0].toOID();
		}
		get critical() {
			return this.root.subs.length === 3 ? this.root.subs[1].toBoolean() : false;
		}
		get value() {
			return this.extnValueObj.value;
		}
		get valueObj() {
			return this.extnValueObj;
		}
		get extnValueObj() {
			return this.root.subs[this.root.subs.length - 1];
		}
	};
	exports.X509Extension = X509Extension;
	var X509BasicConstraintsExtension = class extends X509Extension {
		get isCA() {
			return this.sequence.subs[0]?.toBoolean() ?? false;
		}
		get pathLenConstraint() {
			return this.sequence.subs.length > 1 ? this.sequence.subs[1].toInteger() : void 0;
		}
		get sequence() {
			return this.extnValueObj.subs[0];
		}
	};
	exports.X509BasicConstraintsExtension = X509BasicConstraintsExtension;
	var X509KeyUsageExtension = class extends X509Extension {
		get digitalSignature() {
			return this.bitString[0] === 1;
		}
		get keyCertSign() {
			return this.bitString[5] === 1;
		}
		get crlSign() {
			return this.bitString[6] === 1;
		}
		get bitString() {
			return this.extnValueObj.subs[0].toBitString();
		}
	};
	exports.X509KeyUsageExtension = X509KeyUsageExtension;
	var X509SubjectAlternativeNameExtension = class extends X509Extension {
		get rfc822Name() {
			return this.findGeneralName(1)?.value.toString("ascii");
		}
		get uri() {
			return this.findGeneralName(6)?.value.toString("ascii");
		}
		otherName(oid) {
			const otherName = this.findGeneralName(0);
			if (otherName === void 0) return;
			if (otherName.subs[0].toOID() !== oid) return;
			return otherName.subs[1].subs[0].value.toString("ascii");
		}
		findGeneralName(tag) {
			return this.generalNames.find((gn) => gn.tag.isContextSpecific(tag));
		}
		get generalNames() {
			return this.extnValueObj.subs[0].subs;
		}
	};
	exports.X509SubjectAlternativeNameExtension = X509SubjectAlternativeNameExtension;
	var X509AuthorityKeyIDExtension = class extends X509Extension {
		get keyIdentifier() {
			return this.findSequenceMember(0)?.value;
		}
		findSequenceMember(tag) {
			return this.sequence.subs.find((el) => el.tag.isContextSpecific(tag));
		}
		get sequence() {
			return this.extnValueObj.subs[0];
		}
	};
	exports.X509AuthorityKeyIDExtension = X509AuthorityKeyIDExtension;
	var X509SubjectKeyIDExtension = class extends X509Extension {
		get keyIdentifier() {
			return this.extnValueObj.subs[0].value;
		}
	};
	exports.X509SubjectKeyIDExtension = X509SubjectKeyIDExtension;
	var X509SCTExtension = class extends X509Extension {
		constructor(asn1) {
			super(asn1);
		}
		get signedCertificateTimestamps() {
			const buf = this.extnValueObj.subs[0].value;
			const stream = new stream_1.ByteStream(buf);
			const end = stream.getUint16() + 2;
			const sctList = [];
			while (stream.position < end) {
				const sctLength = stream.getUint16();
				const sct = stream.getBlock(sctLength);
				sctList.push(sct_1.SignedCertificateTimestamp.parse(sct));
			}
			if (stream.position !== end) throw new Error("SCT list length does not match actual length");
			return sctList;
		}
	};
	exports.X509SCTExtension = X509SCTExtension;
}));
var require_cert = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	});
	var __importStar = exports && exports.__importStar || (function() {
		var ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		return function(mod) {
			if (mod && mod.__esModule) return mod;
			var result = {};
			if (mod != null) {
				for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
			}
			__setModuleDefault(result, mod);
			return result;
		};
	})();
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.X509Certificate = exports.EXTENSION_OID_SCT = void 0;
	const asn1_1 = require_asn1();
	const crypto = __importStar(require_crypto());
	const oid_1 = require_oid();
	const pem = __importStar(require_pem());
	const ext_1 = require_ext();
	const EXTENSION_OID_SUBJECT_KEY_ID = "2.5.29.14";
	const EXTENSION_OID_KEY_USAGE = "2.5.29.15";
	const EXTENSION_OID_SUBJECT_ALT_NAME = "2.5.29.17";
	const EXTENSION_OID_BASIC_CONSTRAINTS = "2.5.29.19";
	const EXTENSION_OID_AUTHORITY_KEY_ID = "2.5.29.35";
	exports.EXTENSION_OID_SCT = "1.3.6.1.4.1.11129.2.4.2";
	exports.X509Certificate = class X509Certificate {
		root;
		constructor(asn1) {
			this.root = asn1;
		}
		static parse(cert) {
			const der = typeof cert === "string" ? pem.toDER(cert) : cert;
			return new X509Certificate(asn1_1.ASN1Obj.parseBuffer(der));
		}
		get tbsCertificate() {
			return this.tbsCertificateObj;
		}
		get version() {
			return `v${(this.versionObj.subs[0].toInteger() + BigInt(1)).toString()}`;
		}
		get serialNumber() {
			return this.serialNumberObj.value;
		}
		get notBefore() {
			return this.validityObj.subs[0].toDate();
		}
		get notAfter() {
			return this.validityObj.subs[1].toDate();
		}
		get issuer() {
			return this.issuerObj.value;
		}
		get subject() {
			return this.subjectObj.value;
		}
		get publicKey() {
			return this.subjectPublicKeyInfoObj.toDER();
		}
		get signatureAlgorithm() {
			const oid = this.signatureAlgorithmObj.subs[0].toOID();
			if (oid_1.RSA_SIGNATURE_ALGOS[oid]) return oid_1.RSA_SIGNATURE_ALGOS[oid];
			return oid_1.ECDSA_SIGNATURE_ALGOS[oid];
		}
		get signatureValue() {
			return this.signatureValueObj.value.subarray(1);
		}
		get subjectAltName() {
			const ext = this.extSubjectAltName;
			return ext?.uri || ext?.rfc822Name;
		}
		get extensions() {
			/* istanbul ignore next */
			return (this.extensionsObj?.subs[0])?.subs || [];
		}
		get extKeyUsage() {
			const ext = this.findExtension(EXTENSION_OID_KEY_USAGE);
			return ext ? new ext_1.X509KeyUsageExtension(ext) : void 0;
		}
		get extBasicConstraints() {
			const ext = this.findExtension(EXTENSION_OID_BASIC_CONSTRAINTS);
			return ext ? new ext_1.X509BasicConstraintsExtension(ext) : void 0;
		}
		get extSubjectAltName() {
			const ext = this.findExtension(EXTENSION_OID_SUBJECT_ALT_NAME);
			return ext ? new ext_1.X509SubjectAlternativeNameExtension(ext) : void 0;
		}
		get extAuthorityKeyID() {
			const ext = this.findExtension(EXTENSION_OID_AUTHORITY_KEY_ID);
			return ext ? new ext_1.X509AuthorityKeyIDExtension(ext) : void 0;
		}
		get extSubjectKeyID() {
			const ext = this.findExtension(EXTENSION_OID_SUBJECT_KEY_ID);
			return ext ? new ext_1.X509SubjectKeyIDExtension(ext) : void 0;
		}
		get extSCT() {
			const ext = this.findExtension(exports.EXTENSION_OID_SCT);
			return ext ? new ext_1.X509SCTExtension(ext) : void 0;
		}
		get isCA() {
			const ca = this.extBasicConstraints?.isCA || false;
			/* istanbul ignore else */
			if (this.extKeyUsage) return ca && this.extKeyUsage.keyCertSign;
			/* istanbul ignore next */
			return ca;
		}
		extension(oid) {
			const ext = this.findExtension(oid);
			return ext ? new ext_1.X509Extension(ext) : void 0;
		}
		verify(issuerCertificate) {
			const publicKey = issuerCertificate?.publicKey || this.publicKey;
			const key = crypto.createPublicKey(publicKey);
			return crypto.verify(this.tbsCertificate.toDER(), key, this.signatureValue, this.signatureAlgorithm);
		}
		validForDate(date) {
			return this.notBefore <= date && date <= this.notAfter;
		}
		equals(other) {
			return this.root.toDER().equals(other.root.toDER());
		}
		clone() {
			const der = this.root.toDER();
			const clone = Buffer.alloc(der.length);
			der.copy(clone);
			return X509Certificate.parse(clone);
		}
		findExtension(oid) {
			return this.extensions.find((ext) => ext.subs[0].toOID() === oid);
		}
		get tbsCertificateObj() {
			return this.root.subs[0];
		}
		get signatureAlgorithmObj() {
			return this.root.subs[1];
		}
		get signatureValueObj() {
			return this.root.subs[2];
		}
		get versionObj() {
			return this.tbsCertificateObj.subs[0];
		}
		get serialNumberObj() {
			return this.tbsCertificateObj.subs[1];
		}
		get issuerObj() {
			return this.tbsCertificateObj.subs[3];
		}
		get validityObj() {
			return this.tbsCertificateObj.subs[4];
		}
		get subjectObj() {
			return this.tbsCertificateObj.subs[5];
		}
		get subjectPublicKeyInfoObj() {
			return this.tbsCertificateObj.subs[6];
		}
		get extensionsObj() {
			return this.tbsCertificateObj.subs.find((sub) => sub.tag.isContextSpecific(3));
		}
	};
}));
var require_x509 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.X509SCTExtension = exports.X509Certificate = exports.EXTENSION_OID_SCT = void 0;
	var cert_1 = require_cert();
	Object.defineProperty(exports, "EXTENSION_OID_SCT", {
		enumerable: true,
		get: function() {
			return cert_1.EXTENSION_OID_SCT;
		}
	});
	Object.defineProperty(exports, "X509Certificate", {
		enumerable: true,
		get: function() {
			return cert_1.X509Certificate;
		}
	});
	var ext_1 = require_ext();
	Object.defineProperty(exports, "X509SCTExtension", {
		enumerable: true,
		get: function() {
			return ext_1.X509SCTExtension;
		}
	});
}));
var require_dist$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	});
	var __importStar = exports && exports.__importStar || (function() {
		var ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		return function(mod) {
			if (mod && mod.__esModule) return mod;
			var result = {};
			if (mod != null) {
				for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
			}
			__setModuleDefault(result, mod);
			return result;
		};
	})();
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.X509SCTExtension = exports.X509Certificate = exports.EXTENSION_OID_SCT = exports.ByteStream = exports.RFC3161Timestamp = exports.pem = exports.json = exports.encoding = exports.dsse = exports.crypto = exports.ASN1Obj = void 0;
	var asn1_1 = require_asn1();
	Object.defineProperty(exports, "ASN1Obj", {
		enumerable: true,
		get: function() {
			return asn1_1.ASN1Obj;
		}
	});
	exports.crypto = __importStar(require_crypto());
	exports.dsse = __importStar(require_dsse$3());
	exports.encoding = __importStar(require_encoding());
	exports.json = __importStar(require_json());
	exports.pem = __importStar(require_pem());
	var rfc3161_1 = require_rfc3161();
	Object.defineProperty(exports, "RFC3161Timestamp", {
		enumerable: true,
		get: function() {
			return rfc3161_1.RFC3161Timestamp;
		}
	});
	var stream_1 = require_stream();
	Object.defineProperty(exports, "ByteStream", {
		enumerable: true,
		get: function() {
			return stream_1.ByteStream;
		}
	});
	var x509_1 = require_x509();
	Object.defineProperty(exports, "EXTENSION_OID_SCT", {
		enumerable: true,
		get: function() {
			return x509_1.EXTENSION_OID_SCT;
		}
	});
	Object.defineProperty(exports, "X509Certificate", {
		enumerable: true,
		get: function() {
			return x509_1.X509Certificate;
		}
	});
	Object.defineProperty(exports, "X509SCTExtension", {
		enumerable: true,
		get: function() {
			return x509_1.X509SCTExtension;
		}
	});
}));
var require_dsse$2 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.DSSESignatureContent = void 0;
	const core_1 = require_dist$1();
	var DSSESignatureContent = class {
		env;
		constructor(env) {
			this.env = env;
		}
		compareDigest(digest) {
			return core_1.crypto.bufferEqual(digest, core_1.crypto.digest("sha256", this.env.payload));
		}
		compareSignedDigest(digest) {
			return core_1.crypto.bufferEqual(digest, core_1.crypto.digest("sha256", this.preAuthEncoding));
		}
		compareSignature(signature) {
			return core_1.crypto.bufferEqual(signature, this.signature);
		}
		verifySignature(key) {
			return core_1.crypto.verify(this.preAuthEncoding, key, this.signature);
		}
		get signature() {
			return this.env.signatures.length > 0 ? this.env.signatures[0].sig : Buffer.from("");
		}
		get preAuthEncoding() {
			return core_1.dsse.preAuthEncoding(this.env.payloadType, this.env.payload);
		}
	};
	exports.DSSESignatureContent = DSSESignatureContent;
}));
var require_message = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.MessageSignatureContent = void 0;
	const core_1 = require_dist$1();
	const protobuf_specs_1 = require_dist$3();
	const HASH_ALGORITHM_MAP = {
		[protobuf_specs_1.HashAlgorithm.HASH_ALGORITHM_UNSPECIFIED]: "sha256",
		[protobuf_specs_1.HashAlgorithm.SHA2_256]: "sha256",
		[protobuf_specs_1.HashAlgorithm.SHA2_384]: "sha384",
		[protobuf_specs_1.HashAlgorithm.SHA2_512]: "sha512",
		[protobuf_specs_1.HashAlgorithm.SHA3_256]: "sha3-256",
		[protobuf_specs_1.HashAlgorithm.SHA3_384]: "sha3-384"
	};
	var MessageSignatureContent = class {
		signature;
		messageDigest;
		artifact;
		hashAlgorithm;
		constructor(messageSignature, artifact) {
			this.signature = messageSignature.signature;
			this.messageDigest = messageSignature.messageDigest.digest;
			this.artifact = artifact;
			this.hashAlgorithm = HASH_ALGORITHM_MAP[messageSignature.messageDigest.algorithm] ?? "sha256";
		}
		compareSignature(signature) {
			return core_1.crypto.bufferEqual(signature, this.signature);
		}
		compareDigest(digest) {
			return core_1.crypto.bufferEqual(digest, this.messageDigest);
		}
		compareSignedDigest(digest) {
			return this.compareDigest(digest);
		}
		verifySignature(key) {
			return core_1.crypto.verify(this.artifact, key, this.signature, this.hashAlgorithm);
		}
	};
	exports.MessageSignatureContent = MessageSignatureContent;
}));
var require_bundle = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.toSignedEntity = toSignedEntity;
	exports.signatureContent = signatureContent;
	const core_1 = require_dist$1();
	const dsse_1 = require_dsse$2();
	const message_1 = require_message();
	function toSignedEntity(bundle, artifact) {
		const { tlogEntries, timestampVerificationData } = bundle.verificationMaterial;
		const timestamps = [];
		for (const entry of tlogEntries) if (entry.integratedTime && entry.integratedTime !== "0") timestamps.push({
			$case: "transparency-log",
			tlogEntry: entry
		});
		for (const ts of timestampVerificationData?.rfc3161Timestamps ?? []) timestamps.push({
			$case: "timestamp-authority",
			timestamp: core_1.RFC3161Timestamp.parse(Buffer.from(ts.signedTimestamp))
		});
		return {
			signature: signatureContent(bundle, artifact),
			key: key(bundle),
			tlogEntries,
			timestamps
		};
	}
	function signatureContent(bundle, artifact) {
		switch (bundle.content.$case) {
			case "dsseEnvelope": return new dsse_1.DSSESignatureContent(bundle.content.dsseEnvelope);
			case "messageSignature": return new message_1.MessageSignatureContent(bundle.content.messageSignature, artifact);
		}
	}
	function key(bundle) {
		switch (bundle.verificationMaterial.content.$case) {
			case "publicKey": return {
				$case: "public-key",
				hint: bundle.verificationMaterial.content.publicKey.hint
			};
			case "x509CertificateChain": return {
				$case: "certificate",
				certificate: core_1.X509Certificate.parse(Buffer.from(bundle.verificationMaterial.content.x509CertificateChain.certificates[0].rawBytes))
			};
			case "certificate": return {
				$case: "certificate",
				certificate: core_1.X509Certificate.parse(Buffer.from(bundle.verificationMaterial.content.certificate.rawBytes))
			};
		}
	}
}));
var require_error = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.PolicyError = exports.VerificationError = void 0;
	var BaseError = class extends Error {
		code;
		cause;
		constructor({ code, message, cause }) {
			super(message);
			this.code = code;
			this.cause = cause;
			this.name = this.constructor.name;
		}
	};
	var VerificationError = class extends BaseError {};
	exports.VerificationError = VerificationError;
	var PolicyError = class extends BaseError {};
	exports.PolicyError = PolicyError;
}));
var require_filter = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.filterCertAuthorities = filterCertAuthorities;
	exports.filterTLogAuthorities = filterTLogAuthorities;
	function filterCertAuthorities(certAuthorities, timestamp) {
		return certAuthorities.filter((ca) => {
			return ca.validFor.start <= timestamp && ca.validFor.end >= timestamp;
		});
	}
	function filterTLogAuthorities(tlogAuthorities, criteria) {
		return tlogAuthorities.filter((tlog) => {
			if (criteria.logID && !tlog.logID.equals(criteria.logID)) return false;
			return tlog.validFor.start <= criteria.targetDate && criteria.targetDate <= tlog.validFor.end;
		});
	}
}));
var require_trust = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.filterTLogAuthorities = exports.filterCertAuthorities = void 0;
	exports.toTrustMaterial = toTrustMaterial;
	const core_1 = require_dist$1();
	const protobuf_specs_1 = require_dist$3();
	const error_1 = require_error();
	const BEGINNING_OF_TIME = /* @__PURE__ */ new Date(0);
	const END_OF_TIME = /* @__PURE__ */ new Date(864e13);
	var filter_1 = require_filter();
	Object.defineProperty(exports, "filterCertAuthorities", {
		enumerable: true,
		get: function() {
			return filter_1.filterCertAuthorities;
		}
	});
	Object.defineProperty(exports, "filterTLogAuthorities", {
		enumerable: true,
		get: function() {
			return filter_1.filterTLogAuthorities;
		}
	});
	function toTrustMaterial(root, keys) {
		const keyFinder = typeof keys === "function" ? keys : keyLocator(keys);
		return {
			certificateAuthorities: root.certificateAuthorities.map(createCertAuthority),
			timestampAuthorities: root.timestampAuthorities.map(createCertAuthority),
			tlogs: root.tlogs.map(createTLogAuthority),
			ctlogs: root.ctlogs.map(createTLogAuthority),
			publicKey: keyFinder
		};
	}
	function createTLogAuthority(tlogInstance) {
		const keyDetails = tlogInstance.publicKey.keyDetails;
		const keyType = keyDetails === protobuf_specs_1.PublicKeyDetails.PKCS1_RSA_PKCS1V5 || keyDetails === protobuf_specs_1.PublicKeyDetails.PKIX_RSA_PKCS1V5 || keyDetails === protobuf_specs_1.PublicKeyDetails.PKIX_RSA_PKCS1V15_2048_SHA256 || keyDetails === protobuf_specs_1.PublicKeyDetails.PKIX_RSA_PKCS1V15_3072_SHA256 || keyDetails === protobuf_specs_1.PublicKeyDetails.PKIX_RSA_PKCS1V15_4096_SHA256 ? "pkcs1" : "spki";
		/* istanbul ignore next */
		return {
			baseURL: tlogInstance.baseUrl,
			logID: tlogInstance.checkpointKeyId ? tlogInstance.checkpointKeyId.keyId : tlogInstance.logId.keyId,
			publicKey: core_1.crypto.createPublicKey(tlogInstance.publicKey.rawBytes, keyType),
			validFor: {
				start: tlogInstance.publicKey.validFor?.start || BEGINNING_OF_TIME,
				end: tlogInstance.publicKey.validFor?.end || END_OF_TIME
			}
		};
	}
	function createCertAuthority(ca) {
		/* istanbul ignore next */
		return {
			certChain: ca.certChain.certificates.map((cert) => {
				return core_1.X509Certificate.parse(Buffer.from(cert.rawBytes));
			}),
			validFor: {
				start: ca.validFor?.start || BEGINNING_OF_TIME,
				end: ca.validFor?.end || END_OF_TIME
			}
		};
	}
	function keyLocator(keys) {
		return (hint) => {
			const key = (keys || {})[hint];
			if (!key) throw new error_1.VerificationError({
				code: "PUBLIC_KEY_ERROR",
				message: `key not found: ${hint}`
			});
			return {
				publicKey: core_1.crypto.createPublicKey(key.rawBytes),
				validFor: (date) => {
					/* istanbul ignore next */
					return (key.validFor?.start || BEGINNING_OF_TIME) <= date && (key.validFor?.end || END_OF_TIME) >= date;
				}
			};
		};
	}
}));
var require_certificate = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CertificateChainVerifier = void 0;
	exports.verifyCertificateChain = verifyCertificateChain;
	const error_1 = require_error();
	const trust_1 = require_trust();
	function verifyCertificateChain(timestamp, leaf, certificateAuthorities) {
		const cas = (0, trust_1.filterCertAuthorities)(certificateAuthorities, timestamp);
		let error;
		for (const ca of cas) try {
			return new CertificateChainVerifier({
				trustedCerts: ca.certChain,
				untrustedCert: leaf,
				timestamp
			}).verify();
		} catch (err) {
			error = err;
		}
		throw new error_1.VerificationError({
			code: "CERTIFICATE_ERROR",
			message: "Failed to verify certificate chain",
			cause: error
		});
	}
	var CertificateChainVerifier = class {
		untrustedCert;
		trustedCerts;
		localCerts;
		timestamp;
		constructor(opts) {
			this.untrustedCert = opts.untrustedCert;
			this.trustedCerts = opts.trustedCerts;
			this.localCerts = dedupeCertificates([...opts.trustedCerts, opts.untrustedCert]);
			this.timestamp = opts.timestamp;
		}
		verify() {
			const certificatePath = this.sort();
			this.checkPath(certificatePath);
			if (!certificatePath.every((cert) => cert.validForDate(this.timestamp))) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "certificate is not valid or expired at the specified date"
			});
			return certificatePath;
		}
		sort() {
			const leafCert = this.untrustedCert;
			let paths = this.buildPaths(leafCert);
			paths = paths.filter((path) => path.some((cert) => this.trustedCerts.includes(cert)));
			if (paths.length === 0) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "no trusted certificate path found"
			});
			return [leafCert, ...paths.reduce((prev, curr) => prev.length < curr.length ? prev : curr)].slice(0, -1);
		}
		buildPaths(certificate) {
			const paths = [];
			const issuers = this.findIssuer(certificate);
			if (issuers.length === 0) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "no valid certificate path found"
			});
			for (let i = 0; i < issuers.length; i++) {
				const issuer = issuers[i];
				if (issuer.equals(certificate)) {
					paths.push([certificate]);
					continue;
				}
				const subPaths = this.buildPaths(issuer);
				for (let j = 0; j < subPaths.length; j++) paths.push([issuer, ...subPaths[j]]);
			}
			return paths;
		}
		findIssuer(certificate) {
			let issuers = [];
			let keyIdentifier;
			if (certificate.subject.equals(certificate.issuer)) {
				if (certificate.verify()) return [certificate];
			}
			if (certificate.extAuthorityKeyID) keyIdentifier = certificate.extAuthorityKeyID.keyIdentifier;
			this.localCerts.forEach((possibleIssuer) => {
				if (keyIdentifier) {
					/* istanbul ignore else */
					if (possibleIssuer.extSubjectKeyID) {
						if (possibleIssuer.extSubjectKeyID.keyIdentifier.equals(keyIdentifier)) issuers.push(possibleIssuer);
						return;
					}
				}
				if (possibleIssuer.subject.equals(certificate.issuer)) issuers.push(possibleIssuer);
			});
			issuers = issuers.filter((issuer) => {
				try {
					return certificate.verify(issuer);
				} catch (ex) {
					/* istanbul ignore next - should never error */
					return false;
				}
			});
			return issuers;
		}
		checkPath(path) {
			/* istanbul ignore if */
			if (path.length < 1) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "certificate chain must contain at least one certificate"
			});
			if (!path.slice(1).every((cert) => cert.isCA)) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "intermediate certificate is not a CA"
			});
			for (let i = path.length - 2; i >= 0; i--)
 /* istanbul ignore if */
			if (!path[i].issuer.equals(path[i + 1].subject)) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "incorrect certificate name chaining"
			});
			for (let i = 0; i < path.length; i++) {
				const cert = path[i];
				if (cert.extBasicConstraints?.isCA) {
					const pathLength = cert.extBasicConstraints.pathLenConstraint;
					if (pathLength !== void 0 && pathLength < i - 1) throw new error_1.VerificationError({
						code: "CERTIFICATE_ERROR",
						message: "path length constraint exceeded"
					});
				}
			}
		}
	};
	exports.CertificateChainVerifier = CertificateChainVerifier;
	function dedupeCertificates(certs) {
		for (let i = 0; i < certs.length; i++) for (let j = i + 1; j < certs.length; j++) if (certs[i].equals(certs[j])) {
			certs.splice(j, 1);
			j--;
		}
		return certs;
	}
}));
var require_sct = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifySCTs = verifySCTs;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const trust_1 = require_trust();
	function verifySCTs(cert, issuer, ctlogs) {
		let extSCT;
		const clone = cert.clone();
		for (let i = 0; i < clone.extensions.length; i++) {
			const ext = clone.extensions[i];
			if (ext.subs[0].toOID() === core_1.EXTENSION_OID_SCT) {
				extSCT = new core_1.X509SCTExtension(ext);
				clone.extensions.splice(i, 1);
				break;
			}
		}
		if (!extSCT) return [];
		/* istanbul ignore if -- too difficult to fabricate test case for this */
		if (extSCT.signedCertificateTimestamps.length === 0) return [];
		const preCert = new core_1.ByteStream();
		const issuerId = core_1.crypto.digest("sha256", issuer.publicKey);
		preCert.appendView(issuerId);
		const tbs = clone.tbsCertificate.toDER();
		preCert.appendUint24(tbs.length);
		preCert.appendView(tbs);
		return extSCT.signedCertificateTimestamps.map((sct) => {
			if (!(0, trust_1.filterTLogAuthorities)(ctlogs, {
				logID: sct.logID,
				targetDate: sct.datetime
			}).some((log) => sct.verify(preCert.buffer, log.publicKey))) throw new error_1.VerificationError({
				code: "CERTIFICATE_ERROR",
				message: "SCT verification failed"
			});
			return sct.logID;
		});
	}
}));
var require_key = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyPublicKey = verifyPublicKey;
	exports.verifyCertificate = verifyCertificate;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const certificate_1 = require_certificate();
	const sct_1 = require_sct();
	const OID_FULCIO_ISSUER_V1 = "1.3.6.1.4.1.57264.1.1";
	const OID_FULCIO_ISSUER_V2 = "1.3.6.1.4.1.57264.1.8";
	function verifyPublicKey(hint, timestamps, trustMaterial) {
		const key = trustMaterial.publicKey(hint);
		timestamps.forEach((timestamp) => {
			if (!key.validFor(timestamp)) throw new error_1.VerificationError({
				code: "PUBLIC_KEY_ERROR",
				message: `Public key is not valid for timestamp: ${timestamp.toISOString()}`
			});
		});
		return { key: key.publicKey };
	}
	function verifyCertificate(leaf, timestamps, trustMaterial) {
		let path = [];
		timestamps.forEach((timestamp) => {
			path = (0, certificate_1.verifyCertificateChain)(timestamp, leaf, trustMaterial.certificateAuthorities);
		});
		return {
			scts: (0, sct_1.verifySCTs)(path[0], path[1], trustMaterial.ctlogs),
			signer: getSigner(path[0])
		};
	}
	function getSigner(cert) {
		let issuer;
		const issuerExtension = cert.extension(OID_FULCIO_ISSUER_V2);
		/* istanbul ignore next */
		if (issuerExtension) issuer = issuerExtension.valueObj.subs?.[0]?.value.toString("ascii");
		else issuer = cert.extension(OID_FULCIO_ISSUER_V1)?.value.toString("ascii");
		const oids = cert.extensions.map((ext) => {
			return {
				oid: { id: ext.subs[0].toOID().split(".").map(Number) },
				value: ext.subs[ext.subs.length - 1].value
			};
		});
		const identity = {
			extensions: { issuer },
			subjectAlternativeName: cert.subjectAltName,
			oids
		};
		return {
			key: core_1.crypto.createPublicKey(cert.publicKey),
			identity
		};
	}
}));
var require_policy = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifySubjectAlternativeName = verifySubjectAlternativeName;
	exports.verifyExtensions = verifyExtensions;
	exports.verifyOIDs = verifyOIDs;
	const error_1 = require_error();
	function verifySubjectAlternativeName(policyIdentity, signerIdentity) {
		if (signerIdentity === void 0 || !signerIdentity.match(policyIdentity)) throw new error_1.PolicyError({
			code: "UNTRUSTED_SIGNER_ERROR",
			message: `certificate identity error - expected ${policyIdentity}, got ${signerIdentity}`
		});
	}
	function verifyExtensions(policyExtensions, signerExtensions = {}) {
		let key;
		for (key in policyExtensions) if (signerExtensions[key] !== policyExtensions[key]) throw new error_1.PolicyError({
			code: "UNTRUSTED_SIGNER_ERROR",
			message: `invalid certificate extension - expected ${key}=${policyExtensions[key]}, got ${key}=${signerExtensions[key]}`
		});
	}
	function verifyOIDs(policyOIDs, signerOIDs = []) {
		for (const policyOID of policyOIDs) if (!signerOIDs.find((signerOID) => oidEquals(policyOID.oid?.id, signerOID.oid?.id) && policyOID.value.equals(signerOID.value))) {
			const oid = policyOID.oid?.id.join(".") ?? "<unknown>";
			throw new error_1.PolicyError({
				code: "UNTRUSTED_SIGNER_ERROR",
				message: `invalid certificate extension - missing OID ${oid}`
			});
		}
	}
	function oidEquals(a, b) {
		if (a === void 0 || b === void 0) return false;
		return a.length === b.length && a.every((v, i) => v === b[i]);
	}
}));
var require_tsa = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyRFC3161Timestamp = verifyRFC3161Timestamp;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const certificate_1 = require_certificate();
	const trust_1 = require_trust();
	function verifyRFC3161Timestamp(timestamp, data, timestampAuthorities) {
		const signingTime = timestamp.signingTime;
		timestampAuthorities = (0, trust_1.filterCertAuthorities)(timestampAuthorities, signingTime);
		timestampAuthorities = filterCAsBySerialAndIssuer(timestampAuthorities, {
			serialNumber: timestamp.signerSerialNumber,
			issuer: timestamp.signerIssuer
		});
		if (!timestampAuthorities.some((ca) => {
			try {
				verifyTimestampForCA(timestamp, data, ca);
				return true;
			} catch (e) {
				return false;
			}
		})) throw new error_1.VerificationError({
			code: "TIMESTAMP_ERROR",
			message: "timestamp could not be verified"
		});
	}
	function verifyTimestampForCA(timestamp, data, ca) {
		const [leaf, ...cas] = ca.certChain;
		const signingKey = core_1.crypto.createPublicKey(leaf.publicKey);
		const signingTime = timestamp.signingTime;
		try {
			new certificate_1.CertificateChainVerifier({
				untrustedCert: leaf,
				trustedCerts: cas,
				timestamp: signingTime
			}).verify();
		} catch (e) {
			throw new error_1.VerificationError({
				code: "TIMESTAMP_ERROR",
				message: "invalid certificate chain"
			});
		}
		timestamp.verify(data, signingKey);
	}
	function filterCAsBySerialAndIssuer(timestampAuthorities, criteria) {
		return timestampAuthorities.filter((ca) => ca.certChain.length > 0 && core_1.crypto.bufferEqual(ca.certChain[0].serialNumber, criteria.serialNumber) && core_1.crypto.bufferEqual(ca.certChain[0].issuer, criteria.issuer));
	}
}));
var require_timestamp = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.getTSATimestamp = getTSATimestamp;
	exports.getTLogTimestamp = getTLogTimestamp;
	const tsa_1 = require_tsa();
	function getTSATimestamp(timestamp, data, timestampAuthorities) {
		(0, tsa_1.verifyRFC3161Timestamp)(timestamp, data, timestampAuthorities);
		return {
			type: "timestamp-authority",
			logID: timestamp.signerSerialNumber,
			timestamp: timestamp.signingTime
		};
	}
	function getTLogTimestamp(entry) {
		if (!entry.inclusionPromise) return;
		return {
			type: "transparency-log",
			logID: entry.logId.keyId,
			timestamp: /* @__PURE__ */ new Date(Number(entry.integratedTime) * 1e3)
		};
	}
}));
var require_verifier$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Signature = exports.Verifier = exports.PublicKey = void 0;
	const sigstore_common_1 = require_sigstore_common();
	exports.PublicKey = {
		fromJSON(object) {
			return { rawBytes: isSet(object.rawBytes) ? Buffer.from(bytesFromBase64(object.rawBytes)) : Buffer.alloc(0) };
		},
		toJSON(message) {
			const obj = {};
			if (message.rawBytes.length !== 0) obj.rawBytes = base64FromBytes(message.rawBytes);
			return obj;
		}
	};
	exports.Verifier = {
		fromJSON(object) {
			return {
				verifier: isSet(object.publicKey) ? {
					$case: "publicKey",
					publicKey: exports.PublicKey.fromJSON(object.publicKey)
				} : isSet(object.x509Certificate) ? {
					$case: "x509Certificate",
					x509Certificate: sigstore_common_1.X509Certificate.fromJSON(object.x509Certificate)
				} : void 0,
				keyDetails: isSet(object.keyDetails) ? (0, sigstore_common_1.publicKeyDetailsFromJSON)(object.keyDetails) : 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.verifier?.$case === "publicKey") obj.publicKey = exports.PublicKey.toJSON(message.verifier.publicKey);
			else if (message.verifier?.$case === "x509Certificate") obj.x509Certificate = sigstore_common_1.X509Certificate.toJSON(message.verifier.x509Certificate);
			if (message.keyDetails !== 0) obj.keyDetails = (0, sigstore_common_1.publicKeyDetailsToJSON)(message.keyDetails);
			return obj;
		}
	};
	exports.Signature = {
		fromJSON(object) {
			return {
				content: isSet(object.content) ? Buffer.from(bytesFromBase64(object.content)) : Buffer.alloc(0),
				verifier: isSet(object.verifier) ? exports.Verifier.fromJSON(object.verifier) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.content.length !== 0) obj.content = base64FromBytes(message.content);
			if (message.verifier !== void 0) obj.verifier = exports.Verifier.toJSON(message.verifier);
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_dsse$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.DSSELogEntryV002 = exports.DSSERequestV002 = void 0;
	const envelope_1 = require_envelope();
	const sigstore_common_1 = require_sigstore_common();
	const verifier_1 = require_verifier$1();
	exports.DSSERequestV002 = {
		fromJSON(object) {
			return {
				envelope: isSet(object.envelope) ? envelope_1.Envelope.fromJSON(object.envelope) : void 0,
				verifiers: globalThis.Array.isArray(object?.verifiers) ? object.verifiers.map((e) => verifier_1.Verifier.fromJSON(e)) : []
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.envelope !== void 0) obj.envelope = envelope_1.Envelope.toJSON(message.envelope);
			if (message.verifiers?.length) obj.verifiers = message.verifiers.map((e) => verifier_1.Verifier.toJSON(e));
			return obj;
		}
	};
	exports.DSSELogEntryV002 = {
		fromJSON(object) {
			return {
				payloadHash: isSet(object.payloadHash) ? sigstore_common_1.HashOutput.fromJSON(object.payloadHash) : void 0,
				signatures: globalThis.Array.isArray(object?.signatures) ? object.signatures.map((e) => verifier_1.Signature.fromJSON(e)) : []
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.payloadHash !== void 0) obj.payloadHash = sigstore_common_1.HashOutput.toJSON(message.payloadHash);
			if (message.signatures?.length) obj.signatures = message.signatures.map((e) => verifier_1.Signature.toJSON(e));
			return obj;
		}
	};
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_hashedrekord$1 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.HashedRekordLogEntryV002 = exports.HashedRekordRequestV002 = void 0;
	const sigstore_common_1 = require_sigstore_common();
	const verifier_1 = require_verifier$1();
	exports.HashedRekordRequestV002 = {
		fromJSON(object) {
			return {
				digest: isSet(object.digest) ? Buffer.from(bytesFromBase64(object.digest)) : Buffer.alloc(0),
				signature: isSet(object.signature) ? verifier_1.Signature.fromJSON(object.signature) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.digest.length !== 0) obj.digest = base64FromBytes(message.digest);
			if (message.signature !== void 0) obj.signature = verifier_1.Signature.toJSON(message.signature);
			return obj;
		}
	};
	exports.HashedRekordLogEntryV002 = {
		fromJSON(object) {
			return {
				data: isSet(object.data) ? sigstore_common_1.HashOutput.fromJSON(object.data) : void 0,
				signature: isSet(object.signature) ? verifier_1.Signature.fromJSON(object.signature) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.data !== void 0) obj.data = sigstore_common_1.HashOutput.toJSON(message.data);
			if (message.signature !== void 0) obj.signature = verifier_1.Signature.toJSON(message.signature);
			return obj;
		}
	};
	function bytesFromBase64(b64) {
		return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
	}
	function base64FromBytes(arr) {
		return globalThis.Buffer.from(arr).toString("base64");
	}
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_entry = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CreateEntryRequest = exports.Spec = exports.Entry = void 0;
	const dsse_1 = require_dsse$1();
	const hashedrekord_1 = require_hashedrekord$1();
	exports.Entry = {
		fromJSON(object) {
			return {
				kind: isSet(object.kind) ? globalThis.String(object.kind) : "",
				apiVersion: isSet(object.apiVersion) ? globalThis.String(object.apiVersion) : "",
				spec: isSet(object.spec) ? exports.Spec.fromJSON(object.spec) : void 0
			};
		},
		toJSON(message) {
			const obj = {};
			if (message.kind !== "") obj.kind = message.kind;
			if (message.apiVersion !== "") obj.apiVersion = message.apiVersion;
			if (message.spec !== void 0) obj.spec = exports.Spec.toJSON(message.spec);
			return obj;
		}
	};
	exports.Spec = {
		fromJSON(object) {
			return { spec: isSet(object.hashedRekordV002) ? {
				$case: "hashedRekordV002",
				hashedRekordV002: hashedrekord_1.HashedRekordLogEntryV002.fromJSON(object.hashedRekordV002)
			} : isSet(object.dsseV002) ? {
				$case: "dsseV002",
				dsseV002: dsse_1.DSSELogEntryV002.fromJSON(object.dsseV002)
			} : void 0 };
		},
		toJSON(message) {
			const obj = {};
			if (message.spec?.$case === "hashedRekordV002") obj.hashedRekordV002 = hashedrekord_1.HashedRekordLogEntryV002.toJSON(message.spec.hashedRekordV002);
			else if (message.spec?.$case === "dsseV002") obj.dsseV002 = dsse_1.DSSELogEntryV002.toJSON(message.spec.dsseV002);
			return obj;
		}
	};
	exports.CreateEntryRequest = {
		fromJSON(object) {
			return { spec: isSet(object.hashedRekordRequestV002) ? {
				$case: "hashedRekordRequestV002",
				hashedRekordRequestV002: hashedrekord_1.HashedRekordRequestV002.fromJSON(object.hashedRekordRequestV002)
			} : isSet(object.dsseRequestV002) ? {
				$case: "dsseRequestV002",
				dsseRequestV002: dsse_1.DSSERequestV002.fromJSON(object.dsseRequestV002)
			} : void 0 };
		},
		toJSON(message) {
			const obj = {};
			if (message.spec?.$case === "hashedRekordRequestV002") obj.hashedRekordRequestV002 = hashedrekord_1.HashedRekordRequestV002.toJSON(message.spec.hashedRekordRequestV002);
			else if (message.spec?.$case === "dsseRequestV002") obj.dsseRequestV002 = dsse_1.DSSERequestV002.toJSON(message.spec.dsseRequestV002);
			return obj;
		}
	};
	function isSet(value) {
		return value !== null && value !== void 0;
	}
}));
var require_v2 = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	}));
	var __exportStar = exports && exports.__exportStar || function(m, exports$1) {
		for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$1, p)) __createBinding(exports$1, m, p);
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	__exportStar(require_dsse$1(), exports);
	__exportStar(require_entry(), exports);
	__exportStar(require_hashedrekord$1(), exports);
	__exportStar(require_verifier$1(), exports);
}));
var require_dsse = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.DSSE_API_VERSION_V1 = void 0;
	exports.verifyDSSETLogBody = verifyDSSETLogBody;
	exports.verifyDSSETLogBodyV2 = verifyDSSETLogBodyV2;
	const error_1 = require_error();
	exports.DSSE_API_VERSION_V1 = "0.0.1";
	function verifyDSSETLogBody(tlogEntry, content) {
		switch (tlogEntry.apiVersion) {
			case exports.DSSE_API_VERSION_V1: return verifyDSSE001TLogBody(tlogEntry, content);
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported dsse version: ${tlogEntry.apiVersion}`
			});
		}
	}
	function verifyDSSETLogBodyV2(tlogEntry, content) {
		const spec = tlogEntry.spec?.spec;
		if (!spec) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: `missing dsse spec`
		});
		switch (spec.$case) {
			case "dsseV002": return verifyDSSE002TLogBody(spec.dsseV002, content);
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported version: ${spec.$case}`
			});
		}
	}
	function verifyDSSE001TLogBody(tlogEntry, content) {
		if (tlogEntry.spec.signatures?.length !== 1) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "signature count mismatch"
		});
		const tlogSig = tlogEntry.spec.signatures[0].signature;
		if (!content.compareSignature(Buffer.from(tlogSig, "base64"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "tlog entry signature mismatch"
		});
		const tlogHash = tlogEntry.spec.payloadHash?.value || "";
		if (!content.compareDigest(Buffer.from(tlogHash, "hex"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "DSSE payload hash mismatch"
		});
	}
	function verifyDSSE002TLogBody(spec, content) {
		if (spec.signatures?.length !== 1) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "signature count mismatch"
		});
		const tlogSig = spec.signatures[0].content;
		if (!content.compareSignature(tlogSig)) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "tlog entry signature mismatch"
		});
		const tlogHash = spec.payloadHash?.digest || Buffer.from("");
		if (!content.compareDigest(tlogHash)) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "DSSE payload hash mismatch"
		});
	}
}));
var require_hashedrekord = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.HASHEDREKORD_API_VERSION_V1 = void 0;
	exports.verifyHashedRekordTLogBody = verifyHashedRekordTLogBody;
	exports.verifyHashedRekordTLogBodyV2 = verifyHashedRekordTLogBodyV2;
	const error_1 = require_error();
	exports.HASHEDREKORD_API_VERSION_V1 = "0.0.1";
	function verifyHashedRekordTLogBody(tlogEntry, content) {
		switch (tlogEntry.apiVersion) {
			case exports.HASHEDREKORD_API_VERSION_V1: return verifyHashedrekord001TLogBody(tlogEntry, content);
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported hashedrekord version: ${tlogEntry.apiVersion}`
			});
		}
	}
	function verifyHashedRekordTLogBodyV2(tlogEntry, content) {
		const spec = tlogEntry.spec?.spec;
		if (!spec) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: `missing dsse spec`
		});
		switch (spec.$case) {
			case "hashedRekordV002": return verifyHashedrekord002TLogBody(spec.hashedRekordV002, content);
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported version: ${spec.$case}`
			});
		}
	}
	function verifyHashedrekord001TLogBody(tlogEntry, content) {
		const tlogSig = tlogEntry.spec.signature.content || "";
		if (!content.compareSignature(Buffer.from(tlogSig, "base64"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "signature mismatch"
		});
		const tlogDigest = tlogEntry.spec.data.hash?.value || "";
		if (!content.compareSignedDigest(Buffer.from(tlogDigest, "hex"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "digest mismatch"
		});
	}
	function verifyHashedrekord002TLogBody(spec, content) {
		const tlogSig = spec.signature?.content || Buffer.from("");
		if (!content.compareSignature(tlogSig)) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "signature mismatch"
		});
		const tlogHash = spec.data?.digest || Buffer.from("");
		if (!content.compareSignedDigest(tlogHash)) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "digest mismatch"
		});
	}
}));
var require_intoto = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyIntotoTLogBody = verifyIntotoTLogBody;
	const error_1 = require_error();
	function verifyIntotoTLogBody(tlogEntry, content) {
		switch (tlogEntry.apiVersion) {
			case "0.0.2": return verifyIntoto002TLogBody(tlogEntry, content);
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported intoto version: ${tlogEntry.apiVersion}`
			});
		}
	}
	function verifyIntoto002TLogBody(tlogEntry, content) {
		if (tlogEntry.spec.content.envelope.signatures?.length !== 1) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "signature count mismatch"
		});
		const tlogSig = base64Decode(tlogEntry.spec.content.envelope.signatures[0].sig);
		if (!content.compareSignature(Buffer.from(tlogSig, "base64"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "tlog entry signature mismatch"
		});
		const tlogHash = tlogEntry.spec.content.payloadHash?.value || "";
		if (!content.compareDigest(Buffer.from(tlogHash, "hex"))) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: "DSSE payload hash mismatch"
		});
	}
	function base64Decode(str) {
		return Buffer.from(str, "base64").toString("utf-8");
	}
}));
var require_checkpoint = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.LogCheckpoint = void 0;
	exports.verifyCheckpoint = verifyCheckpoint;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const CHECKPOINT_SEPARATOR = "\n\n";
	const SIGNATURE_REGEX = /\u2014 (\S+) (\S+)\n/g;
	function verifyCheckpoint(entry, tlogs) {
		const inclusionProof = entry.inclusionProof;
		const signedNote = SignedNote.fromString(inclusionProof.checkpoint.envelope);
		const checkpoint = LogCheckpoint.fromString(signedNote.note);
		if (!verifySignedNote(signedNote, tlogs)) throw new error_1.VerificationError({
			code: "TLOG_INCLUSION_PROOF_ERROR",
			message: "invalid checkpoint signature"
		});
		return checkpoint;
	}
	function verifySignedNote(signedNote, tlogs) {
		const data = Buffer.from(signedNote.note, "utf-8");
		return signedNote.signatures.some((signature) => {
			const tlog = tlogs.find((tlog) => core_1.crypto.bufferEqual(tlog.logID.subarray(0, 4), signature.keyHint) && tlog.baseURL.match(signature.name));
			if (!tlog) return false;
			return core_1.crypto.verify(data, tlog.publicKey, signature.signature);
		});
	}
	var SignedNote = class SignedNote {
		note;
		signatures;
		constructor(note, signatures) {
			this.note = note;
			this.signatures = signatures;
		}
		static fromString(envelope) {
			if (!envelope.includes(CHECKPOINT_SEPARATOR)) throw new error_1.VerificationError({
				code: "TLOG_INCLUSION_PROOF_ERROR",
				message: "missing checkpoint separator"
			});
			const split = envelope.indexOf(CHECKPOINT_SEPARATOR);
			const header = envelope.slice(0, split + 1);
			const matches = envelope.slice(split + 2).matchAll(SIGNATURE_REGEX);
			const signatures = Array.from(matches, (match) => {
				const [, name, signature] = match;
				const sigBytes = Buffer.from(signature, "base64");
				if (sigBytes.length < 5) throw new error_1.VerificationError({
					code: "TLOG_INCLUSION_PROOF_ERROR",
					message: "malformed checkpoint signature"
				});
				return {
					name,
					keyHint: sigBytes.subarray(0, 4),
					signature: sigBytes.subarray(4)
				};
			});
			if (signatures.length === 0) throw new error_1.VerificationError({
				code: "TLOG_INCLUSION_PROOF_ERROR",
				message: "no signatures found in checkpoint"
			});
			return new SignedNote(header, signatures);
		}
	};
	var LogCheckpoint = class LogCheckpoint {
		origin;
		logSize;
		logHash;
		rest;
		constructor(origin, logSize, logHash, rest) {
			this.origin = origin;
			this.logSize = logSize;
			this.logHash = logHash;
			this.rest = rest;
		}
		static fromString(note) {
			const lines = note.trimEnd().split("\n");
			if (lines.length < 3) throw new error_1.VerificationError({
				code: "TLOG_INCLUSION_PROOF_ERROR",
				message: "too few lines in checkpoint header"
			});
			const origin = lines[0];
			return new LogCheckpoint(origin, BigInt(lines[1]), Buffer.from(lines[2], "base64"), lines.slice(3));
		}
	};
	exports.LogCheckpoint = LogCheckpoint;
}));
var require_merkle = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyMerkleInclusion = verifyMerkleInclusion;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const RFC6962_LEAF_HASH_PREFIX = Buffer.from([0]);
	const RFC6962_NODE_HASH_PREFIX = Buffer.from([1]);
	function verifyMerkleInclusion(entry, checkpoint) {
		const inclusionProof = entry.inclusionProof;
		const logIndex = BigInt(inclusionProof.logIndex);
		const treeSize = BigInt(checkpoint.logSize);
		if (logIndex < 0n || logIndex >= treeSize) throw new error_1.VerificationError({
			code: "TLOG_INCLUSION_PROOF_ERROR",
			message: `invalid index: ${logIndex}`
		});
		const { inner, border } = decompInclProof(logIndex, treeSize);
		if (inclusionProof.hashes.length !== inner + border) throw new error_1.VerificationError({
			code: "TLOG_INCLUSION_PROOF_ERROR",
			message: "invalid hash count"
		});
		const innerHashes = inclusionProof.hashes.slice(0, inner);
		const borderHashes = inclusionProof.hashes.slice(inner);
		const calculatedHash = chainBorderRight(chainInner(hashLeaf(entry.canonicalizedBody), innerHashes, logIndex), borderHashes);
		if (!core_1.crypto.bufferEqual(calculatedHash, checkpoint.logHash)) throw new error_1.VerificationError({
			code: "TLOG_INCLUSION_PROOF_ERROR",
			message: "calculated root hash does not match inclusion proof"
		});
	}
	function decompInclProof(index, size) {
		const inner = innerProofSize(index, size);
		return {
			inner,
			border: onesCount(index >> BigInt(inner))
		};
	}
	function chainInner(seed, hashes, index) {
		return hashes.reduce((acc, h, i) => {
			if (index >> BigInt(i) & BigInt(1)) return hashChildren(h, acc);
			else return hashChildren(acc, h);
		}, seed);
	}
	function chainBorderRight(seed, hashes) {
		return hashes.reduce((acc, h) => hashChildren(h, acc), seed);
	}
	function innerProofSize(index, size) {
		return bitLength(index ^ size - BigInt(1));
	}
	function onesCount(num) {
		return num.toString(2).split("1").length - 1;
	}
	function bitLength(n) {
		if (n === 0n) return 0;
		return n.toString(2).length;
	}
	function hashChildren(left, right) {
		return core_1.crypto.digest("sha256", RFC6962_NODE_HASH_PREFIX, left, right);
	}
	function hashLeaf(leaf) {
		return core_1.crypto.digest("sha256", RFC6962_LEAF_HASH_PREFIX, leaf);
	}
}));
var require_set = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyTLogSET = verifyTLogSET;
	const core_1 = require_dist$1();
	const error_1 = require_error();
	const trust_1 = require_trust();
	function verifyTLogSET(entry, tlogs) {
		if (!(0, trust_1.filterTLogAuthorities)(tlogs, {
			logID: entry.logId.keyId,
			targetDate: /* @__PURE__ */ new Date(Number(entry.integratedTime) * 1e3)
		}).some((tlog) => {
			const payload = toVerificationPayload(entry);
			const data = Buffer.from(core_1.json.canonicalize(payload), "utf8");
			const signature = entry.inclusionPromise.signedEntryTimestamp;
			return core_1.crypto.verify(data, tlog.publicKey, signature);
		})) throw new error_1.VerificationError({
			code: "TLOG_INCLUSION_PROMISE_ERROR",
			message: "inclusion promise could not be verified"
		});
	}
	function toVerificationPayload(entry) {
		const { integratedTime, logIndex, logId, canonicalizedBody } = entry;
		return {
			body: canonicalizedBody.toString("base64"),
			integratedTime: Number(integratedTime),
			logIndex: Number(logIndex),
			logID: logId.keyId.toString("hex")
		};
	}
}));
var require_tlog = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.verifyTLogBody = verifyTLogBody;
	exports.verifyTLogInclusion = verifyTLogInclusion;
	const v2_1 = require_v2();
	const error_1 = require_error();
	const dsse_1 = require_dsse();
	const hashedrekord_1 = require_hashedrekord();
	const intoto_1 = require_intoto();
	const checkpoint_1 = require_checkpoint();
	const merkle_1 = require_merkle();
	const set_1 = require_set();
	function verifyTLogBody(entry, sigContent) {
		const { kind, version } = entry.kindVersion;
		const body = JSON.parse(entry.canonicalizedBody.toString("utf8"));
		if (kind !== body.kind || version !== body.apiVersion) throw new error_1.VerificationError({
			code: "TLOG_BODY_ERROR",
			message: `kind/version mismatch - expected: ${kind}/${version}, received: ${body.kind}/${body.apiVersion}`
		});
		switch (kind) {
			case "dsse": if (version == dsse_1.DSSE_API_VERSION_V1) return (0, dsse_1.verifyDSSETLogBody)(body, sigContent);
			else {
				const entryRekorV2 = v2_1.Entry.fromJSON(body);
				return (0, dsse_1.verifyDSSETLogBodyV2)(entryRekorV2, sigContent);
			}
			case "intoto": return (0, intoto_1.verifyIntotoTLogBody)(body, sigContent);
			case "hashedrekord": if (version == hashedrekord_1.HASHEDREKORD_API_VERSION_V1) return (0, hashedrekord_1.verifyHashedRekordTLogBody)(body, sigContent);
			else {
				const entryRekorV2 = v2_1.Entry.fromJSON(body);
				return (0, hashedrekord_1.verifyHashedRekordTLogBodyV2)(entryRekorV2, sigContent);
			}
			default: throw new error_1.VerificationError({
				code: "TLOG_BODY_ERROR",
				message: `unsupported kind: ${kind}`
			});
		}
	}
	function verifyTLogInclusion(entry, tlogAuthorities) {
		let inclusionVerified = false;
		if (isTLogEntryWithInclusionPromise(entry)) {
			(0, set_1.verifyTLogSET)(entry, tlogAuthorities);
			inclusionVerified = true;
		}
		if (isTLogEntryWithInclusionProof(entry)) {
			const checkpoint = (0, checkpoint_1.verifyCheckpoint)(entry, tlogAuthorities);
			(0, merkle_1.verifyMerkleInclusion)(entry, checkpoint);
			inclusionVerified = true;
		}
		if (!inclusionVerified) throw new error_1.VerificationError({
			code: "TLOG_MISSING_INCLUSION_ERROR",
			message: "inclusion could not be verified"
		});
	}
	function isTLogEntryWithInclusionPromise(entry) {
		return entry.inclusionPromise !== void 0;
	}
	function isTLogEntryWithInclusionProof(entry) {
		return entry.inclusionProof !== void 0;
	}
}));
var require_verifier = /* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Verifier = void 0;
	const util_1 = __require("util");
	const error_1 = require_error();
	const key_1 = require_key();
	const policy_1 = require_policy();
	const timestamp_1 = require_timestamp();
	const tlog_1 = require_tlog();
	var Verifier = class {
		trustMaterial;
		options;
		constructor(trustMaterial, options = {}) {
			this.trustMaterial = trustMaterial;
			this.options = {
				ctlogThreshold: options.ctlogThreshold ?? 1,
				tlogThreshold: options.tlogThreshold ?? 1,
				timestampThreshold: options.timestampThreshold ?? options.tsaThreshold ?? 1,
				tsaThreshold: 0
			};
		}
		verify(entity, policy) {
			const timestamps = this.verifyTimestamps(entity);
			const signer = this.verifySigningKey(entity, timestamps);
			this.verifyTLogs(entity);
			this.verifySignature(entity, signer);
			if (policy) this.verifyPolicy(policy, signer.identity || {});
			return signer;
		}
		verifyTimestamps(entity) {
			const timestamps = [];
			for (const timestamp of entity.timestamps) switch (timestamp.$case) {
				case "timestamp-authority":
					timestamps.push((0, timestamp_1.getTSATimestamp)(timestamp.timestamp, entity.signature.signature, this.trustMaterial.timestampAuthorities));
					break;
				case "transparency-log": {
					const result = (0, timestamp_1.getTLogTimestamp)(timestamp.tlogEntry);
					if (result) timestamps.push(result);
					break;
				}
			}
			if (containsDupes(timestamps)) throw new error_1.VerificationError({
				code: "TIMESTAMP_ERROR",
				message: "duplicate timestamp"
			});
			if (timestamps.length < this.options.timestampThreshold) throw new error_1.VerificationError({
				code: "TIMESTAMP_ERROR",
				message: `expected ${this.options.timestampThreshold} timestamps, got ${timestamps.length}`
			});
			return timestamps.map((t) => t.timestamp);
		}
		verifySigningKey({ key }, timestamps) {
			switch (key.$case) {
				case "public-key": return (0, key_1.verifyPublicKey)(key.hint, timestamps, this.trustMaterial);
				case "certificate": {
					const result = (0, key_1.verifyCertificate)(key.certificate, timestamps, this.trustMaterial);
					/* istanbul ignore next - no fixture */
					if (containsDupes(result.scts)) throw new error_1.VerificationError({
						code: "CERTIFICATE_ERROR",
						message: "duplicate SCT"
					});
					if (result.scts.length < this.options.ctlogThreshold) throw new error_1.VerificationError({
						code: "CERTIFICATE_ERROR",
						message: `expected ${this.options.ctlogThreshold} SCTs, got ${result.scts.length}`
					});
					return result.signer;
				}
			}
		}
		verifyTLogs({ signature: content, tlogEntries }) {
			let tlogCount = 0;
			tlogEntries.forEach((entry) => {
				tlogCount++;
				(0, tlog_1.verifyTLogInclusion)(entry, this.trustMaterial.tlogs);
				(0, tlog_1.verifyTLogBody)(entry, content);
			});
			if (tlogCount < this.options.tlogThreshold) throw new error_1.VerificationError({
				code: "TLOG_ERROR",
				message: `expected ${this.options.tlogThreshold} tlog entries, got ${tlogCount}`
			});
		}
		verifySignature(entity, signer) {
			if (!entity.signature.verifySignature(signer.key)) throw new error_1.VerificationError({
				code: "SIGNATURE_ERROR",
				message: "signature verification failed"
			});
		}
		verifyPolicy(policy, identity) {
			/* istanbul ignore else */
			if (policy.subjectAlternativeName) (0, policy_1.verifySubjectAlternativeName)(policy.subjectAlternativeName, identity.subjectAlternativeName);
			/* istanbul ignore else */
			if (policy.extensions) (0, policy_1.verifyExtensions)(policy.extensions, identity.extensions);
			/* istanbul ignore if */
			if (policy.oids) (0, policy_1.verifyOIDs)(policy.oids, identity.oids);
		}
	};
	exports.Verifier = Verifier;
	function containsDupes(arr) {
		for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) if ((0, util_1.isDeepStrictEqual)(arr[i], arr[j])) return true;
		return false;
	}
}));
var import_dist$2 = (/* @__PURE__ */ __commonJSMin$1(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.Verifier = exports.toTrustMaterial = exports.VerificationError = exports.PolicyError = exports.toSignedEntity = void 0;
	/* istanbul ignore file */
	var bundle_1 = require_bundle();
	Object.defineProperty(exports, "toSignedEntity", {
		enumerable: true,
		get: function() {
			return bundle_1.toSignedEntity;
		}
	});
	var error_1 = require_error();
	Object.defineProperty(exports, "PolicyError", {
		enumerable: true,
		get: function() {
			return error_1.PolicyError;
		}
	});
	Object.defineProperty(exports, "VerificationError", {
		enumerable: true,
		get: function() {
			return error_1.VerificationError;
		}
	});
	var trust_1 = require_trust();
	Object.defineProperty(exports, "toTrustMaterial", {
		enumerable: true,
		get: function() {
			return trust_1.toTrustMaterial;
		}
	});
	var verifier_1 = require_verifier();
	Object.defineProperty(exports, "Verifier", {
		enumerable: true,
		get: function() {
			return verifier_1.Verifier;
		}
	});
})))();
var import_dist = require_dist$2();
var import_dist$1 = require_dist$3();
var TRAILING_SLASHES_RE = /\/+$/;
/** Canonicalize a signed source repository URL, or return null when it is unsafe. */
function canonicalizeRepositoryUrl(value) {
	try {
		const url = new URL(value);
		if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.port) return null;
		let path = url.pathname;
		if (path !== "/") path = path.replace(TRAILING_SLASHES_RE, "") || "/";
		return `https://${url.hostname.toLowerCase()}${path}`;
	} catch {
		return null;
	}
}
var sigstore_public_good_v1_default = {
	mediaType: "application/vnd.dev.sigstore.trustedroot+json;version=0.1",
	tlogs: [{
		"baseUrl": "https://rekor.sigstore.dev",
		"hashAlgorithm": "SHA2_256",
		"publicKey": {
			"rawBytes": "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE2G2Y+2tabdTV5BcGiBIx0a9fAFwrkBbmLSGtks4L3qX6yYY0zufBnhC8Ur/iy55GhWP/9A/bY2LhC30M9+RYtw==",
			"keyDetails": "PKIX_ECDSA_P256_SHA_256",
			"validFor": { "start": "2021-01-12T11:53:27Z" }
		},
		"logId": { "keyId": "wNI9atQGlz+VWfO6LRygH4QUfY/8W4RFwiT5i5WRgB0=" }
	}, {
		"baseUrl": "https://log2025-1.rekor.sigstore.dev",
		"hashAlgorithm": "SHA2_256",
		"publicKey": {
			"rawBytes": "MCowBQYDK2VwAyEAt8rlp1knGwjfbcXAYPYAkn0XiLz1x8O4t0YkEhie244=",
			"keyDetails": "PKIX_ED25519",
			"validFor": { "start": "2025-09-23T00:00:00Z" }
		},
		"logId": { "keyId": "zxGZFVvd0FEmjR8WrFwMdcAJ9vtaY/QXf44Y1wUeP6A=" }
	}],
	certificateAuthorities: [{
		"subject": {
			"organization": "sigstore.dev",
			"commonName": "sigstore"
		},
		"uri": "https://fulcio.sigstore.dev",
		"certChain": { "certificates": [{ "rawBytes": "MIIB+DCCAX6gAwIBAgITNVkDZoCiofPDsy7dfm6geLbuhzAKBggqhkjOPQQDAzAqMRUwEwYDVQQKEwxzaWdzdG9yZS5kZXYxETAPBgNVBAMTCHNpZ3N0b3JlMB4XDTIxMDMwNzAzMjAyOVoXDTMxMDIyMzAzMjAyOVowKjEVMBMGA1UEChMMc2lnc3RvcmUuZGV2MREwDwYDVQQDEwhzaWdzdG9yZTB2MBAGByqGSM49AgEGBSuBBAAiA2IABLSyA7Ii5k+pNO8ZEWY0ylemWDowOkNa3kL+GZE5Z5GWehL9/A9bRNA3RbrsZ5i0JcastaRL7Sp5fp/jD5dxqc/UdTVnlvS16an+2Yfswe/QuLolRUCrcOE2+2iA5+tzd6NmMGQwDgYDVR0PAQH/BAQDAgEGMBIGA1UdEwEB/wQIMAYBAf8CAQEwHQYDVR0OBBYEFMjFHQBBmiQpMlEk6w2uSu1KBtPsMB8GA1UdIwQYMBaAFMjFHQBBmiQpMlEk6w2uSu1KBtPsMAoGCCqGSM49BAMDA2gAMGUCMH8liWJfMui6vXXBhjDgY4MwslmN/TJxVe/83WrFomwmNf056y1X48F9c4m3a3ozXAIxAKjRay5/aj/jsKKGIkmQatjI8uupHr/+CxFvaJWmpYqNkLDGRU+9orzh5hI2RrcuaQ==" }] },
		"validFor": {
			"start": "2021-03-07T03:20:29Z",
			"end": "2022-12-31T23:59:59.999Z"
		}
	}, {
		"subject": {
			"organization": "sigstore.dev",
			"commonName": "sigstore"
		},
		"uri": "https://fulcio.sigstore.dev",
		"certChain": { "certificates": [{ "rawBytes": "MIICGjCCAaGgAwIBAgIUALnViVfnU0brJasmRkHrn/UnfaQwCgYIKoZIzj0EAwMwKjEVMBMGA1UEChMMc2lnc3RvcmUuZGV2MREwDwYDVQQDEwhzaWdzdG9yZTAeFw0yMjA0MTMyMDA2MTVaFw0zMTEwMDUxMzU2NThaMDcxFTATBgNVBAoTDHNpZ3N0b3JlLmRldjEeMBwGA1UEAxMVc2lnc3RvcmUtaW50ZXJtZWRpYXRlMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAE8RVS/ysH+NOvuDZyPIZtilgUF9NlarYpAd9HP1vBBH1U5CV77LSS7s0ZiH4nE7Hv7ptS6LvvR/STk798LVgMzLlJ4HeIfF3tHSaexLcYpSASr1kS0N/RgBJz/9jWCiXno3sweTAOBgNVHQ8BAf8EBAMCAQYwEwYDVR0lBAwwCgYIKwYBBQUHAwMwEgYDVR0TAQH/BAgwBgEB/wIBADAdBgNVHQ4EFgQU39Ppz1YkEZb5qNjpKFWixi4YZD8wHwYDVR0jBBgwFoAUWMAeX5FFpWapesyQoZMi0CrFxfowCgYIKoZIzj0EAwMDZwAwZAIwPCsQK4DYiZYDPIaDi5HFKnfxXx6ASSVmERfsynYBiX2X6SJRnZU84/9DZdnFvvxmAjBOt6QpBlc4J/0DxvkTCqpclvziL6BCCPnjdlIB3Pu3BxsPmygUY7Ii2zbdCdliiow=" }, { "rawBytes": "MIIB9zCCAXygAwIBAgIUALZNAPFdxHPwjeDloDwyYChAO/4wCgYIKoZIzj0EAwMwKjEVMBMGA1UEChMMc2lnc3RvcmUuZGV2MREwDwYDVQQDEwhzaWdzdG9yZTAeFw0yMTEwMDcxMzU2NTlaFw0zMTEwMDUxMzU2NThaMCoxFTATBgNVBAoTDHNpZ3N0b3JlLmRldjERMA8GA1UEAxMIc2lnc3RvcmUwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAAT7XeFT4rb3PQGwS4IajtLk3/OlnpgangaBclYpsYBr5i+4ynB07ceb3LP0OIOZdxexX69c5iVuyJRQ+Hz05yi+UF3uBWAlHpiS5sh0+H2GHE7SXrk1EC5m1Tr19L9gg92jYzBhMA4GA1UdDwEB/wQEAwIBBjAPBgNVHRMBAf8EBTADAQH/MB0GA1UdDgQWBBRYwB5fkUWlZql6zJChkyLQKsXF+jAfBgNVHSMEGDAWgBRYwB5fkUWlZql6zJChkyLQKsXF+jAKBggqhkjOPQQDAwNpADBmAjEAj1nHeXZp+13NWBNa+EDsDP8G1WWg1tCMWP/WHPqpaVo0jhsweNFZgSs0eE7wYI4qAjEA2WB9ot98sIkoF3vZYdd3/VtWB5b9TNMea7Ix/stJ5TfcLLeABLE4BNJOsQ4vnBHJ" }] },
		"validFor": { "start": "2022-04-13T20:06:15Z" }
	}],
	ctlogs: [{
		"baseUrl": "https://ctfe.sigstore.dev/test",
		"hashAlgorithm": "SHA2_256",
		"publicKey": {
			"rawBytes": "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEbfwR+RJudXscgRBRpKX1XFDy3PyudDxz/SfnRi1fT8ekpfBd2O1uoz7jr3Z8nKzxA69EUQ+eFCFI3zeubPWU7w==",
			"keyDetails": "PKIX_ECDSA_P256_SHA_256",
			"validFor": {
				"start": "2021-03-14T00:00:00Z",
				"end": "2022-10-31T23:59:59.999Z"
			}
		},
		"logId": { "keyId": "CGCS8ChS/2hF0dFrJ4ScRWcYrBY9wzjSbea8IgY2b3I=" }
	}, {
		"baseUrl": "https://ctfe.sigstore.dev/2022",
		"hashAlgorithm": "SHA2_256",
		"publicKey": {
			"rawBytes": "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEiPSlFi0CmFTfEjCUqF9HuCEcYXNKAaYalIJmBZ8yyezPjTqhxrKBpMnaocVtLJBI1eM3uXnQzQGAJdJ4gs9Fyw==",
			"keyDetails": "PKIX_ECDSA_P256_SHA_256",
			"validFor": { "start": "2022-10-20T00:00:00Z" }
		},
		"logId": { "keyId": "3T0wasbHETJjGR4cmWc3AqJKXrjePK3/h4pygC8p7o4=" }
	}],
	timestampAuthorities: [{
		"subject": {
			"organization": "sigstore.dev",
			"commonName": "sigstore-tsa-selfsigned"
		},
		"uri": "https://timestamp.sigstore.dev/api/v1/timestamp",
		"certChain": { "certificates": [{ "rawBytes": "MIICEDCCAZagAwIBAgIUOhNULwyQYe68wUMvy4qOiyojiwwwCgYIKoZIzj0EAwMwOTEVMBMGA1UEChMMc2lnc3RvcmUuZGV2MSAwHgYDVQQDExdzaWdzdG9yZS10c2Etc2VsZnNpZ25lZDAeFw0yNTA0MDgwNjU5NDNaFw0zNTA0MDYwNjU5NDNaMC4xFTATBgNVBAoTDHNpZ3N0b3JlLmRldjEVMBMGA1UEAxMMc2lnc3RvcmUtdHNhMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAE4ra2Z8hKNig2T9kFjCAToGG30jky+WQv3BzL+mKvh1SKNR/UwuwsfNCg4sryoYAd8E6isovVA3M4aoNdm9QDi50Z8nTEyvqgfDPtTIwXItfiW/AFf1V7uwkbkAoj0xxco2owaDAOBgNVHQ8BAf8EBAMCB4AwHQYDVR0OBBYEFIn9eUOHz9BlRsMCRscsc1t9tOsDMB8GA1UdIwQYMBaAFJjsAe9/u1H/1JUeb4qImFMHic6/MBYGA1UdJQEB/wQMMAoGCCsGAQUFBwMIMAoGCCqGSM49BAMDA2gAMGUCMDtpsV/6KaO0qyF/UMsX2aSUXKQFdoGTptQGc0ftq1csulHPGG6dsmyMNd3JB+G3EQIxAOajvBcjpJmKb4Nv+2Taoj8Uc5+b6ih6FXCCKraSqupe07zqswMcXJTe1cExvHvvlw==" }, { "rawBytes": "MIIB9zCCAXygAwIBAgIUV7f0GLDOoEzIh8LXSW80OJiUp14wCgYIKoZIzj0EAwMwOTEVMBMGA1UEChMMc2lnc3RvcmUuZGV2MSAwHgYDVQQDExdzaWdzdG9yZS10c2Etc2VsZnNpZ25lZDAeFw0yNTA0MDgwNjU5NDNaFw0zNTA0MDYwNjU5NDNaMDkxFTATBgNVBAoTDHNpZ3N0b3JlLmRldjEgMB4GA1UEAxMXc2lnc3RvcmUtdHNhLXNlbGZzaWduZWQwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAAQUQNtfRT/ou3YATa6wB/kKTe70cfJwyRIBovMnt8RcJph/COE82uyS6FmppLLL1VBPGcPfpQPYJNXzWwi8icwhKQ6W/Qe2h3oebBb2FHpwNJDqo+TMaC/tdfkv/ElJB72jRTBDMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEAMB0GA1UdDgQWBBSY7AHvf7tR/9SVHm+KiJhTB4nOvzAKBggqhkjOPQQDAwNpADBmAjEAwGEGrfGZR1cen1R8/DTVMI943LssZmJRtDp/i7SfGHmGRP6gRbuj9vOK3b67Z0QQAjEAuT2H673LQEaHTcyQSZrkp4mX7WwkmF+sVbkYY5mXN+RMH13KUEHHOqASaemYWK/E" }] },
		"validFor": { "start": "2025-07-04T00:00:00Z" }
	}]
};
var STATEMENT_TYPE = "https://in-toto.io/Statement/v1";
var PREDICATE_TYPE = "https://slsa.dev/provenance/v1";
var LEGACY_GITHUB_WORKFLOW_BUILD_TYPE = "https://slsa-framework.github.io/github-actions-buildtypes/workflow/v1";
var GITHUB_WORKFLOW_BUILD_TYPE = "https://actions.github.io/buildtypes/workflow/v1";
var LEGACY_GITHUB_HOSTED_BUILDER_ID = "https://github.com/actions/runner/github-hosted";
var GITHUB_HOSTED_RUNNER = "github-hosted";
var GITHUB_OIDC_ISSUER = "https://token.actions.githubusercontent.com";
var DSSE_PAYLOAD_TYPE = "application/vnd.in-toto+json";
var FULCIO_OID_PREFIX = "1.3.6.1.4.1.57264.1.";
var GIT_COMMIT_RE = /^[0-9a-f]{40}$/;
var GITHUB_WORKFLOW_PATH_RE = /^\.github\/workflows\/.+\.ya?ml$/;
var DECIMAL_RE = /^[1-9][0-9]*$/;
var BASE64_RE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
var HEX_RE = /^[0-9a-f]+$/;
var REGEX_META_RE = /[\\^$.*+?()[\]{}|]/g;
var SUPPORTED_SUBJECT_DIGESTS = /* @__PURE__ */ new Map([
	["sha256", 32],
	["sha384", 48],
	["sha512", 64]
]);
var decoder$1 = new TextDecoder("utf-8", {
	fatal: true,
	ignoreBOM: false
});
var verifier = new import_dist$2.Verifier((0, import_dist$2.toTrustMaterial)(import_dist$1.TrustedRoot.fromJSON(sigstore_public_good_v1_default)), {
	tlogThreshold: 1,
	ctlogThreshold: 1,
	timestampThreshold: 1
});
var GitHubProvenanceVerifier = class {
	async verify(input) {
		try {
			const snapshot = snapshotInput(input);
			if (!(await verifyMultihash(snapshot.document, snapshot.reference.checksum)).success) return unverifiable();
			const serializedBundle = parseJson(snapshot.document);
			const expected = validateStatement(parseStatement(serializedBundle), snapshot);
			const bundle = (0, import_dist.bundleFromJSON)(serializedBundle);
			validateSignerIdentity(verifier.verify((0, import_dist$2.toSignedEntity)(bundle), {
				subjectAlternativeName: exactRegexPattern(expected.signerId),
				extensions: { issuer: GITHUB_OIDC_ISSUER }
			}).identity, expected);
			return {
				success: true,
				value: {
					predicateType: PREDICATE_TYPE,
					artifactDigest: expected.artifactDigest,
					sourceRepository: expected.repository,
					builderId: expected.builderId,
					repositoryId: expected.repositoryId,
					workflowRef: expected.workflowRef,
					commitSha: expected.commitSha,
					invocationId: expected.invocationId
				}
			};
		} catch {
			return unverifiable();
		}
	}
};
function snapshotInput(input) {
	return {
		document: new Uint8Array(input.document),
		reference: {
			builderId: input.reference.builderId,
			checksum: input.reference.checksum,
			predicateType: input.reference.predicateType,
			sourceRepository: input.reference.sourceRepository,
			url: input.reference.url
		},
		artifactDigest: new Uint8Array(input.artifactDigest),
		artifactDigests: input.artifactDigests?.map((digest) => new Uint8Array(digest)),
		profileRepository: input.profileRepository
	};
}
function exactRegexPattern(value) {
	return `^${value.replace(REGEX_META_RE, "\\$&")}$`;
}
function parseJson(document) {
	return JSON.parse(decoder$1.decode(document));
}
function parseStatement(serializedBundle) {
	const bundle = requireObject(serializedBundle);
	const mediaType = requireString(bundle.mediaType);
	if (mediaType !== import_dist.BUNDLE_V03_MEDIA_TYPE && mediaType !== import_dist.BUNDLE_V03_LEGACY_MEDIA_TYPE) throw new Error("Unsupported Sigstore bundle format");
	if ("messageSignature" in bundle || !("dsseEnvelope" in bundle)) throw new Error("Only DSSE Sigstore bundles are supported");
	const envelope = requireObject(bundle.dsseEnvelope);
	if (requireString(envelope.payloadType) !== DSSE_PAYLOAD_TYPE) throw new Error("Unsupported DSSE payload type");
	const statement = requireObject(JSON.parse(decoder$1.decode(decodeBase64(requireString(envelope.payload)))));
	const statementType = requireString(statement._type);
	const predicateType = requireString(statement.predicateType);
	if (statementType !== STATEMENT_TYPE || predicateType !== PREDICATE_TYPE || !Array.isArray(statement.subject)) throw new Error("Unsupported provenance statement");
	return {
		_type: statementType,
		subject: statement.subject,
		predicateType,
		predicate: requireObject(statement.predicate)
	};
}
function validateStatement(statement, input) {
	if (input.reference.predicateType !== PREDICATE_TYPE) throw new Error("Provenance predicate reference mismatch");
	const artifactDigest = validateArtifactSubject(statement.subject, [input.artifactDigest, ...input.artifactDigests ?? []]);
	const profileRepository = requireRepository(input.profileRepository);
	const referenceRepository = requireRepository(input.reference.sourceRepository);
	const buildDefinition = requireObject(statement.predicate.buildDefinition);
	const buildType = requireString(buildDefinition.buildType);
	if (buildType !== GITHUB_WORKFLOW_BUILD_TYPE && buildType !== LEGACY_GITHUB_WORKFLOW_BUILD_TYPE) throw new Error("Unsupported SLSA build type");
	const workflow = requireObject(requireObject(buildDefinition.externalParameters).workflow);
	const attestedRepository = requireRepository(requireString(workflow.repository));
	if (attestedRepository !== referenceRepository || referenceRepository !== profileRepository) throw new Error("Repository identity mismatch");
	const workflowPath = requireString(workflow.path);
	const workflowRef = requireString(workflow.ref);
	if (!GITHUB_WORKFLOW_PATH_RE.test(workflowPath)) throw new Error("Unsupported GitHub workflow path");
	if (!workflowRef.startsWith("refs/")) throw new Error("Invalid GitHub workflow ref");
	const builderId = `${attestedRepository}/${workflowPath}@${workflowRef}`;
	if (builderId !== input.reference.builderId) throw new Error("Workflow identity mismatch");
	const github = requireObject(requireObject(buildDefinition.internalParameters).github);
	const repositoryId = requireDecimalString(github.repository_id);
	const runDetails = requireObject(statement.predicate.runDetails);
	const invocationId = requireHttpsUrl(requireString(requireObject(runDetails.metadata).invocationId));
	const slsaBuilderId = requireString(requireObject(runDetails.builder).id);
	const signerPrefix = `${attestedRepository}/`;
	const signerSuffix = `@${workflowRef}`;
	const signerPath = slsaBuilderId.slice(signerPrefix.length, -signerSuffix.length);
	if (!(buildType === LEGACY_GITHUB_WORKFLOW_BUILD_TYPE ? slsaBuilderId === LEGACY_GITHUB_HOSTED_BUILDER_ID : slsaBuilderId.startsWith(signerPrefix) && slsaBuilderId.endsWith(signerSuffix) && GITHUB_WORKFLOW_PATH_RE.test(signerPath) && github.runner_environment === GITHUB_HOSTED_RUNNER)) throw new Error("Unsupported GitHub Actions runner class");
	const dependencies = buildDefinition.resolvedDependencies;
	if (!Array.isArray(dependencies)) throw new Error("Missing resolved dependency");
	const expectedUri = `git+${attestedRepository}@${workflowRef}`;
	const matching = dependencies.filter((dependency) => requireString(requireObject(dependency).uri) === expectedUri);
	if (matching.length !== 1) throw new Error("Ambiguous resolved dependency");
	const commitSha = requireString(requireObject(requireObject(matching[0]).digest).gitCommit);
	if (!GIT_COMMIT_RE.test(commitSha)) throw new Error("Invalid Git commit digest");
	return {
		artifactDigest,
		repository: attestedRepository,
		builderId,
		signerId: buildType === LEGACY_GITHUB_WORKFLOW_BUILD_TYPE ? builderId : slsaBuilderId,
		workflowRef,
		commitSha,
		repositoryId,
		invocationId
	};
}
function validateArtifactSubject(subjects, artifactDigests) {
	for (const value of subjects) {
		const digest = requireObject(requireObject(value).digest);
		for (const [algorithm, expectedLength] of SUPPORTED_SUBJECT_DIGESTS) {
			if (!(algorithm in digest)) continue;
			const bytes = decodeHex(requireString(digest[algorithm]));
			if (bytes.byteLength !== expectedLength) throw new Error("Invalid subject digest length");
			const matched = artifactDigests.find((candidate) => compareDigestBytes(bytes, candidate));
			if (matched) return new Uint8Array(matched);
		}
	}
	throw new Error("Artifact digest mismatch");
}
function validateSignerIdentity(identity, expected) {
	if (identity?.subjectAlternativeName !== expected.signerId || identity.extensions?.issuer !== GITHUB_OIDC_ISSUER) throw new Error("Certificate identity mismatch");
	const oids = identity.oids ?? [];
	const issuer = readRequiredOid(oids, 8);
	const buildSignerUri = readRequiredOid(oids, 9);
	const buildSignerDigest = readRequiredOid(oids, 10);
	const runnerEnvironment = readRequiredOid(oids, 11);
	const sourceRepository = requireRepository(readRequiredOid(oids, 12));
	const sourceDigest = readRequiredOid(oids, 13);
	const sourceRef = readRequiredOid(oids, 14);
	const repositoryId = readRequiredOid(oids, 15);
	const buildConfigUri = readRequiredOid(oids, 18);
	const buildConfigDigest = readRequiredOid(oids, 19);
	const invocationId = readRequiredOid(oids, 21);
	if (issuer !== GITHUB_OIDC_ISSUER || buildSignerUri !== expected.signerId || buildConfigUri !== expected.builderId || buildSignerDigest !== expected.commitSha || runnerEnvironment !== GITHUB_HOSTED_RUNNER || sourceDigest !== expected.commitSha || buildConfigDigest !== expected.commitSha || sourceRepository !== expected.repository || sourceRef !== expected.workflowRef || repositoryId !== expected.repositoryId || invocationId !== expected.invocationId) throw new Error("Certificate and predicate identity mismatch");
}
function readRequiredOid(oids, suffix) {
	const expectedOid = `${FULCIO_OID_PREFIX}${suffix}`;
	const matches = oids.filter((pair) => pair.oid?.id.join(".") === expectedOid);
	if (matches.length !== 1) throw new Error("Missing or duplicate Fulcio identity OID");
	const value = matches[0]?.value;
	if (!value) throw new Error("Missing Fulcio identity OID value");
	return decodeDerUtf8String(value);
}
function decodeDerUtf8String(value) {
	if (value[0] !== 12 || value.byteLength < 2) throw new Error("Malformed DER UTF8String");
	const firstLength = value[1];
	if (firstLength === void 0) throw new Error("Malformed DER UTF8String");
	let offset = 2;
	let length;
	if (firstLength < 128) length = firstLength;
	else {
		const lengthBytes = firstLength & 127;
		if (lengthBytes === 0 || lengthBytes > 2 || value.byteLength < 2 + lengthBytes) throw new Error("Malformed DER UTF8String length");
		length = 0;
		for (let index = 0; index < lengthBytes; index += 1) length = length * 256 + (value[offset + index] ?? 0);
		if (length < 128 || lengthBytes === 2 && length < 256) throw new Error("Non-canonical DER UTF8String length");
		offset += lengthBytes;
	}
	if (length === 0 || offset + length !== value.byteLength) throw new Error("Malformed DER UTF8String value");
	return decoder$1.decode(value.subarray(offset));
}
function requireRepository(value) {
	const repository = canonicalizeRepositoryUrl(value);
	if (!repository) throw new Error("Invalid repository URL");
	return repository;
}
function requireHttpsUrl(value) {
	const url = new URL(value);
	if (url.protocol !== "https:" || url.username || url.password || url.hash || url.port || url.toString() !== value) throw new Error("Invalid HTTPS URL");
	return value;
}
function requireDecimalString(value) {
	const result = requireString(value);
	if (!DECIMAL_RE.test(result)) throw new Error("Invalid decimal identity");
	return result;
}
function requireObject(value) {
	if (!isRecord$1(value)) throw new Error("Expected an object");
	return value;
}
function isRecord$1(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function requireString(value) {
	if (typeof value !== "string" || value.length === 0) throw new Error("Expected a string");
	return value;
}
function decodeBase64(value) {
	if (!BASE64_RE.test(value)) throw new Error("Invalid base64");
	return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}
function decodeHex(value) {
	if (!HEX_RE.test(value) || value.length % 2 !== 0) throw new Error("Invalid hexadecimal digest");
	return Uint8Array.from(value.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16));
}
function unverifiable() {
	return verificationError("PROVENANCE_UNVERIFIABLE", "The supplied provenance could not be verified.");
}
var DEFAULT_POLICY = {
	requireProvenance: false,
	confirmation: "escalation-only",
	approvers: []
};
/** Validate signed profile/release records without evaluating provenance evidence. */
async function inspectPackageReleaseRecords(input) {
	const profile = await parseLexicon(profile_exports.mainSchema, input.profile);
	if (!profile) return failed("PROFILE_LEXICON_INVALID", "The package profile is malformed.");
	if (!isPluginSlug(input.package)) return failed("RELEASE_PACKAGE_MISMATCH", "The expected package slug is invalid.");
	const expectedProfileId = `at://${input.publisherDid}/${NSID.packageProfile}/${input.package}`;
	if (profile.id !== expectedProfileId || profile.slug !== void 0 && profile.slug !== input.package) return failed("PROFILE_ID_MISMATCH", "The profile does not match its authoritative record identity.");
	let profileExtension = null;
	let repository = null;
	let policy = {
		...DEFAULT_POLICY,
		approvers: []
	};
	const rawProfileExtension = isRecord(profile.extensions) ? profile.extensions[NSID.packageProfileExtension] : void 0;
	if (rawProfileExtension === void 0) {
		if (profile.extensions !== void 0 && !isRecord(profile.extensions)) return failed("PROFILE_EXTENSION_INVALID", "The signed repository extension is malformed.");
	} else {
		profileExtension = await parseLexicon(profileExtension_exports.mainSchema, rawProfileExtension);
		if (!profileExtension) return failed("PROFILE_EXTENSION_INVALID", "The signed repository extension is malformed.");
		repository = canonicalizeRepositoryUrl(profileExtension.repository);
		if (!repository || repository !== profileExtension.repository) return failed("PROFILE_REPOSITORY_INVALID", "The signed repository anchor is not canonical HTTPS.");
		const normalizedPolicy = normalizePolicy(profileExtension.releasePolicy);
		if (!normalizedPolicy) return failed("PROFILE_POLICY_INVALID", "The signed release policy is invalid.");
		policy = normalizedPolicy;
	}
	const release = await parseLexicon(release_exports.mainSchema, input.release);
	if (!release) return failed("RELEASE_LEXICON_INVALID", "The package release is malformed.");
	if (release.package !== input.package) return failed("RELEASE_PACKAGE_MISMATCH", "The release package does not match the requested package.");
	if (!isComparablePluginVersion(release.version)) return failed("RELEASE_VERSION_INVALID", "The release version is not canonical semver.");
	if (release.version !== input.version) return failed("RELEASE_VERSION_MISMATCH", "The release version does not match the requested version.");
	if (input.rkey !== `${input.package}:${release.version}`) return failed("RELEASE_RKEY_MISMATCH", "The release record key does not match package and version.");
	const artifactFailure = validateArtifacts(release);
	if (artifactFailure) return failed(artifactFailure.code, artifactFailure.message);
	const authFailure = unsupportedAuth(release);
	if (authFailure) return failed(authFailure.code, authFailure.message, "not-checked", authFailure.details);
	if (release.extensions === void 0) return failed("RELEASE_EXTENSION_MISSING", "The EmDash release extension is absent.");
	if (!isRecord(release.extensions)) return failed("RELEASE_EXTENSION_INVALID", "The EmDash release extension is malformed.");
	const rawReleaseExtension = release.extensions[NSID.packageReleaseExtension];
	if (rawReleaseExtension === void 0) return failed("RELEASE_EXTENSION_MISSING", "The EmDash release extension is absent.");
	const releaseExtension = await parseLexicon(releaseExtension_exports.mainSchema, rawReleaseExtension);
	if (!releaseExtension) return failed("RELEASE_EXTENSION_INVALID", "The EmDash release extension is malformed.");
	if (!isRecord(rawReleaseExtension) || hasUnknownDeclaredAccessKey(rawReleaseExtension["declaredAccess"])) return failed("RELEASE_EXTENSION_INVALID", "The EmDash release extension declares an unknown access category or operation.");
	const declaredAccess = canonicalizeDeclaredAccess(releaseExtension.declaredAccess);
	return {
		success: true,
		status: "inspected",
		code: "VERIFIED",
		reasons: [{
			code: "VERIFIED",
			message: "The signed package records are valid."
		}],
		provenance: { status: "not-checked" },
		value: {
			profile,
			release,
			profileExtension,
			releaseExtension,
			repository,
			policy,
			declaredAccess
		}
	};
}
async function verifyPackageReleaseRecordsInternal(input, defaultVerifier) {
	const inspection = await inspectPackageReleaseRecords(input);
	if (!inspection.success) return inspection;
	const context = inspection.value;
	const { policy, release, releaseExtension, repository } = context;
	if (!releaseExtension.provenance) {
		if (policy.requireProvenance) return failed("PROVENANCE_REQUIRED", "The signed policy requires provenance, but the release has none.", "absent-required");
		return {
			success: true,
			status: "unattested",
			code: "PROVENANCE_ABSENT_OPTIONAL",
			reasons: [{
				code: "PROVENANCE_ABSENT_OPTIONAL",
				message: "The release has no provenance and the signed policy permits it."
			}],
			provenance: { status: "absent-optional" },
			value: context
		};
	}
	if (repository === null) return failed("PROVENANCE_UNVERIFIABLE", "The release supplies provenance, but its signed profile has no repository anchor.", "failed");
	if (!input.provenance) return failed("PROVENANCE_UNVERIFIABLE", "The release supplies provenance, but no verification evidence was provided.", "failed");
	const artifactChecksum = decodeMultihash(release.artifacts.package.checksum);
	if (!artifactChecksum.success) return failed(artifactChecksum.error.code, artifactChecksum.error.message, "failed");
	if (!compareDigestBytes(input.provenance.artifactDigest, artifactChecksum.value.digest)) return failed("CHECKSUM_MISMATCH", "The artifact digest does not match the signed package checksum.", "failed");
	const verifier = input.provenance.verifier ?? defaultVerifier;
	if (!verifier) return failed("PROVENANCE_UNVERIFIABLE", "The supplied provenance verifier is unavailable.", "failed");
	let provenanceResult;
	try {
		provenanceResult = await verifier.verify({
			document: input.provenance.document,
			reference: releaseExtension.provenance,
			artifactDigest: input.provenance.artifactDigest,
			artifactDigests: input.provenance.artifactDigests,
			profileRepository: repository
		});
	} catch {
		return failed("PROVENANCE_UNVERIFIABLE", "The supplied provenance could not be verified.", "failed");
	}
	if (!provenanceResult.success) return failed(provenanceResult.error.code, provenanceResult.error.message, "failed");
	return {
		success: true,
		status: "verified",
		code: "VERIFIED",
		reasons: [{
			code: "VERIFIED",
			message: "The signed records and provenance are valid."
		}],
		provenance: { status: "verified" },
		value: {
			...context,
			verifiedProvenance: provenanceResult.value
		}
	};
}
function verifyPackageReleaseRecordsWithDefaultVerifier(input, defaultVerifier) {
	return verifyPackageReleaseRecordsInternal(input, defaultVerifier);
}
function normalizePolicy(value) {
	if (!value) return {
		...DEFAULT_POLICY,
		approvers: []
	};
	const confirmation = value.confirmation ?? DEFAULT_POLICY.confirmation;
	if (!isConfirmation(confirmation)) return null;
	const approvers = value.approvers ?? [];
	if (new Set(approvers).size !== approvers.length) return null;
	return {
		requireProvenance: value.requireProvenance ?? false,
		confirmation,
		approvers: [...approvers]
	};
}
function isConfirmation(value) {
	return value === "always" || value === "escalation-only";
}
function isComparablePluginVersion(value) {
	if (!isPluginVersion(value)) return false;
	const prereleaseSeparator = value.indexOf("-");
	return value.slice(0, prereleaseSeparator === -1 ? void 0 : prereleaseSeparator).split(".").every((component) => Number.isSafeInteger(Number(component)));
}
function failed(code, message, provenance = "not-checked", details) {
	return {
		success: false,
		status: "failed",
		code,
		reasons: [{
			code,
			message
		}],
		provenance: { status: provenance },
		...details === void 0 ? {} : { details }
	};
}
function validateArtifacts(release) {
	const artifacts = [
		release.artifacts.package,
		release.artifacts.icon,
		release.artifacts.banner,
		...release.artifacts.screenshots ?? []
	];
	for (const value of artifacts) {
		if (value === void 0) continue;
		if (!isRecord(value)) return {
			code: "RELEASE_LEXICON_INVALID",
			message: "A release artifact is malformed."
		};
		const hasUrl = typeof value.url === "string" && value.url.length > 0;
		const blob = value.blob;
		const hasBlob = isRecord(blob);
		if (!hasUrl && !hasBlob) return {
			code: "RELEASE_ARTIFACT_SOURCE_MISSING",
			message: "Every release artifact must provide a blob or URL."
		};
		if (hasBlob) {
			const ref = blob.ref;
			const cid = isRecord(ref) ? ref.$link : void 0;
			if (typeof cid !== "string") return {
				code: "BLOB_REF_INVALID",
				message: "The blob reference CID is malformed."
			};
			const expected = multihashFromBlobCid(cid);
			if (!expected.success) return expected.error;
			if (value.checksum !== expected.value) return {
				code: "CHECKSUM_MISMATCH",
				message: "The artifact checksum does not match its blob reference CID."
			};
		}
	}
	return null;
}
function unsupportedAuth(release) {
	const gated = [
		release.artifacts.package,
		release.artifacts.icon,
		release.artifacts.banner,
		...release.artifacts.screenshots ?? []
	].some((artifact) => artifact?.requiresAuth === true);
	if (release.auth === void 0 && !gated) return null;
	const details = unsupportedAuthDetails(release.auth);
	return {
		code: "AUTH_METHOD_UNSUPPORTED",
		message: UNSUPPORTED_AUTH_MESSAGE,
		...details === void 0 ? {} : { details }
	};
}
async function parseLexicon(schema, value) {
	const result = await schema["~standard"].validate(value);
	return result.issues ? null : result.value;
}
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
/**
* Lexicon parsing keeps unknown object keys, but the declared-access lexicon
* requires unknown categories and operations to be rejected. Constraint keys
* inside a known operation stay open. Built from the generated schema so it
* follows the lexicon.
*/
var DECLARED_ACCESS_OPERATIONS = new Map(Object.entries(releaseExtension_exports.declaredAccessSchema.shape).flatMap(([category, schema]) => schema.type === "optional" && schema.wrapped.type === "object" ? [[category, new Set(Object.keys(schema.wrapped.shape))]] : []));
function hasUnknownDeclaredAccessKey(declaredAccess) {
	if (!isRecord(declaredAccess)) return true;
	for (const [category, operations] of Object.entries(declaredAccess)) {
		if (category === "$type") continue;
		const known = DECLARED_ACCESS_OPERATIONS.get(category);
		if (!known || !isRecord(operations)) return true;
		if (Object.keys(operations).some((operation) => !known.has(operation))) return true;
	}
	return false;
}
/** Validate signed profile/release records and apply the complete provenance policy. */
function verifyPackageReleaseRecords(input) {
	return verifyPackageReleaseRecordsWithDefaultVerifier(input, new GitHubProvenanceVerifier());
}
var MAX_PROVENANCE_BYTES = 5242880;
var AUTHORITATIVE_READER_OVERRIDE = Symbol.for("emdash.registry.authoritativeRecordReader");
async function readAuthoritativePackageRelease(publisherDid, packageSlug, version, options = {}) {
	const override = globalThis[AUTHORITATIVE_READER_OVERRIDE];
	if (override) return override(publisherDid, packageSlug, version, options);
	try {
		const client = new DirectPdsClient({
			did: publisherDid,
			fetch: options.fetch ?? guardedFetch,
			didDocumentResolver: options.didDocumentResolver
		});
		const [profile, release] = await Promise.all([client.getPackageProfile(packageSlug), client.getPackageRelease(packageSlug, version)]);
		const inspection = await inspectPackageReleaseRecords({
			publisherDid,
			package: packageSlug,
			version,
			rkey: release.rkey,
			profileCid: profile.cid,
			profile: profile.value,
			release: release.value
		});
		if (!inspection.success) return {
			success: false,
			error: {
				code: inspection.code,
				message: inspection.reasons[0]?.message ?? "The signed package records are invalid."
			}
		};
		return {
			success: true,
			value: {
				publisherDid,
				packageSlug,
				version,
				profile,
				release,
				inspection
			}
		};
	} catch (error) {
		if (error instanceof DirectPdsReadError) return {
			success: false,
			error: {
				code: error.code,
				message: error.message
			}
		};
		return {
			success: false,
			error: {
				code: "AUTHORITATIVE_RECORD_READ_FAILED",
				message: "The publisher's signed package records could not be verified."
			}
		};
	}
}
async function verifyAuthoritativePackageRelease(records, artifactDigest, options = {}) {
	const context = records.inspection.value;
	const provenanceReference = context.releaseExtension.provenance;
	if (provenanceReference && context.repository === null) return verificationFailure("PROVENANCE_UNVERIFIABLE", "The release supplies provenance, but its signed profile has no repository anchor.");
	let document;
	if (provenanceReference) {
		const fetched = await fetchVerifiedResource(provenanceReference.url, {
			fetch: options.provenanceFetch ?? defaultProvenanceFetch,
			resolveHostname: options.resolveHostname ?? cloudflareDohResolver,
			maxBytes: MAX_PROVENANCE_BYTES
		});
		if (!fetched.success) return verificationFailure(fetched.error.code, fetched.error.message);
		const checksum = await verifyMultihash(fetched.value.bytes, provenanceReference.checksum);
		if (!checksum.success) return verificationFailure(checksum.error.code, checksum.error.message);
		document = fetched.value.bytes;
	}
	return verifyPackageReleaseRecords({
		publisherDid: records.publisherDid,
		package: records.packageSlug,
		version: records.version,
		rkey: records.release.rkey,
		profileCid: records.profile.cid,
		profile: records.profile.value,
		release: records.release.value,
		provenance: document === void 0 ? void 0 : {
			document,
			artifactDigest,
			artifactDigests: options.artifactDigests,
			verifier: options.provenanceVerifier
		}
	});
}
function verificationFailure(code, message) {
	return {
		success: false,
		status: "failed",
		code,
		reasons: [{
			code,
			message
		}],
		provenance: { status: "failed" }
	};
}
var guardedFetch = async (input, init) => {
	return ssrfSafeFetch(input instanceof Request ? input.url : String(input), init, { httpsOnly: true });
};
var defaultProvenanceFetch = (input, init) => hostFetch(input, PUBLIC_HOSTS, {
	...init,
	redirect: "manual",
	httpsOnly: true
});
// node_modules/@emdash-cms/registry-client/dist/valid-DIxeNRgj.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var require_debug = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {};
}));
var require_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		MAX_LENGTH: 256,
		MAX_SAFE_COMPONENT_LENGTH: 16,
		MAX_SAFE_BUILD_LENGTH: 250,
		MAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER || 0x1fffffffffffff,
		RELEASE_TYPES: [
			"major",
			"premajor",
			"minor",
			"preminor",
			"patch",
			"prepatch",
			"prerelease"
		],
		SEMVER_SPEC_VERSION: "2.0.0",
		FLAG_INCLUDE_PRERELEASE: 1,
		FLAG_LOOSE: 2
	};
}));
var require_re = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const { MAX_SAFE_COMPONENT_LENGTH, MAX_SAFE_BUILD_LENGTH, MAX_LENGTH } = require_constants();
	const debug = require_debug();
	exports = module.exports = {};
	const re = exports.re = [];
	const safeRe = exports.safeRe = [];
	const src = exports.src = [];
	const safeSrc = exports.safeSrc = [];
	const t = exports.t = {};
	let R = 0;
	const LETTERDASHNUMBER = "[a-zA-Z0-9-]";
	const safeRegexReplacements = [
		["\\s", 1],
		["\\d", MAX_LENGTH],
		[LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
	];
	const makeSafeRegex = (value) => {
		for (const [token, max] of safeRegexReplacements) value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
		return value;
	};
	const createToken = (name, value, isGlobal) => {
		const safe = makeSafeRegex(value);
		const index = R++;
		debug(name, index, value);
		t[name] = index;
		src[index] = value;
		safeSrc[index] = safe;
		re[index] = new RegExp(value, isGlobal ? "g" : void 0);
		safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
	};
	createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
	createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
	createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
	createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
	createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
	createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
	createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
	createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
	createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
	createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
	createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
	createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
	createToken("FULL", `^${src[t.FULLPLAIN]}$`);
	createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
	createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
	createToken("GTLT", "((?:<|>)?=?)");
	createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
	createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
	createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
	createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
	createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
	createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
	createToken("COERCEPLAIN", `(^|[^\\d])(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
	createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
	createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
	createToken("COERCERTL", src[t.COERCE], true);
	createToken("COERCERTLFULL", src[t.COERCEFULL], true);
	createToken("LONETILDE", "(?:~>?)");
	createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
	exports.tildeTrimReplace = "$1~";
	createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
	createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
	createToken("LONECARET", "(?:\\^)");
	createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
	exports.caretTrimReplace = "$1^";
	createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
	createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
	createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
	createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
	createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
	exports.comparatorTrimReplace = "$1$2$3";
	createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
	createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
	createToken("STAR", "(<|>)?=?\\s*\\*");
	createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
	createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
}));
var require_parse_options = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const looseOption = Object.freeze({ loose: true });
	const emptyOpts = Object.freeze({});
	const parseOptions = (options) => {
		if (!options) return emptyOpts;
		if (typeof options !== "object") return looseOption;
		return options;
	};
	module.exports = parseOptions;
}));
var require_identifiers = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const numeric = /^[0-9]+$/;
	const compareIdentifiers = (a, b) => {
		if (typeof a === "number" && typeof b === "number") return a === b ? 0 : a < b ? -1 : 1;
		const anum = numeric.test(a);
		const bnum = numeric.test(b);
		if (anum && bnum) {
			a = +a;
			b = +b;
		}
		return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
	};
	const rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
	module.exports = {
		compareIdentifiers,
		rcompareIdentifiers
	};
}));
var require_semver = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const debug = require_debug();
	const { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
	const { safeRe: re, t } = require_re();
	const parseOptions = require_parse_options();
	const { compareIdentifiers } = require_identifiers();
	module.exports = class SemVer {
		constructor(version, options) {
			options = parseOptions(options);
			if (version instanceof SemVer) if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) return version;
			else version = version.version;
			else if (typeof version !== "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
			if (version.length > MAX_LENGTH) throw new TypeError(`version is longer than ${MAX_LENGTH} characters`);
			debug("SemVer", version, options);
			this.options = options;
			this.loose = !!options.loose;
			this.includePrerelease = !!options.includePrerelease;
			const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
			if (!m) throw new TypeError(`Invalid Version: ${version}`);
			this.raw = version;
			this.major = +m[1];
			this.minor = +m[2];
			this.patch = +m[3];
			if (this.major > MAX_SAFE_INTEGER || this.major < 0) throw new TypeError("Invalid major version");
			if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) throw new TypeError("Invalid minor version");
			if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) throw new TypeError("Invalid patch version");
			if (!m[4]) this.prerelease = [];
			else this.prerelease = m[4].split(".").map((id) => {
				if (/^[0-9]+$/.test(id)) {
					const num = +id;
					if (num >= 0 && num < MAX_SAFE_INTEGER) return num;
				}
				return id;
			});
			this.build = m[5] ? m[5].split(".") : [];
			this.format();
		}
		format() {
			this.version = `${this.major}.${this.minor}.${this.patch}`;
			if (this.prerelease.length) this.version += `-${this.prerelease.join(".")}`;
			return this.version;
		}
		toString() {
			return this.version;
		}
		compare(other) {
			debug("SemVer.compare", this.version, this.options, other);
			if (!(other instanceof SemVer)) {
				if (typeof other === "string" && other === this.version) return 0;
				other = new SemVer(other, this.options);
			}
			if (other.version === this.version) return 0;
			return this.compareMain(other) || this.comparePre(other);
		}
		compareMain(other) {
			if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
			if (this.major < other.major) return -1;
			if (this.major > other.major) return 1;
			if (this.minor < other.minor) return -1;
			if (this.minor > other.minor) return 1;
			if (this.patch < other.patch) return -1;
			if (this.patch > other.patch) return 1;
			return 0;
		}
		comparePre(other) {
			if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
			if (this.prerelease.length && !other.prerelease.length) return -1;
			else if (!this.prerelease.length && other.prerelease.length) return 1;
			else if (!this.prerelease.length && !other.prerelease.length) return 0;
			let i = 0;
			do {
				const a = this.prerelease[i];
				const b = other.prerelease[i];
				debug("prerelease compare", i, a, b);
				if (a === void 0 && b === void 0) return 0;
				else if (b === void 0) return 1;
				else if (a === void 0) return -1;
				else if (a === b) continue;
				else return compareIdentifiers(a, b);
			} while (++i);
		}
		compareBuild(other) {
			if (!(other instanceof SemVer)) other = new SemVer(other, this.options);
			let i = 0;
			do {
				const a = this.build[i];
				const b = other.build[i];
				debug("build compare", i, a, b);
				if (a === void 0 && b === void 0) return 0;
				else if (b === void 0) return 1;
				else if (a === void 0) return -1;
				else if (a === b) continue;
				else return compareIdentifiers(a, b);
			} while (++i);
		}
		inc(release, identifier, identifierBase) {
			if (release.startsWith("pre")) {
				if (!identifier && identifierBase === false) throw new Error("invalid increment argument: identifier is empty");
				if (identifier) {
					const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
					if (!match || match[1] !== identifier) throw new Error(`invalid identifier: ${identifier}`);
				}
			}
			switch (release) {
				case "premajor":
					this.prerelease.length = 0;
					this.patch = 0;
					this.minor = 0;
					this.major++;
					this.inc("pre", identifier, identifierBase);
					break;
				case "preminor":
					this.prerelease.length = 0;
					this.patch = 0;
					this.minor++;
					this.inc("pre", identifier, identifierBase);
					break;
				case "prepatch":
					this.prerelease.length = 0;
					this.inc("patch", identifier, identifierBase);
					this.inc("pre", identifier, identifierBase);
					break;
				case "prerelease":
					if (this.prerelease.length === 0) this.inc("patch", identifier, identifierBase);
					this.inc("pre", identifier, identifierBase);
					break;
				case "release":
					if (this.prerelease.length === 0) throw new Error(`version ${this.raw} is not a prerelease`);
					this.prerelease.length = 0;
					break;
				case "major":
					if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) this.major++;
					this.minor = 0;
					this.patch = 0;
					this.prerelease = [];
					break;
				case "minor":
					if (this.patch !== 0 || this.prerelease.length === 0) this.minor++;
					this.patch = 0;
					this.prerelease = [];
					break;
				case "patch":
					if (this.prerelease.length === 0) this.patch++;
					this.prerelease = [];
					break;
				case "pre": {
					const base = Number(identifierBase) ? 1 : 0;
					if (this.prerelease.length === 0) this.prerelease = [base];
					else {
						let i = this.prerelease.length;
						while (--i >= 0) if (typeof this.prerelease[i] === "number") {
							this.prerelease[i]++;
							i = -2;
						}
						if (i === -1) {
							if (identifier === this.prerelease.join(".") && identifierBase === false) throw new Error("invalid increment argument: identifier already exists");
							this.prerelease.push(base);
						}
					}
					if (identifier) {
						let prerelease = [identifier, base];
						if (identifierBase === false) prerelease = [identifier];
						if (compareIdentifiers(this.prerelease[0], identifier) === 0) {
							if (isNaN(this.prerelease[1])) this.prerelease = prerelease;
						} else this.prerelease = prerelease;
					}
					break;
				}
				default: throw new Error(`invalid increment argument: ${release}`);
			}
			this.raw = this.format();
			if (this.build.length) this.raw += `+${this.build.join(".")}`;
			return this;
		}
	};
}));
var require_compare = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const SemVer = require_semver();
	const compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
	module.exports = compare;
}));
var require_lrucache = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var LRUCache = class {
		constructor() {
			this.max = 1e3;
			this.map = /* @__PURE__ */ new Map();
		}
		get(key) {
			const value = this.map.get(key);
			if (value === void 0) return;
			else {
				this.map.delete(key);
				this.map.set(key, value);
				return value;
			}
		}
		delete(key) {
			return this.map.delete(key);
		}
		set(key, value) {
			if (!this.delete(key) && value !== void 0) {
				if (this.map.size >= this.max) {
					const firstKey = this.map.keys().next().value;
					this.delete(firstKey);
				}
				this.map.set(key, value);
			}
			return this;
		}
	};
	module.exports = LRUCache;
}));
var require_eq = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const eq = (a, b, loose) => compare(a, b, loose) === 0;
	module.exports = eq;
}));
var require_neq = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const neq = (a, b, loose) => compare(a, b, loose) !== 0;
	module.exports = neq;
}));
var require_gt = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const gt = (a, b, loose) => compare(a, b, loose) > 0;
	module.exports = gt;
}));
var require_gte = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const gte = (a, b, loose) => compare(a, b, loose) >= 0;
	module.exports = gte;
}));
var require_lt = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const lt = (a, b, loose) => compare(a, b, loose) < 0;
	module.exports = lt;
}));
var require_lte = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const compare = require_compare();
	const lte = (a, b, loose) => compare(a, b, loose) <= 0;
	module.exports = lte;
}));
var require_cmp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const eq = require_eq();
	const neq = require_neq();
	const gt = require_gt();
	const gte = require_gte();
	const lt = require_lt();
	const lte = require_lte();
	const cmp = (a, op, b, loose) => {
		switch (op) {
			case "===":
				if (typeof a === "object") a = a.version;
				if (typeof b === "object") b = b.version;
				return a === b;
			case "!==":
				if (typeof a === "object") a = a.version;
				if (typeof b === "object") b = b.version;
				return a !== b;
			case "":
			case "=":
			case "==": return eq(a, b, loose);
			case "!=": return neq(a, b, loose);
			case ">": return gt(a, b, loose);
			case ">=": return gte(a, b, loose);
			case "<": return lt(a, b, loose);
			case "<=": return lte(a, b, loose);
			default: throw new TypeError(`Invalid operator: ${op}`);
		}
	};
	module.exports = cmp;
}));
var require_comparator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const ANY = Symbol("SemVer ANY");
	module.exports = class Comparator {
		static get ANY() {
			return ANY;
		}
		constructor(comp, options) {
			options = parseOptions(options);
			if (comp instanceof Comparator) if (comp.loose === !!options.loose) return comp;
			else comp = comp.value;
			comp = comp.trim().split(/\s+/).join(" ");
			debug("comparator", comp, options);
			this.options = options;
			this.loose = !!options.loose;
			this.parse(comp);
			if (this.semver === ANY) this.value = "";
			else this.value = this.operator + this.semver.version;
			debug("comp", this);
		}
		parse(comp) {
			const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
			const m = comp.match(r);
			if (!m) throw new TypeError(`Invalid comparator: ${comp}`);
			this.operator = m[1] !== void 0 ? m[1] : "";
			if (this.operator === "=") this.operator = "";
			if (!m[2]) this.semver = ANY;
			else this.semver = new SemVer(m[2], this.options.loose);
		}
		toString() {
			return this.value;
		}
		test(version) {
			debug("Comparator.test", version, this.options.loose);
			if (this.semver === ANY || version === ANY) return true;
			if (typeof version === "string") try {
				version = new SemVer(version, this.options);
			} catch (er) {
				return false;
			}
			return cmp(version, this.operator, this.semver, this.options);
		}
		intersects(comp, options) {
			if (!(comp instanceof Comparator)) throw new TypeError("a Comparator is required");
			if (this.operator === "") {
				if (this.value === "") return true;
				return new Range(comp.value, options).test(this.value);
			} else if (comp.operator === "") {
				if (comp.value === "") return true;
				return new Range(this.value, options).test(comp.semver);
			}
			options = parseOptions(options);
			if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) return false;
			if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) return false;
			if (this.operator.startsWith(">") && comp.operator.startsWith(">")) return true;
			if (this.operator.startsWith("<") && comp.operator.startsWith("<")) return true;
			if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) return true;
			if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) return true;
			if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) return true;
			return false;
		}
	};
	const parseOptions = require_parse_options();
	const { safeRe: re, t } = require_re();
	const cmp = require_cmp();
	const debug = require_debug();
	const SemVer = require_semver();
	const Range = require_range();
}));
var require_range = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const SPACE_CHARACTERS = /\s+/g;
	module.exports = class Range {
		constructor(range, options) {
			options = parseOptions(options);
			if (range instanceof Range) if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) return range;
			else return new Range(range.raw, options);
			if (range instanceof Comparator) {
				this.raw = range.value;
				this.set = [[range]];
				this.formatted = void 0;
				return this;
			}
			this.options = options;
			this.loose = !!options.loose;
			this.includePrerelease = !!options.includePrerelease;
			this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
			this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
			if (!this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
			if (this.set.length > 1) {
				const first = this.set[0];
				this.set = this.set.filter((c) => !isNullSet(c[0]));
				if (this.set.length === 0) this.set = [first];
				else if (this.set.length > 1) {
					for (const c of this.set) if (c.length === 1 && isAny(c[0])) {
						this.set = [c];
						break;
					}
				}
			}
			this.formatted = void 0;
		}
		get range() {
			if (this.formatted === void 0) {
				this.formatted = "";
				for (let i = 0; i < this.set.length; i++) {
					if (i > 0) this.formatted += "||";
					const comps = this.set[i];
					for (let k = 0; k < comps.length; k++) {
						if (k > 0) this.formatted += " ";
						this.formatted += comps[k].toString().trim();
					}
				}
			}
			return this.formatted;
		}
		format() {
			return this.range;
		}
		toString() {
			return this.range;
		}
		parseRange(range) {
			const memoKey = ((this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE)) + ":" + range;
			const cached = cache.get(memoKey);
			if (cached) return cached;
			const loose = this.options.loose;
			const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
			range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
			debug("hyphen replace", range);
			range = range.replace(re[t.COMPARATORTRIM], comparatorTrimReplace);
			debug("comparator trim", range);
			range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
			debug("tilde trim", range);
			range = range.replace(re[t.CARETTRIM], caretTrimReplace);
			debug("caret trim", range);
			let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
			if (loose) rangeList = rangeList.filter((comp) => {
				debug("loose invalid filter", comp, this.options);
				return !!comp.match(re[t.COMPARATORLOOSE]);
			});
			debug("range list", rangeList);
			const rangeMap = /* @__PURE__ */ new Map();
			const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
			for (const comp of comparators) {
				if (isNullSet(comp)) return [comp];
				rangeMap.set(comp.value, comp);
			}
			if (rangeMap.size > 1 && rangeMap.has("")) rangeMap.delete("");
			const result = [...rangeMap.values()];
			cache.set(memoKey, result);
			return result;
		}
		intersects(range, options) {
			if (!(range instanceof Range)) throw new TypeError("a Range is required");
			return this.set.some((thisComparators) => {
				return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
					return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
						return rangeComparators.every((rangeComparator) => {
							return thisComparator.intersects(rangeComparator, options);
						});
					});
				});
			});
		}
		test(version) {
			if (!version) return false;
			if (typeof version === "string") try {
				version = new SemVer(version, this.options);
			} catch (er) {
				return false;
			}
			for (let i = 0; i < this.set.length; i++) if (testSet(this.set[i], version, this.options)) return true;
			return false;
		}
	};
	const cache = new (require_lrucache())();
	const parseOptions = require_parse_options();
	const Comparator = require_comparator();
	const debug = require_debug();
	const SemVer = require_semver();
	const { safeRe: re, t, comparatorTrimReplace, tildeTrimReplace, caretTrimReplace } = require_re();
	const { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
	const isNullSet = (c) => c.value === "<0.0.0-0";
	const isAny = (c) => c.value === "";
	const isSatisfiable = (comparators, options) => {
		let result = true;
		const remainingComparators = comparators.slice();
		let testComparator = remainingComparators.pop();
		while (result && remainingComparators.length) {
			result = remainingComparators.every((otherComparator) => {
				return testComparator.intersects(otherComparator, options);
			});
			testComparator = remainingComparators.pop();
		}
		return result;
	};
	const parseComparator = (comp, options) => {
		comp = comp.replace(re[t.BUILD], "");
		debug("comp", comp, options);
		comp = replaceCarets(comp, options);
		debug("caret", comp);
		comp = replaceTildes(comp, options);
		debug("tildes", comp);
		comp = replaceXRanges(comp, options);
		debug("xrange", comp);
		comp = replaceStars(comp, options);
		debug("stars", comp);
		return comp;
	};
	const isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
	const replaceTildes = (comp, options) => {
		return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
	};
	const replaceTilde = (comp, options) => {
		const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
		return comp.replace(r, (_, M, m, p, pr) => {
			debug("tilde", comp, _, M, m, p, pr);
			let ret;
			if (isX(M)) ret = "";
			else if (isX(m)) ret = `>=${M}.0.0 <${+M + 1}.0.0-0`;
			else if (isX(p)) ret = `>=${M}.${m}.0 <${M}.${+m + 1}.0-0`;
			else if (pr) {
				debug("replaceTilde pr", pr);
				ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
			} else ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
			debug("tilde return", ret);
			return ret;
		});
	};
	const replaceCarets = (comp, options) => {
		return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
	};
	const replaceCaret = (comp, options) => {
		debug("caret", comp, options);
		const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
		const z = options.includePrerelease ? "-0" : "";
		return comp.replace(r, (_, M, m, p, pr) => {
			debug("caret", comp, _, M, m, p, pr);
			let ret;
			if (isX(M)) ret = "";
			else if (isX(m)) ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
			else if (isX(p)) if (M === "0") ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
			else ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
			else if (pr) {
				debug("replaceCaret pr", pr);
				if (M === "0") if (m === "0") ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
				else ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
				else ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
			} else {
				debug("no pr");
				if (M === "0") if (m === "0") ret = `>=${M}.${m}.${p}${z} <${M}.${m}.${+p + 1}-0`;
				else ret = `>=${M}.${m}.${p}${z} <${M}.${+m + 1}.0-0`;
				else ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
			}
			debug("caret return", ret);
			return ret;
		});
	};
	const replaceXRanges = (comp, options) => {
		debug("replaceXRanges", comp, options);
		return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
	};
	const replaceXRange = (comp, options) => {
		comp = comp.trim();
		const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
		return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
			debug("xRange", comp, ret, gtlt, M, m, p, pr);
			const xM = isX(M);
			const xm = xM || isX(m);
			const xp = xm || isX(p);
			const anyX = xp;
			if (gtlt === "=" && anyX) gtlt = "";
			pr = options.includePrerelease ? "-0" : "";
			if (xM) if (gtlt === ">" || gtlt === "<") ret = "<0.0.0-0";
			else ret = "*";
			else if (gtlt && anyX) {
				if (xm) m = 0;
				p = 0;
				if (gtlt === ">") {
					gtlt = ">=";
					if (xm) {
						M = +M + 1;
						m = 0;
						p = 0;
					} else {
						m = +m + 1;
						p = 0;
					}
				} else if (gtlt === "<=") {
					gtlt = "<";
					if (xm) M = +M + 1;
					else m = +m + 1;
				}
				if (gtlt === "<") pr = "-0";
				ret = `${gtlt + M}.${m}.${p}${pr}`;
			} else if (xm) ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
			else if (xp) ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
			debug("xRange return", ret);
			return ret;
		});
	};
	const replaceStars = (comp, options) => {
		debug("replaceStars", comp, options);
		return comp.trim().replace(re[t.STAR], "");
	};
	const replaceGTE0 = (comp, options) => {
		debug("replaceGTE0", comp, options);
		return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
	};
	const hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
		if (isX(fM)) from = "";
		else if (isX(fm)) from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
		else if (isX(fp)) from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
		else if (fpr) from = `>=${from}`;
		else from = `>=${from}${incPr ? "-0" : ""}`;
		if (isX(tM)) to = "";
		else if (isX(tm)) to = `<${+tM + 1}.0.0-0`;
		else if (isX(tp)) to = `<${tM}.${+tm + 1}.0-0`;
		else if (tpr) to = `<=${tM}.${tm}.${tp}-${tpr}`;
		else if (incPr) to = `<${tM}.${tm}.${+tp + 1}-0`;
		else to = `<=${to}`;
		return `${from} ${to}`.trim();
	};
	const testSet = (set, version, options) => {
		for (let i = 0; i < set.length; i++) if (!set[i].test(version)) return false;
		if (version.prerelease.length && !options.includePrerelease) {
			for (let i = 0; i < set.length; i++) {
				debug(set[i].semver);
				if (set[i].semver === Comparator.ANY) continue;
				if (set[i].semver.prerelease.length > 0) {
					const allowed = set[i].semver;
					if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) return true;
				}
			}
			return false;
		}
		return true;
	};
}));
var require_satisfies = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const Range = require_range();
	const satisfies = (version, range, options) => {
		try {
			range = new Range(range, options);
		} catch (er) {
			return false;
		}
		return range.test(version);
	};
	module.exports = satisfies;
}));
var require_parse = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const SemVer = require_semver();
	const parse = (version, options, throwErrors = false) => {
		if (version instanceof SemVer) return version;
		try {
			return new SemVer(version, options);
		} catch (er) {
			if (!throwErrors) return null;
			throw er;
		}
	};
	module.exports = parse;
}));
var require_valid$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const parse = require_parse();
	const valid = (version, options) => {
		const v = parse(version, options);
		return v ? v.version : null;
	};
	module.exports = valid;
}));
var require_valid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const Range = require_range();
	const validRange = (range, options) => {
		try {
			return new Range(range, options).range || "*";
		} catch (er) {
			return null;
		}
	};
	module.exports = validRange;
}));
// node_modules/@emdash-cms/registry-client/dist/env/index.js
var import_compare = /* @__PURE__ */ __toESM(require_compare(), 1);
var import_satisfies = /* @__PURE__ */ __toESM(require_satisfies(), 1);
var import_valid = /* @__PURE__ */ __toESM(require_valid$1(), 1);
var import_valid$1 = /* @__PURE__ */ __toESM(require_valid(), 1);
/** `env:<name>` keys, where `<name>` is one or more non-colon characters. */
var ENV_KEY_RE = /^env:[^:]+$/;
/** Structural DID shape: `did:<method>:<id>` (forward-compat for package deps). */
var DID_KEY_RE = /^did:[a-z]+:.+$/;
/**
* Build the host-environment map the install/update gate compares a release's
* `requires` against, from the EmDash and Astro versions the host advertises.
*
* An environment whose version is unknown is omitted so the gate skips it
* rather than blocking on a version it can't evaluate: an uncompiled build
* reporting `"dev"` for EmDash, or an unresolved Astro version. Shared by the
* server install/update gate and the admin's client-side compat warning so the
* dev-skip / astro-omit rule lives in exactly one place.
*/
function hostEnvFromVersions(emdashVersion, astroVersion) {
	const host = {};
	if (emdashVersion && emdashVersion !== "dev") host["env:emdash"] = emdashVersion;
	if (astroVersion) host["env:astro"] = astroVersion;
	return host;
}
/**
* Guard the lexicon-`unknown` `requires` value into a string-valued record of
* recognised keys. Drops any entry whose key is not `env:*`/DID-shaped or whose
* value is not a string. Never throws.
*/
function parseRequires(value) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) return {};
	const out = {};
	for (const [key, raw] of Object.entries(value)) {
		if (typeof raw !== "string") continue;
		if (!ENV_KEY_RE.test(key) && !DID_KEY_RE.test(key)) continue;
		out[key] = raw;
	}
	return out;
}
/**
* True when `version` satisfies `range`.
*
* Fails open (returns `true`) when either input is unparseable: an unparseable
* host version cannot be proven incompatible, and an unparseable range is
* garbage we decline to enforce. Both cases are non-blocking by design — the
* gate only refuses on a definite mismatch.
*
* `includePrerelease` evaluates a prerelease host version (a beta EmDash/Astro
* build) by its precedence rather than excluding it from release-only ranges.
* Without it, node-semver would refuse `1.0.0-rc.1` against `*` or `>=0.13.0`,
* blocking a prerelease host that is not a definite mismatch.
*/
function satisfiesRange(version, range) {
	if ((0, import_valid.default)(version) === null) return true;
	if ((0, import_valid$1.default)(range) === null) return true;
	return (0, import_satisfies.default)(version, range, { includePrerelease: true });
}
/**
* Semver precedence of `a` relative to `b`: negative, zero, or positive.
* Returns `null` when either version is not valid semver.
*/
function compareVersions(a, b) {
	if ((0, import_valid.default)(a) === null || (0, import_valid.default)(b) === null) return null;
	return (0, import_compare.default)(a, b);
}
/**
* Compare a release's `requires` against the host environment and return the
* env keys whose host version does not satisfy the required range.
*
* Entries the host doesn't advertise (no known version for that key) are
* skipped — we can't evaluate a constraint against an environment we don't
* know we're running in. The `requires` argument is the raw lexicon-`unknown`
* value; it is guarded internally.
*/
function checkEnvCompatibility(requires, host) {
	const parsed = parseRequires(requires);
	const mismatches = [];
	for (const [key, range] of Object.entries(parsed)) {
		const hostVersion = host[key];
		if (hostVersion === void 0) continue;
		if (!satisfiesRange(hostVersion, range)) mismatches.push({
			key,
			required: range,
			host: hostVersion
		});
	}
	return mismatches;
}
/**
* Find the `env:*` constraints in `requires` that {@link checkEnvCompatibility}
* silently skips because the host can't evaluate them: the host advertises no
* version for that env, or advertises one that isn't parseable semver. These
* are the cases where a hard gate degrades to a no-op, so the server can log
* them rather than bypass silently.
*
* DID-keyed constraints are excluded — those are forward-compat package deps,
* not host environments, and their absence from the host map is expected.
*/
function findSkippedEnvConstraints(requires, host) {
	const parsed = parseRequires(requires);
	const skipped = [];
	for (const [key, range] of Object.entries(parsed)) {
		if (!ENV_KEY_RE.test(key)) continue;
		const hostVersion = host[key];
		if (hostVersion === void 0) skipped.push({
			key,
			required: range,
			reason: "unknown"
		});
		else if ((0, import_valid.default)(hostVersion) === null) skipped.push({
			key,
			required: range,
			reason: "unparseable"
		});
	}
	return skipped;
}
// node_modules/emdash/dist/registry-DKd6JHle.mjs
/** Maximum accepted gzip payload size. */
var MAX_BUNDLE_COMPRESSED_BYTES = 393216;
/** Maximum aggregate size of regular-file contents. */
var MAX_BUNDLE_SIZE = 262144;
/** Maximum size of one regular file. */
var MAX_BUNDLE_FILE_BYTES = 131072;
/** Maximum number of regular files. */
var MAX_BUNDLE_FILE_COUNT = 20;
/** Maximum total tar entries, including harmless directory entries. */
var MAX_BUNDLE_TAR_ENTRY_COUNT = 32;
/**
* Maximum tar stream size after decompression. This includes USTAR headers,
* file padding, and the end marker in addition to the regular-file contents.
*/
var MAX_BUNDLE_DECOMPRESSED_BYTES = 289772;
var TAR_BLOCK_BYTES = 512;
var TAR_END_BYTES = TAR_BLOCK_BYTES * 2;
var OCTAL_PATTERN = /^[0-7]+$/;
var WINDOWS_DRIVE_PATTERN = /^[a-zA-Z]:/;
var decoder = new TextDecoder("utf-8", {
	fatal: true,
	ignoreBOM: false
});
async function validatePluginBundle(compressed, options = {}) {
	if (compressed.byteLength > MAX_BUNDLE_COMPRESSED_BYTES) return verificationError$1("BUNDLE_COMPRESSED_SIZE_EXCEEDED", "The compressed plugin bundle exceeds the size limit.");
	const decompressed = await decompressBundle(compressed);
	if (!decompressed.success) return decompressed;
	const files = parseTar(decompressed.value);
	if (!files.success) return files;
	const manifestFile = files.value.get("manifest.json");
	if (!manifestFile) return verificationError$1("BUNDLE_MISSING_MANIFEST", "The plugin bundle is missing manifest.json.");
	const backend = files.value.get("backend.js");
	if (!backend) return verificationError$1("BUNDLE_MISSING_BACKEND", "The plugin bundle is missing backend.js.");
	let parsed;
	try {
		parsed = JSON.parse(decoder.decode(manifestFile.data));
	} catch {
		return verificationError$1("BUNDLE_INVALID_MANIFEST", "The plugin bundle manifest is not valid JSON.");
	}
	const validated = pluginManifestSchema.safeParse(parsed);
	if (!validated.success) return verificationError$1("BUNDLE_INVALID_MANIFEST", "The plugin bundle manifest failed schema validation.");
	const manifest = reconcileManifestAccess(validated.data);
	if (options.expectedSlug !== void 0 && manifest.id !== options.expectedSlug) return verificationError$1("BUNDLE_ID_MISMATCH", "The plugin bundle manifest id does not match the expected plugin.");
	if (options.expectedVersion !== void 0 && manifest.version !== options.expectedVersion) return verificationError$1("BUNDLE_VERSION_MISMATCH", "The plugin bundle manifest version does not match the expected version.");
	const result = {
		manifest,
		declaredAccess: manifest.declaredAccess ?? {},
		backend: backend.data
	};
	const admin = files.value.get("admin.js");
	if (admin) result.admin = admin.data;
	return {
		success: true,
		value: result
	};
}
async function decompressBundle(bytes) {
	const source = new ReadableStream({ start(controller) {
		controller.enqueue(bytes);
		controller.close();
	} });
	let reader;
	try {
		reader = source.pipeThrough(createGzipDecoder()).getReader();
	} catch {
		return verificationError$1("BUNDLE_INVALID_ARCHIVE", "The plugin bundle is not valid gzip data.");
	}
	const chunks = [];
	let total = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (!value) continue;
			total += value.byteLength;
			if (total > MAX_BUNDLE_DECOMPRESSED_BYTES) {
				await reader.cancel().catch(() => void 0);
				return verificationError$1("BUNDLE_DECOMPRESSED_SIZE_EXCEEDED", "The decompressed plugin bundle exceeds the size limit.");
			}
			chunks.push(value);
		}
	} catch {
		return verificationError$1("BUNDLE_INVALID_ARCHIVE", "The plugin bundle is not valid gzip data.");
	}
	const output = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		output.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return {
		success: true,
		value: output
	};
}
function parseTar(bytes) {
	if (bytes.byteLength < TAR_END_BYTES || bytes.byteLength % TAR_BLOCK_BYTES !== 0) return invalidArchive();
	const files = /* @__PURE__ */ new Map();
	const rawPaths = /* @__PURE__ */ new Set();
	const normalizedPaths = /* @__PURE__ */ new Set();
	let offset = 0;
	let fileCount = 0;
	let entryCount = 0;
	let totalFileBytes = 0;
	let ended = false;
	while (offset + TAR_BLOCK_BYTES <= bytes.byteLength) {
		const header = bytes.subarray(offset, offset + TAR_BLOCK_BYTES);
		if (isZeroBlock(header)) {
			if (!isZeroBlock(bytes.subarray(offset + TAR_BLOCK_BYTES, offset + TAR_END_BYTES))) return invalidArchive();
			if (bytes.subarray(offset + TAR_END_BYTES).some((byte) => byte !== 0)) return invalidArchive();
			ended = true;
			break;
		}
		if (!validChecksum(header)) return invalidArchive();
		entryCount += 1;
		if (entryCount > MAX_BUNDLE_TAR_ENTRY_COUNT) return verificationError$1("BUNDLE_FILE_COUNT_EXCEEDED", "The plugin bundle contains too many archive entries.");
		const rawName = readTarPath(header);
		if (!rawName.success) return rawName;
		const typeFlag = header[156];
		const type = typeFlag === 0 ? "file" : String.fromCharCode(typeFlag ?? 0);
		const isDirectory = type === "5";
		const normalized = normalizePath(rawName.value, isDirectory);
		if (!normalized.success) return normalized;
		if (rawPaths.has(rawName.value) || normalizedPaths.has(normalized.value)) return verificationError$1("BUNDLE_PATH_COLLISION", "The plugin bundle contains duplicate or ambiguous paths.");
		rawPaths.add(rawName.value);
		normalizedPaths.add(normalized.value);
		const size = readOctal(header.subarray(124, 136));
		if (size === null || !Number.isSafeInteger(size)) return invalidArchive();
		const bodyStart = offset + TAR_BLOCK_BYTES;
		const nextOffset = bodyStart + Math.ceil(size / TAR_BLOCK_BYTES) * TAR_BLOCK_BYTES;
		if (nextOffset > bytes.byteLength) return invalidArchive();
		if (isDirectory) {
			if (size !== 0) return invalidArchive();
		} else if (type === "file" || type === "0") {
			fileCount += 1;
			if (fileCount > MAX_BUNDLE_FILE_COUNT) return verificationError$1("BUNDLE_FILE_COUNT_EXCEEDED", "The plugin bundle contains too many files.");
			if (size > MAX_BUNDLE_FILE_BYTES) return verificationError$1("BUNDLE_FILE_SIZE_EXCEEDED", "A file in the plugin bundle exceeds the per-file size limit.");
			totalFileBytes += size;
			if (totalFileBytes > MAX_BUNDLE_SIZE) return verificationError$1("BUNDLE_DECOMPRESSED_SIZE_EXCEEDED", "The plugin bundle file contents exceed the size limit.");
			files.set(normalized.value, {
				name: normalized.value,
				data: bytes.slice(bodyStart, bodyStart + size)
			});
		} else return verificationError$1("BUNDLE_UNSUPPORTED_ENTRY", "The plugin bundle contains an unsupported archive entry type.");
		offset = nextOffset;
	}
	if (!ended) return invalidArchive();
	return {
		success: true,
		value: files
	};
}
function readTarPath(header) {
	const name = readTarString(header.subarray(0, 100));
	const prefix = readTarString(header.subarray(345, 500));
	if (name === null || prefix === null || name.length === 0) return verificationError$1("BUNDLE_INVALID_PATH", "The plugin bundle contains a malformed path.");
	return {
		success: true,
		value: prefix ? `${prefix}/${name}` : name
	};
}
function readTarString(field) {
	const terminator = field.indexOf(0);
	const end = terminator === -1 ? field.length : terminator;
	if (terminator !== -1 && field.subarray(terminator + 1).some((byte) => byte !== 0)) return null;
	try {
		return decoder.decode(field.subarray(0, end));
	} catch {
		return null;
	}
}
function normalizePath(raw, isDirectory) {
	if (raw.includes("\\") || raw.startsWith("/") || WINDOWS_DRIVE_PATTERN.test(raw) || hasControlCharacter(raw) || raw.endsWith("/") !== isDirectory) return verificationError$1("BUNDLE_INVALID_PATH", "The plugin bundle contains an unsafe path.");
	const parts = raw.split("/");
	if (isDirectory) parts.pop();
	const normalized = [];
	for (const part of parts) {
		if (part === ".") continue;
		if (part === "" || part === "..") return verificationError$1("BUNDLE_INVALID_PATH", "The plugin bundle contains an unsafe path.");
		normalized.push(part.normalize("NFC"));
	}
	if (normalized.length === 0) return verificationError$1("BUNDLE_INVALID_PATH", "The plugin bundle contains a malformed path.");
	return {
		success: true,
		value: normalized.join("/")
	};
}
function hasControlCharacter(value) {
	for (const character of value) {
		const codePoint = character.codePointAt(0);
		if (codePoint !== void 0 && (codePoint <= 31 || codePoint === 127)) return true;
	}
	return false;
}
function readOctal(field) {
	const text = new TextDecoder().decode(field).replaceAll("\0", "").trim();
	if (!OCTAL_PATTERN.test(text)) return null;
	const value = Number.parseInt(text, 8);
	return Number.isSafeInteger(value) ? value : null;
}
function validChecksum(header) {
	const expected = readOctal(header.subarray(148, 156));
	if (expected === null) return false;
	let actual = 0;
	for (let index = 0; index < header.length; index += 1) actual += index >= 148 && index < 156 ? 32 : header[index] ?? 0;
	return actual === expected;
}
function isZeroBlock(block) {
	return block.byteLength === TAR_BLOCK_BYTES && block.every((byte) => byte === 0);
}
function invalidArchive() {
	return verificationError$1("BUNDLE_INVALID_ARCHIVE", "The plugin bundle is not a valid tar archive.");
}
var bundleDecoder = new TextDecoder("utf-8", { fatal: true });
async function validateRegistryArtifact(bytes, checksum, slug, version) {
	const checksumReport = await verifyMultihash$1(bytes, checksum);
	if (!checksumReport.success) return checksumReport;
	const [artifactDigest, ...artifactDigests] = await computeArtifactDigestCandidates(bytes);
	const bundleReport = await validatePluginBundle(bytes, {
		expectedSlug: slug,
		expectedVersion: version
	});
	if (!bundleReport.success) return bundleReport;
	const manifest = pluginManifestSchema$1.safeParse(bundleReport.value.manifest);
	if (!manifest.success) return {
		success: false,
		error: {
			code: "BUNDLE_RUNTIME_UNSUPPORTED",
			message: "The plugin bundle uses manifest features unsupported by this EmDash version."
		}
	};
	try {
		return {
			success: true,
			value: {
				bundle: {
					manifest: reconcileManifestAccess$1(manifest.data),
					backendCode: bundleDecoder.decode(bundleReport.value.backend),
					adminCode: bundleReport.value.admin === void 0 ? void 0 : bundleDecoder.decode(bundleReport.value.admin),
					checksum
				},
				artifactDigest,
				artifactDigests
			}
		};
	} catch {
		return {
			success: false,
			error: {
				code: "BUNDLE_INVALID_CODE_ENCODING",
				message: "Plugin bundle code must be valid UTF-8."
			}
		};
	}
}
/**
* Plugin identifier helpers for the experimental decentralized plugin
* registry.
*
* Registry plugins are addressed by `(publisher_did, slug)`, but the
* EmDash runtime threads a single `pluginId: string` through every
* install primitive (R2 storage keys, `PluginStateRepository`,
* `syncMarketplacePlugins`, sandbox cache keys). Rather than refactor
* everything to carry a composite identifier, we normalize the registry
* tuple to an opaque content-addressed id that satisfies the existing
* `validatePluginIdentifier` shape (`/^[a-z][a-z0-9_-]*$/`).
*
* The normalized id is:
*
*   `r_` + base32-encoded SHA-256(publisher_did + "\n" + slug), truncated.
*
* Properties:
*
*   - Deterministic. The same `(publisher, slug)` always produces the
*     same id, so re-resolving an installed plugin's metadata against
*     the aggregator is a straightforward lookup keyed by the columns
*     stored alongside `plugin_id` in `plugin_states`.
*   - Collision-resistant. 80 bits of truncated hash; a 50% birthday
*     collision happens around 2^40 distinct plugins, well beyond what
*     this registry will ever index.
*   - R2-safe. Lowercase alphanumerics + underscore (no hyphens), no
*     `:` or `/`. Existing sandbox cache keys (`${pluginId}:${version}`)
*     keep working because the id contains no `:`.
*   - Syntactically distinct from typical marketplace plugin ids: the
*     `r_` prefix plus exactly 16 base32 characters is unlikely to be
*     chosen as a marketplace id. Not formally guaranteed by the
*     validator -- marketplace ids may begin with `r_` and contain
*     hyphens -- so the install handler also performs an explicit
*     pre-existing-row check at the derived id and rejects any cross-
*     source collision (`PLUGIN_ID_COLLISION`).
*
* Reverse lookup (id → publisher + slug) requires the `plugin_states`
* row -- the hash is one-way. That's intentional: any code path that
* needs the human-meaningful pair already has the state row in hand.
*/
/** Length (in base32 characters) of the truncated hash portion of the id. */
var HASH_LENGTH = 16;
var BASE32_ALPHABET = "abcdefghijklmnopqrstuvwxyz234567";
/**
* RFC 4648 base32 encoding without padding, lowercase. Implemented inline
* rather than depending on a multibase library because (a) we only need
* lowercase base32 here, (b) we need it to run identically in workerd,
* Node, and the browser, and (c) the implementation is fewer lines than
* the import statement would be.
*/
function base32Encode(bytes) {
	let bits = 0;
	let value = 0;
	let out = "";
	for (const byte of bytes) {
		value = value << 8 | byte;
		bits += 8;
		while (bits >= 5) {
			bits -= 5;
			out += BASE32_ALPHABET[value >>> bits & 31];
		}
	}
	if (bits > 0) out += BASE32_ALPHABET[value << 5 - bits & 31];
	return out;
}
/**
* Derive the normalized plugin id for a registry-published plugin.
*
* Throws if either input is empty or whitespace-only -- a missing DID
* or slug is always a programming error in the install path, not a
* recoverable runtime condition.
*/
async function makeRegistryPluginId(publisherDid, slug) {
	const did = publisherDid.trim();
	const s = slug.trim();
	if (!did) throw new Error("makeRegistryPluginId: publisherDid is required");
	if (!s) throw new Error("makeRegistryPluginId: slug is required");
	const input = `${did}\n${s}`;
	const hashBuffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
	return `r_${base32Encode(new Uint8Array(hashBuffer)).slice(0, HASH_LENGTH)}`;
}
function hasCurrentRecordLabel(labels, value, record, now = Date.now()) {
	return labels.some((label) => {
		if (label.val !== value || label.uri !== record.uri || label.cid !== record.cid || label.neg === true) return false;
		if (label.exp === void 0) return true;
		const expiresAt = Date.parse(label.exp);
		return Number.isFinite(expiresAt) && expiresAt > now;
	});
}
/**
* Registry installs use aggregator results only for discovery and moderation
* metadata. The handler reads profile and release records from the publisher's
* PDS, verifies their repository proofs, then validates the bundle checksum,
* manifest, policy, and consent before storing or activating executable code.
* Applicable labels can block installation but cannot supply any verified
* record, checksum, permission, or executable byte.
*/
function verifiedAccessEqual(a, b) {
	return JSON.stringify(a) === JSON.stringify(canonicalizeDeclaredAccess(b));
}
function registryArtifactError(code, message, operation) {
	let apiCode;
	switch (code) {
		case "BUNDLE_ID_MISMATCH":
			apiCode = operation === "install" ? "MANIFEST_ID_MISMATCH" : "BUNDLE_IDENTITY_MISMATCH";
			break;
		case "BUNDLE_VERSION_MISMATCH":
			apiCode = operation === "install" ? "MANIFEST_VERSION_MISMATCH" : code;
			break;
		case "CHECKSUM_MISMATCH":
		case "INVALID_MULTIHASH":
		case "UNSUPPORTED_MULTIHASH":
			apiCode = "CHECKSUM_MISMATCH";
			break;
		case "FETCH_FAILED":
		case "HOST_REJECTED":
		case "REDIRECT_LIMIT_EXCEEDED":
		case "REDIRECT_LOCATION_MISSING":
		case "RESOURCE_STATUS_ERROR":
		case "RESOURCE_TIMEOUT":
			apiCode = operation === "install" ? "INSTALL_FAILED" : "UPDATE_FAILED";
			break;
		default: apiCode = "INVALID_BUNDLE";
	}
	return {
		success: false,
		error: {
			code: apiCode,
			message,
			details: { verificationCode: code }
		}
	};
}
function registryRecordError(code, message) {
	return {
		success: false,
		error: {
			code: "RECORD_VERIFICATION_FAILED",
			message,
			details: { verificationCode: code }
		}
	};
}
function recordConsentError(input, records) {
	if (!input.profileCid || !input.releaseCid) return {
		success: false,
		error: {
			code: "RECORD_CONSENT_REQUIRED",
			message: "Verify the signed package records before confirming this action."
		}
	};
	if (input.profileCid !== records.profile.cid || input.releaseCid !== records.release.cid) return {
		success: false,
		error: {
			code: "RECORD_VERIFICATION_DRIFT",
			message: "The signed package records changed after review. Verify them again."
		}
	};
	return null;
}
function recordVerificationSummary(records, report) {
	return {
		profileCid: records.profile.cid,
		releaseCid: records.release.cid,
		provenance: report.provenance.status,
		policy: report.value.policy
	};
}
/**
* Bytes-per-artifact cap on the gzipped tarball we'll download before
* decompression. RFC 0001 caps a sandboxed plugin bundle at 256 KiB
* decompressed (see `MAX_BUNDLE_SIZE` in @emdash-cms/plugin-cli);
* gzip on a mix of JSON manifest + JS code typically gives 0.3-0.6
* ratio, so compressed bundles are well under 200 KiB in practice.
* 512 KiB leaves margin for unusual file mixes that compress poorly
* while still rejecting anything that's obviously not a legitimate
* plugin bundle.
*/
var MAX_ARTIFACT_BYTES = 524288;
/**
* Maximum number of HTTP redirects followed during artifact download.
* Each hop is independently URL-validated, so a malicious server cannot
* redirect through a series of allowed-looking origins to reach a
* forbidden one.
*/
var MAX_REDIRECTS = 5;
/**
* Wall-clock cap on any single artifact fetch attempt (per URL).
* Defends against slow-loris artifact sources that accept the connection but
* never finish sending headers or body.
*/
var ARTIFACT_FETCH_TIMEOUT_MS = 15e3;
/**
* Total wall-clock budget for the artifact-download phase across all
* advertised caches, the publisher PDS, and the declared URL. Even with the
* per-URL timeout, unavailable sources could otherwise tie up the install request for
* minutes; this caps total time at a budget interactive admins can
* tolerate. Tuned so a fast happy path takes <1s of budget per
* attempt and a worst case still completes in under a minute.
*/
var ARTIFACT_TOTAL_BUDGET_MS = 45e3;
/**
* Per-request timeout applied to every aggregator XRPC call
* (`resolvePackage`, `getLatestRelease`, `listReleases`). Matches the
* per-URL artifact-fetch cap. Without this, a slow-loris aggregator
* can stall the install before the artifact phase even starts.
*/
var AGGREGATOR_REQUEST_TIMEOUT_MS = 15e3;
/**
* Total wall-clock budget for the aggregator-discovery phase
* (resolve + selected-release lookup). Mirrors the artifact-download
* budget. Worst case with the pinned-version path's 20-page cap is
* 20 + 1 calls; capping the total ensures any one stalled call
* still bounds the whole phase.
*/
var AGGREGATOR_TOTAL_BUDGET_MS = 3e4;
var RegistryArtifactFetchError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
		this.name = "RegistryArtifactFetchError";
	}
};
/**
* Build a fetch function that enforces a per-request and per-budget timeout.
*
* Redirects are not followed, because only the configured aggregator URL has
* passed `validateAggregatorUrl`. A 3xx reaches the client as a non-2xx
* response. The mode is "manual" because Workers reject "error".
*/
function timedFetch(aggregatorUrl, totalDeadline) {
	const aggregatorFetch = createGuardedFetch(configuredOrigin(aggregatorUrl));
	return (input, init) => {
		const remaining = Math.max(0, totalDeadline - Date.now());
		if (remaining === 0) return Promise.reject(/* @__PURE__ */ new Error("Aggregator request budget exhausted"));
		const timeout = Math.min(AGGREGATOR_REQUEST_TIMEOUT_MS, remaining);
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), timeout);
		const callerSignal = init?.signal;
		if (callerSignal) if (callerSignal.aborted) controller.abort(callerSignal.reason);
		else callerSignal.addEventListener("abort", () => controller.abort(callerSignal.reason));
		return aggregatorFetch(input, {
			...init,
			redirect: "manual",
			signal: controller.signal
		}).finally(() => {
			clearTimeout(timer);
		});
	};
}
async function fetchArtifact(artifactCaches, artifact, record, auth) {
	const result = await fetchReleaseArtifact({
		artifact,
		record,
		artifactCaches,
		...auth === void 0 ? {} : { auth }
	}, {
		fetch: async (url, init) => {
			if (!init.signal) throw new Error("Registry artifact fetch requires an abort signal");
			return fetchRegistryArtifactUrl(url.href, {
				signal: init.signal,
				maxResponseBytes: MAX_ARTIFACT_BYTES
			});
		},
		resolveHostname: async (hostname) => (await resolveAndValidateExternalUrlTarget(`https://${hostname}`)).addresses,
		allowHttpLocalhost: false,
		headerTimeoutMs: ARTIFACT_FETCH_TIMEOUT_MS,
		totalTimeoutMs: ARTIFACT_TOTAL_BUDGET_MS,
		maxBytes: MAX_ARTIFACT_BYTES,
		maxRedirects: MAX_REDIRECTS
	});
	if (!result.success) throw new RegistryArtifactFetchError(result.error.code, result.error.message);
	return result.value.bytes;
}
/**
* Returns an error when the release is younger than `policy.minimumReleaseAge`,
* unless its publisher or package is in `minimumReleaseAgeExclude` or it is a
* proven first release.
*
* `releaseView.indexedAt` is aggregator operational data, not part of the
* signed release. The release schema has no publication timestamp, so minimum
* age remains a local discovery holdback rather than a cryptographic property.
* A missing or malformed timestamp fails closed.
*/
function checkMinimumReleaseAge(registryConfig, publisherDid, slug, packageView, releaseView) {
	const minimumReleaseAge = registryConfig.policy?.minimumReleaseAge;
	let minimumReleaseAgeSeconds = 0;
	if (minimumReleaseAge !== void 0) try {
		minimumReleaseAgeSeconds = parseDurationSeconds(minimumReleaseAge);
	} catch (err) {
		return {
			success: false,
			error: {
				code: "REGISTRY_POLICY_INVALID",
				message: err instanceof Error ? err.message : "Invalid minimumReleaseAge value in registry config"
			}
		};
	}
	if (minimumReleaseAgeSeconds > 0) {
		const exclude = registryConfig.policy?.minimumReleaseAgeExclude?.map((e) => e.trim().toLowerCase());
		if (!(releaseExemptFromMinimumAge(exclude, publisherDid, slug) || isProvenFirstRelease(packageView))) {
			const indexedAt = Date.parse(releaseView.indexedAt);
			if (!Number.isFinite(indexedAt)) return {
				success: false,
				error: {
					code: "RELEASE_TIMESTAMP_INVALID",
					message: "Release record is missing a valid indexed-at timestamp; cannot evaluate minimum release age policy."
				}
			};
			const ageSeconds = (Date.now() - indexedAt) / 1e3;
			if (ageSeconds < minimumReleaseAgeSeconds) {
				const remaining = Math.ceil(minimumReleaseAgeSeconds - ageSeconds);
				return {
					success: false,
					error: {
						code: "RELEASE_TOO_NEW",
						message: `This release does not meet the configured minimum release age of ${minimumReleaseAgeSeconds}s. It will be installable in ~${remaining}s.`
					}
				};
			}
		}
	}
	return null;
}
/**
* Gate a release's `requires` constraints against the running host
* environment. `requires` is the lexicon-`unknown` value off the signed
* release record — never trust its shape; `checkEnvCompatibility` guards it.
*
* Returns `null` when every advertised constraint is satisfied (or there are
* none), or a structured `ENV_INCOMPATIBLE` error naming the unsatisfied
* constraints and the host versions. The error carries the guarded `requires`
* and `host` maps so the admin can render the same mismatch the UI gate shows.
*/
function assertEnvCompatible(requires, hostEnv) {
	for (const skipped of findSkippedEnvConstraints(requires, hostEnv)) console.warn(`[registry] env compatibility constraint skipped: ${skipped.key} requires ${skipped.required} but host version is ${skipped.reason}`);
	const mismatches = checkEnvCompatibility(requires, hostEnv);
	if (mismatches.length === 0) return null;
	const guarded = {};
	for (const m of mismatches) guarded[m.key] = m.required;
	return {
		code: "ENV_INCOMPATIBLE",
		message: `This release is not compatible with the current environment: ${mismatches.map((m) => `${m.key} requires ${m.required} but host is ${m.host}`).join("; ")}.`,
		details: {
			requires: guarded,
			host: hostEnv
		}
	};
}
async function handleRegistryInstall(db, storage, sandboxRunner, registryConfigInput, input, opts) {
	const registryConfig = coerceRegistryConfig(registryConfigInput);
	if (!registryConfig) return {
		success: false,
		error: {
			code: "REGISTRY_NOT_CONFIGURED",
			message: "Registry is not configured"
		}
	};
	if (!storage) return {
		success: false,
		error: {
			code: "STORAGE_NOT_CONFIGURED",
			message: "Storage is required for registry plugin installation"
		}
	};
	if (!sandboxRunner || !sandboxRunner.isAvailable()) return {
		success: false,
		error: {
			code: "SANDBOX_NOT_AVAILABLE",
			message: withUnavailableReason("Sandbox runner is required for registry plugins", sandboxRunner)
		}
	};
	try {
		validateAggregatorUrl(registryConfig.aggregatorUrl);
	} catch (err) {
		return {
			success: false,
			error: {
				code: "REGISTRY_NOT_CONFIGURED",
				message: err instanceof Error ? err.message : "Invalid aggregator URL"
			}
		};
	}
	const { did, slug, version: requestedVersion } = input;
	const { DiscoveryClient, registryLabelerPolicy } = await import("./discovery_O3ZMHrI9.mjs");
	const aggregatorDeadline = Date.now() + AGGREGATOR_TOTAL_BUDGET_MS;
	const discovery = new DiscoveryClient({
		aggregatorUrl: registryConfig.aggregatorUrl,
		acceptLabelers: registryConfig.acceptLabelers,
		labelerPolicy: registryLabelerPolicy(registryConfig.acceptLabelers),
		fetch: timedFetch(registryConfig.aggregatorUrl, aggregatorDeadline)
	});
	if (!did.startsWith("did:") || did.split(":").length < 3) return {
		success: false,
		error: {
			code: "INVALID_DID",
			message: "DID must be a valid atproto DID (e.g. did:plc:abc123)"
		}
	};
	try {
		const publisherDid = did;
		const packageView = await discovery.getPackage({
			did: publisherDid,
			slug
		});
		const MAX_LIST_PAGES = 20;
		const releaseView = await (async () => {
			if (!requestedVersion) return discovery.getLatestRelease({
				did: publisherDid,
				package: slug
			});
			let cursor;
			const seenCursors = /* @__PURE__ */ new Set();
			for (let page = 0; page < MAX_LIST_PAGES; page++) {
				if (cursor !== void 0) {
					if (seenCursors.has(cursor)) break;
					seenCursors.add(cursor);
				}
				const result = await discovery.listReleases({
					did: publisherDid,
					package: slug,
					cursor,
					limit: 50
				});
				for (const r of result.releases) if (r.version === requestedVersion) return r;
				if (!result.cursor) break;
				cursor = result.cursor;
			}
		})();
		if (!releaseView) return {
			success: false,
			error: {
				code: "NO_RELEASE",
				message: requestedVersion ? `Version ${requestedVersion} not found for ${publisherDid}/${slug}` : `No installable release found for ${publisherDid}/${slug}`
			}
		};
		if (packageView.did !== publisherDid || packageView.slug !== slug) return {
			success: false,
			error: {
				code: "AGGREGATOR_IDENTITY_MISMATCH",
				message: "Aggregator returned a package view for a different publisher or slug."
			}
		};
		if (releaseView.did !== publisherDid || releaseView.package !== slug || requestedVersion !== void 0 && releaseView.version !== requestedVersion) return {
			success: false,
			error: {
				code: "AGGREGATOR_IDENTITY_MISMATCH",
				message: "Aggregator returned a release view that does not match the requested package or version."
			}
		};
		const version = releaseView.version;
		if (evaluateRegistryReleaseWithdrawal(releaseView, discovery.labelerPolicy).withdrawn) return {
			success: false,
			error: {
				code: "RELEASE_YANKED",
				message: "This release has been withdrawn"
			}
		};
		const authoritative = await (opts?.readAuthoritativeRecords ?? readAuthoritativePackageRelease)(publisherDid, slug, version, opts?.authoritativeRecords);
		if (!authoritative.success) return registryRecordError(authoritative.error.code, authoritative.error.message);
		const records = authoritative.value;
		const { profile, release } = records.inspection.value;
		if (packageView.uri !== records.profile.uri || releaseView.uri !== records.release.uri || releaseView.cid !== records.release.cid) return {
			success: false,
			error: {
				code: "AGGREGATOR_RECORD_MISMATCH",
				message: "Aggregator metadata does not match the publisher's signed records."
			}
		};
		if (!opts?.verifyOnly) {
			const consentError = recordConsentError({
				profileCid: input.acknowledgedProfileCid,
				releaseCid: input.acknowledgedReleaseCid
			}, records);
			if (consentError) return consentError;
		}
		if ([packageView, records.profile].some((record) => hasCurrentRecordLabel(packageView.labels ?? [], "security:yanked", record) || hasCurrentRecordLabel(packageView.labels ?? [], "security-yanked", record))) return {
			success: false,
			error: {
				code: "RELEASE_YANKED",
				message: "This release has been withdrawn"
			}
		};
		if (opts?.hostEnv) {
			const envError = assertEnvCompatible(release.requires, opts.hostEnv);
			if (envError) return {
				success: false,
				error: envError
			};
		}
		const releaseAgeError = checkMinimumReleaseAge(registryConfig, publisherDid, slug, packageView, releaseView);
		if (releaseAgeError) return releaseAgeError;
		const pluginId = await makeRegistryPluginId(publisherDid, slug);
		if (opts?.configuredPluginIds?.has(pluginId)) return {
			success: false,
			error: {
				code: "PLUGIN_ID_CONFLICT",
				message: "A configured plugin with the same derived id already exists"
			}
		};
		const stateRepo = new PluginStateRepository(db);
		const existing = await stateRepo.get(pluginId);
		if (existing) {
			if (existing.source === "registry") return {
				success: false,
				error: {
					code: "ALREADY_INSTALLED",
					message: `Plugin ${publisherDid}/${slug} is already installed`
				}
			};
			return {
				success: false,
				error: {
					code: "PLUGIN_ID_COLLISION",
					message: `A non-registry plugin already exists at the derived id ${pluginId}. Uninstall it before installing this registry plugin.`
				}
			};
		}
		const packageArtifact = release.artifacts.package;
		const declaredChecksum = release.artifacts.package.checksum;
		if (!packageArtifact || !declaredChecksum) return {
			success: false,
			error: {
				code: "INVALID_RELEASE",
				message: "Release record is missing its package artifact or checksum"
			}
		};
		let artifactBytes;
		try {
			artifactBytes = await fetchArtifact(releaseView.artifactCaches ?? [], packageArtifact, {
				did: publisherDid,
				collection: NSID.packageRelease,
				rkey: `${slug}:${version}`,
				cid: releaseView.cid
			}, release.auth);
		} catch (error) {
			if (error instanceof RegistryArtifactFetchError) return registryArtifactError(error.code, error.message, "install");
			throw error;
		}
		const artifactReport = await validateRegistryArtifact(artifactBytes, declaredChecksum, slug, version);
		if (!artifactReport.success) return registryArtifactError(artifactReport.error.code, artifactReport.error.message, "install");
		const { bundle, artifactDigest, artifactDigests } = artifactReport.value;
		const recordReport = await verifyAuthoritativePackageRelease(records, artifactDigest, {
			...opts?.authoritativeRecords,
			artifactDigests
		});
		if (!recordReport.success) return registryRecordError(recordReport.code, recordReport.reasons[0]?.message ?? "The release provenance is invalid.");
		const verification = recordVerificationSummary(records, recordReport);
		bundle.manifest = {
			...bundle.manifest,
			id: pluginId
		};
		if (!verifiedAccessEqual(recordReport.value.declaredAccess, bundle.manifest.declaredAccess ?? {})) return {
			success: false,
			error: {
				code: "DECLARED_ACCESS_DRIFT",
				message: "The plugin bundle declares different permissions than its published record. Installation refused."
			}
		};
		const actualCapabilities = canonicalCapabilitiesForDriftCheck(bundle.manifest.capabilities);
		if (!opts?.verifyOnly && actualCapabilities.length > 0) {
			if (input.acknowledgedDeclaredAccess === void 0) return {
				success: false,
				error: {
					code: "DECLARED_ACCESS_REQUIRED",
					message: "This plugin declares capabilities that require consent. Re-open the install dialog to review and acknowledge them."
				}
			};
			const acknowledged = canonicalCapabilitiesForDriftCheck(input.acknowledgedDeclaredAccess);
			if (acknowledged.length !== actualCapabilities.length || acknowledged.some((cap, i) => cap !== actualCapabilities[i])) return {
				success: false,
				error: {
					code: "DECLARED_ACCESS_DRIFT",
					message: "Plugin manifest has changed since you consented. Re-open the install dialog to review the new permissions."
				}
			};
		}
		const actualMcpTools = (bundle.manifest.mcp?.tools ?? []).map(({ inputSchema: _, outputSchema: __, ...tool }) => tool);
		const publicRoutes = diffRouteVisibility(void 0, bundle.manifest).newlyPublic.toSorted();
		if (!opts?.verifyOnly && publicRoutes.length > 0) {
			const acknowledgedPublicRoutes = Array.isArray(input.acknowledgedPublicRoutes) ? input.acknowledgedPublicRoutes.filter((route) => typeof route === "string").toSorted() : [];
			if (JSON.stringify(acknowledgedPublicRoutes) !== JSON.stringify(publicRoutes)) return {
				success: false,
				error: {
					code: "ROUTE_VISIBILITY_ESCALATION",
					message: "Plugin install exposes public (unauthenticated) routes",
					details: {
						routeVisibilityChanges: { newlyPublic: publicRoutes },
						mcpTools: actualMcpTools,
						verification
					}
				}
			};
		}
		if (!opts?.verifyOnly && actualMcpTools.length > 0) {
			if (JSON.stringify(input.acknowledgedMcpTools) !== JSON.stringify(actualMcpTools)) return {
				success: false,
				error: {
					code: "MCP_TOOL_CONSENT_REQUIRED",
					message: "Plugin MCP tools require explicit consent",
					details: {
						mcpTools: actualMcpTools,
						routeVisibilityChanges: publicRoutes.length > 0 ? { newlyPublic: publicRoutes } : void 0,
						verification
					}
				}
			};
		}
		const result = {
			pluginId,
			publisherDid,
			slug,
			version,
			capabilities: bundle.manifest.capabilities,
			declaredAccess: recordReport.value.releaseExtension.declaredAccess,
			mcpTools: actualMcpTools,
			publicRoutes,
			verification
		};
		if (opts?.verifyOnly) return {
			success: true,
			data: result
		};
		await storeBundleInR2(storage, pluginId, version, bundle, "registry");
		const displayProfile = packageView.cid === records.profile.cid ? profile : packageView.profile;
		try {
			await stateRepo.upsert(pluginId, version, "active", {
				source: "registry",
				displayName: displayProfile?.name ?? slug,
				description: displayProfile?.description ?? void 0,
				registryPublisherDid: publisherDid,
				registrySlug: slug
			});
		} catch (stateErr) {
			let lostRace = false;
			try {
				const winner = await stateRepo.get(pluginId);
				lostRace = winner !== void 0 && winner !== null;
			} catch (probeErr) {
				console.warn(`[registry-install] Failed to probe state row for ${pluginId} after state-write failure; treating as orphan:`, probeErr);
			}
			if (!lostRace) try {
				await deleteBundleFromR2(storage, pluginId, version, "registry");
			} catch (cleanupErr) {
				console.warn(`[registry-install] Failed to clean up R2 bundle for ${pluginId}@${version} after state-row write failure:`, cleanupErr);
			}
			throw stateErr;
		}
		await syncDeclaredStorageIndexes(db, [bundle.manifest]);
		return {
			success: true,
			data: result
		};
	} catch (err) {
		if (err instanceof ClientValidationError) return {
			success: false,
			error: {
				code: "AGGREGATOR_RESPONSE_INVALID",
				message: `Aggregator returned a response that does not conform to its lexicon (${err.target})`
			}
		};
		if (err instanceof ClientResponseError) {
			if (err.error === "ListingUnavailable") return {
				success: false,
				error: {
					code: "LISTING_UNAVAILABLE",
					message: "This plugin is unavailable under the active registry policy"
				}
			};
			return {
				success: false,
				error: {
					code: err.status === 404 ? "AGGREGATOR_NOT_FOUND" : "AGGREGATOR_HTTP_ERROR",
					message: `Aggregator returned ${err.status}: ${err.error}`
				}
			};
		}
		if (err instanceof EmDashStorageError) return {
			success: false,
			error: {
				code: err.code ?? "STORAGE_ERROR",
				message: "Storage error while installing plugin"
			}
		};
		console.error("[registry-install] Failed:", err);
		return {
			success: false,
			error: {
				code: "INSTALL_FAILED",
				message: err instanceof Error ? err.message : "Failed to install plugin from registry"
			}
		};
	}
}
/**
* Uninstall a registry-source plugin. Deletes the R2 bundle under
* `registry/<pluginId>/<version>/`, optionally drops the plugin's
* `_plugin_storage` rows, and removes the `_plugin_state` row. The
* sandbox runtime is reconciled by the route's `syncRegistryPlugins`
* call after this returns.
*
* Refuses to uninstall plugins whose `source` is not `"registry"` to
* avoid trashing a marketplace/config plugin that happens to share the
* pluginId namespace.
*/
async function handleRegistryUninstall(db, storage, pluginId, opts) {
	try {
		const stateRepo = new PluginStateRepository(db);
		const existing = await stateRepo.get(pluginId);
		if (!existing || existing.source !== "registry") return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `No registry plugin found: ${pluginId}`
			}
		};
		const version = existing.version;
		await opts?.beforeDelete?.();
		let dataDeleted = false;
		if (opts?.deleteData && !opts.rollbackInstall) {
			await db.deleteFrom("_plugin_storage").where("plugin_id", "=", pluginId).execute();
			await new OptionsRepository(db).deleteByPrefix(`plugin:${pluginId}:`);
			dataDeleted = true;
		}
		try {
			await removeAllPluginIndexes(db, pluginId);
		} catch {}
		await stateRepo.delete(pluginId);
		if (storage) await deleteBundleFromR2(storage, pluginId, version, "registry");
		return {
			success: true,
			data: {
				pluginId,
				dataDeleted
			}
		};
	} catch (err) {
		console.error("[registry-uninstall] Failed:", err);
		return {
			success: false,
			error: {
				code: "UNINSTALL_FAILED",
				message: "Failed to uninstall plugin"
			}
		};
	}
}
/**
* Update a registry-source plugin to a newer release. Mirrors
* `handleMarketplaceUpdate`: resolves the target version via the aggregator,
* re-runs the artifact fetch / checksum / extract pipeline, diffs capabilities
* and route visibility against the currently installed bundle, and gates
* escalations behind `confirmCapabilityChanges` and an exact
* `acknowledgedPublicRoutes` match so the admin re-consents to widened permissions.
*
* Refuses non-registry sources. Refuses when the stored state row is missing
* the `(publisherDid, slug)` it needs to resolve against the aggregator.
*/
async function handleRegistryUpdate(db, storage, sandboxRunner, registryConfigInput, pluginId, opts) {
	const registryConfig = coerceRegistryConfig(registryConfigInput);
	if (!registryConfig) return {
		success: false,
		error: {
			code: "REGISTRY_NOT_CONFIGURED",
			message: "Registry is not configured"
		}
	};
	if (!storage) return {
		success: false,
		error: {
			code: "STORAGE_NOT_CONFIGURED",
			message: "Storage is required for registry plugin updates"
		}
	};
	if (!sandboxRunner || !sandboxRunner.isAvailable()) return {
		success: false,
		error: {
			code: "SANDBOX_NOT_AVAILABLE",
			message: withUnavailableReason("Sandbox runner is required", sandboxRunner)
		}
	};
	try {
		validateAggregatorUrl(registryConfig.aggregatorUrl);
	} catch (err) {
		return {
			success: false,
			error: {
				code: "REGISTRY_NOT_CONFIGURED",
				message: err instanceof Error ? err.message : "Invalid aggregator URL"
			}
		};
	}
	try {
		const stateRepo = new PluginStateRepository(db);
		const existing = await stateRepo.get(pluginId);
		if (!existing || existing.source !== "registry") return {
			success: false,
			error: {
				code: "NOT_FOUND",
				message: `No registry plugin found: ${pluginId}`
			}
		};
		if (!existing.registryPublisherDid || !existing.registrySlug) return {
			success: false,
			error: {
				code: "INVALID_STATE",
				message: `Registry plugin ${pluginId} is missing publisher DID or slug in state`
			}
		};
		const oldVersion = existing.version;
		const publisherDid = existing.registryPublisherDid;
		const slug = existing.registrySlug;
		const { DiscoveryClient, registryLabelerPolicy } = await import("./discovery_O3ZMHrI9.mjs");
		const aggregatorDeadline = Date.now() + AGGREGATOR_TOTAL_BUDGET_MS;
		const discovery = new DiscoveryClient({
			aggregatorUrl: registryConfig.aggregatorUrl,
			acceptLabelers: registryConfig.acceptLabelers,
			labelerPolicy: registryLabelerPolicy(registryConfig.acceptLabelers),
			fetch: timedFetch(registryConfig.aggregatorUrl, aggregatorDeadline)
		});
		const MAX_LIST_PAGES = 20;
		const releaseView = await (async () => {
			if (!opts?.version) return discovery.getLatestRelease({
				did: publisherDid,
				package: slug
			});
			let cursor;
			const seenCursors = /* @__PURE__ */ new Set();
			for (let page = 0; page < MAX_LIST_PAGES; page++) {
				if (cursor !== void 0) {
					if (seenCursors.has(cursor)) break;
					seenCursors.add(cursor);
				}
				const result = await discovery.listReleases({
					did: publisherDid,
					package: slug,
					cursor,
					limit: 50
				});
				for (const r of result.releases) if (r.version === opts.version) return r;
				if (!result.cursor) break;
				cursor = result.cursor;
			}
		})();
		if (!releaseView) return {
			success: false,
			error: {
				code: "NO_VERSION",
				message: opts?.version ? `Version ${opts.version} not found for ${publisherDid}/${slug}` : `No installable release found for ${publisherDid}/${slug}`
			}
		};
		if (releaseView.did !== publisherDid || releaseView.package !== slug || opts?.version !== void 0 && releaseView.version !== opts.version) return {
			success: false,
			error: {
				code: "AGGREGATOR_IDENTITY_MISMATCH",
				message: "Aggregator returned a release view that does not match the requested package or version."
			}
		};
		const packageView = await discovery.getPackage({
			did: publisherDid,
			slug
		});
		if (!packageView || packageView.did !== publisherDid || packageView.slug !== slug) return {
			success: false,
			error: {
				code: "AGGREGATOR_IDENTITY_MISMATCH",
				message: "Aggregator returned a package view that does not match the installed plugin."
			}
		};
		const newVersion = releaseView.version;
		if (evaluateRegistryReleaseWithdrawal(releaseView, discovery.labelerPolicy).withdrawn) return {
			success: false,
			error: {
				code: "YANKED",
				message: "Release has been withdrawn"
			}
		};
		if (newVersion === oldVersion) return {
			success: false,
			error: {
				code: "ALREADY_UP_TO_DATE",
				message: "Plugin is already at the requested version"
			}
		};
		if (opts?.version !== void 0) {
			const order = compareVersions(newVersion, oldVersion);
			if (order === null) return {
				success: false,
				error: {
					code: "INVALID_VERSION",
					message: "Installed or requested version is not valid semver"
				}
			};
			if (order < 0) return {
				success: false,
				error: {
					code: "DOWNGRADE_NOT_ALLOWED",
					message: "An update cannot target a version older than the installed one"
				}
			};
		}
		const releaseAgeError = checkMinimumReleaseAge(registryConfig, publisherDid, slug, packageView, releaseView);
		if (releaseAgeError) return releaseAgeError;
		const authoritative = await (opts?.readAuthoritativeRecords ?? readAuthoritativePackageRelease)(publisherDid, slug, newVersion, opts?.authoritativeRecords);
		if (!authoritative.success) return registryRecordError(authoritative.error.code, authoritative.error.message);
		const records = authoritative.value;
		const { profile, release } = records.inspection.value;
		if (packageView.uri !== records.profile.uri || releaseView.uri !== records.release.uri || releaseView.cid !== records.release.cid) return {
			success: false,
			error: {
				code: "AGGREGATOR_RECORD_MISMATCH",
				message: "Aggregator metadata does not match the publisher's signed records."
			}
		};
		if ([packageView, records.profile].some((record) => hasCurrentRecordLabel(packageView.labels ?? [], "security:yanked", record) || hasCurrentRecordLabel(packageView.labels ?? [], "security-yanked", record))) return {
			success: false,
			error: {
				code: "YANKED",
				message: "Package has been withdrawn"
			}
		};
		if (opts?.confirmCapabilityChanges || (opts?.acknowledgedPublicRoutes?.length ?? 0) > 0 || opts?.confirmMcpTools) {
			const consentError = recordConsentError({
				profileCid: opts?.acknowledgedProfileCid,
				releaseCid: opts?.acknowledgedReleaseCid
			}, records);
			if (consentError) return consentError;
		}
		if (opts?.hostEnv) {
			const envError = assertEnvCompatible(release.requires, opts.hostEnv);
			if (envError) return {
				success: false,
				error: envError
			};
		}
		const packageArtifact = release.artifacts.package;
		const declaredChecksum = packageArtifact?.checksum;
		if (!packageArtifact || !declaredChecksum) return {
			success: false,
			error: {
				code: "INVALID_RELEASE",
				message: "Release record is missing its package artifact or checksum"
			}
		};
		let artifactBytes;
		try {
			artifactBytes = await fetchArtifact(releaseView.artifactCaches ?? [], packageArtifact, {
				did: publisherDid,
				collection: NSID.packageRelease,
				rkey: `${slug}:${newVersion}`,
				cid: releaseView.cid
			}, release.auth);
		} catch (error) {
			if (error instanceof RegistryArtifactFetchError) return registryArtifactError(error.code, error.message, "update");
			throw error;
		}
		const artifactReport = await validateRegistryArtifact(artifactBytes, declaredChecksum, slug, newVersion);
		if (!artifactReport.success) return registryArtifactError(artifactReport.error.code, artifactReport.error.message, "update");
		const { bundle, artifactDigest, artifactDigests } = artifactReport.value;
		const recordReport = await verifyAuthoritativePackageRelease(records, artifactDigest, {
			...opts?.authoritativeRecords,
			artifactDigests
		});
		if (!recordReport.success) return registryRecordError(recordReport.code, recordReport.reasons[0]?.message ?? "The release provenance is invalid.");
		const verification = recordVerificationSummary(records, recordReport);
		bundle.manifest = {
			...bundle.manifest,
			id: pluginId
		};
		if (!verifiedAccessEqual(recordReport.value.declaredAccess, bundle.manifest.declaredAccess ?? {})) return {
			success: false,
			error: {
				code: "DECLARED_ACCESS_DRIFT",
				message: "The plugin bundle declares different permissions than its published record. Update refused."
			}
		};
		const oldBundle = await loadBundleFromR2(storage, pluginId, oldVersion, "registry");
		const capabilityChanges = diffCapabilities(oldBundle?.manifest.capabilities ?? [], bundle.manifest.capabilities);
		if (capabilityChanges.added.length > 0 && !opts?.confirmCapabilityChanges) return {
			success: false,
			error: {
				code: "CAPABILITY_ESCALATION",
				message: "Plugin update requires new capabilities",
				details: {
					capabilityChanges,
					verification
				}
			}
		};
		const newlyPublicRoutes = diffRouteVisibility(oldBundle?.manifest, bundle.manifest).newlyPublic.toSorted();
		const acknowledgedPublicRoutes = (opts?.acknowledgedPublicRoutes ?? []).filter((route) => typeof route === "string").toSorted();
		if (newlyPublicRoutes.length > 0 && JSON.stringify(acknowledgedPublicRoutes) !== JSON.stringify(newlyPublicRoutes)) return {
			success: false,
			error: {
				code: "ROUTE_VISIBILITY_ESCALATION",
				message: "Plugin update exposes new public (unauthenticated) routes",
				details: {
					routeVisibilityChanges: { newlyPublic: newlyPublicRoutes },
					capabilityChanges,
					verification
				}
			}
		};
		const oldMcpTools = [...oldBundle?.manifest.mcp?.tools ?? []].toSorted((a, b) => a.name.localeCompare(b.name));
		const newMcpTools = [...bundle.manifest.mcp?.tools ?? []].toSorted((a, b) => a.name.localeCompare(b.name));
		if (JSON.stringify(oldMcpTools) !== JSON.stringify(newMcpTools) && !opts?.confirmMcpTools) return {
			success: false,
			error: {
				code: "MCP_TOOL_CONSENT_REQUIRED",
				message: "Plugin update changes its MCP tools",
				details: {
					mcpTools: newMcpTools.map(({ inputSchema: _, outputSchema: __, ...tool }) => tool),
					verification
				}
			}
		};
		await storeBundleInR2(storage, pluginId, newVersion, bundle, "registry");
		const displayProfile = packageView.cid === records.profile.cid ? profile : packageView.profile;
		await stateRepo.upsert(pluginId, newVersion, existing.status, {
			source: "registry",
			registryPublisherDid: publisherDid,
			registrySlug: slug,
			displayName: displayProfile?.name ?? slug,
			description: displayProfile?.description ?? void 0,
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
				routeVisibilityChanges: newlyPublicRoutes.length > 0 ? { newlyPublic: newlyPublicRoutes } : void 0,
				verification
			}
		};
	} catch (err) {
		if (err instanceof ClientValidationError) return {
			success: false,
			error: {
				code: "AGGREGATOR_RESPONSE_INVALID",
				message: `Aggregator returned a response that does not conform to its lexicon (${err.target})`
			}
		};
		if (err instanceof ClientResponseError) {
			if (err.error === "ListingUnavailable") return {
				success: false,
				error: {
					code: "LISTING_UNAVAILABLE",
					message: "This plugin is unavailable under the active registry policy"
				}
			};
			return {
				success: false,
				error: {
					code: err.status === 404 ? "AGGREGATOR_NOT_FOUND" : "AGGREGATOR_HTTP_ERROR",
					message: `Aggregator returned ${err.status}: ${err.error}`
				}
			};
		}
		if (err instanceof EmDashStorageError) return {
			success: false,
			error: {
				code: err.code ?? "STORAGE_ERROR",
				message: "Storage error while updating plugin"
			}
		};
		console.error("[registry-update] Failed:", err);
		return {
			success: false,
			error: {
				code: "UPDATE_FAILED",
				message: err instanceof Error ? err.message : "Failed to update plugin"
			}
		};
	}
}
/**
* Bulk update check across every installed registry plugin. Queries the
* aggregator for each plugin's latest release and reports `hasUpdate`
* based on the version comparison. Plugins whose aggregator lookup fails
* (unreachable, delisted, malformed) are skipped silently — one bad
* publisher must not blank the whole admin Updates list.
*/
async function handleRegistryUpdateCheck(db, registryConfigInput) {
	const registryConfig = coerceRegistryConfig(registryConfigInput);
	if (!registryConfig) return {
		success: false,
		error: {
			code: "REGISTRY_NOT_CONFIGURED",
			message: "Registry is not configured"
		}
	};
	try {
		const registryPlugins = await new PluginStateRepository(db).getRegistryPlugins();
		if (registryPlugins.length === 0) return {
			success: true,
			data: { items: [] }
		};
		const { DiscoveryClient, registryLabelerPolicy } = await import("./discovery_O3ZMHrI9.mjs");
		const aggregatorDeadline = Date.now() + AGGREGATOR_TOTAL_BUDGET_MS;
		const discovery = new DiscoveryClient({
			aggregatorUrl: registryConfig.aggregatorUrl,
			acceptLabelers: registryConfig.acceptLabelers,
			labelerPolicy: registryLabelerPolicy(registryConfig.acceptLabelers),
			fetch: timedFetch(registryConfig.aggregatorUrl, aggregatorDeadline)
		});
		const items = [];
		for (const plugin of registryPlugins) {
			if (!plugin.registryPublisherDid || !plugin.registrySlug) continue;
			try {
				const releaseView = await discovery.getLatestRelease({
					did: plugin.registryPublisherDid,
					package: plugin.registrySlug
				});
				if (evaluateRegistryReleaseWithdrawal(releaseView, discovery.labelerPolicy).withdrawn) continue;
				const latest = releaseView.version;
				if (!latest) continue;
				const installed = plugin.version;
				items.push({
					pluginId: plugin.pluginId,
					installed,
					latest,
					hasUpdate: latest !== installed,
					hasCapabilityChanges: false,
					hasRouteVisibilityChanges: false
				});
			} catch (err) {
				console.warn(`[registry-update-check] Skipped ${plugin.pluginId}:`, err);
			}
		}
		return {
			success: true,
			data: { items }
		};
	} catch (err) {
		if (err instanceof ClientValidationError) return {
			success: false,
			error: {
				code: "AGGREGATOR_RESPONSE_INVALID",
				message: `Aggregator returned a response that does not conform to its lexicon (${err.target})`
			}
		};
		if (err instanceof ClientResponseError) return {
			success: false,
			error: {
				code: err.status === 404 ? "AGGREGATOR_NOT_FOUND" : "AGGREGATOR_HTTP_ERROR",
				message: `Aggregator returned ${err.status}: ${err.error}`
			}
		};
		console.error("[registry-update-check] Failed:", err);
		return {
			success: false,
			error: {
				code: "UPDATE_CHECK_FAILED",
				message: "Failed to check for registry updates"
			}
		};
	}
}
export { hostEnvFromVersions as a, handleRegistryUpdateCheck as i, handleRegistryUninstall as n, CompositeDidDocumentResolver as o, handleRegistryUpdate as r, handleRegistryInstall as t };
