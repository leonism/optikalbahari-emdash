globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as Fragment, i as renderComponent, m as maybeRenderHead, p as renderTemplate, t as spreadAttributes, u as renderSlot, x as unescapeHTML, y as addAttribute } from "./server_BLoyzstu.mjs";
import { t as createComponent } from "./astro-component_DTdRqsIq.mjs";
import { t as createAstro } from "./compiler_DG86t7ds.mjs";
import { t as renderScript } from "./script_lEKD3qE1.mjs";
import { n as getEditMeta } from "./query_10-vWKdV.mjs";
import { a as $$ResponsiveImage, t as getImage } from "./_astro_assets_BRMV-Eae.mjs";
import { t as buildRenderMediaUrl } from "./url_DZlz3mXk.mjs";
import { n as getConfiguredOrigin } from "./site-origin_bUPFBCB4.mjs";
import "./normalize_nVL6taSS.mjs";
import { d as matchInternalMediaKey } from "./image-endpoint_CY_KIuS6.mjs";
import { t as config_default } from "./config_Ddj08dox.mjs";
import { a as sanitizeHref } from "./url_Dw6wfsRP.mjs";
import { n as resolveImageMedia, r as sanitizeGalleryImages, t as sanitizeImageDarkVariant } from "./image-dark-variant_DOrhq17M.mjs";
import { t as focalPointToObjectPosition } from "./focal-point_Dv3CEP67.mjs";
import { o as buildHtmlBlockFrame, s as htmlBlockFields, t as HTML_BLOCK_FRAME_SANDBOX } from "./html-block_Di_UDmOQ.mjs";
import { t as isPortableTextVideoBlock } from "./video_O942GRaA.mjs";
import "./Base_Dt4L4XNf.mjs";
function normalizeListId(value) {
	if (typeof value !== "string") return void 0;
	const normalized = value.trim();
	return normalized.length > 0 && normalized.length <= 128 ? normalized : void 0;
}
function normalizeListStart(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 0x7fffffff ? value : void 0;
}
function deriveLegacyListId(seed) {
	const readable = `legacy:${seed}`;
	if (readable.length <= 128) return readable;
	let hash = 0x811c9dc5;
	for (let i = 0; i < seed.length; i++) {
		hash ^= seed.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return `legacy:${seed.slice(0, 96)}:${(hash >>> 0).toString(36)}:${seed.length.toString(36)}`;
}
// node_modules/emdash/dist/content/converters/image-link.mjs
function normalizeImageLink(raw) {
	if (typeof raw === "string") {
		const href = raw.trim();
		return href ? { href } : null;
	}
	if (typeof raw !== "object" || raw === null) return null;
	const { href, blank } = raw;
	if (typeof href !== "string") return null;
	const trimmed = href.trim();
	if (!trimmed) return null;
	return blank === true ? {
		href: trimmed,
		blank: true
	} : { href: trimmed };
}
var MAX_TABLE_REPAIRED_SLOTS = 2e4;
var MAX_TABLE_SOURCE_ENTRIES = MAX_TABLE_REPAIRED_SLOTS * 4;
var NormalizationFailure = class extends Error {
	constructor(reason) {
		super();
		this.reason = reason;
	}
};
var fail = (reason) => {
	throw new NormalizationFailure(reason);
};
var DECORATOR_MARKS = new Set("strong em underline strike-through subscript superscript code".split(" "));
var TABLE_FIELDS = new Set("_type _key rows hasHeaderRow markDefs".split(" "));
var ROW_FIELDS = new Set("_type _key cells".split(" "));
var CELL_FIELDS = new Set("_type _key content markDefs isHeader colspan rowspan colwidth textAlign".split(" "));
var DOM_FIELD = /^(?:aria-|data-|class(?:name)?$|id$|role$|style$|on(?:animation(?:end|iteration|start)|beforeinput|blur|change|click|contextmenu|copy|cut|drag|drop|error|focus|input|key(?:down|press|up)|load|mouse(?:down|move|up)|paste|pointer(?:down|move|up)|scroll|submit|touch(?:end|move|start)|transition(?:cancel|end|run|start)|wheel)$)/i;
function isPortableTextTableInput(value) {
	return isRecord(value) && value._type === "table";
}
function normalizePortableTextTable(value, context) {
	return catchFailure(value, context, () => normalizeTable(value, context));
}
function normalizeTable(value, context) {
	if (!isPortableTextTableInput(value) || value.rows !== void 0 && !Array.isArray(value.rows)) return fail("INVALID_TABLE");
	const rawRows = Array.isArray(value.rows) ? value.rows : [];
	let sourceCells = 0;
	let sourceEntries = rawRows.length + (Array.isArray(value.markDefs) ? value.markDefs.length : 0);
	for (const row of rawRows) {
		if (!isRecord(row) || !Array.isArray(row.cells)) continue;
		sourceCells += row.cells.length;
		sourceEntries += row.cells.length;
		for (const cell of row.cells) {
			if (!isRecord(cell)) continue;
			if (Array.isArray(cell.content)) sourceEntries += cell.content.length;
			if (Array.isArray(cell.markDefs)) sourceEntries += cell.markDefs.length;
		}
		if (sourceCells > 2e4 || sourceEntries > MAX_TABLE_SOURCE_ENTRIES) return fail("TABLE_TOO_LARGE");
	}
	if (sourceEntries > MAX_TABLE_SOURCE_ENTRIES) return fail("TABLE_TOO_LARGE");
	const seen = /* @__PURE__ */ new Set();
	const tableKey = reserveKey(readKey(value._key) ?? legacyKey(`${context.path}:table`), seen);
	const tableMarkDefs = normalizeMarkDefs(value.markDefs);
	const tableMarks = indexMarkDefs(tableMarkDefs);
	const firstContentRow = rawRows.findIndex((row) => isRecord(row) && Array.isArray(row.cells) && row.cells.length > 0);
	const firstCells = firstContentRow >= 0 && isRecord(rawRows[firstContentRow]) ? rawRows[firstContentRow].cells : void 0;
	const promoteHeader = value.hasHeaderRow === true && Array.isArray(firstCells) && !firstCells.some((cell) => isRecord(cell) && hasOwn(cell, "isHeader"));
	const sourceRows = rawRows.map((rawRow, rowIndex) => {
		const record = asRecord(rawRow);
		const rowKey = reserveKey(readKey(record._key) ?? legacyKey(`${tableKey}:row:${rowIndex}`), seen);
		const rawCells = Array.isArray(record.cells) ? record.cells : [];
		return {
			row: {
				...safeFields(record, ROW_FIELDS),
				_type: "tableRow",
				_key: rowKey
			},
			cells: rawCells.map((cell, cellIndex) => normalizeCell(cell, {
				path: `${rowKey}:cell:${cellIndex}`,
				remainingRows: rawRows.length - rowIndex,
				promoteHeader: promoteHeader && rowIndex === firstContentRow,
				seen,
				tableMarks
			}))
		};
	});
	if (!sourceRows.some((row) => row.cells.length > 0)) return {
		ok: true,
		table: tableFrom(value, tableKey, tableMarkDefs, [{
			_type: "tableRow",
			_key: reserveKey(legacyKey(`${tableKey}:repair-row:0`), seen),
			cells: [emptyCell(reserveKey(legacyKey(`${tableKey}:repair-cell:0:0`), seen))]
		}]),
		width: 1,
		height: 1
	};
	const height = sourceRows.length;
	const occupied = Array.from({ length: height }, () => /* @__PURE__ */ new Set());
	const placed = Array.from({ length: height }, () => []);
	let width = 0;
	for (let row = 0; row < height; row++) {
		let cursor = 0;
		for (const cell of sourceRows[row].cells) {
			const colspan = cell.colspan ?? 1;
			const rowspan = cell.rowspan ?? 1;
			while (!rectangleFree(occupied, row, cursor, rowspan, colspan)) assertGridBound(++cursor + colspan, height);
			assertGridBound(Math.max(width, cursor + colspan), height);
			occupy(occupied, row, cursor, rowspan, colspan);
			placed[row].push({
				cell,
				column: cursor
			});
			cursor += colspan;
			width = Math.max(width, cursor);
		}
	}
	const columnWidths = Array.from({ length: width });
	for (const row of placed) for (const { cell, column } of row) for (let offset = 0; offset < (cell.colspan ?? 1); offset++) {
		const candidate = cell.colwidth?.[offset];
		if (candidate && columnWidths[column + offset] === void 0) columnWidths[column + offset] = candidate;
	}
	const hasWidths = columnWidths.some((entry) => entry !== void 0);
	if (hasWidths) for (let column = 0; column < width; column++) columnWidths[column] ??= 96;
	const rows = sourceRows.map((source, rowIndex) => {
		const anchors = new Map(placed[rowIndex].map(({ cell, column }) => [column, cell]));
		const headers = source.cells.length > 0 && source.cells.every((cell) => cell.isHeader === true);
		const cells = [];
		for (let column = 0; column < width;) {
			const anchored = anchors.get(column);
			if (anchored) {
				const span = anchored.colspan ?? 1;
				cells.push(withWidths(anchored, column, span, columnWidths, hasWidths));
				column += span;
			} else if (occupied[rowIndex].has(column)) column++;
			else {
				const key = reserveKey(legacyKey(`${tableKey}:repair-cell:${rowIndex}:${column}`), seen);
				cells.push(withWidths(emptyCell(key, headers), column++, 1, columnWidths, hasWidths));
			}
		}
		return {
			...source.row,
			cells
		};
	});
	return {
		ok: true,
		table: tableFrom(value, tableKey, tableMarkDefs, rows, sourceRows[0].cells.length > 0 && rows[0].cells.every((cell) => cell.isHeader === true && (cell.rowspan ?? 1) === 1)),
		width,
		height
	};
}
function createPortableTextTableCellMarkResolver(table) {
	const shared = indexMarkDefs(table.markDefs ?? []);
	return (cell) => {
		const local = indexMarkDefs(cell.markDefs ?? []);
		const referenced = /* @__PURE__ */ new Map();
		for (const span of cell.content) for (const key of span.marks ?? []) {
			const definition = local.get(key) ?? shared.get(key);
			if (definition) referenced.set(key, definition);
		}
		return [...referenced.values()];
	};
}
function getPortableTextTableColumnWidths(table) {
	const occupied = Array.from({ length: table.rows.length }, () => /* @__PURE__ */ new Set());
	const widths = [];
	for (let row = 0; row < table.rows.length; row++) {
		let column = 0;
		for (const cell of table.rows[row].cells) {
			while (occupied[row].has(column)) column++;
			const colspan = cell.colspan ?? 1;
			for (let offset = 0; offset < colspan; offset++) {
				const value = cell.colwidth?.[offset];
				if (value && widths[column + offset] === void 0) widths[column + offset] = Math.max(96, value);
			}
			occupy(occupied, row, column, cell.rowspan ?? 1, colspan);
			column += colspan;
		}
	}
	return widths.some(Boolean) ? widths.map((width) => width ?? 96) : void 0;
}
function normalizeCell(value, context) {
	if (typeof value !== "string" && !isRecord(value)) return fail("UNSUPPORTED_CELL_CONTENT");
	const record = asRecord(value);
	const key = reserveKey(readKey(record._key) ?? legacyKey(context.path), context.seen);
	const markDefs = normalizeMarkDefs(record.markDefs);
	const localMarks = indexMarkDefs(markDefs);
	const colspan = normalizeSpan(record.colspan);
	const rowspan = Math.min(normalizeSpan(record.rowspan), Math.max(1, context.remainingRows));
	const colwidth = normalizeColwidth(record.colwidth, colspan);
	const textAlign = normalizeAlignment(record.textAlign);
	const explicitHeader = hasOwn(record, "isHeader");
	const isHeader = context.promoteHeader || record.isHeader === true ? true : explicitHeader && record.isHeader === false ? false : void 0;
	const cell = {
		...safeFields(record, CELL_FIELDS),
		_type: "tableCell",
		_key: key,
		content: normalizeContent(value, record.content, key, (mark) => localMarks.get(mark) ?? context.tableMarks.get(mark))
	};
	if (markDefs.length > 0) cell.markDefs = markDefs;
	if (isHeader !== void 0) cell.isHeader = isHeader;
	if (colspan > 1) cell.colspan = colspan;
	if (rowspan > 1) cell.rowspan = rowspan;
	if (colwidth) cell.colwidth = colwidth;
	if (textAlign) cell.textAlign = textAlign;
	return cell;
}
function normalizeContent(rawCell, rawContent, cellKey, resolveMark) {
	const fallbackSpan = (text) => ({
		_type: "span",
		_key: legacyKey(`${cellKey}:span:0`),
		text
	});
	const values = typeof rawCell === "string" ? [fallbackSpan(rawCell)] : typeof rawContent === "string" ? [fallbackSpan(rawContent)] : rawContent === void 0 ? [] : rawContent;
	if (!Array.isArray(values)) return fail("UNSUPPORTED_CELL_CONTENT");
	const content = values.map((value, index) => {
		if (!isRecord(value) || value._type !== "span" || typeof value.text !== "string") return fail("UNSUPPORTED_CELL_CONTENT");
		const marks = value.marks ?? [];
		if (!Array.isArray(marks)) return fail("UNSUPPORTED_MARK_DEFINITION");
		const normalizedMarks = [];
		for (const mark of marks) {
			if (typeof mark !== "string" || !DECORATOR_MARKS.has(mark) && resolveMark(mark)?._type !== "link") return fail("UNSUPPORTED_MARK_DEFINITION");
			normalizedMarks.push(mark);
		}
		return {
			_type: "span",
			_key: readKey(value._key) ?? legacyKey(`${cellKey}:span:${index}`),
			text: value.text,
			...normalizedMarks.length > 0 ? { marks: normalizedMarks } : {}
		};
	});
	return content.length > 0 ? content : [emptySpan(cellKey)];
}
function normalizeMarkDefs(value) {
	if (value === void 0) return [];
	if (!Array.isArray(value)) return fail("UNSUPPORTED_MARK_DEFINITION");
	return value.map((mark) => {
		const key = isRecord(mark) ? readKey(mark._key) : void 0;
		if (!isRecord(mark) || mark._type !== "link" || !key || typeof mark.href !== "string") return fail("UNSUPPORTED_MARK_DEFINITION");
		return {
			...safeFields(mark),
			_type: "link",
			_key: key
		};
	});
}
var normalizeSpan = (value) => typeof value === "number" && Number.isInteger(value) && value > 0 && value <= 100 ? value : 1;
function normalizeAlignment(value) {
	return value === "left" || value === "center" || value === "right" || value === "justify" ? value : void 0;
}
function normalizeColwidth(value, colspan) {
	if (!Array.isArray(value) || value.length !== colspan || !value.every(validWidth)) return void 0;
	return value;
}
var validWidth = (value) => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 4096;
function assertGridBound(width, height) {
	if (width * height > 2e4) return fail("TABLE_TOO_LARGE");
}
function rectangleFree(occupied, row, column, rowspan, colspan) {
	for (let y = row; y < row + rowspan; y++) for (let x = column; x < column + colspan; x++) if (occupied[y].has(x)) return false;
	return true;
}
function occupy(occupied, row, column, rowspan, colspan) {
	for (let y = row; y < row + rowspan; y++) for (let x = column; x < column + colspan; x++) occupied[y]?.add(x);
}
function withWidths(cell, column, colspan, widths, hasWidths) {
	const { colwidth: _colwidth, ...rest } = cell;
	if (!hasWidths) return rest;
	return {
		...rest,
		colwidth: widths.slice(column, column + colspan).map((width) => width ?? 96)
	};
}
function tableFrom(raw, key, markDefs, rows, hasHeaderRow = false) {
	return {
		...safeFields(raw, TABLE_FIELDS),
		_type: "table",
		_key: key,
		rows,
		...hasHeaderRow ? { hasHeaderRow: true } : {},
		...markDefs.length > 0 ? { markDefs } : {}
	};
}
var emptySpan = (key) => ({
	_type: "span",
	_key: legacyKey(`${key}:span:0`),
	text: ""
});
function emptyCell(key, isHeader = false) {
	return {
		_type: "tableCell",
		_key: key,
		content: [emptySpan(key)],
		...isHeader ? { isHeader: true } : {}
	};
}
function catchFailure(raw, context, operation) {
	try {
		return operation();
	} catch (error) {
		if (error instanceof NormalizationFailure) return unsafeResult(error.reason, raw, context.path);
		throw error;
	}
}
function unsafeResult(reason, raw, path) {
	return {
		ok: false,
		reason,
		raw,
		...reason === "TABLE_TOO_LARGE" ? {} : { renderFallback: makeRenderFallback(raw, path) }
	};
}
function makeRenderFallback(raw, path) {
	const record = asRecord(raw);
	const seen = /* @__PURE__ */ new Set();
	const tableKey = reserveKey(readKey(record._key) ?? legacyKey(`${path}:fallback-table`), seen);
	let remaining = MAX_TABLE_REPAIRED_SLOTS;
	const rows = [];
	for (const [rowIndex, rawRow] of (Array.isArray(record.rows) ? record.rows : []).entries()) {
		const row = asRecord(rawRow);
		const rawCells = Array.isArray(row.cells) ? row.cells : [];
		if (Math.max(rawCells.length, 1) > remaining) return void 0;
		const rowKey = reserveKey(readKey(row._key) ?? legacyKey(`${tableKey}:fallback-row:${rowIndex}`), seen);
		const cells = rawCells.map((rawCell, cellIndex) => {
			return fallbackCell(rawCell, reserveKey(readKey(asRecord(rawCell)._key) ?? legacyKey(`${rowKey}:fallback-cell:${cellIndex}`), seen));
		});
		if (cells.length === 0) cells.push(emptyCell(reserveKey(legacyKey(`${rowKey}:empty`), seen)));
		remaining -= cells.length;
		rows.push({
			_type: "tableRow",
			_key: rowKey,
			cells
		});
	}
	if (rows.length > 0) return {
		_type: "table",
		_key: tableKey,
		rows
	};
	return {
		_type: "table",
		_key: tableKey,
		rows: [{
			_type: "tableRow",
			_key: reserveKey(legacyKey(`${tableKey}:empty-row`), seen),
			cells: [emptyCell(reserveKey(legacyKey(`${tableKey}:empty-cell`), seen))]
		}]
	};
}
var fallbackCell = (raw, key) => ({
	_type: "tableCell",
	_key: key,
	content: [{
		...emptySpan(key),
		text: recoverText(raw)
	}]
});
function recoverText(value, depth = 0) {
	if (depth > 32) return "";
	if (typeof value === "string") return value;
	if (Array.isArray(value)) return value.map((entry) => recoverText(entry, depth + 1)).join("");
	const record = asRecord(value);
	if (typeof record.text === "string") return record.text;
	if (typeof record.content === "string") return record.content;
	return recoverText(Array.isArray(record.content) ? record.content : Array.isArray(record.children) ? record.children : [], depth + 1);
}
var indexMarkDefs = (marks) => new Map(marks.map((mark) => [mark._key, mark]));
function legacyKey(value) {
	let hash = 0x811c9dc5;
	for (let index = 0; index < value.length; index++) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return `legacy-table-${(hash >>> 0).toString(36)}`;
}
function reserveKey(base, seen) {
	let candidate = base;
	for (let suffix = 1; seen.has(candidate); suffix++) candidate = `${base}-${suffix}`;
	seen.add(candidate);
	return candidate;
}
function safeFields(value, excluded = /* @__PURE__ */ new Set()) {
	if (!isRecord(value)) return {};
	return Object.fromEntries(Object.entries(value).filter(([key]) => !excluded.has(key) && key !== "__proto__" && key !== "prototype" && key !== "constructor" && !DOM_FIELD.test(key)));
}
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var asRecord = (value) => isRecord(value) ? value : {};
var readKey = (value) => typeof value === "string" && value.length > 0 ? value : void 0;
var hasOwn = (record, key) => Object.hasOwn(record, key);
// node_modules/astro-portabletext/node_modules/@portabletext/toolkit/dist/index.js
function isPortableTextSpan(node) {
	return node._type === "span" && "text" in node && typeof node.text == "string" && (typeof node.marks > "u" || Array.isArray(node.marks) && node.marks.every((mark) => typeof mark == "string"));
}
function isPortableTextBlock(node) {
	return typeof node._type == "string" && node._type[0] !== "@" && (!("markDefs" in node) || !node.markDefs || Array.isArray(node.markDefs) && node.markDefs.every((def) => typeof def._key == "string")) && "children" in node && Array.isArray(node.children) && node.children.every((child) => typeof child == "object" && "_type" in child);
}
function isPortableTextListItemBlock(block) {
	return isPortableTextBlock(block) && "listItem" in block && typeof block.listItem == "string" && (typeof block.level > "u" || typeof block.level == "number");
}
function isPortableTextToolkitList(block) {
	return block._type === "@list";
}
function isPortableTextToolkitSpan(span) {
	return span._type === "@span";
}
function isPortableTextToolkitTextNode(node) {
	return node._type === "@text";
}
var knownDecorators = [
	"strong",
	"em",
	"code",
	"underline",
	"strike-through"
];
function sortMarksByOccurences(span, index, blockChildren) {
	if (!isPortableTextSpan(span) || !span.marks) return [];
	if (!span.marks.length) return [];
	const marks = span.marks.slice(), occurences = {};
	return marks.forEach((mark) => {
		occurences[mark] = 1;
		for (let siblingIndex = index + 1; siblingIndex < blockChildren.length; siblingIndex++) {
			const sibling = blockChildren[siblingIndex];
			if (sibling && isPortableTextSpan(sibling) && Array.isArray(sibling.marks) && sibling.marks.indexOf(mark) !== -1) occurences[mark]++;
			else break;
		}
	}), marks.sort((markA, markB) => sortMarks(occurences, markA, markB));
}
function sortMarks(occurences, markA, markB) {
	const aOccurences = occurences[markA], bOccurences = occurences[markB];
	if (aOccurences !== bOccurences) return bOccurences - aOccurences;
	const aKnownPos = knownDecorators.indexOf(markA), bKnownPos = knownDecorators.indexOf(markB);
	return aKnownPos !== bKnownPos ? aKnownPos - bKnownPos : markA.localeCompare(markB);
}
function buildMarksTree(block) {
	var _a;
	const { children } = block, markDefs = block.markDefs ?? [];
	if (!children || !children.length) return [];
	const sortedMarks = children.map(sortMarksByOccurences), rootNode = {
		_type: "@span",
		children: [],
		markType: "<unknown>"
	};
	let nodeStack = [rootNode];
	for (let i = 0; i < children.length; i++) {
		const span = children[i];
		if (!span) continue;
		const marksNeeded = sortedMarks[i] || [];
		let pos = 1;
		if (nodeStack.length > 1) for (; pos < nodeStack.length; pos++) {
			const mark = ((_a = nodeStack[pos]) == null ? void 0 : _a.markKey) || "", index = marksNeeded.indexOf(mark);
			if (index === -1) break;
			marksNeeded.splice(index, 1);
		}
		nodeStack = nodeStack.slice(0, pos);
		let currentNode = nodeStack[nodeStack.length - 1];
		if (currentNode) {
			for (const markKey of marksNeeded) {
				const markDef = markDefs == null ? void 0 : markDefs.find((def) => def._key === markKey), markType = markDef ? markDef._type : markKey, node = {
					_type: "@span",
					_key: span._key,
					children: [],
					markDef,
					markType,
					markKey
				};
				currentNode.children.push(node), nodeStack.push(node), currentNode = node;
			}
			if (isPortableTextSpan(span)) {
				const lines = span.text.split(`
`);
				for (let line = lines.length; line-- > 1;) lines.splice(line, 0, `
`);
				currentNode.children = currentNode.children.concat(lines.map((text) => ({
					_type: "@text",
					text
				})));
			} else currentNode.children = currentNode.children.concat(span);
		}
	}
	return rootNode.children;
}
function nestLists(blocks, mode) {
	const tree = [];
	let currentList;
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		if (block) {
			if (!isPortableTextListItemBlock(block)) {
				tree.push(block), currentList = void 0;
				continue;
			}
			if (!currentList) {
				currentList = listFromBlock(block, i, mode), tree.push(currentList);
				continue;
			}
			if (blockMatchesList(block, currentList)) {
				currentList.children.push(block);
				continue;
			}
			if ((block.level || 1) > currentList.level) {
				const newList = listFromBlock(block, i, mode);
				if (mode === "html") {
					const lastListItem = currentList.children[currentList.children.length - 1], newLastChild = {
						...lastListItem,
						children: [...lastListItem.children, newList]
					};
					currentList.children[currentList.children.length - 1] = newLastChild;
				} else currentList.children.push(newList);
				currentList = newList;
				continue;
			}
			if ((block.level || 1) < currentList.level) {
				const matchingBranch = tree[tree.length - 1], match = matchingBranch && findListMatching(matchingBranch, block);
				if (match) {
					currentList = match, currentList.children.push(block);
					continue;
				}
				currentList = listFromBlock(block, i, mode), tree.push(currentList);
				continue;
			}
			if (block.listItem !== currentList.listItem) {
				const matchingBranch = tree[tree.length - 1], match = matchingBranch && findListMatching(matchingBranch, { level: block.level || 1 });
				if (match && match.listItem === block.listItem) {
					currentList = match, currentList.children.push(block);
					continue;
				} else {
					currentList = listFromBlock(block, i, mode), tree.push(currentList);
					continue;
				}
			}
			console.warn("Unknown state encountered for block", block), tree.push(block);
		}
	}
	return tree;
}
function blockMatchesList(block, list) {
	return (block.level || 1) === list.level && block.listItem === list.listItem;
}
function listFromBlock(block, index, mode) {
	return {
		_type: "@list",
		_key: `${block._key || `${index}`}-parent`,
		mode,
		level: block.level || 1,
		listItem: block.listItem,
		children: [block]
	};
}
function findListMatching(rootNode, matching) {
	const level = matching.level || 1, style = matching.listItem || "normal", filterOnType = typeof matching.listItem == "string";
	if (isPortableTextToolkitList(rootNode) && (rootNode.level || 1) === level && filterOnType && (rootNode.listItem || "normal") === style) return rootNode;
	if (!("children" in rootNode)) return;
	const node = rootNode.children[rootNode.children.length - 1];
	return node && !isPortableTextSpan(node) ? findListMatching(node, matching) : void 0;
}
var LIST_NEST_MODE_HTML = "html";
// node_modules/astro-portabletext/lib/internal.ts
/**
* Returns true if `it` is component
*/
function isComponent(it) {
	return typeof it === "function";
}
/**
* Merges two {@link SomePortableTextComponents} objects, giving priority to overrides.
*
* This function combines two component objects used in Portable Text rendering.
* If both objects have the same key, the value from `overrides` takes precedence.
* This is useful for customizing the rendering of specific components while keeping
* the default behavior for others.
*
* @typeParam Components - The type of the base components object.
* @typeParam Overrides - The type of the overrides components object.
* @typeParam MergedComponents - The type of the resulting merged components object.
*
* @param components - The base components object.
* @param overrides - The overrides components object.
*
* @returns A new object with the merged components.
*/
function mergeComponents(components, overrides) {
	const cmps = { ...components };
	for (const [key, override] of Object.entries(overrides)) {
		const current = components[key];
		cmps[key] = !current || isComponent(override) || isComponent(current) ? override : {
			...current,
			...override
		};
	}
	return cmps;
}
// node_modules/astro-portabletext/lib/warnings.ts
var getTemplate = (prop, type) => `PortableText [components.${prop}] is missing "${type}"`;
var unknownTypeWarning = (type) => getTemplate("type", type);
var unknownMarkWarning = (markType) => getTemplate("mark", markType);
var unknownBlockWarning = (style) => getTemplate("block", style);
var unknownListWarning = (listItem) => getTemplate("list", listItem);
var unknownListItemWarning = (listStyle) => getTemplate("listItem", listStyle);
var getWarningMessage = (nodeType, type) => {
	return {
		block: unknownBlockWarning,
		list: unknownListWarning,
		listItem: unknownListItemWarning,
		mark: unknownMarkWarning,
		type: unknownTypeWarning
	}[nodeType](type);
};
function printWarning(message) {
	console.warn(message);
}
// node_modules/astro-portabletext/lib/context.ts
var key = Symbol("astro-portabletext");
/**
* This function returns rendering utility functions within a Portable Text tree. It should
* only be used within an Astro component that has been passed into the PortableText `components` prop.
* It follows a naming convention similar to React hooks, though it is not a hook as such.
*
* @param node - The Portable Text node that was passed into the Astro component
* @returns Rendering utility functions
*/
function usePortableText(node) {
	if (!(key in globalThis)) throw new Error(`PortableText "context" has not been initialised`);
	return globalThis[key](node);
}
// node_modules/astro-portabletext/components/Block.astro
createAstro("https://astro.build");
var $$Block$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Block$1;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const styleIs = (style) => style === node.style;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownStyle = getUnknownComponent();
	return renderTemplate`${styleIs("h1") ? renderTemplate`${maybeRenderHead($$result)}<h1${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h1>` : styleIs("h2") ? renderTemplate`<h2${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h2>` : styleIs("h3") ? renderTemplate`<h3${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h3>` : styleIs("h4") ? renderTemplate`<h4${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h4>` : styleIs("h5") ? renderTemplate`<h5${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h5>` : styleIs("h6") ? renderTemplate`<h6${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h6>` : styleIs("blockquote") ? renderTemplate`<blockquote${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</blockquote>` : styleIs("normal") ? renderTemplate`<p${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</p>` : renderTemplate`${renderComponent($$result, "UnknownStyle", UnknownStyle, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/node_modules/astro-portabletext/components/Block.astro", void 0);
// node_modules/astro-portabletext/components/HardBreak.astro
var $$HardBreak = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<br>`;
}, "/node_modules/astro-portabletext/components/HardBreak.astro", void 0);
// node_modules/astro-portabletext/components/List.astro
createAstro("https://astro.build");
var $$List = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$List;
	const { node, index, isInline, ...attrs } = Astro.props;
	const listItemIs = (listItem) => listItem === node.listItem;
	return renderTemplate`${listItemIs("menu") ? renderTemplate`${maybeRenderHead($$result)}<menu${spreadAttributes(attrs)}> ${renderSlot($$result, $$slots["default"])} </menu>` : listItemIs("number") ? renderTemplate`<ol${spreadAttributes(attrs)}> ${renderSlot($$result, $$slots["default"])} </ol>` : renderTemplate`<ul${spreadAttributes(attrs)}> ${renderSlot($$result, $$slots["default"])} </ul>`}`;
}, "/node_modules/astro-portabletext/components/List.astro", void 0);
// node_modules/astro-portabletext/components/ListItem.astro
createAstro("https://astro.build");
var $$ListItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ListItem;
	const { node, index, isInline, ...attrs } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<li${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</li>`;
}, "/node_modules/astro-portabletext/components/ListItem.astro", void 0);
// node_modules/astro-portabletext/components/Mark.astro
createAstro("https://astro.build");
var $$Mark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Mark;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const markTypeIs = (markType) => markType === node.markType;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownMarkType = getUnknownComponent();
	return renderTemplate`${markTypeIs("code") ? renderTemplate`${maybeRenderHead($$result)}<code${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</code>` : markTypeIs("em") ? renderTemplate`<em${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</em>` : markTypeIs("link") ? renderTemplate`<a${addAttribute(node.markDef.href, "href")}${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</a>` : markTypeIs("strike-through") ? renderTemplate`<del${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</del>` : markTypeIs("strong") ? renderTemplate`<strong${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</strong>` : markTypeIs("underline") ? renderTemplate`<span style="text-decoration: underline;"${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</span>` : renderTemplate`${renderComponent($$result, "UnknownMarkType", UnknownMarkType, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/node_modules/astro-portabletext/components/Mark.astro", void 0);
// node_modules/astro-portabletext/components/Text.astro
createAstro("https://astro.build");
var $$Text = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Text;
	const { node } = Astro.props;
	return renderTemplate`${node.text}`;
}, "/node_modules/astro-portabletext/components/Text.astro", void 0);
// node_modules/astro-portabletext/components/UnknownBlock.astro
var $$UnknownBlock = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<p data-portabletext-unknown="block">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/node_modules/astro-portabletext/components/UnknownBlock.astro", void 0);
// node_modules/astro-portabletext/components/UnknownList.astro
var $$UnknownList = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<ul data-portabletext-unknown="list">${renderSlot($$result, $$slots["default"])}</ul>`;
}, "/node_modules/astro-portabletext/components/UnknownList.astro", void 0);
// node_modules/astro-portabletext/components/UnknownListItem.astro
var $$UnknownListItem = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<li data-portabletext-unknown="listitem">${renderSlot($$result, $$slots["default"])}</li>`;
}, "/node_modules/astro-portabletext/components/UnknownListItem.astro", void 0);
// node_modules/astro-portabletext/components/UnknownMark.astro
var $$UnknownMark = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<span data-portabletext-unknown="mark">${renderSlot($$result, $$slots["default"])}</span>`;
}, "/node_modules/astro-portabletext/components/UnknownMark.astro", void 0);
// node_modules/astro-portabletext/components/UnknownType.astro
createAstro("https://astro.build");
var $$UnknownType = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UnknownType;
	const { node, isInline } = Astro.props;
	const warning = getWarningMessage("type", node._type);
	return renderTemplate`${isInline ? renderTemplate`${maybeRenderHead($$result)}<span style="display:none" data-portabletext-unknown="type"> ${warning} </span>` : renderTemplate`<div style="display:none" data-portabletext-unknown="type"> ${warning} </div>`}`;
}, "/node_modules/astro-portabletext/components/UnknownType.astro", void 0);
// node_modules/astro-portabletext/components/PortableText.astro
createAstro("https://astro.build");
var $$PortableText$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText$1;
	const { value, components: componentOverrides = {}, listNestingMode = LIST_NEST_MODE_HTML, onMissingComponent = true } = Astro.props;
	const components = mergeComponents({
		type: {},
		unknownType: $$UnknownType,
		block: {
			h1: $$Block$1,
			h2: $$Block$1,
			h3: $$Block$1,
			h4: $$Block$1,
			h5: $$Block$1,
			h6: $$Block$1,
			blockquote: $$Block$1,
			normal: $$Block$1
		},
		unknownBlock: $$UnknownBlock,
		list: {
			bullet: $$List,
			number: $$List,
			menu: $$List
		},
		unknownList: $$UnknownList,
		listItem: {
			bullet: $$ListItem,
			number: $$ListItem,
			menu: $$ListItem
		},
		unknownListItem: $$UnknownListItem,
		mark: {
			code: $$Mark,
			em: $$Mark,
			link: $$Mark,
			"strike-through": $$Mark,
			strong: $$Mark,
			underline: $$Mark
		},
		unknownMark: $$UnknownMark,
		text: $$Text,
		hardBreak: $$HardBreak
	}, componentOverrides);
	const noop = () => {};
	const missingComponentHandler = ((handler) => {
		if (typeof handler === "function") return handler;
		return !handler ? noop : printWarning;
	})(onMissingComponent);
	const asComponentProps = (node, index, isInline) => ({
		node,
		index,
		isInline
	});
	const provideComponent = (nodeType, type, fallbackComponent) => {
		const component = ((component) => {
			return component[type] || component;
		})(components[nodeType]);
		if (isComponent(component)) return component;
		missingComponentHandler(getWarningMessage(nodeType, type), {
			nodeType,
			type
		});
		return fallbackComponent;
	};
	const cachedNodes = /* @__PURE__ */ new WeakMap();
	function cacheNode(node, Default, Unknown) {
		cachedNodes.set(node, {
			Default,
			Unknown
		});
	}
	let fallbackRenderOptions;
	const portableTextRender = (options, isInline) => {
		if (!fallbackRenderOptions) throw new Error("[PortableText portableTextRender] fallbackRenderOptions is undefined");
		const renderChildren = (children, inline = false) => {
			return children?.map(portableTextRender(options, inline)) ?? [];
		};
		const renderOptions = {
			...fallbackRenderOptions,
			...options ?? {}
		};
		return function renderNode(node, index) {
			function run(handler, props) {
				if (!isComponent(handler)) throw new Error(`[PortableText render] No handler found for node type ${node._type}.`);
				return handler(props);
			}
			if (isPortableTextToolkitList(node)) {
				const UnknownComponent = components.unknownList ?? $$UnknownList;
				cacheNode(node, $$List, UnknownComponent);
				return run(renderOptions.list, {
					Component: provideComponent("list", node.listItem, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, false)
				});
			}
			if (isPortableTextListItemBlock(node)) {
				const { listItem, ...blockNode } = node;
				const isStyled = node.style && node.style !== "normal";
				node.children = isStyled ? renderNode(blockNode, index) : buildMarksTree(node);
				const UnknownComponent = components.unknownListItem ?? $$UnknownListItem;
				cacheNode(node, $$ListItem, UnknownComponent);
				return run(renderOptions.listItem, {
					Component: provideComponent("listItem", node.listItem, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: isStyled ? node.children : renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitSpan(node)) {
				const UnknownComponent = components.unknownMark ?? $$UnknownMark;
				cacheNode(node, $$Mark, UnknownComponent);
				return run(renderOptions.mark, {
					Component: provideComponent("mark", node.markType, UnknownComponent),
					props: asComponentProps(node, index, true),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextBlock(node)) {
				node.style ??= "normal";
				node.children = buildMarksTree(node);
				const UnknownComponent = components.unknownBlock ?? $$UnknownBlock;
				cacheNode(node, $$Block$1, UnknownComponent);
				return run(renderOptions.block, {
					Component: provideComponent("block", node.style, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitTextNode(node)) {
				const isHardBreak = "\n" === node.text;
				const props = asComponentProps(node, index, true);
				if (isHardBreak) return run(renderOptions.hardBreak, {
					Component: isComponent(components.hardBreak) ? components.hardBreak : $$HardBreak,
					props
				});
				return run(renderOptions.text, {
					Component: isComponent(components.text) ? components.text : $$Text,
					props
				});
			}
			const UnknownComponent = components.unknownType ?? $$UnknownType;
			return run(renderOptions.type, {
				Component: provideComponent("type", node._type, UnknownComponent),
				props: asComponentProps(node, index, isInline ?? false)
			});
		};
	};
	globalThis[key] = (node) => ({
		getDefaultComponent: provideDefaultComponent.bind(null, node),
		getUnknownComponent: provideUnknownComponent.bind(null, node),
		render: (options) => node.children?.map(portableTextRender(options))
	});
	const provideDefaultComponent = (node) => {
		const DefaultComponent = cachedNodes.get(node)?.Default;
		if (DefaultComponent) return DefaultComponent;
		if (isPortableTextToolkitList(node)) return $$List;
		if (isPortableTextListItemBlock(node)) return $$ListItem;
		if (isPortableTextToolkitSpan(node)) return $$Mark;
		if (isPortableTextBlock(node)) return $$Block$1;
		if (isPortableTextToolkitTextNode(node)) return "\n" === node.text ? $$HardBreak : $$Text;
		return $$UnknownType;
	};
	const provideUnknownComponent = (node) => {
		const UnknownComponent = cachedNodes.get(node)?.Unknown;
		if (UnknownComponent) return UnknownComponent;
		if (isPortableTextToolkitList(node)) return components.unknownList ?? $$UnknownList;
		if (isPortableTextListItemBlock(node)) return components.unknownListItem ?? $$UnknownListItem;
		if (isPortableTextToolkitSpan(node)) return components.unknownMark ?? $$UnknownMark;
		if (isPortableTextBlock(node)) return components.unknownBlock ?? $$UnknownBlock;
		if (!isPortableTextToolkitTextNode(node)) return components.unknownType ?? $$UnknownType;
		throw new Error(`[PortableText getUnknownComponent] Unable to provide component with node type ${node._type}`);
	};
	const nodes = nestLists(Array.isArray(value) ? value : value ? [value] : [], listNestingMode);
	const render = (options) => {
		fallbackRenderOptions = options;
		return portableTextRender(options);
	};
	const createSlotRenderer = (slotName) => Astro.slots.render.bind(Astro.slots, slotName);
	const slots = [
		"type",
		"block",
		"list",
		"listItem",
		"mark",
		"text",
		"hardBreak"
	].reduce((obj, name) => {
		obj[name] = Astro.slots.has(name) ? createSlotRenderer(name) : void 0;
		return obj;
	}, {});
	return renderTemplate`${(() => {
		const renderNode = (slotRenderer) => {
			return ({ Component, props, children }) => slotRenderer?.([{
				Component,
				props,
				children
			}]) ?? renderTemplate`${renderComponent($$result, "Component", Component, { ...props }, { "default": ($$result) => renderTemplate`${children}` })}`;
		};
		return nodes.map(render({
			type: renderNode(slots.type),
			block: renderNode(slots.block),
			list: renderNode(slots.list),
			listItem: renderNode(slots.listItem),
			mark: renderNode(slots.mark),
			text: renderNode(slots.text),
			hardBreak: renderNode(slots.hardBreak)
		}));
	})()}`;
}, "/node_modules/astro-portabletext/components/PortableText.astro", void 0);
// node_modules/emdash/dist/content/portable-text-lists.mjs
function isListBlock(node) {
	return node._type === "block" && typeof node.listItem === "string" && Array.isArray(node.children);
}
function readLevel(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 1 ? value : 1;
}
function findParentItem(items, level) {
	let nearestLevel = 0;
	let nearest;
	for (const [candidate, item] of items) if (candidate < level && candidate > nearestLevel) {
		nearestLevel = candidate;
		nearest = item;
	}
	return nearest;
}
function matchesList(descriptor, listItem, sourceId, parentContext) {
	return descriptor !== void 0 && descriptor.node.listItem === listItem && descriptor.parentContext === parentContext && (listItem !== "number" || descriptor.sourceId === sourceId);
}
function buildListTree(blocks, mode) {
	const tree = [];
	const descriptors = [];
	const activeLists = /* @__PURE__ */ new Map();
	const lastItems = /* @__PURE__ */ new Map();
	let segment = 0;
	for (let index = 0; index < blocks.length; index++) {
		const block = blocks[index];
		if (!isListBlock(block)) {
			tree.push(block);
			activeLists.clear();
			lastItems.clear();
			continue;
		}
		const level = readLevel(block.level);
		for (const activeLevel of activeLists.keys()) if (activeLevel > level) activeLists.delete(activeLevel);
		for (const itemLevel of lastItems.keys()) if (itemLevel > level) lastItems.delete(itemLevel);
		const parent = findParentItem(lastItems, level);
		const parentContext = parent?.context ?? "root";
		const sourceId = block.listItem === "number" ? normalizeListId(block.listId) : void 0;
		let descriptor = activeLists.get(level);
		if (!matchesList(descriptor, block.listItem, sourceId, parentContext)) {
			const node = {
				_type: "@list",
				_key: `${typeof block._key === "string" ? block._key : index}-parent`,
				children: [],
				level,
				listItem: block.listItem,
				mode
			};
			descriptor = {
				node,
				directItems: [],
				level,
				parentContext,
				sourceId,
				segment: segment++
			};
			descriptors.push(descriptor);
			activeLists.set(level, descriptor);
			if (!parent) tree.push(node);
			else if (mode === "direct") parent.list.node.children.push(node);
			else parent.rendered.children.push(node);
		}
		const rendered = {
			...block,
			children: [...block.children]
		};
		descriptor.node.children.push(rendered);
		descriptor.directItems.push({
			original: block,
			rendered
		});
		lastItems.set(level, {
			context: `${parentContext}/item:${index}`,
			list: descriptor,
			rendered
		});
	}
	return {
		tree,
		descriptors
	};
}
function applyNumbering(descriptors) {
	const bases = /* @__PURE__ */ new Map();
	const scopeKeys = /* @__PURE__ */ new Map();
	for (const descriptor of descriptors) {
		if (descriptor.node.listItem !== "number") continue;
		const identity = descriptor.sourceId ?? deriveLegacyListId(`render:${descriptor.segment}:${descriptor.level}:${descriptor.parentContext}`);
		const scope = JSON.stringify([
			identity,
			descriptor.level,
			descriptor.parentContext
		]);
		scopeKeys.set(descriptor, scope);
		if (!descriptor.sourceId || bases.has(scope)) continue;
		for (const { original } of descriptor.directItems) {
			const base = normalizeListStart(original.listStart);
			if (base === void 0) continue;
			bases.set(scope, base);
			break;
		}
	}
	const counts = /* @__PURE__ */ new Map();
	for (const descriptor of descriptors) {
		if (descriptor.node.listItem !== "number") continue;
		const scope = scopeKeys.get(descriptor);
		const base = bases.get(scope) ?? 1;
		const count = counts.get(scope) ?? 0;
		descriptor.node.start = normalizeListStart(base + count) ?? 1;
		counts.set(scope, count + descriptor.directItems.length);
	}
}
function preprocessLists(blocks, mode) {
	const result = buildListTree(blocks, mode);
	applyNumbering(result.descriptors);
	return result;
}
function clonePortableTextValue(value) {
	return structuredClone(value);
}
function buildPortableTextListTree(blocks, mode = "html") {
	return preprocessLists(blocks, mode).tree;
}
// \0virtual:emdash/block-components
var pluginBlockComponents = {};
// node_modules/emdash/src/components/InlineEditor.astro
createAstro("https://astro.build");
var $$InlineEditor = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InlineEditor;
	const { value, collection, entryId, field, tablePlaceholder } = Astro.props;
	return renderTemplate`${renderComponent($$result, "InlinePortableTextEditor", null, {
		"client:only": "react",
		"value": value,
		"collection": collection,
		"entryId": entryId,
		"field": field,
		"tablePlaceholder": tablePlaceholder,
		"client:component-hydration": "only",
		"client:component-path": "/node_modules/emdash/src/components/InlinePortableTextEditor.tsx",
		"client:component-export": "InlinePortableTextEditor"
	})}`;
}, "/node_modules/emdash/src/components/InlineEditor.astro", void 0);
// node_modules/emdash/src/components/portable-text-components.ts
var NESTED_COMPONENTS = Symbol.for("emdash.portableText.components");
var CONTAINER_TYPES = /* @__PURE__ */ new Set([
	"blockquoteGroup",
	"table",
	"columns",
	"cover"
]);
/** Attach render-local components only after cloning and building the list tree. */
function attachNestedComponents(value, components) {
	for (const node of value) {
		if (!node || typeof node !== "object") continue;
		if ("_type" in node && CONTAINER_TYPES.has(String(node._type))) Object.defineProperty(node, NESTED_COMPONENTS, { value: components });
		if ("children" in node && Array.isArray(node.children)) attachNestedComponents(node.children, components);
	}
}
function getNestedComponents(node) {
	return node && typeof node === "object" ? Object.getOwnPropertyDescriptor(node, NESTED_COMPONENTS)?.value : void 0;
}
// node_modules/emdash/src/components/portable-text-blockquote-group.ts
function isBlockquoteBlock(block) {
	if (typeof block !== "object" || block === null) return false;
	const b = block;
	return b._type === "block" && b.style === "blockquote" && b.listItem === void 0;
}
function groupBlockquoteRuns(blocks) {
	const result = [];
	let i = 0;
	while (i < blocks.length) {
		const current = blocks[i];
		if (!isBlockquoteBlock(current)) {
			result.push(current);
			i++;
			continue;
		}
		const run = [];
		let next = current;
		while (i < blocks.length && isBlockquoteBlock(next)) {
			run.push(next);
			i++;
			next = blocks[i];
		}
		if (run.length === 1) result.push(run[0]);
		else {
			const group = {
				_type: "blockquoteGroup",
				_key: `${run[0]?._key ?? "quote"}-group`,
				blocks: run
			};
			result.push(group);
		}
	}
	return result;
}
// node_modules/emdash/src/components/PortableText.astro
createAstro("https://astro.build");
var $$PortableText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText;
	const { value = [], components: userComponents, listNestingMode = "html", tablePlaceholder, ...rest } = Astro.props;
	const editMeta = getEditMeta(value);
	const withPlugins = mergeComponents(emdashComponents, { type: pluginBlockComponents });
	const mergedComponents = userComponents ? mergeComponents(withPlugins, userComponents) : withPlugins;
	let renderValue = value;
	if (!editMeta) {
		const tree = buildPortableTextListTree(groupBlockquoteRuns(clonePortableTextValue(Array.isArray(value) ? value : value ? [value] : [])), listNestingMode);
		attachNestedComponents(tree, mergedComponents);
		renderValue = tree;
	}
	return renderTemplate`${editMeta ? renderTemplate`${renderComponent($$result, "InlineEditor", $$InlineEditor, {
		"value": Array.isArray(value) ? value : [value],
		"collection": editMeta.collection,
		"entryId": editMeta.id,
		"field": editMeta.field,
		"tablePlaceholder": tablePlaceholder
	})}` : renderTemplate`${renderComponent($$result, "BasePortableText", $$PortableText$1, {
		"value": renderValue,
		"components": mergedComponents,
		"listNestingMode": listNestingMode,
		...rest
	})}`}`;
}, "/node_modules/emdash/src/components/PortableText.astro", void 0);
// node_modules/emdash/src/components/Blocks.astro
createAstro("https://astro.build");
// node_modules/emdash/dist/media/provider-loader.mjs
var virtualMediaProviders;
var mediaProviderInstances = /* @__PURE__ */ new Map();
/**
* Load media providers from virtual module
*/
async function loadMediaProviders() {
	if (virtualMediaProviders === void 0) virtualMediaProviders = (await import("./media-providers_nMSwg1uW.mjs")).mediaProviders || [];
}
/**
* Get a media provider by ID.
*
* Used by EmDashMedia component for frontend rendering.
* Providers are lazy-loaded from virtual module and cached.
*
* @example
* ```ts
* const provider = await getMediaProvider("cloudflare-images");
* if (provider) {
*   const embed = provider.getEmbed(mediaValue, { width: 800 });
* }
* ```
*/
async function getMediaProvider(providerId) {
	const cached = mediaProviderInstances.get(providerId);
	if (cached) return cached;
	await loadMediaProviders();
	const entry = virtualMediaProviders?.find((p) => p.id === providerId);
	if (!entry) return;
	const provider = entry.createProvider({});
	mediaProviderInstances.set(providerId, provider);
	return provider;
}
// node_modules/emdash/dist/media/responsive.mjs
/**
* Responsive image helpers shared by the public Image components.
*
* These build a `srcset` for locally-stored / R2-stored media by delegating to
* Astro's configured image service (`astro:assets`). On Cloudflare that is the
* Images binding; on Node it is sharp; if neither is available it is a no-op
* passthrough. The calling `.astro` component passes Astro's `getImage` in so
* this module stays free of the `astro:assets` virtual import (which only
* resolves inside an Astro project, not in this precompiled package).
*/
/** Standard responsive breakpoints. Matches CDN-provider srcset generation. */
var RESPONSIVE_BREAKPOINTS = [
	640,
	750,
	828,
	960,
	1080,
	1280,
	1600,
	1920
];
/** Matches absolute http(s) URLs — the only shape Astro's image services optimize. */
var ABSOLUTE_HTTP_URL = /^https?:\/\//i;
/**
* Pick the srcset widths to generate for an image rendered at `maxWidth`.
* Includes breakpoints up to 2x (retina) plus the rendered width itself, so the
* browser always has an exact-fit candidate. A known `originalWidth` below 2x
* lowers that limit, so the source is never upscaled for a high-density
* candidate. The limit itself is a candidate up to the largest breakpoint, so
* images narrower than the first breakpoint still get one.
*/
function responsiveWidths(maxWidth, originalWidth) {
	const width = Math.round(maxWidth);
	if (!(width >= 1)) return [];
	const original = Math.round(originalWidth ?? 0);
	const cap = original >= 1 && original < width * 2 ? original : width * 2;
	const widths = new Set(RESPONSIVE_BREAKPOINTS.filter((w) => w <= cap));
	widths.add(width);
	if (cap <= Math.max(...RESPONSIVE_BREAKPOINTS)) widths.add(cap);
	return [...widths].toSorted((a, b) => a - b);
}
/** The gallery block's column count: its positive integer `columns`, or the default. */
function galleryColumns(columns) {
	return typeof columns === "number" && Number.isInteger(columns) && columns > 0 ? columns : 3;
}
/**
* Build the `sizes` attribute for one cell of a Portable Text gallery.
*
* Mirrors the gallery's CSS: `columns` equal cells with a `1rem` gap, and two
* columns at `640px` and below. Each cell is estimated against the viewport, so
* a gallery inside a narrower content column still gets a larger slot than it
* renders at; pass `sizes` to `Gallery` when the container width is known.
*/
function gallerySizes(columns) {
	const count = galleryColumns(columns);
	return `(max-width: 640px) ${galleryCell(2)}, ${galleryCell(count)}`;
}
function galleryCell(columns) {
	return columns === 1 ? "100vw" : `calc((100vw - ${columns - 1}rem) / ${columns})`;
}
/**
* Make a same-origin media URL absolute so Astro's image service can optimize it.
*
* Astro only optimizes absolute http(s) URLs; a same-origin proxy path like
* `/_emdash/api/media/file/x.jpg` is otherwise treated as an unoptimizable
* public asset. Resolving it against the site's public origin (and authorizing
* that origin via `image.remotePatterns`) lets the service transform it.
*
* Only **same-origin** root-relative paths are resolved. Protocol-relative
* URLs (`//evil.com/x`) and backslash tricks (`/\evil.com`) also start with `/`
* but resolve to a different origin -- a classic SSRF vector once a
* remotePattern authorizes the media path -- so anything that escapes the
* origin is returned unchanged (and then skipped by `buildResponsiveImage`,
* which only accepts absolute http(s) URLs). Already-absolute URLs (CDN/public
* bucket) and non-path values (`data:`, `blob:`) are returned unchanged too.
*/
function toAbsoluteMediaUrl(src, origin) {
	if (!src || !origin || !src.startsWith("/")) return src;
	try {
		const resolved = new URL(src, origin);
		if (resolved.origin !== new URL(origin).origin) return src;
		return resolved.href;
	} catch {
		return src;
	}
}
/**
* The origin EmDash media URLs are optimized on: the configured public URL, or
* the request's origin when the page is rendered on demand.
*
* Anonymous requests get `locals.emdash` without `config`, so the build-time
* configuration is the fallback for `siteUrl`.
*/
function mediaOrigin(astro) {
	const configured = getConfiguredOrigin(astro.locals.emdash?.config ?? config_default ?? void 0);
	if (configured) try {
		return new URL(configured).origin;
	} catch {
		return;
	}
	return astro.isPrerendered ? void 0 : astro.url.origin;
}
/**
* The absolute URL to hand to Astro's image service for `src`, or `null` when
* the image must render unoptimized.
*
* EmDash media URLs are only optimized on `origin`: the image endpoint reads
* them from this site's storage, so another site's media URL would resolve to
* the wrong file. Without an `origin` (a prerendered page on a site without a
* configured public URL), the build has no server to load them from.
*/
function optimizableMediaUrl(src, origin) {
	const absolute = toAbsoluteMediaUrl(src, origin);
	if (!ABSOLUTE_HTTP_URL.test(absolute)) return null;
	let url;
	try {
		url = new URL(absolute);
	} catch {
		return null;
	}
	if (!url.pathname.startsWith("/_emdash/api/media/file/")) return absolute;
	if (!origin || url.origin !== new URL(origin).origin) return null;
	return matchInternalMediaKey(absolute) ? absolute : null;
}
/**
* Whether `getImage` produced a URL the media endpoints actually transform.
* Since Astro 6.4, SVG sources stay SVG unless a format is requested, and the
* endpoints serve that unchanged, so every width would be a separate request
* for the same file.
*/
function isTransformed(result, src) {
	return Boolean(result.src && result.src !== src && result.options?.format !== "svg");
}
/** Return whether the image service produces a transformed URL for this transform. */
async function canOptimizeImage(getImage, opts) {
	if (!ABSOLUTE_HTTP_URL.test(opts.src)) return false;
	try {
		return isTransformed(await getImage(opts), opts.src);
	} catch {
		return false;
	}
}
// node_modules/emdash/dist/utils/css-value.mjs
/**
* Validation for stored values that a component writes into an inline `style`
* attribute. Content fields are not constrained when they are saved, so a
* value is only usable as CSS once it matches one of these shapes; anything
* else could set properties beyond the one it is written for.
*/
var NUMBER = String.raw`[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?`;
var HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
var KEYWORD_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/i;
var COLOR_FUNCTION_PATTERN = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\((?:[a-z0-9 .,%/+-]|var\(--[a-z0-9_-]+\))+\)$/i;
var MATH_FUNCTION_PATTERN = /^(?:calc|min|max|clamp)\([a-z0-9 .,%*/+-]+\)$/i;
var LENGTH_PATTERN = new RegExp(String.raw`^(?:0|${NUMBER}(?:[a-z]{1,5}|%))$`, "i");
var NUMBER_PATTERN = new RegExp(`^${NUMBER}$`, "i");
var PERCENTAGE_PATTERN = new RegExp(`^${NUMBER}%$`, "i");
var CUSTOM_PROPERTY_PATTERN = /^var\(\s*--[a-z0-9_-]+\s*(?:,\s*(.+?)\s*)?\)$/i;
/** Accepts `var(--name)`, or `var(--name, fallback)` when the fallback itself passes `check`. */
function isCustomProperty(value, check) {
	const match = CUSTOM_PROPERTY_PATTERN.exec(value);
	if (!match) return false;
	const fallback = match[1];
	return fallback === void 0 || check(fallback);
}
function isColor(value) {
	return HEX_COLOR_PATTERN.test(value) || KEYWORD_PATTERN.test(value) || COLOR_FUNCTION_PATTERN.test(value) || isCustomProperty(value, isColor);
}
function isLength(value) {
	return LENGTH_PATTERN.test(value) || KEYWORD_PATTERN.test(value) || MATH_FUNCTION_PATTERN.test(value) || isCustomProperty(value, isLength);
}
/**
* Returns the value when it is a single CSS color (hex, a keyword such as
* `rebeccapurple` or `transparent`, a color function, or a `var()` reference),
* otherwise `undefined`.
*/
function cssColor(value) {
	return typeof value === "string" && isColor(value) ? value : void 0;
}
/**
* Returns the value when it is a single CSS size: a length or percentage such
* as `300px` or `33.33%`, a keyword such as `auto`, a `calc()`, `min()`,
* `max()` or `clamp()` of numbers and units, or a `var()` reference. Otherwise
* `undefined`.
*/
function cssLength(value) {
	return typeof value === "string" && isLength(value) ? value : void 0;
}
/**
* Returns an opacity between 0 and 1 from a number, a numeric string or a
* percentage string, clamped as CSS would clamp it, otherwise `undefined`.
*/
function cssOpacity(value) {
	let number = NaN;
	if (typeof value === "number") number = value;
	else if (typeof value === "string") {
		const trimmed = value.trim();
		if (NUMBER_PATTERN.test(trimmed)) number = Number(trimmed);
		else if (PERCENTAGE_PATTERN.test(trimmed)) number = Number(trimmed.slice(0, -1)) / 100;
	}
	return Number.isFinite(number) ? Math.min(1, Math.max(0, number)) : void 0;
}
// node_modules/emdash/src/components/EmDashImage.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/widgets/RecentPosts.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/widgets/Categories.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/widgets/Tags.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/widgets/Search.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/widgets/Archives.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/WidgetRenderer.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/WidgetArea.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/EmDashMedia.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/portable-text-text-align.ts
var ALIGN_CLASS_MAP = {
	center: "has-text-align-center",
	right: "has-text-align-right",
	justify: "has-text-align-justify"
};
/**
* Returns the CSS class for a textAlign value, or `undefined` when no class
* should be emitted (default left, missing, or unknown values).
*
* Allowlist-only by design: arbitrary strings are rejected so a hand-edited
* or imported Portable Text block cannot inject attacker-controlled class
* names into the rendered HTML.
*/
function textAlignClassName(value) {
	if (value === void 0) return void 0;
	if (Object.hasOwn(ALIGN_CLASS_MAP, value)) return ALIGN_CLASS_MAP[value];
}
// node_modules/emdash/src/components/Block.astro
createAstro("https://astro.build");
var $$Block = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Block;
	const { node, index: _index, isInline: _isInline, ...attrs } = Astro.props;
	const styleIs = (style) => style === node.style;
	const alignClass = textAlignClassName(node.textAlign);
	return renderTemplate`${styleIs("h1") ? renderTemplate`${maybeRenderHead($$result)}<h1${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h1>` : styleIs("h2") ? renderTemplate`<h2${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h2>` : styleIs("h3") ? renderTemplate`<h3${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h3>` : styleIs("h4") ? renderTemplate`<h4${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h4>` : styleIs("h5") ? renderTemplate`<h5${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h5>` : styleIs("h6") ? renderTemplate`<h6${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </h6>` : styleIs("blockquote") ? renderTemplate`<blockquote${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </blockquote>` : styleIs("normal") ? renderTemplate`<p${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </p>` : renderTemplate`<p${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s> ${renderSlot($$result, $$slots["default"])} </p>`}`;
}, "/node_modules/emdash/src/components/Block.astro", void 0);
// node_modules/emdash/src/components/Image.astro
createAstro("https://astro.build");
var $$Image = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Image;
	function generateSrcset(getSrc, maxWidth, aspectRatio, originalWidth) {
		return responsiveWidths(maxWidth, originalWidth).map((w) => {
			return `${getSrc({
				width: w,
				height: aspectRatio ? Math.round(w / aspectRatio) : void 0
			})} ${w}w`;
		}).join(", ");
	}
	const { node, placeholder = true } = Astro.props;
	if (!node?.asset) return null;
	const { caption, title, displayWidth, displayHeight, alignment, link } = node;
	const { asset, alt = "", width, height } = resolveImageMedia(node);
	const dimension = (value) => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
	const customWidth = dimension(displayWidth);
	const customHeight = dimension(displayHeight);
	const imageLink = normalizeImageLink(link);
	const linkHref = imageLink ? sanitizeHref(imageLink.href) : null;
	const linkBlank = !(linkHref?.startsWith("#") ?? false) && imageLink?.blank === true;
	const linkTarget = linkBlank ? "_blank" : void 0;
	const linkRel = linkBlank ? "noopener noreferrer" : void 0;
	async function resolveImage(image) {
		const originalWidth = dimension(image.width);
		const originalHeight = dimension(image.height);
		const aspectRatio = originalWidth && originalHeight ? originalWidth / originalHeight : void 0;
		let renderWidth;
		let renderHeight;
		if (customWidth && customHeight) {
			renderWidth = customWidth;
			renderHeight = customHeight;
		} else if (customWidth && aspectRatio) {
			renderWidth = customWidth;
			renderHeight = Math.round(customWidth / aspectRatio);
		} else if (customHeight && aspectRatio) {
			renderWidth = Math.round(customHeight * aspectRatio);
			renderHeight = customHeight;
		} else {
			renderWidth = originalWidth;
			renderHeight = originalHeight;
		}
		let src = "";
		let srcset;
		let sizes;
		let astroImageSrc = "";
		const providerId = image.asset.provider;
		if (providerId && providerId !== "local") {
			const provider = await getMediaProvider(providerId);
			if (provider) try {
				const mediaValue = {
					provider: providerId,
					id: image.asset._ref,
					width: renderWidth,
					height: renderHeight,
					alt
				};
				const result = provider.getEmbed(mediaValue, {
					width: renderWidth,
					height: renderHeight
				});
				const embed = result instanceof Promise ? await result : result;
				if (embed.type === "image") {
					src = embed.src;
					if (embed.getSrc) {
						const maxWidth = renderWidth || 1200;
						const ar = renderWidth && renderHeight ? renderWidth / renderHeight : aspectRatio;
						srcset = generateSrcset(embed.getSrc, maxWidth, ar, originalWidth);
						sizes = renderWidth ? `(min-width: ${renderWidth}px) ${renderWidth}px, 100vw` : "100vw";
					}
				}
			} catch (error) {
				console.warn(`Failed to get embed for image ${image.asset._ref}:`, error);
			}
		}
		if (!src) {
			src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
				url: image.asset.url,
				id: image.asset._ref
			});
			if (renderWidth && renderHeight) {
				const absoluteSrc = optimizableMediaUrl(src, mediaOrigin(Astro));
				if (absoluteSrc && await canOptimizeImage(getImage, {
					src: absoluteSrc,
					width: renderWidth,
					height: renderHeight
				})) astroImageSrc = absoluteSrc;
			}
		}
		const dominantColor = cssColor(image.dominantColor);
		let placeholderStyle = "";
		if (placeholder && image.blurhash) {
			const { blurhashToDataUri } = await import("./dist_Dyhf776J.mjs");
			placeholderStyle = `background-image: url("${blurhashToDataUri(image.blurhash)}"); background-size: cover;`;
		} else if (placeholder && dominantColor) placeholderStyle = `background-color: ${dominantColor};`;
		return {
			src,
			srcset,
			sizes,
			astroImageSrc,
			renderWidth,
			renderHeight,
			placeholderStyle
		};
	}
	const resolved = await resolveImage({
		asset,
		width,
		height,
		blurhash: node.blurhash ?? node.asset.meta?.blurhash,
		dominantColor: cssColor(node.dominantColor) ?? cssColor(node.asset.meta?.dominantColor)
	});
	const darkVariant = sanitizeImageDarkVariant(node.darkVariant);
	const resolvedDark = darkVariant ? await resolveImage(darkVariant) : null;
	const variants = [{
		image: resolved,
		class: resolvedDark ? "emdash-image--light" : void 0
	}, ...resolvedDark ? [{
		image: resolvedDark,
		class: "emdash-image--dark"
	}] : []];
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute(["emdash-image", alignment && `emdash-image--align-${alignment}`], "class:list")} data-astro-cid-nzlefzml> ${linkHref ? renderTemplate`<a${addAttribute(linkHref, "href")}${addAttribute(linkTarget, "target")}${addAttribute(linkRel, "rel")} data-astro-cid-nzlefzml> ${variants.map((variant) => variant.image.astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": variant.image.astroImageSrc,
		"alt": alt,
		"title": title,
		"width": variant.image.renderWidth,
		"height": variant.image.renderHeight,
		"layout": "constrained",
		"loading": "lazy",
		"decoding": "async",
		"class": variant.class,
		"style": variant.image.placeholderStyle || void 0,
		"data-emdash-placeholder": variant.image.placeholderStyle ? "" : void 0,
		"data-astro-cid-nzlefzml": true
	})}` : renderTemplate`<img${addAttribute(variant.image.src, "src")}${addAttribute(variant.image.srcset, "srcset")}${addAttribute(variant.image.sizes, "sizes")}${addAttribute(alt, "alt")}${addAttribute(title, "title")}${addAttribute(variant.image.renderWidth, "width")}${addAttribute(variant.image.renderHeight, "height")} loading="lazy" decoding="async"${addAttribute(variant.class, "class")}${addAttribute(variant.image.placeholderStyle || void 0, "style")}${addAttribute(variant.image.placeholderStyle ? "" : void 0, "data-emdash-placeholder")} data-astro-cid-nzlefzml>`)} </a>` : variants.map((variant) => variant.image.astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": variant.image.astroImageSrc,
		"alt": alt,
		"title": title,
		"width": variant.image.renderWidth,
		"height": variant.image.renderHeight,
		"layout": "constrained",
		"loading": "lazy",
		"decoding": "async",
		"class": variant.class,
		"style": variant.image.placeholderStyle || void 0,
		"data-emdash-placeholder": variant.image.placeholderStyle ? "" : void 0,
		"data-astro-cid-nzlefzml": true
	})}` : renderTemplate`<img${addAttribute(variant.image.src, "src")}${addAttribute(variant.image.srcset, "srcset")}${addAttribute(variant.image.sizes, "sizes")}${addAttribute(alt, "alt")}${addAttribute(title, "title")}${addAttribute(variant.image.renderWidth, "width")}${addAttribute(variant.image.renderHeight, "height")} loading="lazy" decoding="async"${addAttribute(variant.class, "class")}${addAttribute(variant.image.placeholderStyle || void 0, "style")}${addAttribute(variant.image.placeholderStyle ? "" : void 0, "data-emdash-placeholder")} data-astro-cid-nzlefzml>`)} ${caption && renderTemplate`<figcaption data-astro-cid-nzlefzml>${caption}</figcaption>`} </figure>${renderScript($$result, "/node_modules/emdash/src/components/Image.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/emdash/src/components/Image.astro", void 0);
// node_modules/emdash/src/components/Code.astro
createAstro("https://astro.build");
var $$Code = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Code;
	const { node } = Astro.props;
	if (!node?.code) return null;
	const { code, language, filename } = node;
	const languageClass = language ? `language-${language}` : "";
	const label = filename || (language ? `Code: ${language}` : "Code");
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-code" data-astro-cid-dgremz56> ${filename && renderTemplate`<div class="emdash-code-filename" data-astro-cid-dgremz56>${filename}</div>`} <pre${addAttribute(languageClass, "class")} tabindex="0" role="region"${addAttribute(label, "aria-label")} data-astro-cid-dgremz56><code${addAttribute(languageClass, "class")} data-astro-cid-dgremz56>${code}</code></pre> </div>`;
}, "/node_modules/emdash/src/components/Code.astro", void 0);
// node_modules/emdash/src/components/Embed.astro
createAstro("https://astro.build");
var $$Embed = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Embed;
	const { node } = Astro.props;
	if (!node?.url) return null;
	const { url: rawUrl, provider, html, caption } = node;
	const url = sanitizeHref(rawUrl);
	const YOUTUBE_HOSTS = /* @__PURE__ */ new Set([
		"youtube.com",
		"www.youtube.com",
		"m.youtube.com"
	]);
	const VIMEO_HOSTS = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com"]);
	const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;
	const YOUTUBE_SHORT_PATH_PATTERN = /^\/([a-zA-Z0-9_-]{11})\/?$/;
	const YOUTUBE_EMBED_PATH_PATTERN = /^\/embed\/([a-zA-Z0-9_-]{11})\/?$/;
	const VIMEO_PATH_PATTERN = /^\/(\d+)(?:\/|$)/;
	const IFRAME_PATTERN = /<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi;
	const ATTRIBUTE_VALUE_PATTERN = /="[^"]*"/g;
	const SRC_ATTRIBUTE_PATTERN = /\ssrc(?=[\s/]|$)/i;
	const TAG_PATTERN = /<[^>]*>/g;
	const MEDIA_TAG_PATTERN = /<(?:img|iframe)\b/i;
	function getYouTubeId(input) {
		if (!input) return null;
		const id = input.hostname === "youtu.be" ? input.pathname.match(YOUTUBE_SHORT_PATH_PATTERN)?.[1] : YOUTUBE_HOSTS.has(input.hostname) ? input.pathname === "/watch" ? input.searchParams.get("v") : input.pathname.match(YOUTUBE_EMBED_PATH_PATTERN)?.[1] : null;
		return id && YOUTUBE_ID_PATTERN.test(id) ? id : null;
	}
	function getVimeoId(input) {
		if (!input || !VIMEO_HOSTS.has(input.hostname)) return null;
		return input.pathname.match(VIMEO_PATH_PATTERN)?.[1] || null;
	}
	const parsedUrl = URL.canParse(url) ? new URL(url) : null;
	const videoUrl = parsedUrl?.protocol === "https:" || parsedUrl?.protocol === "http:" ? parsedUrl : null;
	const youtubeId = getYouTubeId(videoUrl);
	const vimeoId = getVimeoId(videoUrl);
	const isSelfHostedVideo = provider === "video";
	const isSelfHostedAudio = provider === "audio";
	const sanitizedHtml = !isSelfHostedVideo && !isSelfHostedAudio && !youtubeId && !vimeoId && html ? (await import("./sanitize_Bg3CdyqL.mjs")).sanitizeContent(html) : "";
	const embedHtml = sanitizedHtml.replace(IFRAME_PATTERN, (iframe, attributes) => SRC_ATTRIBUTE_PATTERN.test(attributes.replace(ATTRIBUTE_VALUE_PATTERN, "")) ? iframe : "");
	const hasEmbedHtml = embedHtml.replace(TAG_PATTERN, "").trim() !== "" || MEDIA_TAG_PATTERN.test(embedHtml);
	const showLink = !hasEmbedHtml || embedHtml !== sanitizedHtml;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-embed" data-astro-cid-n4v2ghzc> ${isSelfHostedVideo ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc> <video controls preload="metadata" data-astro-cid-n4v2ghzc> <source${addAttribute(url, "src")} data-astro-cid-n4v2ghzc>
Your browser does not support the video element.
</video> </div>` : isSelfHostedAudio ? renderTemplate`<div class="emdash-embed-audio" data-astro-cid-n4v2ghzc> <audio controls preload="metadata" data-astro-cid-n4v2ghzc> <source${addAttribute(url, "src")} data-astro-cid-n4v2ghzc>
Your browser does not support the audio element.
</audio> </div>` : youtubeId ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc> <iframe${addAttribute(`https://www.youtube.com/embed/${youtubeId}`, "src")} title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen data-astro-cid-n4v2ghzc></iframe> </div>` : vimeoId ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc> <iframe${addAttribute(`https://player.vimeo.com/video/${vimeoId}`, "src")} title="Vimeo video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen data-astro-cid-n4v2ghzc></iframe> </div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` ${hasEmbedHtml && renderTemplate`<div class="emdash-embed-html" data-astro-cid-n4v2ghzc>${unescapeHTML(embedHtml)}</div>`} ${showLink && renderTemplate`<a${addAttribute(url, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-n4v2ghzc> ${url} </a>`} ` })}`} ${caption && renderTemplate`<figcaption data-astro-cid-n4v2ghzc>${caption}</figcaption>`} </figure>`;
}, "/node_modules/emdash/src/components/Embed.astro", void 0);
// node_modules/emdash/src/components/Gallery.astro
createAstro("https://astro.build");
var $$Gallery = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Gallery;
	function generateSrcset(getSrc, maxWidth, aspectRatio, originalWidth) {
		return responsiveWidths(maxWidth, originalWidth).map((w) => {
			return `${getSrc({
				width: w,
				height: aspectRatio ? Math.round(w / aspectRatio) : void 0
			})} ${w}w`;
		}).join(", ");
	}
	const { node, placeholder = true, sizes: sizesOverride } = Astro.props;
	const images = sanitizeGalleryImages(node?.images);
	const columns = galleryColumns(node?.columns);
	const cellSizes = sizesOverride ?? gallerySizes(columns);
	if (!images.length) return null;
	const resolvedImages = await Promise.all(images.map(async (image) => {
		const { asset, alt = "", width, height } = image;
		const aspectRatio = width && height ? width / height : void 0;
		const objectPosition = focalPointToObjectPosition(image.focalX, image.focalY);
		let src = "";
		let srcset;
		let sizes;
		let astroImageSrc = "";
		const providerId = asset.provider;
		if (providerId && providerId !== "local") {
			const provider = await getMediaProvider(providerId);
			if (provider) try {
				const mediaValue = {
					provider: providerId,
					id: asset._ref,
					width,
					height,
					alt
				};
				const result = provider.getEmbed(mediaValue, {
					width,
					height
				});
				const embed = result instanceof Promise ? await result : result;
				if (embed.type === "image") {
					src = embed.src;
					if (embed.getSrc) {
						const maxWidth = width || 1200;
						srcset = generateSrcset(embed.getSrc, maxWidth, aspectRatio, width);
						sizes = cellSizes;
					}
				}
			} catch (error) {
				console.warn(`Failed to get embed for image ${asset._ref}:`, error);
			}
		}
		if (!src) {
			src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
				url: asset.url,
				id: asset._ref
			});
			if (width && height) {
				const absoluteSrc = optimizableMediaUrl(src, mediaOrigin(Astro));
				if (absoluteSrc && await canOptimizeImage(getImage, {
					src: absoluteSrc,
					width,
					height
				})) astroImageSrc = absoluteSrc;
			}
		}
		const dominantColor = cssColor(image.dominantColor);
		let placeholderStyle = "";
		if (placeholder && image.blurhash) {
			const { blurhashToDataUri } = await import("./dist_Dyhf776J.mjs");
			placeholderStyle = `background-image: url("${blurhashToDataUri(image.blurhash)}"); background-size: cover;${objectPosition ? ` background-position: ${objectPosition};` : ""}`;
		} else if (placeholder && dominantColor) placeholderStyle = `background-color: ${dominantColor};`;
		return {
			key: image._key,
			alt,
			caption: image.caption,
			width,
			height,
			src,
			srcset,
			sizes,
			astroImageSrc,
			hasPlaceholder: Boolean(placeholderStyle),
			style: [placeholderStyle, objectPosition ? `object-position: ${objectPosition};` : ""].filter(Boolean).join(" ") || void 0
		};
	}));
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-gallery"${addAttribute(`--columns: ${columns}`, "style")} data-astro-cid-d6nmylgu> ${resolvedImages.map((image) => renderTemplate`<figure class="emdash-gallery-item" data-astro-cid-d6nmylgu> ${image.astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": image.astroImageSrc,
		"alt": image.alt,
		"width": image.width,
		"height": image.height,
		"layout": "constrained",
		"sizes": cellSizes,
		"style": image.style,
		"data-emdash-placeholder": image.hasPlaceholder ? "" : void 0,
		"data-astro-cid-d6nmylgu": true
	})}` : renderTemplate`<img${addAttribute(image.src, "src")}${addAttribute(image.srcset, "srcset")}${addAttribute(image.sizes, "sizes")}${addAttribute(image.alt, "alt")}${addAttribute(image.width, "width")}${addAttribute(image.height, "height")} loading="lazy" decoding="async"${addAttribute(image.style, "style")}${addAttribute(image.hasPlaceholder ? "" : void 0, "data-emdash-placeholder")} data-astro-cid-d6nmylgu>`} ${image.caption && renderTemplate`<figcaption data-astro-cid-d6nmylgu>${image.caption}</figcaption>`} </figure>`)} </div>${renderScript($$result, "/node_modules/emdash/src/components/Gallery.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/emdash/src/components/Gallery.astro", void 0);
// node_modules/emdash/src/components/Columns.astro
createAstro("https://astro.build");
var $$Columns = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Columns;
	const { node } = Astro.props;
	const columns = node?.columns ?? [];
	if (!columns.length) return null;
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-columns"${addAttribute(`--column-count: ${columns.length}`, "style")} data-astro-cid-sjaxkm7w> ${columns.map((column) => {
		const width = cssLength(column.width);
		return renderTemplate`<div class="emdash-column"${addAttribute(width ? `flex-basis: ${width}` : void 0, "style")} data-astro-cid-sjaxkm7w> ${renderComponent($$result, "PortableText", $$PortableText, {
			"value": column.content,
			"components": getNestedComponents(node),
			"data-astro-cid-sjaxkm7w": true
		})} </div>`;
	})} </div>`;
}, "/node_modules/emdash/src/components/Columns.astro", void 0);
// node_modules/emdash/src/components/Break.astro
createAstro("https://astro.build");
var $$Break = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Break;
	const { node } = Astro.props;
	const style = node?.style || "line";
	return renderTemplate`${style === "dots" ? renderTemplate`${maybeRenderHead($$result)}<div class="emdash-break emdash-break-dots" data-astro-cid-gvovdxls>• • •</div>` : style === "space" ? renderTemplate`<div class="emdash-break emdash-break-space" data-astro-cid-gvovdxls></div>` : renderTemplate`<hr class="emdash-break emdash-break-line" data-astro-cid-gvovdxls>`}`;
}, "/node_modules/emdash/src/components/Break.astro", void 0);
// node_modules/emdash/src/components/HtmlBlockFrame.astro
createAstro("https://astro.build");
var $$HtmlBlockFrame = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HtmlBlockFrame;
	const MARKUP_RE = /[&"<>]/g;
	const ENTITIES = {
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	};
	const title = "Embedded HTML";
	const frame = `<iframe class="emdash-html-block" data-emdash-html-block srcdoc="${buildHtmlBlockFrame({
		...Astro.props,
		title
	}).replace(MARKUP_RE, (char) => ENTITIES[char] ?? char)}" sandbox="${HTML_BLOCK_FRAME_SANDBOX}" title="${title}"></iframe>`;
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(frame)}` })}${renderScript($$result, "/node_modules/emdash/src/components/HtmlBlockFrame.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/emdash/src/components/HtmlBlockFrame.astro", void 0);
// node_modules/emdash/src/components/HtmlBlock.astro
createAstro("https://astro.build");
var $$HtmlBlock = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HtmlBlock;
	const { node } = Astro.props;
	const { html, css = "", js = "", isolated } = htmlBlockFields(node ?? {});
	if (isolated ? !html.trim() && !css.trim() && !js.trim() : !html) return null;
	const sanitizedHtml = isolated ? "" : (await import("./sanitize_Bg3CdyqL.mjs")).sanitizeContent(html);
	return renderTemplate`${isolated ? renderTemplate`${renderComponent($$result, "HtmlBlockFrame", $$HtmlBlockFrame, {
		"html": html,
		"css": css,
		"js": js,
		"data-astro-cid-7hlqo6bn": true
	})}` : renderTemplate`${maybeRenderHead($$result)}<div class="emdash-html-block" data-astro-cid-7hlqo6bn>${unescapeHTML(sanitizedHtml)}</div>`}`;
}, "/node_modules/emdash/src/components/HtmlBlock.astro", void 0);
// node_modules/emdash/src/components/Iframe.astro
createAstro("https://astro.build");
var $$Iframe = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Iframe;
	const SANDBOX = [
		"allow-scripts",
		"allow-same-origin",
		"allow-forms",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-presentation"
	];
	const ALLOWED_FEATURES = /* @__PURE__ */ new Set([
		"accelerometer",
		"autoplay",
		"clipboard-write",
		"encrypted-media",
		"fullscreen",
		"gyroscope",
		"picture-in-picture",
		"web-share"
	]);
	const isString = (value) => typeof value === "string";
	const dimension = (value) => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 1e4 ? value : void 0;
	const FIELDS = /* @__PURE__ */ new Map([
		["_type", () => true],
		["_key", () => true],
		["src", isString],
		["title", isString],
		["width", (value) => dimension(value) !== void 0],
		["height", (value) => dimension(value) !== void 0],
		["allow", isString],
		["allowFullscreen", (value) => typeof value === "boolean"]
	]);
	const WHITESPACE_RE = /\s+/;
	const MARKUP_RE = /[&"<>]/g;
	const ENTITIES = {
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	};
	function httpsUrl(value) {
		try {
			const url = new URL(typeof value === "string" ? value : "");
			return url.protocol === "https:" ? url : void 0;
		} catch {
			return;
		}
	}
	const { node } = Astro.props;
	const src = node && Object.entries(node).every(([key, value]) => value === void 0 || (FIELDS.get(key)?.(value) ?? false)) ? httpsUrl(node.src) : void 0;
	if (!src) return null;
	const width = dimension(node.width);
	const height = dimension(node.height);
	const size = width && height ? `aspect-ratio: ${width} / ${height}` : height ? `height: ${height}px` : void 0;
	const ownHosts = /* @__PURE__ */ new Set([Astro.url.host, Astro.site?.host]);
	const sandbox = SANDBOX.filter((token) => token !== "allow-same-origin" || !ownHosts.has(src.host)).join(" ");
	const allow = (typeof node.allow === "string" ? node.allow : "").split(";").map((directive) => directive.trim().split(WHITESPACE_RE)).filter(([feature = "", ...origins]) => ALLOWED_FEATURES.has(feature) && !origins.includes("'none'")).map(([feature]) => feature).join("; ");
	const escape = (value) => value.replace(MARKUP_RE, (char) => ENTITIES[char] ?? char);
	const frame = `<iframe ${[
		`src="${escape(src.href)}"`,
		`title="${escape(node.title || "Embedded content")}"`,
		"loading=\"lazy\"",
		"referrerpolicy=\"strict-origin-when-cross-origin\"",
		`sandbox="${sandbox}"`,
		allow && `allow="${allow}"`,
		node.allowFullscreen === true && "allowfullscreen"
	].filter(Boolean).join(" ")}></iframe>`;
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-iframe"${addAttribute(size, "style")} data-astro-cid-fhxykd76>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(frame)}` })}</div>`;
}, "/node_modules/emdash/src/components/Iframe.astro", void 0);
// node_modules/emdash/src/components/Video.astro
createAstro("https://astro.build");
var $$Video = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Video;
	const { node } = Astro.props;
	const asset = isPortableTextVideoBlock(node) ? node.asset : void 0;
	if (!asset) return null;
	const { caption, width, height } = node;
	const providerId = asset.provider && asset.provider !== "local" ? asset.provider : void 0;
	let embed;
	if (providerId) try {
		const result = await (await getMediaProvider(providerId))?.getEmbed({
			provider: providerId,
			id: asset._ref,
			width,
			height
		}, {
			width,
			height
		});
		if (result?.type === "video" && (result.src || result.sources?.length)) embed = result;
	} catch (error) {
		console.warn(`Failed to get embed for video ${asset._ref}:`, error);
	}
	else {
		const src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, { url: asset.url });
		if (src) embed = {
			type: "video",
			src,
			width,
			height,
			controls: true,
			preload: "metadata"
		};
	}
	if (!embed) return null;
	const url = (value) => value?.replaceAll("<", "%3C").replaceAll(">", "%3E");
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-video" data-astro-cid-ymu5gvpn> <video${addAttribute(embed.sources?.length ? void 0 : url(embed.src), "src")}${addAttribute(url(embed.poster), "poster")}${addAttribute(embed.width ?? width, "width")}${addAttribute(embed.height ?? height, "height")}${addAttribute(embed.controls ?? true, "controls")}${addAttribute(embed.autoplay, "autoplay")}${addAttribute(embed.muted, "muted")}${addAttribute(embed.loop, "loop")}${addAttribute(embed.playsinline ?? true, "playsinline")}${addAttribute(embed.preload ?? "metadata", "preload")}${addAttribute(embed.crossorigin, "crossorigin")} data-astro-cid-ymu5gvpn> ${embed.src && embed.sources?.length ? renderTemplate`<source${addAttribute(url(embed.src), "src")} data-astro-cid-ymu5gvpn>` : null} ${embed.sources?.map((source) => renderTemplate`<source${addAttribute(url(source.src), "src")}${addAttribute(source.type, "type")} data-astro-cid-ymu5gvpn>`)} </video> ${caption && renderTemplate`<figcaption data-astro-cid-ymu5gvpn>${caption}</figcaption>`} </figure>`;
}, "/node_modules/emdash/src/components/Video.astro", void 0);
// node_modules/emdash/src/components/marks/Link.astro
createAstro("https://astro.build");
var $$Link = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Link;
	const { node } = Astro.props;
	const href = sanitizeHref(node?.markDef?.href);
	const blank = !href.startsWith("#") && node?.markDef?.blank;
	const rawTitle = node?.markDef?.title;
	const title = typeof rawTitle === "string" && rawTitle.trim() ? rawTitle : void 0;
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")}${addAttribute(blank ? "_blank" : void 0, "target")}${addAttribute(blank ? "noopener noreferrer" : void 0, "rel")}${addAttribute(title, "title")}> ${renderSlot($$result, $$slots["default"])} </a>`;
}, "/node_modules/emdash/src/components/marks/Link.astro", void 0);
// node_modules/emdash/src/components/marks/StrikeThrough.astro
var $$StrikeThrough = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<s>${renderSlot($$result, $$slots["default"])}</s>`;
}, "/node_modules/emdash/src/components/marks/StrikeThrough.astro", void 0);
// node_modules/emdash/src/components/marks/Subscript.astro
var $$Subscript = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<sub>${renderSlot($$result, $$slots["default"])}</sub>`;
}, "/node_modules/emdash/src/components/marks/Subscript.astro", void 0);
// node_modules/emdash/src/components/marks.ts
/**
* Shared mark component map for Portable Text rendering.
*
* Used by both the top-level `emdashComponents` config and individual block
* components (e.g. Table) that render nested inline content through the PT
* pipeline.
*/
var emdashMarkComponents = {
	superscript: createComponent(($$result, $$props, $$slots) => {
		return renderTemplate`${maybeRenderHead($$result)}<sup>${renderSlot($$result, $$slots["default"])}</sup>`;
	}, "/node_modules/emdash/src/components/marks/Superscript.astro", void 0),
	subscript: $$Subscript,
	underline: createComponent(($$result, $$props, $$slots) => {
		return renderTemplate`${maybeRenderHead($$result)}<u>${renderSlot($$result, $$slots["default"])}</u>`;
	}, "/node_modules/emdash/src/components/marks/Underline.astro", void 0),
	"strike-through": $$StrikeThrough,
	link: $$Link
};
// node_modules/emdash/src/components/Table.astro
createAstro("https://astro.build");
var $$Table = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Table;
	const { node } = Astro.props;
	const nestedComponents = getNestedComponents(node);
	const cellComponents = {
		...nestedComponents,
		mark: nestedComponents?.mark ?? emdashMarkComponents
	};
	let generatedKey = 0;
	const normalized = normalizePortableTextTable(node, {
		path: "render:table",
		createKey: () => `render-table-${generatedKey++}`
	});
	const table = normalized.ok ? normalized.table : normalized.renderFallback;
	const resolveCellMarkDefs = table ? createPortableTextTableCellMarkResolver(table) : void 0;
	const rawRows = table ? void 0 : getRawRows(normalized.raw);
	const placedRows = table ? placeCells(table) : [];
	const visualWidth = normalized.ok ? normalized.width : table ? getVisualWidth(placedRows) : getRawWidth(rawRows ?? []);
	const columnWidths = table ? getPortableTextTableColumnWidths(table) : void 0;
	const minimumWidth = columnWidths ? columnWidths.reduce((total, columnWidth) => total + columnWidth, 0) : visualWidth * 96;
	const hasHeaderRow = table?.hasHeaderRow === true && table.rows[0]?.cells.length > 0 && table.rows[0].cells.every((cell) => cell.isHeader === true && (cell.rowspan ?? 1) === 1);
	const headerRow = hasHeaderRow ? placedRows[0] : void 0;
	const bodyRows = hasHeaderRow ? placedRows.slice(1) : placedRows;
	function placeCells(value) {
		const occupied = Array.from({ length: value.rows.length }, () => /* @__PURE__ */ new Set());
		return value.rows.map((row, rowIndex) => {
			let column = 0;
			return row.cells.map((cell) => {
				while (occupied[rowIndex]?.has(column)) column++;
				const start = column;
				const colspan = cell.colspan ?? 1;
				const rowspan = cell.rowspan ?? 1;
				for (let rowOffset = 0; rowOffset < rowspan; rowOffset++) for (let columnOffset = 0; columnOffset < colspan; columnOffset++) occupied[rowIndex + rowOffset]?.add(start + columnOffset);
				column += colspan;
				return {
					cell,
					column: start
				};
			});
		});
	}
	function getVisualWidth(rows) {
		let result = 1;
		for (const row of rows) for (const { cell, column } of row) result = Math.max(result, column + (cell.colspan ?? 1));
		return result;
	}
	function getRawRows(value) {
		return isRecord(value) && Array.isArray(value.rows) ? value.rows : [];
	}
	function getRawCells(value) {
		return isRecord(value) && Array.isArray(value.cells) ? value.cells : [];
	}
	function getRawWidth(rows) {
		let rawWidth = 1;
		for (const row of rows) rawWidth = Math.max(rawWidth, getRawCells(row).length);
		return rawWidth;
	}
	function recoverRawCellText(value, depth = 0) {
		if (depth > 32) return "";
		if (typeof value === "string") return value;
		if (Array.isArray(value)) return value.map((entry) => recoverRawCellText(entry, depth + 1)).join("");
		if (!isRecord(value)) return "";
		if (typeof value.text === "string") return value.text;
		if (typeof value.content === "string") return value.content;
		return recoverRawCellText(Array.isArray(value.content) ? value.content : Array.isArray(value.children) ? value.children : [], depth + 1);
	}
	function isRecord(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function cellToBlock(cell) {
		return [{
			_type: "block",
			_key: cell._key,
			style: "normal",
			children: cell.content,
			markDefs: resolveCellMarkDefs?.(cell) ?? []
		}];
	}
	function cellAttributes(cell, scope) {
		return {
			scope,
			colspan: (cell.colspan ?? 1) > 1 ? cell.colspan : void 0,
			rowspan: (cell.rowspan ?? 1) > 1 ? cell.rowspan : void 0,
			style: cell.textAlign ? `text-align: ${cell.textAlign};` : void 0
		};
	}
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-table-wrapper" data-astro-cid-7uypp5bz> <table class="emdash-table"${addAttribute(`min-width: ${minimumWidth}px;`, "style")} data-astro-cid-7uypp5bz> ${table ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` ${columnWidths && renderTemplate`<colgroup data-astro-cid-7uypp5bz> ${columnWidths.map((columnWidth) => renderTemplate`<col${addAttribute(`width: ${columnWidth}px;`, "style")} data-astro-cid-7uypp5bz>`)} </colgroup>`} ${headerRow && renderTemplate`<thead data-astro-cid-7uypp5bz> <tr data-astro-cid-7uypp5bz> ${headerRow.map(({ cell }) => renderTemplate`<th${spreadAttributes(cellAttributes(cell, "col"))} data-astro-cid-7uypp5bz> ${renderComponent($$result, "PortableText", $$PortableText$1, {
		"value": cellToBlock(cell),
		"components": cellComponents,
		"data-astro-cid-7uypp5bz": true
	})} </th>`)} </tr> </thead>`} <tbody data-astro-cid-7uypp5bz> ${bodyRows.map((row) => renderTemplate`<tr data-astro-cid-7uypp5bz> ${row.map(({ cell, column }) => {
		const CellTag = cell.isHeader ? "th" : "td";
		const scope = cell.isHeader && column === 0 && (cell.rowspan ?? 1) === 1 ? "row" : void 0;
		return renderTemplate`${renderComponent($$result, "CellTag", CellTag, {
			...cellAttributes(cell, scope),
			"data-astro-cid-7uypp5bz": true
		}, { "default": ($$result) => renderTemplate` ${renderComponent($$result, "PortableText", $$PortableText$1, {
			"value": cellToBlock(cell),
			"components": cellComponents,
			"data-astro-cid-7uypp5bz": true
		})} ` })}`;
	})} </tr>`)} </tbody> ` })}` : renderTemplate`<tbody data-astro-cid-7uypp5bz> ${rawRows?.map((row) => renderTemplate`<tr data-astro-cid-7uypp5bz> ${getRawCells(row).map((cell) => renderTemplate`<td data-astro-cid-7uypp5bz>${recoverRawCellText(cell)}</td>`)} </tr>`)} </tbody>`} </table> </div>`;
}, "/node_modules/emdash/src/components/Table.astro", void 0);
// node_modules/emdash/src/components/Button.astro
createAstro("https://astro.build");
var $$Button = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Button;
	const { node } = Astro.props;
	const { text, url: rawUrl, style = "default" } = node ?? {};
	const url = rawUrl ? sanitizeHref(rawUrl) : void 0;
	return renderTemplate`${url ? renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(url, "href")}${addAttribute(["emdash-button", `emdash-button--${style}`], "class:list")} data-astro-cid-i644adhy> ${text} </a>` : renderTemplate`<span${addAttribute(["emdash-button", `emdash-button--${style}`], "class:list")} data-astro-cid-i644adhy>${text}</span>`}`;
}, "/node_modules/emdash/src/components/Button.astro", void 0);
// node_modules/emdash/src/components/Buttons.astro
createAstro("https://astro.build");
var $$Buttons = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Buttons;
	const { node } = Astro.props;
	const { buttons = [], layout = "horizontal" } = node ?? {};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["emdash-buttons", `emdash-buttons--${layout}`], "class:list")} data-astro-cid-pxkpowas> ${buttons.map((button) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"node": button,
		"data-astro-cid-pxkpowas": true
	})}`)} </div>`;
}, "/node_modules/emdash/src/components/Buttons.astro", void 0);
// node_modules/emdash/src/components/Cover.astro
createAstro("https://astro.build");
var $$Cover = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Cover;
	const { node } = Astro.props;
	const { backgroundImage, backgroundVideo, content = [], alignment = "center" } = node ?? {};
	const overlayColor = cssColor(node?.overlayColor);
	const overlayOpacity = cssOpacity(node?.overlayOpacity) ?? .5;
	const minHeight = cssLength(node?.minHeight) ?? "300px";
	const hasBackground = backgroundImage || backgroundVideo;
	const overlayStyle = overlayColor ? `background-color: ${overlayColor}; opacity: ${overlayOpacity};` : `background-color: rgba(0, 0, 0, ${overlayOpacity});`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["emdash-cover", `emdash-cover--align-${alignment}`], "class:list")}${addAttribute(`min-height: ${minHeight};`, "style")} data-astro-cid-g6rigryn> ${backgroundImage && !backgroundVideo && renderTemplate`<img${addAttribute(backgroundImage, "src")} alt="" class="emdash-cover__background" loading="lazy" data-astro-cid-g6rigryn>`} ${backgroundVideo && renderTemplate`<video class="emdash-cover__background emdash-cover__video" autoplay muted loop playsinline data-astro-cid-g6rigryn> <source${addAttribute(backgroundVideo, "src")} data-astro-cid-g6rigryn> </video>`} ${hasBackground && renderTemplate`<div class="emdash-cover__overlay"${addAttribute(overlayStyle, "style")} data-astro-cid-g6rigryn></div>`} <div class="emdash-cover__content" data-astro-cid-g6rigryn> ${renderComponent($$result, "PortableText", $$PortableText, {
		"value": content,
		"components": getNestedComponents(node),
		"data-astro-cid-g6rigryn": true
	})} </div> </div>`;
}, "/node_modules/emdash/src/components/Cover.astro", void 0);
// node_modules/emdash/src/components/File.astro
createAstro("https://astro.build");
var $$File = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$File;
	const { node } = Astro.props;
	const { url: rawUrl, filename, showDownloadButton = true } = node ?? {};
	const url = sanitizeHref(rawUrl);
	const displayName = filename || url?.split("/").pop()?.split("?")[0] || "Download";
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-file" data-astro-cid-dsnn5jk3> <a${addAttribute(url, "href")} class="emdash-file__link"${addAttribute(filename, "download")} data-astro-cid-dsnn5jk3> <svg class="emdash-file__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-dsnn5jk3> <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-astro-cid-dsnn5jk3></path> <polyline points="14 2 14 8 20 8" data-astro-cid-dsnn5jk3></polyline> </svg> <span class="emdash-file__name" data-astro-cid-dsnn5jk3>${displayName}</span> </a> ${showDownloadButton && renderTemplate`<a${addAttribute(url, "href")} class="emdash-file__download"${addAttribute(filename, "download")} aria-label="Download file" data-astro-cid-dsnn5jk3> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-dsnn5jk3> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-astro-cid-dsnn5jk3></path> <polyline points="7 10 12 15 17 10" data-astro-cid-dsnn5jk3></polyline> <line x1="12" y1="15" x2="12" y2="3" data-astro-cid-dsnn5jk3></line> </svg> </a>`} </div>`;
}, "/node_modules/emdash/src/components/File.astro", void 0);
// node_modules/emdash/src/components/Pullquote.astro
createAstro("https://astro.build");
var $$Pullquote = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Pullquote;
	const { node } = Astro.props;
	const { text, citation } = node ?? {};
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-pullquote" data-astro-cid-mtrxdgkr> <blockquote class="emdash-pullquote__text" data-astro-cid-mtrxdgkr> ${text} </blockquote> ${citation && renderTemplate`<figcaption class="emdash-pullquote__citation" data-astro-cid-mtrxdgkr>&mdash; ${citation}</figcaption>`} </figure>`;
}, "/node_modules/emdash/src/components/Pullquote.astro", void 0);
// node_modules/emdash/src/components/BlockquoteGroup.astro
createAstro("https://astro.build");
var $$BlockquoteGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlockquoteGroup;
	const { node } = Astro.props;
	const nested = getNestedComponents(node);
	const paragraphs = (node?.blocks ?? []).map((block) => ({
		...block,
		style: "normal"
	}));
	return renderTemplate`${maybeRenderHead($$result)}<blockquote> ${renderComponent($$result, "PortableText", $$PortableText$1, {
		"value": paragraphs,
		"components": {
			...nested,
			block: $$Block,
			mark: nested?.mark ?? emdashMarkComponents
		}
	})} </blockquote>`;
}, "/node_modules/emdash/src/components/BlockquoteGroup.astro", void 0);
// node_modules/emdash/src/components/OrderedList.astro
createAstro("https://astro.build");
var $$OrderedList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OrderedList;
	const { node, index: _index, isInline: _isInline, ...attrs } = Astro.props;
	const start = normalizeListStart(node.start) ?? 1;
	return renderTemplate`${maybeRenderHead($$result)}<ol${spreadAttributes(attrs)}${addAttribute(start === 1 ? void 0 : start, "start")}> ${renderSlot($$result, $$slots["default"])} </ol>`;
}, "/node_modules/emdash/src/components/OrderedList.astro", void 0);
// node_modules/emdash/src/components/JsonLdScript.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/EmDashHead.astro
createAstro("https://astro.build");
// node_modules/emdash/src/components/index.ts
/**
* Pre-configured components for EmDash Portable Text content
*
* Includes renderers for:
* - Block styles: paragraph, h1..h6, blockquote — with `textAlign` honoured
*   as a WordPress-style `has-text-align-{value}` class (#1201)
* - Block types: image, code, embed, gallery, columns, break, htmlBlock, iframe,
*   video, table, button, buttons, cover, file, pullquote
* - Marks: superscript, subscript, underline, strike-through, link
*/
var emdashComponents = {
	block: $$Block,
	list: { number: $$OrderedList },
	type: {
		blockquoteGroup: $$BlockquoteGroup,
		image: $$Image,
		code: $$Code,
		embed: $$Embed,
		gallery: $$Gallery,
		columns: $$Columns,
		break: $$Break,
		htmlBlock: $$HtmlBlock,
		iframe: $$Iframe,
		video: $$Video,
		table: $$Table,
		button: $$Button,
		buttons: $$Buttons,
		cover: $$Cover,
		file: $$File,
		pullquote: $$Pullquote
	},
	mark: emdashMarkComponents
};
export { $$PortableText as t };
