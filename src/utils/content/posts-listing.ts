import { getEmDashCollection } from "emdash";

const POSTS_LIMIT = 200;

export async function loadAllPosts() {
	const { entries, cacheHint } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: POSTS_LIMIT,
	});
	return { entries, cacheHint };
}

export function paginatePosts<T>(items: T[], page: number, perPage: number) {
	const totalPages = Math.max(1, Math.ceil(items.length / perPage));
	const start = (page - 1) * perPage;
	return {
		totalPages,
		items: items.slice(start, start + perPage),
	};
}
