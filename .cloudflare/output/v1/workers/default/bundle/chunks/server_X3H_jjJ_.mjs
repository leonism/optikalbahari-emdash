globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@emdash-cms/blocks/dist/validation-B2t9crk_.js
var RESERVED_DARK_ACTION_IDS = /* @__PURE__ */ new Set(["url", "id"]);
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/**
* Find `media_picker` elements whose `dark_action_id` is empty/non-string,
* uses a reserved editor key (`url`, `id`, or `_`-prefixed), equals its own
* `action_id`, equals another element's `action_id`, or is shared with another
* `media_picker`'s `dark_action_id` in the same list.
* Does not descend into repeaters.
*/
function findDarkVariantErrors(elements) {
	const actionIds = /* @__PURE__ */ new Set();
	for (const el of elements) if (isRecord$1(el) && typeof el.action_id === "string" && el.action_id.length > 0) actionIds.add(el.action_id);
	const seenDarkIds = /* @__PURE__ */ new Set();
	const issues = [];
	for (const [index, el] of elements.entries()) {
		if (!isRecord$1(el) || el.type !== "media_picker" || el.dark_action_id === void 0) continue;
		if (typeof el.dark_action_id !== "string" || el.dark_action_id.length === 0) {
			issues.push({
				index,
				kind: "invalid",
				message: "Field 'dark_action_id' must be a non-empty string"
			});
			continue;
		}
		if (RESERVED_DARK_ACTION_IDS.has(el.dark_action_id) || el.dark_action_id.startsWith("_")) {
			issues.push({
				index,
				kind: "reserved",
				message: `Field 'dark_action_id' ('${el.dark_action_id}') cannot be 'url', 'id', or start with '_'`
			});
			continue;
		}
		if (el.dark_action_id === el.action_id) {
			issues.push({
				index,
				kind: "self_collision",
				message: "Field 'dark_action_id' must differ from 'action_id'"
			});
			continue;
		}
		if (actionIds.has(el.dark_action_id)) {
			issues.push({
				index,
				kind: "sibling_action_id",
				message: `Field 'dark_action_id' ('${el.dark_action_id}') collides with another field's 'action_id'`
			});
			continue;
		}
		if (seenDarkIds.has(el.dark_action_id)) {
			issues.push({
				index,
				kind: "duplicate_dark_action_id",
				message: `Field 'dark_action_id' ('${el.dark_action_id}') is already used by another media picker`
			});
			continue;
		}
		seenDarkIds.add(el.dark_action_id);
	}
	return issues;
}
var BLOCK_TYPES = /* @__PURE__ */ new Set([
	"header",
	"section",
	"divider",
	"fields",
	"table",
	"actions",
	"stats",
	"form",
	"image",
	"context",
	"columns",
	"chart",
	"banner",
	"meter",
	"code",
	"empty",
	"accordion",
	"tab"
]);
var EMPTY_SIZES = /* @__PURE__ */ new Set([
	"sm",
	"base",
	"lg"
]);
var ELEMENT_TYPES = /* @__PURE__ */ new Set([
	"button",
	"link",
	"text_input",
	"number_input",
	"select",
	"toggle",
	"secret_input",
	"checkbox",
	"radio",
	"date_input",
	"combobox",
	"repeater",
	"media_picker",
	"menu"
]);
var REPEATER_SUB_FIELD_TYPES = /* @__PURE__ */ new Set([
	"text_input",
	"number_input",
	"select",
	"toggle",
	"media_picker"
]);
var COLUMN_FORMATS = /* @__PURE__ */ new Set([
	"text",
	"badge",
	"relative_time",
	"number",
	"code",
	"element"
]);
var TABLE_CELL_ELEMENT_TYPES = /* @__PURE__ */ new Set([
	"button",
	"link",
	"menu"
]);
var CODE_LANGUAGES = /* @__PURE__ */ new Set([
	"ts",
	"tsx",
	"jsonc",
	"bash",
	"css"
]);
var BUTTON_STYLES = /* @__PURE__ */ new Set([
	"primary",
	"danger",
	"secondary"
]);
var LINK_APPEARANCES = /* @__PURE__ */ new Set([
	"inline",
	"primary",
	"secondary"
]);
var EXTERNAL_LINK_PROTOCOLS = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:"
]);
var TREND_VALUES = /* @__PURE__ */ new Set([
	"up",
	"down",
	"neutral"
]);
var BANNER_VARIANTS = /* @__PURE__ */ new Set([
	"default",
	"alert",
	"error"
]);
var TRAILING_DOT_PATTERN = /\.$/;
var PLUGIN_PAGE_PATH_PATTERN = /^\/[a-z0-9][a-z0-9/_-]*$/i;
var EDITOR_DRAFT_FIELD_PATTERN = /^[a-z][a-z0-9_]{0,62}$/;
var TEXT_ENCODER = new TextEncoder();
var BLOCK_RESPONSE_LIMITS = {
	maxBytes: 262144,
	maxDepth: 20,
	maxNodes: 2e3,
	maxArrayItems: 1e3,
	maxStringBytes: 65536,
	maxErrors: 50
};
var EDITOR_DRAFT_LIMITS = {
	maxOperations: 32,
	maxPatchBytes: 196608
};
/**
* RFC 6838-style image MIME type or image-prefix.
* Accepts 'image/', 'image/png', 'image/svg+xml'. Rejects 'image/*'
* (wildcards) and non-image types like 'video/' or 'application/pdf'.
*/
var MEDIA_PICKER_MIME_FILTER_RE = /^image\/(?:[A-Za-z0-9][A-Za-z0-9!#$&^_.+-]{0,126})?$/;
/**
* Validate option uniqueness and that initial_value references a valid option.
* Used by select, radio, combobox, and checkbox element validation.
*/
function validateOptionValues(options, path, errors) {
	const seen = /* @__PURE__ */ new Set();
	for (let i = 0; i < options.length; i++) {
		const opt = options[i];
		if (isRecord(opt) && typeof opt.value === "string") {
			if (seen.has(opt.value)) errors.push({
				path: `${path}[${i}].value`,
				message: `Duplicate option value '${opt.value}'`
			});
			seen.add(opt.value);
		}
	}
	return seen;
}
function validateInitialValueInOptions(initialValue, validValues, path, errors) {
	if (typeof initialValue === "string" && validValues.size > 0 && !validValues.has(initialValue)) errors.push({
		path: `${path}.initial_value`,
		message: `initial_value '${initialValue}' does not match any option value`
	});
}
function normalizePluginPagePath(path) {
	return path.startsWith("/") ? path : `/${path}`;
}
function isSafePluginPagePath(path) {
	if (path.length === 0) return false;
	const normalized = normalizePluginPagePath(path);
	return (normalized === "/" || PLUGIN_PAGE_PATH_PATTERN.test(normalized)) && !normalized.split("/").some((segment) => segment === "." || segment === "..");
}
var ValidationErrors = class extends Array {
	push(...items) {
		const available = BLOCK_RESPONSE_LIMITS.maxErrors - this.length;
		return available > 0 ? super.push(...items.slice(0, available)) : this.length;
	}
};
function isRecord(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
function isEditorDraftPatchEffect(effect) {
	return isRecord(effect) && effect.type === "editor-draft-patch" && Array.isArray(effect.operations) && effect.operations.every((operation) => isRecord(operation) && typeof operation.field === "string" && (operation.op === "clear" || operation.op === "set" && Object.hasOwn(operation, "value")));
}
function validateResponseBounds(response) {
	const errors = new ValidationErrors();
	const stack = [{
		value: response,
		path: "response",
		depth: 0
	}];
	let nodes = 0;
	let stringBytes = 0;
	while (stack.length > 0) {
		const current = stack.pop();
		if (!current) break;
		nodes++;
		if (nodes > BLOCK_RESPONSE_LIMITS.maxNodes) {
			errors.push({
				path: current.path,
				message: `Block response exceeds maximum node count ${BLOCK_RESPONSE_LIMITS.maxNodes}`
			});
			break;
		}
		if (current.depth > BLOCK_RESPONSE_LIMITS.maxDepth) {
			errors.push({
				path: current.path,
				message: `Block response exceeds maximum depth ${BLOCK_RESPONSE_LIMITS.maxDepth}`
			});
			break;
		}
		if (typeof current.value === "string") {
			if (current.value.length > BLOCK_RESPONSE_LIMITS.maxStringBytes) {
				errors.push({
					path: current.path,
					message: `String exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxStringBytes} bytes`
				});
				break;
			}
			if (TEXT_ENCODER.encode(current.value).byteLength > BLOCK_RESPONSE_LIMITS.maxStringBytes) {
				errors.push({
					path: current.path,
					message: `String exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxStringBytes} bytes`
				});
				break;
			}
			stringBytes += TEXT_ENCODER.encode(JSON.stringify(current.value)).byteLength;
			if (stringBytes > BLOCK_RESPONSE_LIMITS.maxBytes) {
				errors.push({
					path: "response",
					message: `Block response exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxBytes} bytes`
				});
				break;
			}
			continue;
		}
		if (typeof current.value === "bigint") {
			errors.push({
				path: current.path,
				message: "Block response must be JSON-serializable"
			});
			break;
		}
		if (typeof current.value !== "object" || current.value === null) {
			if (current.value === null) stringBytes += 4;
			else if (typeof current.value === "number") stringBytes += Number.isFinite(current.value) ? String(current.value).length : 4;
			else if (typeof current.value === "boolean") stringBytes += current.value ? 4 : 5;
			if (stringBytes > BLOCK_RESPONSE_LIMITS.maxBytes) {
				errors.push({
					path: "response",
					message: `Block response exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxBytes} bytes`
				});
				break;
			}
			continue;
		}
		if (Array.isArray(current.value)) {
			if (current.value.length > BLOCK_RESPONSE_LIMITS.maxArrayItems) {
				errors.push({
					path: current.path,
					message: `Array exceeds maximum length ${BLOCK_RESPONSE_LIMITS.maxArrayItems}`
				});
				continue;
			}
			for (let i = current.value.length - 1; i >= 0; i--) stack.push({
				value: current.value[i],
				path: `${current.path}[${i}]`,
				depth: current.depth + 1
			});
			continue;
		}
		let propertyCount = 0;
		for (const key in current.value) {
			if (!Object.hasOwn(current.value, key)) continue;
			propertyCount++;
			if (propertyCount > BLOCK_RESPONSE_LIMITS.maxArrayItems) {
				errors.push({
					path: current.path,
					message: `Object exceeds maximum property count ${BLOCK_RESPONSE_LIMITS.maxArrayItems}`
				});
				break;
			}
			if (key.length > BLOCK_RESPONSE_LIMITS.maxStringBytes) {
				errors.push({
					path: current.path,
					message: `Property name exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxStringBytes} bytes`
				});
				break;
			}
			const keyBytes = TEXT_ENCODER.encode(JSON.stringify(key)).byteLength;
			if (keyBytes > BLOCK_RESPONSE_LIMITS.maxStringBytes) {
				errors.push({
					path: current.path,
					message: `Property name exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxStringBytes} bytes`
				});
				break;
			}
			stringBytes += keyBytes;
			if (stringBytes > BLOCK_RESPONSE_LIMITS.maxBytes) {
				errors.push({
					path: "response",
					message: `Block response exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxBytes} bytes`
				});
				break;
			}
			const value = Reflect.get(current.value, key);
			stack.push({
				value,
				path: `${current.path}.${key}`,
				depth: current.depth + 1
			});
		}
		if (errors.length > 0) break;
	}
	if (errors.length > 0) return errors;
	let serialized;
	try {
		const value = JSON.stringify(response);
		if (typeof value !== "string") return [{
			path: "response",
			message: "Block response must be JSON-serializable"
		}];
		serialized = value;
	} catch {
		return [{
			path: "response",
			message: "Block response must be JSON-serializable"
		}];
	}
	if (TEXT_ENCODER.encode(serialized).byteLength > BLOCK_RESPONSE_LIMITS.maxBytes) errors.push({
		path: "response",
		message: `Block response exceeds maximum size ${BLOCK_RESPONSE_LIMITS.maxBytes} bytes`
	});
	return errors;
}
function hostMatches(hostname, pattern) {
	const normalizedHost = hostname.replace(TRAILING_DOT_PATTERN, "").toLowerCase();
	const normalizedPattern = pattern.replace(TRAILING_DOT_PATTERN, "").toLowerCase();
	if (normalizedPattern === "*") return true;
	if (normalizedPattern.startsWith("*.")) {
		const suffix = normalizedPattern.slice(2);
		return normalizedHost === suffix || normalizedHost.endsWith(`.${suffix}`);
	}
	return normalizedHost === normalizedPattern;
}
function validateImageUrl(value, path, errors, policy) {
	if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return;
	let parsed;
	try {
		parsed = new URL(value);
	} catch {
		errors.push({
			path,
			message: "Image URL must be a root-relative or absolute URL"
		});
		return;
	}
	if (parsed.protocol !== "https:") {
		errors.push({
			path,
			message: "External image URLs must use HTTPS"
		});
		return;
	}
	if (!(policy.allowedImageHosts ?? []).some((host) => hostMatches(parsed.hostname, host))) errors.push({
		path,
		message: `Image host '${parsed.hostname}' is not allowed`
	});
}
function validateChartResources(value, path, errors, policy) {
	if (typeof value === "string" && value.startsWith("image://")) {
		validateImageUrl(value.slice(8), path, errors, policy);
		return;
	}
	if (Array.isArray(value)) {
		for (let i = 0; i < value.length; i++) validateChartResources(value[i], `${path}[${i}]`, errors, policy);
		return;
	}
	if (!isRecord(value)) return;
	for (const [key, nested] of Object.entries(value)) if (key === "image" && typeof nested === "string") validateImageUrl(nested, `${path}.${key}`, errors, policy);
	else validateChartResources(nested, `${path}.${key}`, errors, policy);
}
function validateLinkTarget(value, path, errors, policy) {
	if (!isRecord(value) || typeof value.kind !== "string") {
		errors.push({
			path,
			message: "Link target must be an object with a kind"
		});
		return;
	}
	switch (value.kind) {
		case "content":
			if (typeof value.collection !== "string" || value.collection.length === 0) errors.push({
				path: `${path}.collection`,
				message: "Content collection must be a string"
			});
			if (typeof value.id !== "string" || value.id.length === 0) errors.push({
				path: `${path}.id`,
				message: "Content id must be a string"
			});
			if (value.locale !== void 0 && typeof value.locale !== "string") errors.push({
				path: `${path}.locale`,
				message: "Content locale must be a string"
			});
			break;
		case "plugin-page": {
			const pagePath = typeof value.path === "string" && value.path.length > 0 ? normalizePluginPagePath(value.path) : void 0;
			if (pagePath === void 0 || !isSafePluginPagePath(pagePath)) errors.push({
				path: `${path}.path`,
				message: "Plugin page path must be a safe relative path"
			});
			else if (policy?.pluginPagePaths && !policy.pluginPagePaths.map(normalizePluginPagePath).includes(pagePath)) errors.push({
				path: `${path}.path`,
				message: `Plugin page '${pagePath}' is not declared by this plugin`
			});
			break;
		}
		case "plugin-settings": break;
		case "external":
			if (typeof value.url !== "string") {
				errors.push({
					path: `${path}.url`,
					message: "External URL must be a string"
				});
				break;
			}
			try {
				const url = new URL(value.url);
				if (!EXTERNAL_LINK_PROTOCOLS.has(url.protocol)) errors.push({
					path: `${path}.url`,
					message: `External URL protocol '${url.protocol}' is not allowed`
				});
			} catch {
				errors.push({
					path: `${path}.url`,
					message: "External URL must be absolute"
				});
			}
			break;
		default: errors.push({
			path: `${path}.kind`,
			message: `Unknown link target kind '${value.kind}'`
		});
	}
}
function validateConfirmDialog(value, path, errors) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Confirm dialog must be an object"
		});
		return;
	}
	if (typeof value.title !== "string") errors.push({
		path: `${path}.title`,
		message: "Required field 'title' must be a string"
	});
	if (typeof value.text !== "string") errors.push({
		path: `${path}.text`,
		message: "Required field 'text' must be a string"
	});
	if (typeof value.confirm !== "string") errors.push({
		path: `${path}.confirm`,
		message: "Required field 'confirm' must be a string"
	});
	if (typeof value.deny !== "string") errors.push({
		path: `${path}.deny`,
		message: "Required field 'deny' must be a string"
	});
	if (value.style !== void 0 && value.style !== "danger") errors.push({
		path: `${path}.style`,
		message: "Field 'style' must be \"danger\" if provided"
	});
}
function validateToast(value, path, errors) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Toast must be an object"
		});
		return;
	}
	if (typeof value.message !== "string") errors.push({
		path: `${path}.message`,
		message: "Toast message must be a string"
	});
	if (!(/* @__PURE__ */ new Set([
		"success",
		"error",
		"info"
	])).has(String(value.type))) errors.push({
		path: `${path}.type`,
		message: "Toast type must be success, error, or info"
	});
}
function validateElement(value, path, errors, policy) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Element must be an object"
		});
		return;
	}
	const type = value.type;
	if (typeof type !== "string" || !ELEMENT_TYPES.has(type)) {
		errors.push({
			path: `${path}.type`,
			message: `Unknown element type '${String(type)}'. Expected one of: ${[...ELEMENT_TYPES].join(", ")}`
		});
		return;
	}
	if (type !== "link" && typeof value.action_id !== "string") errors.push({
		path: `${path}.action_id`,
		message: "Required field 'action_id' must be a string"
	});
	if (typeof value.label !== "string") errors.push({
		path: `${path}.label`,
		message: "Required field 'label' must be a string"
	});
	switch (type) {
		case "button":
			if (value.style !== void 0 && (typeof value.style !== "string" || !BUTTON_STYLES.has(value.style))) errors.push({
				path: `${path}.style`,
				message: `Field 'style' must be one of: ${[...BUTTON_STYLES].join(", ")}`
			});
			if (value.confirm !== void 0) validateConfirmDialog(value.confirm, `${path}.confirm`, errors);
			break;
		case "menu":
			if (!Array.isArray(value.items) || value.items.length === 0) errors.push({
				path: `${path}.items`,
				message: "Required field 'items' must be a non-empty array"
			});
			else {
				value.items.forEach((item, i) => {
					if (!isRecord(item) || typeof item.label !== "string" || typeof item.value !== "string") errors.push({
						path: `${path}.items[${i}]`,
						message: "Menu item must have string 'label' and 'value'"
					});
				});
				validateOptionValues(value.items, `${path}.items`, errors);
			}
			if (value.style !== void 0 && value.style !== "primary" && value.style !== "secondary") errors.push({
				path: `${path}.style`,
				message: "Field 'style' must be one of: primary, secondary"
			});
			break;
		case "link":
			if ("action_id" in value) errors.push({
				path: `${path}.action_id`,
				message: "Link elements cannot declare an action_id"
			});
			if (value.appearance !== void 0 && (typeof value.appearance !== "string" || !LINK_APPEARANCES.has(value.appearance))) errors.push({
				path: `${path}.appearance`,
				message: `Field 'appearance' must be one of: ${[...LINK_APPEARANCES].join(", ")}`
			});
			validateLinkTarget(value.target, `${path}.target`, errors, policy);
			break;
		case "text_input":
			if (value.placeholder !== void 0 && typeof value.placeholder !== "string") errors.push({
				path: `${path}.placeholder`,
				message: "Field 'placeholder' must be a string"
			});
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.multiline !== void 0 && typeof value.multiline !== "boolean") errors.push({
				path: `${path}.multiline`,
				message: "Field 'multiline' must be a boolean"
			});
			break;
		case "number_input":
			if (value.initial_value !== void 0 && typeof value.initial_value !== "number") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a number"
			});
			if (value.min !== void 0 && typeof value.min !== "number") errors.push({
				path: `${path}.min`,
				message: "Field 'min' must be a number"
			});
			if (value.max !== void 0 && typeof value.max !== "number") errors.push({
				path: `${path}.max`,
				message: "Field 'max' must be a number"
			});
			break;
		case "select": {
			let selectValidValues = /* @__PURE__ */ new Set();
			if (!Array.isArray(value.options)) errors.push({
				path: `${path}.options`,
				message: "Required field 'options' must be an array"
			});
			else if (value.options.length === 0) errors.push({
				path: `${path}.options`,
				message: "Field 'options' must not be empty"
			});
			else {
				for (let i = 0; i < value.options.length; i++) {
					const opt = value.options[i];
					if (!isRecord(opt)) {
						errors.push({
							path: `${path}.options[${i}]`,
							message: "Option must be an object"
						});
						continue;
					}
					if (typeof opt.label !== "string") errors.push({
						path: `${path}.options[${i}].label`,
						message: "Option 'label' must be a string"
					});
					if (typeof opt.value !== "string") errors.push({
						path: `${path}.options[${i}].value`,
						message: "Option 'value' must be a string"
					});
				}
				selectValidValues = validateOptionValues(value.options, `${path}.options`, errors);
			}
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.initial_value !== void 0) validateInitialValueInOptions(value.initial_value, selectValidValues, path, errors);
			break;
		}
		case "toggle":
			if (value.description !== void 0 && typeof value.description !== "string") errors.push({
				path: `${path}.description`,
				message: "Field 'description' must be a string"
			});
			if (value.initial_value !== void 0 && typeof value.initial_value !== "boolean") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a boolean"
			});
			break;
		case "secret_input":
			if (value.placeholder !== void 0 && typeof value.placeholder !== "string") errors.push({
				path: `${path}.placeholder`,
				message: "Field 'placeholder' must be a string"
			});
			if (value.has_value !== void 0 && typeof value.has_value !== "boolean") errors.push({
				path: `${path}.has_value`,
				message: "Field 'has_value' must be a boolean"
			});
			break;
		case "checkbox": {
			let checkboxValidValues = /* @__PURE__ */ new Set();
			if (!Array.isArray(value.options)) errors.push({
				path: `${path}.options`,
				message: "Required field 'options' must be an array"
			});
			else if (value.options.length === 0) errors.push({
				path: `${path}.options`,
				message: "Field 'options' must not be empty"
			});
			else {
				for (let i = 0; i < value.options.length; i++) {
					const opt = value.options[i];
					if (!isRecord(opt)) {
						errors.push({
							path: `${path}.options[${i}]`,
							message: "Option must be an object"
						});
						continue;
					}
					if (typeof opt.label !== "string") errors.push({
						path: `${path}.options[${i}].label`,
						message: "Option 'label' must be a string"
					});
					if (typeof opt.value !== "string") errors.push({
						path: `${path}.options[${i}].value`,
						message: "Option 'value' must be a string"
					});
				}
				checkboxValidValues = validateOptionValues(value.options, `${path}.options`, errors);
			}
			if (value.initial_value !== void 0) if (!Array.isArray(value.initial_value)) errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be an array of strings"
			});
			else for (let i = 0; i < value.initial_value.length; i++) {
				const item = value.initial_value[i];
				if (typeof item !== "string") {
					errors.push({
						path: `${path}.initial_value[${i}]`,
						message: "Each initial_value entry must be a string"
					});
					break;
				}
				if (checkboxValidValues.size > 0 && !checkboxValidValues.has(item)) errors.push({
					path: `${path}.initial_value[${i}]`,
					message: `initial_value '${item}' does not match any option value`
				});
			}
			break;
		}
		case "radio": {
			let radioValidValues = /* @__PURE__ */ new Set();
			if (!Array.isArray(value.options)) errors.push({
				path: `${path}.options`,
				message: "Required field 'options' must be an array"
			});
			else if (value.options.length === 0) errors.push({
				path: `${path}.options`,
				message: "Field 'options' must not be empty"
			});
			else {
				for (let i = 0; i < value.options.length; i++) {
					const opt = value.options[i];
					if (!isRecord(opt)) {
						errors.push({
							path: `${path}.options[${i}]`,
							message: "Option must be an object"
						});
						continue;
					}
					if (typeof opt.label !== "string") errors.push({
						path: `${path}.options[${i}].label`,
						message: "Option 'label' must be a string"
					});
					if (typeof opt.value !== "string") errors.push({
						path: `${path}.options[${i}].value`,
						message: "Option 'value' must be a string"
					});
				}
				radioValidValues = validateOptionValues(value.options, `${path}.options`, errors);
			}
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.initial_value !== void 0) validateInitialValueInOptions(value.initial_value, radioValidValues, path, errors);
			break;
		}
		case "date_input":
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.placeholder !== void 0 && typeof value.placeholder !== "string") errors.push({
				path: `${path}.placeholder`,
				message: "Field 'placeholder' must be a string"
			});
			break;
		case "combobox": {
			let comboboxValidValues = /* @__PURE__ */ new Set();
			if (!Array.isArray(value.options)) errors.push({
				path: `${path}.options`,
				message: "Required field 'options' must be an array"
			});
			else if (value.options.length === 0) errors.push({
				path: `${path}.options`,
				message: "Field 'options' must not be empty"
			});
			else {
				for (let i = 0; i < value.options.length; i++) {
					const opt = value.options[i];
					if (!isRecord(opt)) {
						errors.push({
							path: `${path}.options[${i}]`,
							message: "Option must be an object"
						});
						continue;
					}
					if (typeof opt.label !== "string") errors.push({
						path: `${path}.options[${i}].label`,
						message: "Option 'label' must be a string"
					});
					if (typeof opt.value !== "string") errors.push({
						path: `${path}.options[${i}].value`,
						message: "Option 'value' must be a string"
					});
				}
				comboboxValidValues = validateOptionValues(value.options, `${path}.options`, errors);
			}
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.initial_value !== void 0) validateInitialValueInOptions(value.initial_value, comboboxValidValues, path, errors);
			if (value.placeholder !== void 0 && typeof value.placeholder !== "string") errors.push({
				path: `${path}.placeholder`,
				message: "Field 'placeholder' must be a string"
			});
			break;
		}
		case "repeater": {
			if (!Array.isArray(value.fields)) errors.push({
				path: `${path}.fields`,
				message: "Required field 'fields' must be an array"
			});
			else if (value.fields.length === 0) errors.push({
				path: `${path}.fields`,
				message: "Field 'fields' must not be empty"
			});
			else {
				for (let i = 0; i < value.fields.length; i++) {
					const subPath = `${path}.fields[${i}]`;
					const sub = value.fields[i];
					if (isRecord(sub) && typeof sub.type === "string" && !REPEATER_SUB_FIELD_TYPES.has(sub.type)) {
						errors.push({
							path: `${subPath}.type`,
							message: `Repeater sub-field type '${sub.type}' is not allowed. Expected one of: ${[...REPEATER_SUB_FIELD_TYPES].join(", ")}`
						});
						continue;
					}
					validateElement(sub, subPath, errors, policy);
				}
				for (const issue of findDarkVariantErrors(value.fields)) if (issue.kind === "sibling_action_id" || issue.kind === "duplicate_dark_action_id") errors.push({
					path: `${path}.fields[${issue.index}].dark_action_id`,
					message: issue.message
				});
			}
			if (value.item_label !== void 0 && typeof value.item_label !== "string") errors.push({
				path: `${path}.item_label`,
				message: "Field 'item_label' must be a string"
			});
			const minOk = value.min_items === void 0 || typeof value.min_items === "number" && Number.isInteger(value.min_items) && value.min_items >= 0;
			if (!minOk) errors.push({
				path: `${path}.min_items`,
				message: "Field 'min_items' must be a non-negative integer"
			});
			const maxOk = value.max_items === void 0 || typeof value.max_items === "number" && Number.isInteger(value.max_items) && value.max_items >= 0;
			if (!maxOk) errors.push({
				path: `${path}.max_items`,
				message: "Field 'max_items' must be a non-negative integer"
			});
			if (minOk && maxOk && value.min_items !== void 0 && value.max_items !== void 0 && typeof value.min_items === "number" && typeof value.max_items === "number" && value.min_items > value.max_items) errors.push({
				path: `${path}.min_items`,
				message: "Field 'min_items' must be less than or equal to 'max_items'"
			});
			if (value.initial_value !== void 0) {
				if (!Array.isArray(value.initial_value)) errors.push({
					path: `${path}.initial_value`,
					message: "Field 'initial_value' must be an array"
				});
				else for (let i = 0; i < value.initial_value.length; i++) if (!isRecord(value.initial_value[i])) errors.push({
					path: `${path}.initial_value[${i}]`,
					message: "Each initial_value entry must be an object"
				});
			}
			break;
		}
		case "media_picker":
			if (value.mime_type_filter !== void 0) {
				if (typeof value.mime_type_filter !== "string") errors.push({
					path: `${path}.mime_type_filter`,
					message: "Field 'mime_type_filter' must be a string"
				});
				else if (!MEDIA_PICKER_MIME_FILTER_RE.test(value.mime_type_filter)) errors.push({
					path: `${path}.mime_type_filter`,
					message: "Field 'mime_type_filter' must be an image MIME type or prefix, e.g. 'image/' or 'image/png' (wildcards and non-image types are not supported)"
				});
			}
			if (value.initial_value !== void 0 && typeof value.initial_value !== "string") errors.push({
				path: `${path}.initial_value`,
				message: "Field 'initial_value' must be a string"
			});
			if (value.placeholder !== void 0 && typeof value.placeholder !== "string") errors.push({
				path: `${path}.placeholder`,
				message: "Field 'placeholder' must be a string"
			});
			for (const issue of findDarkVariantErrors([value])) errors.push({
				path: `${path}.dark_action_id`,
				message: issue.message
			});
	}
}
function validateFormField(value, path, errors, policy) {
	validateElement(value, path, errors, policy);
	if (!isRecord(value)) return;
	if (value.type === "link" || value.type === "menu") {
		errors.push({
			path: `${path}.type`,
			message: `${value.type === "link" ? "Link" : "Menu"} elements cannot be used as form fields`
		});
		return;
	}
	if (value.type === "repeater") {
		errors.push({
			path: `${path}.type`,
			message: "Repeater elements cannot be used as form fields"
		});
		return;
	}
	if (value.condition !== void 0) {
		const cond = value.condition;
		if (!isRecord(cond)) errors.push({
			path: `${path}.condition`,
			message: "Field 'condition' must be an object"
		});
		else if (typeof cond.field !== "string") errors.push({
			path: `${path}.condition.field`,
			message: "Condition 'field' must be a string"
		});
		else if (!("eq" in cond) && !("neq" in cond)) errors.push({
			path: `${path}.condition`,
			message: "Condition must have either 'eq' or 'neq'"
		});
	}
}
var CHART_TYPES = /* @__PURE__ */ new Set(["timeseries", "custom"]);
var CHART_STYLES = /* @__PURE__ */ new Set(["line", "bar"]);
function validateChartSeries(value, path, errors) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Chart series must be an object"
		});
		return;
	}
	if (typeof value.name !== "string") errors.push({
		path: `${path}.name`,
		message: "Required field 'name' must be a string"
	});
	if (!Array.isArray(value.data)) errors.push({
		path: `${path}.data`,
		message: "Required field 'data' must be an array of [timestamp, value] tuples"
	});
	else for (let i = 0; i < value.data.length; i++) {
		const point = value.data[i];
		if (!Array.isArray(point) || point.length !== 2 || typeof point[0] !== "number" || typeof point[1] !== "number") {
			errors.push({
				path: `${path}.data[${i}]`,
				message: "Each data point must be a [number, number] tuple"
			});
			break;
		}
	}
	if (value.color !== void 0 && typeof value.color !== "string") errors.push({
		path: `${path}.color`,
		message: "Field 'color' must be a string if provided"
	});
}
function validateChartConfig(value, path, errors, policy) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Required field 'config' must be an object"
		});
		return;
	}
	const chartType = value.chart_type;
	if (typeof chartType !== "string" || !CHART_TYPES.has(chartType)) {
		errors.push({
			path: `${path}.chart_type`,
			message: `Field 'chart_type' must be one of: ${[...CHART_TYPES].join(", ")}`
		});
		return;
	}
	if (value.height !== void 0) {
		if (typeof value.height !== "number") errors.push({
			path: `${path}.height`,
			message: "Field 'height' must be a number if provided"
		});
		else if (value.height <= 0) errors.push({
			path: `${path}.height`,
			message: "Field 'height' must be a positive number"
		});
	}
	switch (chartType) {
		case "timeseries":
			if (value.style !== void 0 && (typeof value.style !== "string" || !CHART_STYLES.has(value.style))) errors.push({
				path: `${path}.style`,
				message: `Field 'style' must be one of: ${[...CHART_STYLES].join(", ")}`
			});
			if (!Array.isArray(value.series)) errors.push({
				path: `${path}.series`,
				message: "Required field 'series' must be an array"
			});
			else if (value.series.length === 0) errors.push({
				path: `${path}.series`,
				message: "Field 'series' must not be empty"
			});
			else for (let i = 0; i < value.series.length; i++) validateChartSeries(value.series[i], `${path}.series[${i}]`, errors);
			if (value.x_axis_name !== void 0 && typeof value.x_axis_name !== "string") errors.push({
				path: `${path}.x_axis_name`,
				message: "Field 'x_axis_name' must be a string if provided"
			});
			if (value.y_axis_name !== void 0 && typeof value.y_axis_name !== "string") errors.push({
				path: `${path}.y_axis_name`,
				message: "Field 'y_axis_name' must be a string if provided"
			});
			if (value.gradient !== void 0 && typeof value.gradient !== "boolean") errors.push({
				path: `${path}.gradient`,
				message: "Field 'gradient' must be a boolean if provided"
			});
			break;
		case "custom":
			if (!isRecord(value.options)) errors.push({
				path: `${path}.options`,
				message: "Required field 'options' must be an object"
			});
			if (policy) validateChartResources(value.options, `${path}.options`, errors, policy);
	}
}
function validateBlock(value, path, errors, policy) {
	if (!isRecord(value)) {
		errors.push({
			path,
			message: "Block must be an object"
		});
		return;
	}
	const type = value.type;
	if (typeof type !== "string" || !BLOCK_TYPES.has(type)) {
		errors.push({
			path: `${path}.type`,
			message: `Unknown block type '${String(type)}'. Expected one of: ${[...BLOCK_TYPES].join(", ")}`
		});
		return;
	}
	if (value.block_id !== void 0 && typeof value.block_id !== "string") errors.push({
		path: `${path}.block_id`,
		message: "Field 'block_id' must be a string if provided"
	});
	switch (type) {
		case "header":
			if (typeof value.text !== "string") errors.push({
				path: `${path}.text`,
				message: "Required field 'text' must be a string"
			});
			break;
		case "section":
			if (typeof value.text !== "string") errors.push({
				path: `${path}.text`,
				message: "Required field 'text' must be a string"
			});
			if (value.accessory !== void 0) validateElement(value.accessory, `${path}.accessory`, errors, policy);
			break;
		case "divider": break;
		case "fields":
			if (!Array.isArray(value.fields)) errors.push({
				path: `${path}.fields`,
				message: "Required field 'fields' must be an array"
			});
			else for (let i = 0; i < value.fields.length; i++) {
				const f = value.fields[i];
				if (!isRecord(f)) {
					errors.push({
						path: `${path}.fields[${i}]`,
						message: "Field entry must be an object"
					});
					continue;
				}
				if (typeof f.label !== "string") errors.push({
					path: `${path}.fields[${i}].label`,
					message: "Required field 'label' must be a string"
				});
				if (typeof f.value !== "string") errors.push({
					path: `${path}.fields[${i}].value`,
					message: "Required field 'value' must be a string"
				});
			}
			break;
		case "table":
			if (!Array.isArray(value.columns)) errors.push({
				path: `${path}.columns`,
				message: "Required field 'columns' must be an array"
			});
			else for (let i = 0; i < value.columns.length; i++) {
				const col = value.columns[i];
				if (!isRecord(col)) {
					errors.push({
						path: `${path}.columns[${i}]`,
						message: "Column must be an object"
					});
					continue;
				}
				if (typeof col.key !== "string") errors.push({
					path: `${path}.columns[${i}].key`,
					message: "Required field 'key' must be a string"
				});
				if (typeof col.label !== "string") errors.push({
					path: `${path}.columns[${i}].label`,
					message: "Required field 'label' must be a string"
				});
				if (col.format !== void 0 && (typeof col.format !== "string" || !COLUMN_FORMATS.has(col.format))) errors.push({
					path: `${path}.columns[${i}].format`,
					message: `Field 'format' must be one of: ${[...COLUMN_FORMATS].join(", ")}`
				});
				if (col.sortable !== void 0 && typeof col.sortable !== "boolean") errors.push({
					path: `${path}.columns[${i}].sortable`,
					message: "Field 'sortable' must be a boolean"
				});
			}
			if (!Array.isArray(value.rows)) errors.push({
				path: `${path}.rows`,
				message: "Required field 'rows' must be an array"
			});
			else {
				const elementKeys = Array.isArray(value.columns) ? value.columns.flatMap((col) => isRecord(col) && col.format === "element" && typeof col.key === "string" ? [col.key] : []) : [];
				for (let i = 0; i < value.rows.length; i++) {
					const row = value.rows[i];
					if (!isRecord(row)) {
						errors.push({
							path: `${path}.rows[${i}]`,
							message: "Row must be an object"
						});
						continue;
					}
					for (const key of elementKeys) {
						const cell = row[key];
						if (cell == null) continue;
						const cellPath = `${path}.rows[${i}].${key}`;
						if (!isRecord(cell) || typeof cell.type !== "string" || !TABLE_CELL_ELEMENT_TYPES.has(cell.type)) {
							errors.push({
								path: cellPath,
								message: `Element cells must be one of: ${[...TABLE_CELL_ELEMENT_TYPES].join(", ")}`
							});
							continue;
						}
						validateElement(cell, cellPath, errors, policy);
					}
				}
			}
			if (typeof value.page_action_id !== "string") errors.push({
				path: `${path}.page_action_id`,
				message: "Required field 'page_action_id' must be a string"
			});
			if (value.next_cursor !== void 0 && typeof value.next_cursor !== "string") errors.push({
				path: `${path}.next_cursor`,
				message: "Field 'next_cursor' must be a string if provided"
			});
			if (value.empty_text !== void 0 && typeof value.empty_text !== "string") errors.push({
				path: `${path}.empty_text`,
				message: "Field 'empty_text' must be a string if provided"
			});
			break;
		case "actions":
			if (!Array.isArray(value.elements)) errors.push({
				path: `${path}.elements`,
				message: "Required field 'elements' must be an array"
			});
			else for (let i = 0; i < value.elements.length; i++) validateElement(value.elements[i], `${path}.elements[${i}]`, errors, policy);
			break;
		case "stats":
			if (!Array.isArray(value.items)) errors.push({
				path: `${path}.items`,
				message: "Required field 'items' must be an array"
			});
			else for (let i = 0; i < value.items.length; i++) {
				const item = value.items[i];
				if (!isRecord(item)) {
					errors.push({
						path: `${path}.items[${i}]`,
						message: "Stat item must be an object"
					});
					continue;
				}
				if (typeof item.label !== "string") errors.push({
					path: `${path}.items[${i}].label`,
					message: "Required field 'label' must be a string"
				});
				if (typeof item.value !== "string" && typeof item.value !== "number") errors.push({
					path: `${path}.items[${i}].value`,
					message: "Required field 'value' must be a string or number"
				});
				if (item.description !== void 0 && typeof item.description !== "string") errors.push({
					path: `${path}.items[${i}].description`,
					message: "Field 'description' must be a string"
				});
				if (item.trend !== void 0 && (typeof item.trend !== "string" || !TREND_VALUES.has(item.trend))) errors.push({
					path: `${path}.items[${i}].trend`,
					message: `Field 'trend' must be one of: ${[...TREND_VALUES].join(", ")}`
				});
			}
			break;
		case "form":
			if (!Array.isArray(value.fields)) errors.push({
				path: `${path}.fields`,
				message: "Required field 'fields' must be an array"
			});
			else {
				for (let i = 0; i < value.fields.length; i++) validateFormField(value.fields[i], `${path}.fields[${i}]`, errors, policy);
				for (const issue of findDarkVariantErrors(value.fields)) if (issue.kind === "sibling_action_id" || issue.kind === "duplicate_dark_action_id") errors.push({
					path: `${path}.fields[${issue.index}].dark_action_id`,
					message: issue.message
				});
			}
			if (!isRecord(value.submit)) errors.push({
				path: `${path}.submit`,
				message: "Required field 'submit' must be an object"
			});
			else {
				if (typeof value.submit.label !== "string") errors.push({
					path: `${path}.submit.label`,
					message: "Required field 'label' must be a string"
				});
				if (typeof value.submit.action_id !== "string") errors.push({
					path: `${path}.submit.action_id`,
					message: "Required field 'action_id' must be a string"
				});
			}
			break;
		case "image":
			if (typeof value.url !== "string") errors.push({
				path: `${path}.url`,
				message: "Required field 'url' must be a string"
			});
			else if (policy) validateImageUrl(value.url, `${path}.url`, errors, policy);
			if (typeof value.alt !== "string") errors.push({
				path: `${path}.alt`,
				message: "Required field 'alt' must be a string"
			});
			if (value.title !== void 0 && typeof value.title !== "string") errors.push({
				path: `${path}.title`,
				message: "Field 'title' must be a string if provided"
			});
			break;
		case "context":
			if (typeof value.text !== "string") errors.push({
				path: `${path}.text`,
				message: "Required field 'text' must be a string"
			});
			break;
		case "columns":
			if (!Array.isArray(value.columns)) errors.push({
				path: `${path}.columns`,
				message: "Required field 'columns' must be an array"
			});
			else if (value.columns.length < 2 || value.columns.length > 3) errors.push({
				path: `${path}.columns`,
				message: "Field 'columns' must contain 2-3 column arrays"
			});
			else for (let i = 0; i < value.columns.length; i++) {
				const col = value.columns[i];
				if (!Array.isArray(col)) {
					errors.push({
						path: `${path}.columns[${i}]`,
						message: "Each column must be an array of blocks"
					});
					continue;
				}
				for (let j = 0; j < col.length; j++) validateBlock(col[j], `${path}.columns[${i}][${j}]`, errors, policy);
			}
			break;
		case "chart":
			validateChartConfig(value.config, `${path}.config`, errors, policy);
			break;
		case "meter":
			if (typeof value.label !== "string") errors.push({
				path: `${path}.label`,
				message: "Required field 'label' must be a string"
			});
			if (typeof value.value !== "number") errors.push({
				path: `${path}.value`,
				message: "Required field 'value' must be a number"
			});
			if (value.max !== void 0 && typeof value.max !== "number") errors.push({
				path: `${path}.max`,
				message: "Field 'max' must be a number if provided"
			});
			if (value.min !== void 0 && typeof value.min !== "number") errors.push({
				path: `${path}.min`,
				message: "Field 'min' must be a number if provided"
			});
			if (typeof value.min === "number" && typeof value.max === "number" && value.min >= value.max) errors.push({
				path,
				message: "Field 'min' must be less than 'max'"
			});
			if (value.custom_value !== void 0 && typeof value.custom_value !== "string") errors.push({
				path: `${path}.custom_value`,
				message: "Field 'custom_value' must be a string if provided"
			});
			break;
		case "code":
			if (typeof value.code !== "string") errors.push({
				path: `${path}.code`,
				message: "Required field 'code' must be a string"
			});
			if (value.language !== void 0 && (typeof value.language !== "string" || !CODE_LANGUAGES.has(value.language))) errors.push({
				path: `${path}.language`,
				message: `Field 'language' must be one of: ${[...CODE_LANGUAGES].join(", ")}`
			});
			break;
		case "banner":
			if (value.title !== void 0 && typeof value.title !== "string") errors.push({
				path: `${path}.title`,
				message: "Field 'title' must be a string if provided"
			});
			if (value.description !== void 0 && typeof value.description !== "string") errors.push({
				path: `${path}.description`,
				message: "Field 'description' must be a string if provided"
			});
			if (value.title === void 0 && value.description === void 0) errors.push({
				path,
				message: "Banner must have at least 'title' or 'description'"
			});
			if (value.variant !== void 0 && (typeof value.variant !== "string" || !BANNER_VARIANTS.has(value.variant))) errors.push({
				path: `${path}.variant`,
				message: `Field 'variant' must be one of: ${[...BANNER_VARIANTS].join(", ")}`
			});
			break;
		case "empty":
			if (typeof value.title !== "string") errors.push({
				path: `${path}.title`,
				message: "Required field 'title' must be a string"
			});
			if (value.description !== void 0 && typeof value.description !== "string") errors.push({
				path: `${path}.description`,
				message: "Field 'description' must be a string if provided"
			});
			if (value.command_line !== void 0 && typeof value.command_line !== "string") errors.push({
				path: `${path}.command_line`,
				message: "Field 'command_line' must be a string if provided"
			});
			if (value.size !== void 0 && (typeof value.size !== "string" || !EMPTY_SIZES.has(value.size))) errors.push({
				path: `${path}.size`,
				message: `Field 'size' must be one of: ${[...EMPTY_SIZES].join(", ")}`
			});
			if (value.actions !== void 0) if (!Array.isArray(value.actions)) errors.push({
				path: `${path}.actions`,
				message: "Field 'actions' must be an array if provided"
			});
			else for (let i = 0; i < value.actions.length; i++) validateElement(value.actions[i], `${path}.actions[${i}]`, errors, policy);
			break;
		case "accordion":
			if (typeof value.label !== "string") errors.push({
				path: `${path}.label`,
				message: "Required field 'label' must be a string"
			});
			if (!Array.isArray(value.blocks)) errors.push({
				path: `${path}.blocks`,
				message: "Required field 'blocks' must be an array"
			});
			else for (let i = 0; i < value.blocks.length; i++) validateBlock(value.blocks[i], `${path}.blocks[${i}]`, errors, policy);
			if (value.default_open !== void 0 && typeof value.default_open !== "boolean") errors.push({
				path: `${path}.default_open`,
				message: "Field 'default_open' must be a boolean if provided"
			});
			break;
		case "tab":
			if (!Array.isArray(value.panels)) errors.push({
				path: `${path}.panels`,
				message: "Required field 'panels' must be an array"
			});
			else if (value.panels.length === 0) errors.push({
				path: `${path}.panels`,
				message: "Field 'panels' must not be empty"
			});
			else for (let i = 0; i < value.panels.length; i++) {
				const panel = value.panels[i];
				if (!isRecord(panel)) {
					errors.push({
						path: `${path}.panels[${i}]`,
						message: "Tab panel must be an object"
					});
					continue;
				}
				if (typeof panel.label !== "string") errors.push({
					path: `${path}.panels[${i}].label`,
					message: "Required field 'label' must be a string"
				});
				if (!Array.isArray(panel.blocks)) errors.push({
					path: `${path}.panels[${i}].blocks`,
					message: "Required field 'blocks' must be an array"
				});
				else for (let j = 0; j < panel.blocks.length; j++) validateBlock(panel.blocks[j], `${path}.panels[${i}].blocks[${j}]`, errors, policy);
			}
			if (value.default_tab !== void 0) {
				if (typeof value.default_tab !== "number" || !Number.isInteger(value.default_tab)) errors.push({
					path: `${path}.default_tab`,
					message: "Field 'default_tab' must be an integer if provided"
				});
				else if (Array.isArray(value.panels) && (value.default_tab < 0 || value.default_tab >= value.panels.length)) errors.push({
					path: `${path}.default_tab`,
					message: "Field 'default_tab' must reference an existing panel"
				});
			}
	}
}
function validateBlocks(blocks, policy) {
	const errors = new ValidationErrors();
	if (!Array.isArray(blocks)) {
		errors.push({
			path: "blocks",
			message: "Blocks must be an array"
		});
		return {
			valid: false,
			errors
		};
	}
	for (let i = 0; i < blocks.length; i++) validateBlock(blocks[i], `blocks[${i}]`, errors, policy);
	return {
		valid: errors.length === 0,
		errors
	};
}
function validateBlockResponse(response, policy) {
	const boundErrors = validateResponseBounds(response);
	if (boundErrors.length > 0) return {
		valid: false,
		errors: boundErrors
	};
	if (!isRecord(response)) return {
		valid: false,
		errors: [{
			path: "response",
			message: "Response must be an object"
		}]
	};
	const result = validateBlocks(response.blocks, policy);
	const errors = new ValidationErrors();
	errors.push(...result.errors);
	const allowedKeys = /* @__PURE__ */ new Set([
		"blocks",
		"toast",
		"refresh",
		"navigate",
		"patch"
	]);
	for (const key of Object.keys(response)) if (!allowedKeys.has(key)) errors.push({
		path: `response.${key}`,
		message: `Unknown panel response field '${key}'`
	});
	if (response.toast !== void 0) validateToast(response.toast, "toast", errors);
	validateEditorTerminalEffects(response, policy, errors);
	return {
		valid: errors.length === 0,
		errors
	};
}
function validateContentEditorActionResponse(response, policy) {
	const boundErrors = validateResponseBounds(response);
	if (boundErrors.length > 0) return {
		valid: false,
		errors: boundErrors
	};
	if (!isRecord(response)) return {
		valid: false,
		errors: [{
			path: "response",
			message: "Response must be an object"
		}]
	};
	const errors = new ValidationErrors();
	const allowedKeys = /* @__PURE__ */ new Set([
		"toast",
		"refresh",
		"navigate",
		"patch"
	]);
	for (const key of Object.keys(response)) if (!allowedKeys.has(key)) errors.push({
		path: `response.${key}`,
		message: `Unknown action response field '${key}'`
	});
	if (response.toast !== void 0) validateToast(response.toast, "toast", errors);
	if (response.refresh !== void 0 && response.refresh !== true) errors.push({
		path: "refresh",
		message: "Refresh must be true if provided"
	});
	if (response.navigate !== void 0) validateLinkTarget(response.navigate, "navigate", errors, policy);
	validateEditorTerminalEffects(response, policy, errors);
	return {
		valid: errors.length === 0,
		errors
	};
}
function validateEditorDraftPatchEffect(effect) {
	const errors = new ValidationErrors();
	if (!isRecord(effect) || effect.type !== "editor-draft-patch") return {
		valid: false,
		errors: [{
			path: "patch",
			message: "Patch must be an editor-draft-patch object"
		}]
	};
	for (const key of Object.keys(effect)) if (key !== "type" && key !== "operations") errors.push({
		path: `patch.${key}`,
		message: `Unknown patch field '${key}'`
	});
	if (!Array.isArray(effect.operations) || effect.operations.length === 0) {
		errors.push({
			path: "patch.operations",
			message: "Patch operations must be a non-empty array"
		});
		return {
			valid: false,
			errors
		};
	}
	if (effect.operations.length > EDITOR_DRAFT_LIMITS.maxOperations) errors.push({
		path: "patch.operations",
		message: `Patch exceeds maximum operation count ${EDITOR_DRAFT_LIMITS.maxOperations}`
	});
	const seen = /* @__PURE__ */ new Set();
	for (const [index, operation] of effect.operations.entries()) {
		const path = `patch.operations[${index}]`;
		if (!isRecord(operation) || operation.op !== "set" && operation.op !== "clear") {
			errors.push({
				path,
				message: "Patch operation must use set or clear"
			});
			continue;
		}
		const allowed = operation.op === "set" ? /* @__PURE__ */ new Set([
			"op",
			"field",
			"value"
		]) : /* @__PURE__ */ new Set(["op", "field"]);
		for (const key of Object.keys(operation)) if (!allowed.has(key)) errors.push({
			path: `${path}.${key}`,
			message: `Unknown operation field '${key}'`
		});
		if (typeof operation.field !== "string" || !EDITOR_DRAFT_FIELD_PATTERN.test(operation.field)) errors.push({
			path: `${path}.field`,
			message: "Patch field must be a valid field slug"
		});
		else if (seen.has(operation.field)) errors.push({
			path: `${path}.field`,
			message: "Patch cannot target a field more than once"
		});
		else seen.add(operation.field);
		if (operation.op === "set" && !Object.hasOwn(operation, "value")) errors.push({
			path: `${path}.value`,
			message: "Set operation requires a value"
		});
	}
	let bytes = Number.POSITIVE_INFINITY;
	try {
		bytes = TEXT_ENCODER.encode(JSON.stringify(effect)).byteLength;
	} catch {
		errors.push({
			path: "patch",
			message: "Patch must be JSON serializable"
		});
	}
	if (bytes > EDITOR_DRAFT_LIMITS.maxPatchBytes) errors.push({
		path: "patch",
		message: `Patch exceeds maximum size ${EDITOR_DRAFT_LIMITS.maxPatchBytes} bytes`
	});
	return {
		valid: errors.length === 0,
		errors
	};
}
function validateEditorTerminalEffects(response, policy, errors) {
	if (response.refresh !== void 0 && response.refresh !== true) errors.push({
		path: "refresh",
		message: "Refresh must be true if provided"
	});
	if (response.navigate !== void 0) validateLinkTarget(response.navigate, "navigate", errors, policy);
	if (response.patch !== void 0) {
		const result = validateEditorDraftPatchEffect(response.patch);
		errors.push(...result.errors);
	}
	if ([
		response.refresh === true,
		response.navigate !== void 0,
		response.patch !== void 0
	].filter(Boolean).length > 1) errors.push({
		path: "response",
		message: "Editor response may contain only one terminal effect"
	});
}
function validateContentEditorPanelInteraction(interaction) {
	const boundErrors = validateResponseBounds(interaction);
	if (boundErrors.length > 0) return {
		valid: false,
		errors: boundErrors
	};
	if (!isRecord(interaction) || typeof interaction.type !== "string") return {
		valid: false,
		errors: [{
			path: "interaction",
			message: "Interaction must be an object with a type"
		}]
	};
	const errors = new ValidationErrors();
	const allowedKeys = interaction.type === "panel_load" ? /* @__PURE__ */ new Set(["type"]) : interaction.type === "block_action" ? /* @__PURE__ */ new Set([
		"type",
		"action_id",
		"block_id",
		"value",
		"draft"
	]) : interaction.type === "form_submit" ? /* @__PURE__ */ new Set([
		"type",
		"action_id",
		"block_id",
		"values",
		"draft"
	]) : null;
	if (!allowedKeys) {
		errors.push({
			path: "interaction.type",
			message: "Unknown editor panel interaction type"
		});
		return {
			valid: false,
			errors
		};
	}
	for (const key of Object.keys(interaction)) if (!allowedKeys.has(key)) errors.push({
		path: `interaction.${key}`,
		message: `Unknown interaction field '${key}'`
	});
	if (interaction.type !== "panel_load") {
		if (typeof interaction.action_id !== "string" || interaction.action_id.length === 0) errors.push({
			path: "interaction.action_id",
			message: "Action id must be a non-empty string"
		});
		if (interaction.block_id !== void 0 && typeof interaction.block_id !== "string") errors.push({
			path: "interaction.block_id",
			message: "Block id must be a string"
		});
	}
	if (interaction.type === "form_submit" && !isRecord(interaction.values)) errors.push({
		path: "interaction.values",
		message: "Form values must be an object"
	});
	if (interaction.type !== "panel_load" && interaction.draft !== void 0 && !isRecord(interaction.draft)) errors.push({
		path: "interaction.draft",
		message: "Draft snapshot must be an object"
	});
	return {
		valid: errors.length === 0,
		errors
	};
}
export { validateContentEditorActionResponse as a, validateBlockResponse as i, isEditorDraftPatchEffect as n, validateContentEditorPanelInteraction as o, normalizePluginPagePath as r, validateEditorDraftPatchEffect as s, findDarkVariantErrors as t };
