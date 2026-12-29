globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as localMediaFileUrl } from "./url_DZlz3mXk.mjs";
// node_modules/emdash/dist/content/converters/gallery.mjs
/**
* Shared sanitization for gallery block images and image media, used by both
* converters so the editor round-trip and the stored shape stay in lockstep.
*/
/**
* Read an image's media reference, alt text, and dimensions. Accepts the
* reference shape (`_ref`, `url`) and the MediaValue that seeded `$media`
* stores instead (`id`, `src`, `meta.storageKey`, dimensions). The image's own
* `alt`, `width`, and `height` take precedence over the asset's.
*/
function resolveImageMedia(image) {
	const record = isRecord$1(image) ? image : {};
	const asset = isRecord$1(record.asset) ? record.asset : {};
	const storageKey = isRecord$1(asset.meta) ? nonEmptyString$1(asset.meta.storageKey) : void 0;
	const url = nonEmptyString$1(asset.url) ?? nonEmptyString$1(asset.src) ?? (storageKey ? localMediaFileUrl(storageKey) : void 0);
	const provider = nonEmptyString$1(asset.provider);
	const alt = nonEmptyString$1(record.alt) ?? nonEmptyString$1(asset.alt);
	const width = typeof record.width === "number" ? record.width : asset.width;
	const height = typeof record.height === "number" ? record.height : asset.height;
	const media = { asset: {
		_type: "reference",
		_ref: nonEmptyString$1(asset._ref) ?? nonEmptyString$1(asset.id) ?? "",
		...url ? { url } : {},
		...provider ? { provider } : {}
	} };
	if (alt) media.alt = alt;
	if (typeof width === "number") media.width = width;
	if (typeof height === "number") media.height = height;
	return media;
}
/**
* Normalize an untrusted `images` value into well-formed gallery images.
* Non-object entries and entries without an asset object are dropped.
* Missing `_key`s are filled via `generateKey` when provided (PM → PT);
* left empty otherwise (PT → PM keeps whatever the block carried).
*/
function sanitizeGalleryImages(value, generateKey) {
	if (!Array.isArray(value)) return [];
	const images = [];
	for (const entry of value) {
		if (!isRecord$1(entry)) continue;
		const record = entry;
		if (!isRecord$1(record.asset)) continue;
		const { asset, alt, width, height } = resolveImageMedia(record);
		const image = {
			_type: "image",
			_key: typeof record._key === "string" && record._key ? record._key : generateKey ? generateKey() : "",
			asset
		};
		if (alt) image.alt = alt;
		if (typeof record.caption === "string" && record.caption) image.caption = record.caption;
		if (width !== void 0) image.width = width;
		if (height !== void 0) image.height = height;
		if (typeof record.focalX === "number") image.focalX = record.focalX;
		if (typeof record.focalY === "number") image.focalY = record.focalY;
		if (typeof record.blurhash === "string" && record.blurhash) image.blurhash = record.blurhash;
		if (typeof record.dominantColor === "string" && record.dominantColor) image.dominantColor = record.dominantColor;
		images.push(image);
	}
	return images;
}
function nonEmptyString$1(value) {
	return typeof value === "string" && value ? value : void 0;
}
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
// node_modules/emdash/dist/content/converters/image-dark-variant.mjs
/**
* The dark color scheme variant of a Portable Text image, in its stored form
* and in the editor's attribute form. Shared by the converters, the inline
* editor, and seed apply so every path reads and writes the same shape.
*/
/**
* Normalize an untrusted `darkVariant` value. Accepts the stored reference
* shape and the MediaValue asset that seeded `$media` yields. Returns
* `undefined` when there is no asset reference or URL to show.
*/
function sanitizeImageDarkVariant(value) {
	if (!isRecord(value) || !isRecord(value.asset)) return void 0;
	const { asset, width, height } = resolveImageMedia(value);
	if (!asset._ref && !asset.url) return void 0;
	const variant = { asset: {
		_ref: asset._ref,
		...asset.url ? { url: asset.url } : {},
		...asset.provider ? { provider: asset.provider } : {}
	} };
	const variantWidth = dimension(width);
	const variantHeight = dimension(height);
	if (variantWidth) variant.width = variantWidth;
	if (variantHeight) variant.height = variantHeight;
	const blurhash = nonEmptyString(value.blurhash) ?? nonEmptyString(value.asset.blurhash);
	const dominantColor = nonEmptyString(value.dominantColor) ?? nonEmptyString(value.asset.dominantColor);
	if (blurhash) variant.blurhash = blurhash;
	if (dominantColor) variant.dominantColor = dominantColor;
	return variant;
}
function dimension(value) {
	return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
}
function nonEmptyString(value) {
	return typeof value === "string" && value ? value : void 0;
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
export { resolveImageMedia as n, sanitizeGalleryImages as r, sanitizeImageDarkVariant as t };
