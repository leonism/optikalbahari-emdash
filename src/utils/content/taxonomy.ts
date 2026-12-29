import {
	getTaxonomyTermsWithCacheHint,
	getEmDashCollection,
	getTermsForEntries,
	decodeSlug,
} from "emdash";

export async function loadTaxonomyListing(
	taxonomy: "category" | "tag",
	slugParam: Parameters<typeof decodeSlug>[0],
	cursor: string | undefined,
) {
	const slug = decodeSlug(slugParam);
	const termsResult = await getTaxonomyTermsWithCacheHint(taxonomy, {
		includeCounts: false,
	});
	const term = slug
		? termsResult.data.find((item) => item.slug === slug)
		: null;

	if (!term) {
		return {
			term: null,
			filteredPosts: [] as Array<{ post: any; tags: any[] }>,
			nextCursor: undefined as string | undefined,
			cacheHints: [termsResult.cacheHint],
		};
	}

	const {
		entries: posts,
		cacheHint,
		nextCursor,
	} = await getEmDashCollection("posts", {
		where: { [taxonomy]: term.slug },
		orderBy: { published_at: "desc" },
		limit: 20,
		cursor,
	});

	// Single batched query for tags on every post in the listing, rather
	// than calling getEntryTerms() per post (which would be one round-trip
	// per post).
	const tagsByEntry = await getTermsForEntries(
		"posts",
		posts.map((p) => p.data.id),
		"tag",
	);
	const filteredPosts = posts.map((post) => ({
		post,
		tags: (tagsByEntry.get(post.data.id) ?? []).filter(
			(t: any) => taxonomy !== "tag" || t.slug !== term.slug,
		),
	}));

	return {
		term,
		filteredPosts,
		nextCursor,
		cacheHints: [termsResult.cacheHint, cacheHint],
	};
}
