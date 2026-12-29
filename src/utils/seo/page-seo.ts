import {
	legacyTitle,
	legacyDescription,
	legacyOgDescription,
	cloudinaryOgImage,
	cloudinaryTwitterImage,
	normalizeImageSrc,
} from "@/utils/seo/site";
import { legacyPageSchemas } from "@/utils/seo/schema-data";

export function buildPageSeo(
	d: any,
	opts: {
		canonical: string;
		origin?: string;
		rawTitleFallback?: string;
		fallbackImageAlt?: string;
		breadcrumbs: (ogTitle: string) => Array<{ name: string; url: string }>;
	},
) {
	const rawTitle = d.seo_title || d.og_title || d.title || opts.rawTitleFallback || "";
	const { ogTitle, fullTitle } = legacyTitle(rawTitle);
	const description = legacyDescription(d.seo_description || d.excerpt, d.seo_description);
	const ogDescription = legacyOgDescription(d.seo_description || d.excerpt, d.seo_description);
	const sourceImage =
		normalizeImageSrc(d.og_image, opts.origin) ||
		normalizeImageSrc(d.featured_image, opts.origin) ||
		undefined;
	const ogImage = cloudinaryOgImage(sourceImage) || undefined;
	const twitterImage = cloudinaryTwitterImage(sourceImage) || undefined;
	const imageAlt = d.og_image?.alt || d.featured_image?.alt || (opts.fallbackImageAlt ?? ogTitle);
	const dateCreated = d.published_at_override || d.publishedAt?.toISOString?.() || null;
	const ld = legacyPageSchemas({
		title: ogTitle,
		description,
		ogDescription,
		canonical: opts.canonical,
		image: sourceImage || undefined,
		dateCreated,
		breadcrumbs: opts.breadcrumbs(ogTitle),
	});
	return {
		ogTitle,
		fullTitle,
		description,
		ogDescription,
		canonical: opts.canonical,
		robots: d.robots || undefined,
		sourceImage,
		ogImage,
		twitterImage,
		imageAlt,
		dateCreated,
		ld,
	};
}
