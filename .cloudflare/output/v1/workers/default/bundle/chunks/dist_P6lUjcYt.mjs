globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as isDid } from "./did_Dp2rHjBZ.mjs";
var DEFAULT_CONFIG = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
/**
* Returns the global configuration.
*
* @param config The config to merge.
*
* @returns The configuration.
*/
/* @__NO_SIDE_EFFECTS__ */
function getGlobalConfig(config$1) {
	if (!config$1 && true) return DEFAULT_CONFIG;
	return {
		lang: config$1?.lang ?? void 0,
		message: config$1?.message,
		abortEarly: config$1?.abortEarly ?? void 0,
		abortPipeEarly: config$1?.abortPipeEarly ?? void 0
	};
}
/**
* Stringifies an unknown input to a literal or type string.
*
* @param input The unknown input.
*
* @returns A literal or type string.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _stringify(input) {
	const type = typeof input;
	if (type === "string") return `"${input}"`;
	if (type === "number" || type === "bigint" || type === "boolean") return `${input}`;
	if (type === "object" || type === "function") return (input && Object.getPrototypeOf(input)?.constructor?.name) ?? "null";
	return type;
}
/**
* Adds an issue to the dataset.
*
* @param context The issue context.
* @param label The issue label.
* @param dataset The input dataset.
* @param config The configuration.
* @param other The optional props.
*
* @internal
*/
function _addIssue(context, label, dataset, config$1, other) {
	const input = other && "input" in other ? other.input : dataset.value;
	const expected = other?.expected ?? context.expects ?? null;
	const received = other?.received ?? /* @__PURE__ */ _stringify(input);
	const issue = {
		kind: context.kind,
		type: context.type,
		input,
		expected,
		received,
		message: `Invalid ${label}: ${expected ? `Expected ${expected} but r` : "R"}eceived ${received}`,
		requirement: context.requirement,
		path: other?.path,
		issues: other?.issues,
		lang: config$1.lang,
		abortEarly: config$1.abortEarly,
		abortPipeEarly: config$1.abortPipeEarly
	};
	const isSchema = context.kind === "schema";
	const message$1 = other?.message ?? context.message ?? (context.reference, issue.lang, void 0) ?? (isSchema ? (issue.lang, void 0) : null) ?? config$1.message ?? (issue.lang, void 0);
	if (message$1 !== void 0) issue.message = typeof message$1 === "function" ? message$1(issue) : message$1;
	if (isSchema) dataset.typed = false;
	if (dataset.issues) dataset.issues.push(issue);
	else dataset.issues = [issue];
}
/**
* Compares two values using the SameValueZero algorithm, which treats `NaN`
* as equal to itself unlike `===`.
*
* @param value1 The first value.
* @param value2 The second value.
*
* @returns Whether the values are equal.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _isSameValueZero(value1, value2) {
	return value1 === value2 || Number.isNaN(value1) && Number.isNaN(value2);
}
/**
* Disallows inherited object properties and prevents object prototype
* pollution by disallowing certain keys.
*
* @param object The object to check.
* @param key The key to check.
*
* @returns Whether the key is allowed.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _isValidObjectKey(object$1, key) {
	return Object.prototype.hasOwnProperty.call(object$1, key) && key !== "__proto__" && key !== "prototype" && key !== "constructor";
}
/**
* Joins multiple `expects` values with the given separator.
*
* @param values The `expects` values.
* @param separator The separator.
*
* @returns The joined `expects` property.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _joinExpects(values$1, separator) {
	const list = [...new Set(values$1)];
	if (list.length > 1) return `(${list.join(` ${separator} `)})`;
	return list[0] ?? "never";
}
/**
* Eagerly creates and attaches the Standard Schema properties of a schema.
*
* Hint: The contextual `this` type includes the standard properties that are
* attached before the schema is returned.
*
* @param schema The schema to attach standard properties to.
*
* @returns The schema with standard properties attached.
*
* @internal
*/
function _standardSchema(schema) {
	schema["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (value$1) => schema["~run"]({ value: value$1 }, /* @__PURE__ */ getGlobalConfig())
	};
	return schema;
}
/**
* A Valibot error with useful information.
*/
var ValiError = class extends Error {
	/**
	* Creates a Valibot error with useful information.
	*
	* @param issues The error issues.
	*/
	constructor(issues) {
		super(issues[0].message);
		this.name = "ValiError";
		this.issues = issues;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function check(requirement, message$1) {
	return {
		kind: "validation",
		type: "check",
		reference: check,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value)) _addIssue(this, "input", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function regex(requirement, message$1) {
	return {
		kind: "validation",
		type: "regex",
		reference: regex,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value)) _addIssue(this, "format", dataset, config$1);
			return dataset;
		}
	};
}
/**
* Creates a custom transformation action.
*
* @param operation The transformation operation.
*
* @returns A transform action.
*/
/* @__NO_SIDE_EFFECTS__ */
function transform(operation) {
	return {
		kind: "transformation",
		type: "transform",
		reference: transform,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = this.operation(dataset.value);
			return dataset;
		}
	};
}
/**
* Returns the fallback value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The output dataset if available.
* @param config The config if available.
*
* @returns The fallback value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getFallback(schema, dataset, config$1) {
	return typeof schema.fallback === "function" ? schema.fallback(dataset, config$1) : schema.fallback;
}
/**
* Forwards the issues of the passed validation action.
*
* @param action The validation action.
* @param path The path to forward the issues to.
*
* @returns The modified action.
*/
/* @__NO_SIDE_EFFECTS__ */
function forward(action, path) {
	return {
		...action,
		"~run"(dataset, config$1) {
			const prevIssues = dataset.issues && [...dataset.issues];
			dataset = action["~run"](dataset, config$1);
			if (dataset.issues) {
				for (const issue of dataset.issues) if (!prevIssues?.includes(issue)) {
					let pathInput = dataset.value;
					for (const key of path) {
						const pathValue = pathInput[key];
						const pathItem = {
							type: "unknown",
							origin: "value",
							input: pathInput,
							key,
							value: pathValue
						};
						if (issue.path) issue.path.push(pathItem);
						else issue.path = [pathItem];
						if (!pathValue) break;
						pathInput = pathValue;
					}
				}
			}
			return dataset;
		}
	};
}
/**
* Returns the default value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The input dataset if available.
* @param config The config if available.
*
* @returns The default value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getDefault(schema, dataset, config$1) {
	return typeof schema.default === "function" ? schema.default(dataset, config$1) : schema.default;
}
/* @__NO_SIDE_EFFECTS__ */
function array(item, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "array",
		reference: array,
		expects: "Array",
		async: false,
		item,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < input.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.item["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function boolean(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "boolean",
		reference: boolean,
		expects: "boolean",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "boolean") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function custom(check$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "custom",
		reference: custom,
		expects: "unknown",
		async: false,
		check: check$1,
		message: message$1,
		"~run"(dataset, config$1) {
			if (this.check(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function literal(literal_, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "literal",
		reference: literal,
		expects: /* @__PURE__ */ _stringify(literal_),
		async: false,
		literal: literal_,
		message: message$1,
		"~run"(dataset, config$1) {
			if (/* @__PURE__ */ _isSameValueZero(dataset.value, this.literal)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function looseObject(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "loose_object",
		reference: looseObject,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					const isKeyPresent = key in input;
					if (isKeyPresent || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
						const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key]
							}]
						});
						if (config$1.abortEarly) break;
					}
				}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input) if (/* @__PURE__ */ _isValidObjectKey(input, key) && !Object.prototype.hasOwnProperty.call(this.entries, key)) dataset.value[key] = input[key];
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function number(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "number",
		reference: number,
		expects: "number",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "number" && !isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function optional(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "optional",
		reference: optional,
		expects: `(${wrapped.expects} | undefined)`,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0) dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function record$1(key, value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "record",
		reference: record$1,
		expects: "Object",
		async: false,
		key,
		value: value$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const entryKey in input) if (/* @__PURE__ */ _isValidObjectKey(input, entryKey)) {
					const entryValue = input[entryKey];
					const keyDataset = this.key["~run"]({ value: entryKey }, config$1);
					if (keyDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "key",
							input,
							key: entryKey,
							value: entryValue
						};
						for (const issue of keyDataset.issues) {
							issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					const valueDataset = this.value["~run"]({ value: entryValue }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key: entryKey,
							value: entryValue
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function string(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "string",
		reference: string,
		expects: "string",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "string") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tuple(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "tuple",
		reference: tuple,
		expects: "Array",
		async: false,
		items,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < this.items.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	});
}
/**
* Returns the sub issues of the provided datasets for the union issue.
*
* @param datasets The datasets.
*
* @returns The sub issues.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _subIssues(datasets) {
	let issues;
	if (datasets) for (const dataset of datasets) if (issues) for (const issue of dataset.issues) issues.push(issue);
	else issues = dataset.issues;
	return issues;
}
/* @__NO_SIDE_EFFECTS__ */
function union(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "union",
		reference: union,
		expects: /* @__PURE__ */ _joinExpects(options.map((option) => option.expects), "|"),
		async: false,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			let validDataset;
			let typedDatasets;
			let untypedDatasets;
			for (const schema of this.options) {
				const optionDataset = schema["~run"]({ value: dataset.value }, config$1);
				if (optionDataset.typed) if (optionDataset.issues) if (typedDatasets) typedDatasets.push(optionDataset);
				else typedDatasets = [optionDataset];
				else {
					validDataset = optionDataset;
					break;
				}
				else if (untypedDatasets) untypedDatasets.push(optionDataset);
				else untypedDatasets = [optionDataset];
			}
			if (validDataset) return validDataset;
			if (typedDatasets) {
				if (typedDatasets.length === 1) return typedDatasets[0];
				_addIssue(this, "type", dataset, config$1, { issues: /* @__PURE__ */ _subIssues(typedDatasets) });
				dataset.typed = true;
			} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
			else _addIssue(this, "type", dataset, config$1, { issues: /* @__PURE__ */ _subIssues(untypedDatasets) });
			return dataset;
		}
	});
}
/**
* Creates a unknown schema.
*
* @returns A unknown schema.
*/
/* @__NO_SIDE_EFFECTS__ */
function unknown() {
	return _standardSchema({
		kind: "schema",
		type: "unknown",
		reference: unknown,
		expects: "unknown",
		async: false,
		"~run"(dataset) {
			dataset.typed = true;
			return dataset;
		}
	});
}
/**
* Parses an unknown input based on a schema.
*
* @param schema The schema to be used.
* @param input The input to be parsed.
* @param config The parse configuration.
*
* @returns The parsed input.
*/
function parse(schema, input, config$1) {
	const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	if (dataset.issues) throw new ValiError(dataset.issues);
	return dataset.value;
}
/* @__NO_SIDE_EFFECTS__ */
function pipe$2(...pipe$1) {
	return _standardSchema({
		...pipe$1[0],
		pipe: pipe$1,
		"~run"(dataset, config$1) {
			for (const item of pipe$1) if (item.kind !== "metadata") {
				if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
					dataset.typed = false;
					break;
				}
				if (!dataset.issues || !config$1.abortEarly && !config$1.abortPipeEarly) dataset = item["~run"](dataset, config$1);
			}
			return dataset;
		}
	});
}
// node_modules/@atcute/identity/dist/typedefs.js
var FRAGMENT_RE = /^#[^#]+$/;
var MULTIBASE_RE = /^z[a-km-zA-HJ-NP-Z1-9]+$/;
var rfc3968UriSchema = /* @__PURE__ */ pipe$2(/* @__PURE__ */ string(), /* @__PURE__ */ check((input) => URL.canParse(input), `must be a url`));
var didRelativeUri = /* @__PURE__ */ pipe$2(/* @__PURE__ */ string(), /* @__PURE__ */ check((input) => FRAGMENT_RE.test(input) || URL.canParse(input), `must be a did relative uri`));
var multibaseString = /* @__PURE__ */ pipe$2(/* @__PURE__ */ string(), /* @__PURE__ */ regex(MULTIBASE_RE, `must be a base58 multibase`));
var didString = /* @__PURE__ */ custom(isDid, `must be a did`);
var verificationMethod = /* @__PURE__ */ pipe$2(/* @__PURE__ */ looseObject({
	id: didRelativeUri,
	type: /* @__PURE__ */ string(),
	controller: didString,
	publicKeyMultibase: /* @__PURE__ */ optional(multibaseString),
	publicKeyJwk: /* @__PURE__ */ optional(/* @__PURE__ */ record$1(/* @__PURE__ */ string(), /* @__PURE__ */ unknown()))
}), /* @__PURE__ */ forward(/* @__PURE__ */ check((input) => {
	switch (input.type) {
		case "Multikey":
		case "EcdsaSecp256k1VerificationKey2019":
		case "EcdsaSecp256r1VerificationKey2019": return input.publicKeyMultibase !== void 0;
	}
	return true;
}, `missing public key multibase`), ["publicKeyMultibase"]));
var service = /* @__PURE__ */ looseObject({
	id: didRelativeUri,
	type: /* @__PURE__ */ union([/* @__PURE__ */ string(), /* @__PURE__ */ array(/* @__PURE__ */ string())]),
	serviceEndpoint: /* @__PURE__ */ union([
		rfc3968UriSchema,
		/* @__PURE__ */ record$1(/* @__PURE__ */ string(), rfc3968UriSchema),
		/* @__PURE__ */ array(/* @__PURE__ */ union([rfc3968UriSchema, /* @__PURE__ */ record$1(/* @__PURE__ */ string(), rfc3968UriSchema)]))
	])
});
var hasDuplicates = (arr, key = (x) => x) => {
	const seen = /* @__PURE__ */ new Set();
	for (const item of arr) {
		const k = key(item);
		if (seen.has(k)) return true;
		seen.add(k);
	}
	return false;
};
var didDocument = /* @__PURE__ */ pipe$2(/* @__PURE__ */ looseObject({
	"@context": /* @__PURE__ */ optional(/* @__PURE__ */ array(rfc3968UriSchema)),
	id: didString,
	alsoKnownAs: /* @__PURE__ */ optional(/* @__PURE__ */ pipe$2(/* @__PURE__ */ array(rfc3968UriSchema), /* @__PURE__ */ check((input) => !hasDuplicates(input), `duplicate aka entries`))),
	verificationMethod: /* @__PURE__ */ optional(/* @__PURE__ */ pipe$2(/* @__PURE__ */ array(verificationMethod), /* @__PURE__ */ check((input) => !hasDuplicates(input, (m) => m.id), `duplicate verification method ids`))),
	service: /* @__PURE__ */ optional(/* @__PURE__ */ array(service)),
	controller: /* @__PURE__ */ optional(/* @__PURE__ */ union([didString, /* @__PURE__ */ array(didString)])),
	authentication: /* @__PURE__ */ optional(/* @__PURE__ */ array(/* @__PURE__ */ union([didRelativeUri, verificationMethod])))
}), /* @__PURE__ */ check((input) => {
	const services = input.service;
	if (!services?.length) return true;
	const did = input.id;
	return !hasDuplicates(services.map((s) => s.id[0] === "#" ? did + s.id : s.id));
}, `duplicate service ids`));
// node_modules/@atcute/identity/dist/methods/plc.js
var PLC_DID_RE = /^did:plc:([a-z2-7]{24})$/;
/** checks if input is a did:plc identifier */
var isPlcDid = (input) => {
	return typeof input === "string" && input.length === 32 && PLC_DID_RE.test(input);
};
// node_modules/@atcute/identity/dist/methods/web.js
var ATPROTO_WEB_DID_RE = /^did:web:([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*(?:\.[a-zA-Z]{2,})|localhost(?:%3[aA]\d+)?)$/;
/** checks if input is a did:web identifier that is supported by atproto */
var isAtprotoWebDid = (input) => {
	return typeof input === "string" && input.length >= 12 && ATPROTO_WEB_DID_RE.test(input);
};
// node_modules/@atcute/identity/dist/did.js
/** checks if it's a DID identifier that is supported by atproto */
var isAtprotoDid = (input) => {
	return isPlcDid(input) || isAtprotoWebDid(input);
};
/** returns the DID's method */
var extractDidMethod = (did) => {
	const isep = did.indexOf(":", 4);
	return did.slice(4, isep);
};
// node_modules/@atcute/identity-resolver/dist/errors.js
var DidDocumentResolutionError = class extends Error {
	name = "DidResolutionError";
};
var UnsupportedDidMethodError = class extends DidDocumentResolutionError {
	name = "UnsupportedDidMethodError";
	did;
	constructor(did) {
		super(`unsupported did method; did=${did}`);
		this.did = did;
	}
};
var ImproperDidError = class extends DidDocumentResolutionError {
	name = "ImproperDidError";
	did;
	constructor(did) {
		super(`improper did; did=${did}`);
		this.did = did;
	}
};
var DocumentNotFoundError = class extends DidDocumentResolutionError {
	name = "DocumentNotFoundError";
	did;
	constructor(did) {
		super(`did document not found; did=${did}`);
		this.did = did;
	}
};
var FailedDocumentResolutionError = class extends DidDocumentResolutionError {
	name = "FailedDocumentResolutionError";
	did;
	constructor(did, options) {
		super(`failed to resolve did document; did=${did}`, options);
		this.did = did;
	}
};
var HandleResolutionError = class extends Error {
	name = "HandleResolutionError";
};
var DidNotFoundError = class extends HandleResolutionError {
	name = "DidNotFoundError";
	handle;
	constructor(handle) {
		super(`handle returned no did; handle=${handle}`);
		this.handle = handle;
	}
};
var FailedHandleResolutionError = class extends HandleResolutionError {
	name = "FailedHandleResolutionError";
	handle;
	constructor(handle, options) {
		super(`failed to resolve handle; handle=${handle}`, options);
		this.handle = handle;
	}
};
var InvalidResolvedHandleError = class extends HandleResolutionError {
	name = "InvalidResolvedHandleError";
	handle;
	did;
	constructor(handle, did) {
		super(`handle returned invalid did; handle=${handle}; did=${did}`);
		this.handle = handle;
		this.did = did;
	}
};
var AmbiguousHandleError = class extends HandleResolutionError {
	name = "AmbiguousHandleError";
	constructor(handle) {
		super(`handle returned multiple did values; handle=${handle}`);
	}
};
// node_modules/@atcute/util-fetch/dist/pipeline.js
function pipe(...pipeline) {
	return pipeline.reduce(pipeTwo);
}
var pipeTwo = (first, second) => {
	return (input) => first(input).then(second);
};
// node_modules/@atcute/util-fetch/dist/errors.js
var FetchResponseError = class extends Error {
	name = "FetchResponseError";
};
var FailedResponseError = class extends FetchResponseError {
	name = "FailedResponseError";
	response;
	constructor(response) {
		super(`got http ${response.status}`);
		this.response = response;
	}
	get status() {
		return this.response.status;
	}
};
var ImproperContentTypeError = class extends FetchResponseError {
	name = "ImproperContentTypeError";
	contentType;
	constructor(contentType, reason) {
		super(reason);
		this.contentType = contentType;
	}
};
var ImproperContentLengthError = class extends FetchResponseError {
	name = "ImproperContentLengthError";
	expectedSize;
	actualSize;
	constructor(expectedSize, actualSize, reason) {
		super(reason);
		this.expectedSize = expectedSize;
		this.actualSize = actualSize;
	}
};
var ImproperResponseError = class extends FetchResponseError {
	name = "ImproperResponseError";
};
// node_modules/@atcute/util-fetch/dist/streams/size-limit.js
var SizeLimitStream = class extends TransformStream {
	constructor(maxSize) {
		let bytesRead = 0;
		super({ transform(chunk, controller) {
			bytesRead += chunk.length;
			if (bytesRead > maxSize) {
				controller.error(new ImproperContentLengthError(maxSize, bytesRead, `response content-length too large`));
				return;
			}
			controller.enqueue(chunk);
		} });
	}
};
// node_modules/@atcute/util-fetch/dist/transformers.js
var isResponseOk = async (response) => {
	if (response.ok) return response;
	throw new FailedResponseError(response);
};
var readResponseAsText = (maxSize) => async (response) => {
	return {
		response,
		text: await readResponse(response, maxSize)
	};
};
var parseResponseAsJson = (typeRegex, maxSize) => async (response) => {
	await assertContentType(response, typeRegex);
	const text = await readResponse(response, maxSize);
	try {
		return {
			response,
			json: JSON.parse(text)
		};
	} catch (error) {
		throw new ImproperResponseError(`unexpected json data`, { cause: error });
	}
};
var validateJsonWith = (schema) => async (parsed) => {
	const json = parse(schema, parsed.json);
	return {
		response: parsed.response,
		json
	};
};
var assertContentType = async (response, typeRegex) => {
	const type = response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
	if (type === void 0) {
		if (response.body) await response.body.cancel();
		throw new ImproperContentTypeError(null, `missing response content-type`);
	}
	if (!typeRegex.test(type)) {
		if (response.body) await response.body.cancel();
		throw new ImproperContentTypeError(type, `unexpected response content-type`);
	}
};
var assertContentLength = (response, maxSize) => {
	const rawSize = response.headers.get("content-length");
	if (rawSize !== null) {
		const size = Number(rawSize);
		if (!/^\d+$/.test(rawSize) || !Number.isSafeInteger(size)) {
			response.body?.cancel();
			throw new ImproperContentLengthError(maxSize, null, `invalid response content-length`);
		}
		if (size > maxSize) {
			response.body?.cancel();
			throw new ImproperContentLengthError(maxSize, size, `response content-length too large`);
		}
	}
};
var readResponse = async (response, maxSize) => {
	assertContentLength(response, maxSize);
	if (response.body === null) return "";
	const stream = response.body.pipeThrough(new SizeLimitStream(maxSize)).pipeThrough(new TextDecoderStream());
	let text = "";
	for await (const chunk of createStreamIterator(stream)) text += chunk;
	return text;
};
var createStreamIterator = Symbol.asyncIterator in ReadableStream.prototype ? (stream) => stream[Symbol.asyncIterator]() : (stream) => {
	const reader = stream.getReader();
	return {
		[Symbol.asyncIterator]() {
			return this;
		},
		next() {
			return reader.read();
		},
		async return() {
			await reader.cancel();
			return {
				done: true,
				value: void 0
			};
		},
		async throw(error) {
			await reader.cancel(error);
			return {
				done: true,
				value: void 0
			};
		}
	};
};
// node_modules/@atcute/util-fetch/dist/doh-json.js
var uint32 = /* @__PURE__ */ pipe$2(/* @__PURE__ */ number(), /* @__PURE__ */ check((input) => Number.isInteger(input) && input >= 0 && input <= 2 ** 32 - 1));
var question = /* @__PURE__ */ looseObject({
	name: /* @__PURE__ */ string(),
	type: /* @__PURE__ */ literal(16)
});
var isAsciiDigit = (code) => {
	return code >= 48 && code <= 57;
};
var isAsciiWhitespace = (code) => {
	return code === 32 || code === 9 || code === 10 || code === 13;
};
var unquoteTxtData = (input) => {
	const len = input.length;
	if (len === 0 || input.charCodeAt(0) !== 34) return input;
	let out = "";
	let idx = 0;
	while (idx < len) {
		if (input.charCodeAt(idx) !== 34) return input;
		idx++;
		let start = idx;
		let closed = false;
		while (idx < len) {
			const code = input.charCodeAt(idx);
			if (code === 34) {
				out += input.slice(start, idx);
				idx++;
				closed = true;
				break;
			}
			if (code !== 92) {
				idx++;
				continue;
			}
			out += input.slice(start, idx);
			idx++;
			if (idx >= len) return input;
			if (idx + 2 < len && isAsciiDigit(input.charCodeAt(idx)) && isAsciiDigit(input.charCodeAt(idx + 1)) && isAsciiDigit(input.charCodeAt(idx + 2))) {
				const value = (input.charCodeAt(idx) - 48) * 100 + (input.charCodeAt(idx + 1) - 48) * 10 + (input.charCodeAt(idx + 2) - 48);
				if (value > 255) return input;
				out += String.fromCharCode(value);
				idx += 3;
			} else {
				out += input[idx];
				idx++;
			}
			start = idx;
		}
		if (!closed) return input;
		while (idx < len && isAsciiWhitespace(input.charCodeAt(idx))) idx++;
	}
	return out;
};
var record = /* @__PURE__ */ looseObject({
	name: /* @__PURE__ */ string(),
	type: uint32,
	TTL: uint32,
	data: /* @__PURE__ */ string()
});
/** DoH JSON response schema for TXT record queries */
var dohJsonTxtResult = /* @__PURE__ */ looseObject({
	/** DNS response code */
	Status: uint32,
	/** whether response is truncated */
	TC: /* @__PURE__ */ boolean(),
	/** whether recursive desired bit is set, always true for Google and Cloudflare DoH */
	RD: /* @__PURE__ */ boolean(),
	/** whether recursive available bit is set, always true for Google and Cloudflare DoH */
	RA: /* @__PURE__ */ boolean(),
	/** whether response data was validated with DNSSEC */
	AD: /* @__PURE__ */ boolean(),
	/** whether client asked to disable DNSSEC validation */
	CD: /* @__PURE__ */ boolean(),
	/** requested records */
	Question: /* @__PURE__ */ tuple([question]),
	/** answers */
	Answer: /* @__PURE__ */ optional(/* @__PURE__ */ pipe$2(/* @__PURE__ */ array(record), /* @__PURE__ */ transform((answers) => {
		const result = [];
		for (let idx = 0, len = answers.length; idx < len; idx++) {
			const entry = answers[idx];
			if (entry.type === 16) result.push({
				...entry,
				data: unquoteTxtData(entry.data)
			});
		}
		return result;
	})), () => []),
	/** authority */
	Authority: /* @__PURE__ */ optional(/* @__PURE__ */ array(record)),
	/** comment from the DNS server */
	Comment: /* @__PURE__ */ optional(/* @__PURE__ */ union([/* @__PURE__ */ string(), /* @__PURE__ */ array(/* @__PURE__ */ string())]))
});
/** fetch handler pipeline for DoH JSON TXT record responses */
var fetchDohJsonTxt = pipe(isResponseOk, parseResponseAsJson(/^application\/(dns-)?json$/, 16384), validateJsonWith(dohJsonTxtResult));
// node_modules/@atcute/identity-resolver/dist/did/utils.js
var fetchDocHandler = pipe(isResponseOk, parseResponseAsJson(/^application\/(?:did\+json|did\+ld\+json|json)$/, 20480), validateJsonWith(didDocument));
// node_modules/@atcute/identity-resolver/dist/did/methods/plc.js
var PlcDidDocumentResolver = class {
	apiUrl;
	#fetch;
	constructor({ apiUrl = "https://plc.directory", fetch: fetchThis = fetch } = {}) {
		this.apiUrl = apiUrl;
		this.#fetch = fetchThis;
	}
	async resolve(did, options) {
		if (!did.startsWith("did:plc:")) throw new UnsupportedDidMethodError(did);
		let json;
		try {
			const url = new URL(`/${encodeURIComponent(did)}`, this.apiUrl);
			const response = await (0, this.#fetch)(url, {
				signal: options?.signal,
				cache: options?.noCache ? "no-cache" : void 0,
				redirect: "manual",
				headers: { accept: "application/did+ld+json,application/did+json,application/json" }
			});
			if (response.status >= 300 && response.status < 400) throw new TypeError(`unexpected redirect`);
			json = (await fetchDocHandler(response)).json;
		} catch (cause) {
			if (cause instanceof FailedResponseError && cause.status === 404) throw new DocumentNotFoundError(did);
			throw new FailedDocumentResolutionError(did, { cause });
		}
		return json;
	}
};
// node_modules/@atcute/identity-resolver/dist/did/methods/web.js
var AtprotoWebDidDocumentResolver = class {
	#fetch;
	constructor({ fetch: fetchThis = fetch } = {}) {
		this.#fetch = fetchThis;
	}
	async resolve(did, options) {
		if (!did.startsWith("did:web:")) throw new UnsupportedDidMethodError(did);
		const [host, ...paths] = did.slice(8).split(":").map(decodeURIComponent);
		const url = new URL(`https://${host}/.well-known/did.json`);
		if (paths.length > 0) throw new ImproperDidError(did);
		let json;
		try {
			const response = await (0, this.#fetch)(url, {
				signal: options?.signal,
				cache: options?.noCache ? "no-cache" : void 0,
				redirect: "manual",
				headers: { accept: "application/did+ld+json,application/did+json,application/json" }
			});
			if (response.status >= 300 && response.status < 400) throw new TypeError(`unexpected redirect`);
			json = (await fetchDocHandler(response)).json;
		} catch (cause) {
			if (cause instanceof FailedResponseError && cause.status === 404) throw new DocumentNotFoundError(did);
			throw new FailedDocumentResolutionError(did, { cause });
		}
		return json;
	}
};
// node_modules/@atcute/identity-resolver/dist/handle/methods/doh-json.js
var SUBDOMAIN = "_atproto";
var PREFIX = "did=";
var DohJsonHandleResolver = class {
	dohUrl;
	#fetch;
	constructor({ dohUrl, fetch: fetchThis = fetch }) {
		this.dohUrl = dohUrl;
		this.#fetch = fetchThis;
	}
	async resolve(handle, options) {
		let json;
		try {
			const url = new URL(this.dohUrl);
			url.searchParams.set("name", `${SUBDOMAIN}.${handle}`);
			url.searchParams.set("type", "TXT");
			json = (await fetchDohJsonTxt(await (0, this.#fetch)(url, {
				signal: options?.signal,
				cache: options?.noCache ? "no-cache" : void 0,
				headers: { accept: "application/dns-json" }
			}))).json;
		} catch (cause) {
			throw new FailedHandleResolutionError(handle, { cause });
		}
		const status = json.Status;
		const answers = json.Answer;
		if (status !== 0) {
			if (status === 3) throw new DidNotFoundError(handle);
			throw new FailedHandleResolutionError(handle, { cause: /* @__PURE__ */ new TypeError(`dns returned ${status}`) });
		}
		for (let i = 0, il = answers.length; i < il; i++) {
			const data = answers[i].data;
			if (!data.startsWith(PREFIX)) continue;
			for (let j = i + 1; j < il; j++) if (answers[j].data.startsWith(PREFIX)) throw new AmbiguousHandleError(handle);
			const did = data.slice(4);
			if (!isAtprotoDid(did)) throw new InvalidResolvedHandleError(handle, did);
			return did;
		}
		throw new DidNotFoundError(handle);
	}
};
// node_modules/@atcute/identity-resolver/dist/handle/methods/well-known.js
var fetchWellKnownHandler = pipe(isResponseOk, readResponseAsText(2064));
var WellKnownHandleResolver = class {
	#fetch;
	constructor({ fetch: fetchThis = fetch } = {}) {
		this.#fetch = fetchThis;
	}
	async resolve(handle, options) {
		let text;
		try {
			const url = new URL("/.well-known/atproto-did", `https://${handle}`);
			const response = await (0, this.#fetch)(url, {
				signal: options?.signal,
				cache: options?.noCache ? "no-cache" : void 0,
				redirect: "manual"
			});
			if (response.status >= 300 && response.status < 400) throw new TypeError(`unexpected redirect`);
			text = (await fetchWellKnownHandler(response)).text;
		} catch (cause) {
			if (cause instanceof FailedResponseError && cause.status === 404) throw new DidNotFoundError(handle);
			throw new FailedHandleResolutionError(handle, { cause });
		}
		const did = text.split("\n")[0].trim();
		if (!isAtprotoDid(did)) throw new InvalidResolvedHandleError(handle, did);
		return did;
	}
};
export { AmbiguousHandleError as a, DocumentNotFoundError as c, HandleResolutionError as d, ImproperDidError as f, extractDidMethod as h, PlcDidDocumentResolver as i, FailedDocumentResolutionError as l, UnsupportedDidMethodError as m, DohJsonHandleResolver as n, DidDocumentResolutionError as o, InvalidResolvedHandleError as p, AtprotoWebDidDocumentResolver as r, DidNotFoundError as s, WellKnownHandleResolver as t, FailedHandleResolutionError as u };
