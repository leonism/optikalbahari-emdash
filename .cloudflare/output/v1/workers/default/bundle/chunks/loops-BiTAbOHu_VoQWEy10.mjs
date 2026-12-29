globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as normalizeSourcePath, i as matchPattern, n as interpolateDestination, r as isPattern, s as validatePattern, t as compilePattern } from "./patterns-BfLw0ggq_CTLVOPph.mjs";
// node_modules/emdash/dist/loops-BiTAbOHu.mjs
/**
* Redirect loop and chain detection utilities.
*
* Builds a directed graph from redirect rules and detects:
* - Cycles (loops): /a → /b → /c → /a
* - Long chains: /a → /b → /c → /d → /e (exceeding a warning threshold)
*
* Handles both exact and pattern redirects. When the walker encounters
* a path with no exact source match, it tests against compiled pattern
* sources and resolves the destination using captured parameters.
*/
/**
* Compile all enabled pattern redirects for matching during graph walks.
*/
function compilePatterns(edges) {
	const result = [];
	for (const edge of edges) if (edge.enabled && edge.isPattern && validatePattern(edge.source) === null) result.push({
		id: edge.id,
		compiled: compilePattern(edge.source),
		destination: edge.destination
	});
	return result;
}
/** Single-segment dummy value for representative path generation */
var DUMMY_SEGMENT = "__p__";
/** Splat pattern: [...paramName] */
var SPLAT_RE = /\[\.\.\.(\w+)\]/g;
/** Param pattern: [paramName] */
var PARAM_RE = /\[(\w+)\]/g;
/** Paths the redirect middleware matches against exact rules only */
var FILE_EXTENSION = /\.\w{1,10}$/;
/**
* Extract the literal prefix from a pattern source (everything before the
* first placeholder), stripped of leading segments shared with a base path.
* e.g., "/new/docs/[slug]" → "docs/__p__" (the part after "/new/")
*/
function extractPatternSuffix(patternSource) {
	let result = patternSource.replace(SPLAT_RE, DUMMY_SEGMENT);
	SPLAT_RE.lastIndex = 0;
	result = result.replace(PARAM_RE, DUMMY_SEGMENT);
	return result.split("/").filter(Boolean).slice(1).join("/");
}
/**
* Generate representative concrete paths from a template string.
* Replaces [param] with a dummy segment and [...rest] with multiple
* depth variants. For catch-alls, also generates representatives using
* literal prefixes from existing pattern sources to catch cross-pattern loops.
*/
function generateRepresentatives(template, existingEdges) {
	const hasSplat = SPLAT_RE.test(template);
	SPLAT_RE.lastIndex = 0;
	if (hasSplat) {
		const splatIndex = template.indexOf("[...");
		const prefix = template.slice(0, splatIndex);
		const reps = [
			template.replace(SPLAT_RE, DUMMY_SEGMENT).replace(PARAM_RE, DUMMY_SEGMENT),
			template.replace(SPLAT_RE, `${DUMMY_SEGMENT}/${DUMMY_SEGMENT}`).replace(PARAM_RE, DUMMY_SEGMENT),
			template.replace(SPLAT_RE, `${DUMMY_SEGMENT}/${DUMMY_SEGMENT}/${DUMMY_SEGMENT}`).replace(PARAM_RE, DUMMY_SEGMENT)
		];
		if (existingEdges) {
			for (const edge of existingEdges) if (edge.enabled && edge.isPattern && edge.source !== template) {
				const suffix = extractPatternSuffix(edge.source);
				if (suffix) reps.push(`${prefix}${suffix}`);
			}
		}
		return reps;
	}
	return [template.replace(PARAM_RE, DUMMY_SEGMENT)];
}
/**
* Resolve the next hop for a given path. Tries exact match first,
* then pattern matching with parameter interpolation for concrete paths,
* then representative-based matching for template strings.
*/
function resolveNext(path, graph, patterns, edges) {
	const exact = graph.get(path);
	if (exact) return exact;
	if (!path.includes("[")) {
		if (FILE_EXTENSION.test(path)) return null;
		for (const pr of patterns) {
			const params = matchPattern(pr.compiled, path);
			if (params) return {
				destination: interpolateDestination(pr.destination, params),
				id: pr.id
			};
		}
	} else {
		const representatives = generateRepresentatives(path, edges);
		for (const pr of patterns) for (const rep of representatives) {
			if (FILE_EXTENSION.test(rep)) continue;
			const params = matchPattern(pr.compiled, rep);
			if (params) return {
				destination: interpolateDestination(pr.destination, params),
				id: pr.id
			};
		}
	}
	return null;
}
/**
* Build an adjacency map from redirect edges.
* Includes both exact and pattern redirects — pattern redirects use their
* template strings as literal graph edges, which works because EmDash
* patterns pass parameters through without transformation.
*/
function buildGraph(edges) {
	const graph = /* @__PURE__ */ new Map();
	for (const edge of edges) if (edge.enabled) graph.set(edge.source, {
		destination: edge.destination,
		id: edge.id
	});
	return graph;
}
/**
* Most hops a walk resolves through pattern matching. Exact hops only move
* between stored sources, but a pattern can rewrite a path into a new one that
* a pattern matches again (`/[...path]` → `/moved/[...path]`), so such a chain
* may never repeat a path or end. Browsers give up after 20 redirects, so a
* longer chain fails for visitors the way a loop does.
*/
var MAX_PATTERN_HOPS = 20;
/**
* Longest path a walk resolves through pattern matching. A destination can
* repeat a captured parameter (`/[...path]/[...path]`), so a path can grow
* faster than the hop limit catches; no server accepts a request line this long.
*/
var MAX_RESOLVED_PATH_LENGTH = 8192;
/** Compare paths in the form the runtime matches them in. */
function normalizeEdges(edges) {
	return edges.map((edge) => ({
		...edge,
		source: normalizeSourcePath(edge.source),
		destination: normalizeSourcePath(edge.destination)
	}));
}
/**
* Detect all redirect IDs that participate in cycles.
* Walks every node in the graph once, collecting IDs from any cycles found.
* A chain that patterns extend past `MAX_PATTERN_HOPS` or
* `MAX_RESOLVED_PATH_LENGTH` counts as a cycle.
*
* @returns Array of redirect IDs that are part of a loop
*/
function detectLoops(rawEdges) {
	const edges = normalizeEdges(rawEdges);
	const graph = buildGraph(edges);
	const patterns = compilePatterns(edges);
	const visited = /* @__PURE__ */ new Set();
	const loopRedirectIds = /* @__PURE__ */ new Set();
	const endlessRedirectIds = /* @__PURE__ */ new Set();
	for (const [startSource] of graph) {
		if (visited.has(startSource)) continue;
		const path = [];
		const pathSet = /* @__PURE__ */ new Set();
		const pathIds = [];
		const patternHopIds = [];
		let current = startSource;
		const markEndless = () => {
			for (const id of patternHopIds.slice(-10)) {
				loopRedirectIds.add(id);
				endlessRedirectIds.add(id);
			}
		};
		while (current) {
			if (pathSet.has(current)) {
				const loopStart = path.indexOf(current);
				for (const id of pathIds.slice(loopStart)) loopRedirectIds.add(id);
				break;
			}
			if (visited.has(current)) break;
			const resolvedByPattern = !graph.has(current);
			if (resolvedByPattern && current.length > MAX_RESOLVED_PATH_LENGTH) {
				markEndless();
				break;
			}
			const next = resolveNext(current, graph, patterns, edges);
			if (!next) break;
			if (resolvedByPattern) {
				if (endlessRedirectIds.has(next.id)) break;
				if (patternHopIds.length >= MAX_PATTERN_HOPS) {
					markEndless();
					break;
				}
				patternHopIds.push(next.id);
			}
			path.push(current);
			pathSet.add(current);
			pathIds.push(next.id);
			current = next.destination;
		}
		for (const node of path) if (graph.has(node)) visited.add(node);
	}
	return [...loopRedirectIds];
}
/**
* Find a compiled pattern redirect whose source matches the given resolved path,
* returning the source template string for display purposes.
*/
function findMatchingTemplate(resolvedPath, patterns) {
	for (const pr of patterns) if (matchPattern(pr.compiled, resolvedPath) !== null) return pr.compiled.source;
	return null;
}
/**
* Check if adding or updating a redirect would create a loop.
*
* Walks the chain from `destination` through existing redirects.
* If it reaches `source`, a cycle would form.
*
* @returns The loop path if a cycle would be created, or null if safe
*/
function wouldCreateLoop(rawSource, rawDestination, existingEdges, excludeId) {
	const source = normalizeSourcePath(rawSource);
	const destination = normalizeSourcePath(rawDestination);
	if (source === destination) return [rawSource, rawDestination];
	const filtered = normalizeEdges(excludeId ? existingEdges.filter((e) => e.id !== excludeId) : existingEdges);
	const graph = buildGraph(filtered);
	const patterns = compilePatterns(filtered);
	const compiledSource = isPattern(rawSource) && validatePattern(source) === null ? compilePattern(source) : null;
	let startingPoints;
	if (destination.includes("[")) {
		const reps = generateRepresentatives(destination, filtered);
		if (validatePattern(destination) === null) {
			const compiled = compilePattern(destination);
			for (const [key] of graph) if (!key.includes("[") && matchPattern(compiled, key) !== null) reps.push(key);
		}
		reps.push(destination);
		startingPoints = reps;
	} else startingPoints = [destination];
	for (const start of startingPoints) {
		const path = [source, destination];
		let current = start;
		const seen = /* @__PURE__ */ new Set([
			source,
			destination,
			start
		]);
		let patternHops = 0;
		while (true) {
			const resolvedByPattern = !graph.has(current);
			if (resolvedByPattern && current.length > MAX_RESOLVED_PATH_LENGTH) return path;
			const next = resolveNext(current, graph, patterns, filtered);
			if (!next) break;
			if (seen.has(next.destination) || compiledSource !== null && matchPattern(compiledSource, next.destination) !== null) {
				const displayPath = !seen.has(next.destination) && compiledSource !== null ? source : next.destination;
				path.push(displayPath);
				return path;
			}
			if (resolvedByPattern && ++patternHops > MAX_PATTERN_HOPS) return path;
			const cleanDest = next.destination.includes(DUMMY_SEGMENT) ? findMatchingTemplate(next.destination, patterns) ?? next.destination : next.destination;
			path.push(cleanDest);
			seen.add(next.destination);
			current = next.destination;
		}
	}
	return null;
}
export { wouldCreateLoop as n, detectLoops as t };
