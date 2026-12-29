import { getEmDashEntry, getEmDashCollection } from "emdash";

const RESERVED_SLUGS = new Set([
	"posts",
	"pages",
	"category",
	"tag",
	"search",
	"api",
	"rss.xml",
	"404",
	"404.html",
	"sitemap.xml",
	"sitemap-images.xml",
	"robots.txt",
	"llms.txt",
	"llms-full.txt",
]);

export function isReservedSlug(slug: string): boolean {
	return RESERVED_SLUGS.has(slug);
}

export async function resolvePageOrPost(slug: string) {
	let entry: any = null;
	let collection: "pages" | "posts" = "pages";
	let cacheHint: unknown = undefined;

	const pageResult = await getEmDashEntry("pages", slug);
	if (pageResult.error) throw pageResult.error;
	entry = pageResult.entry;
	cacheHint = pageResult.cacheHint;

	if (!entry) {
		const postResult = await getEmDashEntry("posts", slug);
		if (postResult.error) throw postResult.error;
		entry = postResult.entry;
		cacheHint = postResult.cacheHint;
		collection = "posts";
	}

	return { entry, collection, cacheHint };
}

export async function loadTipsTrikSections(): Promise<
	Array<{ id: string; posts: any[] }>
> {
	const categories = [
		{ id: "posts-category-lensa", slug: "lensa" },
		{ id: "posts-category-info", slug: "info" },
		{ id: "posts-category-trend", slug: "trend" },
	];
	const sections: Array<{ id: string; posts: any[] }> = [];
	for (const category of categories) {
		try {
			const result = await getEmDashCollection("posts", {
				where: { category: category.slug },
				orderBy: { published_at: "desc" },
				limit: 3,
			});
			sections.push({ id: category.id, posts: (result.entries || []) as any[] });
		} catch {
			sections.push({ id: category.id, posts: [] });
		}
	}
	return sections;
}
