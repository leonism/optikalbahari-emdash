export type ContentGroup =
	| { kind: "pt"; blocks: any[] }
	| { kind: "snippet"; name: string };

export function groupPortableTextBlocks(rawBlocks: any[]): ContentGroup[] {
	const groups: ContentGroup[] = [];
	let buf: any[] = [];
	const flush = () => {
		if (buf.length) {
			groups.push({ kind: "pt", blocks: buf });
			buf = [];
		}
	};
	for (const b of rawBlocks) {
		if (b?._type === "snippet" && b.name) {
			flush();
			groups.push({ kind: "snippet", name: String(b.name) });
		} else if (b?._type === "image" && buf.length > 0) {
			flush();
			buf.push(b);
		} else {
			buf.push(b);
		}
	}
	flush();
	return groups;
}
