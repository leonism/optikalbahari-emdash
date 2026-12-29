export function ptToMd(blocks: any[] = []): string {
	const out: string[] = [];
	for (const b of blocks) {
		if (b?._type === "block") {
			const text = (b.children || []).map((c: any) => c.text || "").join("");
			if (!text.trim()) continue;
			if (b.style === "h2") out.push(`## ${text}`);
			else if (b.style === "h3") out.push(`### ${text}`);
			else if (b.style === "h4") out.push(`#### ${text}`);
			else if (b.style === "blockquote") out.push(`> ${text}`);
			else out.push(text);
		} else if (b?._type === "image") {
			const alt = b.alt || "";
			const src = b.src || (b.id ? `/_emdash/api/media/file/${b.id}` : "");
			if (src) out.push(`![${alt}](${src})`);
		}
	}
	return out.join("\n\n");
}
