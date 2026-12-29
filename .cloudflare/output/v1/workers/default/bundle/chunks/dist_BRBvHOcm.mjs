globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as DEFAULT_LOCALE } from "./config_BqPv5fCy.mjs";
// node_modules/@emdash-cms/admin/dist/loadServerMessages-CyCcB44f.js
var SERVER_LOCALE_LOADERS = /* @__PURE__ */ Object.assign({
	"./ar/server-messages.mjs": () => import("./server-messages-B5OU3uS7_DUP1xOAU.mjs"),
	"./bn/server-messages.mjs": () => import("./server-messages-B8FvwYno_B8kdHqTW.mjs"),
	"./ca/server-messages.mjs": () => import("./server-messages-DrFnkVeN_BGxjHi_X.mjs"),
	"./cs/server-messages.mjs": () => import("./server-messages-BDmEgP7W_C6EzUL4x.mjs"),
	"./da/server-messages.mjs": () => import("./server-messages-B2TPnT1E_CSElMf-F.mjs"),
	"./de/server-messages.mjs": () => import("./server-messages-BUhUpDMb_BGfTmOI8.mjs"),
	"./el/server-messages.mjs": () => import("./server-messages-DmUgAX2-_D291D4iV.mjs"),
	"./en/server-messages.mjs": () => import("./server-messages-C3qTBh7y_BJhNfRs5.mjs"),
	"./en-GB/server-messages.mjs": () => import("./server-messages-DLOLMpo2_D_sV0u3H.mjs"),
	"./es-419/server-messages.mjs": () => import("./server-messages-DJW5K1dW_D8lgnWGH.mjs"),
	"./es-ES/server-messages.mjs": () => import("./server-messages-BTfyllJf_11L1QC5U.mjs"),
	"./eu/server-messages.mjs": () => import("./server-messages-Op9lfijH_BCPt-4h0.mjs"),
	"./fa/server-messages.mjs": () => import("./server-messages-DzJYp6WY_CAroQxw5.mjs"),
	"./fi/server-messages.mjs": () => import("./server-messages-DuZkkidf_DG6ui6sv.mjs"),
	"./fr/server-messages.mjs": () => import("./server-messages-Brk8JxPh_fr52pnqR.mjs"),
	"./he/server-messages.mjs": () => import("./server-messages-pfI7Dwft_Ix-eXsL3.mjs"),
	"./hi/server-messages.mjs": () => import("./server-messages-b2dmSJxr_DK_qHpdY.mjs"),
	"./hr/server-messages.mjs": () => import("./server-messages-BG8-mCwh_B3OpKjJn.mjs"),
	"./hu/server-messages.mjs": () => import("./server-messages-CtDdOAZE_bitfjTAm.mjs"),
	"./id/server-messages.mjs": () => import("./server-messages-C1uZ_2ZR_BVoUOSpU.mjs"),
	"./it/server-messages.mjs": () => import("./server-messages-CTEqHrJm_B5c-eQkU.mjs"),
	"./ja/server-messages.mjs": () => import("./server-messages-DTh2NmYK_D_TrQmmQ.mjs"),
	"./ka/server-messages.mjs": () => import("./server-messages-XeR429Is_DIZcaOT0.mjs"),
	"./ko/server-messages.mjs": () => import("./server-messages-DLq0TSLZ_DsSyEYuM.mjs"),
	"./lt/server-messages.mjs": () => import("./server-messages-xsSpgESz_BuzCwbAm.mjs"),
	"./nb/server-messages.mjs": () => import("./server-messages-_90qAsuM_BhqIYco4.mjs"),
	"./nl/server-messages.mjs": () => import("./server-messages-C0CXc-Ba_DiGkEEHL.mjs"),
	"./pl/server-messages.mjs": () => import("./server-messages-8LaidlUN_DPuc1uHi.mjs"),
	"./pseudo/server-messages.mjs": () => import("./server-messages-8ye14G2x_BVhVP06k.mjs"),
	"./pt-BR/server-messages.mjs": () => import("./server-messages-CXIxzcNr_owW0DzbQ.mjs"),
	"./pt-PT/server-messages.mjs": () => import("./server-messages-Dk8cGIcb_DrjB6GPt.mjs"),
	"./ru/server-messages.mjs": () => import("./server-messages-8qik8pbn_DA4cmsqQ.mjs"),
	"./sr-Latn/server-messages.mjs": () => import("./server-messages-B_iLHaNW_C1dQ924-.mjs"),
	"./sv/server-messages.mjs": () => import("./server-messages-Ul2z3c0P_1XqkU4qF.mjs"),
	"./th/server-messages.mjs": () => import("./server-messages-C3R2nfPd_DvEiNyuH.mjs"),
	"./tr/server-messages.mjs": () => import("./server-messages-BH-fIEMK_2J6fzDia.mjs"),
	"./uk/server-messages.mjs": () => import("./server-messages-CtAbFm7c_CYzhKoAD.mjs"),
	"./vi/server-messages.mjs": () => import("./server-messages-CZ0nBwEp_CzoWUs_j.mjs"),
	"./zh-CN/server-messages.mjs": () => import("./server-messages-DEG3DU1c_BKbpWIPO.mjs"),
	"./zh-TW/server-messages.mjs": () => import("./server-messages-CnzfMHtN_XWe2p557.mjs")
});
async function loadServerMessages(locale) {
	const key = `./${locale}/server-messages.mjs`;
	const fallbackKey = `./${DEFAULT_LOCALE}/server-messages.mjs`;
	const loader = SERVER_LOCALE_LOADERS[key] ?? SERVER_LOCALE_LOADERS[fallbackKey];
	if (!loader) throw new Error(`No server locale catalog found for "${locale}" or "${DEFAULT_LOCALE}". Run \`pnpm locale:compile\` to generate catalogs.`);
	const { messages } = await loader();
	return messages;
}
// node_modules/@lingui/core/dist/index.mjs
var isString = (s) => typeof s === "string";
var isFunction = (f) => typeof f === "function";
var cache = /* @__PURE__ */ new Map();
var defaultLocale = "en";
function normalizeLocales(locales) {
	return [...Array.isArray(locales) ? locales : [locales], defaultLocale];
}
function date(locales, value, format) {
	const _locales = normalizeLocales(locales);
	if (!format) format = "default";
	let o;
	if (typeof format === "string") {
		o = {
			day: "numeric",
			month: "short",
			year: "numeric"
		};
		switch (format) {
			case "full": o.weekday = "long";
			case "long":
				o.month = "long";
				break;
			case "short": o.month = "numeric";
		}
	} else o = format;
	return getMemoized(() => cacheKey("date", _locales, format), () => new Intl.DateTimeFormat(_locales, o)).format(isString(value) ? new Date(value) : value);
}
function time(locales, value, format) {
	let o;
	if (!format) format = "default";
	if (typeof format === "string") {
		o = {
			second: "numeric",
			minute: "numeric",
			hour: "numeric"
		};
		switch (format) {
			case "full":
			case "long":
				o.timeZoneName = "short";
				break;
			case "short": delete o.second;
		}
	} else o = format;
	return date(locales, value, o);
}
function number(locales, value, format) {
	const _locales = normalizeLocales(locales);
	return getMemoized(() => cacheKey("number", _locales, format), () => new Intl.NumberFormat(_locales, format)).format(value);
}
function plural(locales, ordinal, value, { offset = 0, ...rules }) {
	const _locales = normalizeLocales(locales);
	const plurals = ordinal ? getMemoized(() => cacheKey("plural-ordinal", _locales), () => new Intl.PluralRules(_locales, { type: "ordinal" })) : getMemoized(() => cacheKey("plural-cardinal", _locales), () => new Intl.PluralRules(_locales, { type: "cardinal" }));
	return rules[value] ?? rules[plurals.select(value - offset)] ?? rules.other;
}
function getMemoized(getKey, construct) {
	const key = getKey();
	let formatter = cache.get(key);
	if (!formatter) {
		formatter = construct();
		cache.set(key, formatter);
	}
	return formatter;
}
function cacheKey(type, locales, options) {
	return `${type}-${locales.join("-")}-${JSON.stringify(options)}`;
}
var ESCAPE_SEQUENCE_REGEX = /\\u[a-fA-F0-9]{4}|\\x[a-fA-F0-9]{2}/;
var decodeEscapeSequences = (str) => {
	return str.replace(/\\u([a-fA-F0-9]{4})|\\x([a-fA-F0-9]{2})/g, (_, unicode, hex) => {
		if (unicode) return String.fromCharCode(parseInt(unicode, 16));
		else return String.fromCharCode(parseInt(hex, 16));
	});
};
var OCTOTHORPE_PH = "%__lingui_octothorpe__%";
var getDefaultFormats = (locale, passedLocales, formats = {}) => {
	const locales = passedLocales || locale;
	const style = (format) => {
		if (typeof format === "object") return format;
		return formats[format];
	};
	const replaceOctothorpe = (value, message) => {
		const numberFormat = Object.keys(formats).length ? style("number") : void 0;
		const valueStr = number(locales, value, numberFormat);
		return message.replace(new RegExp(OCTOTHORPE_PH, "g"), valueStr);
	};
	return {
		plural: (value, cases) => {
			const { offset = 0 } = cases;
			const message = plural(locales, false, value, cases);
			return replaceOctothorpe(value - offset, message);
		},
		selectordinal: (value, cases) => {
			const { offset = 0 } = cases;
			const message = plural(locales, true, value, cases);
			return replaceOctothorpe(value - offset, message);
		},
		select: selectFormatter,
		number: (value, format) => number(locales, value, style(format) || { style: format }),
		date: (value, format) => date(locales, value, style(format) || format),
		time: (value, format) => time(locales, value, style(format) || format)
	};
};
var selectFormatter = (value, rules) => rules[value] ?? rules.other;
function interpolate(translation, locale, locales) {
	return (values = {}, formats) => {
		const formatters = getDefaultFormats(locale, locales, formats);
		const formatMessage = (tokens, replaceOctothorpe = false) => {
			if (!Array.isArray(tokens)) return tokens;
			return tokens.reduce((message, token) => {
				if (token === "#" && replaceOctothorpe) return message + OCTOTHORPE_PH;
				if (isString(token)) return message + token;
				const [name, type, format] = token;
				let interpolatedFormat = {};
				if (type === "plural" || type === "selectordinal" || type === "select") Object.entries(format).forEach(([key, value2]) => {
					interpolatedFormat[key] = formatMessage(value2, type === "plural" || type === "selectordinal");
				});
				else interpolatedFormat = format;
				let value;
				if (type) value = (0, formatters[type])(values[name], interpolatedFormat);
				else value = values[name];
				if (value == null) return message;
				return message + value;
			}, "");
		};
		const result = formatMessage(translation);
		if (isString(result) && ESCAPE_SEQUENCE_REGEX.test(result)) return decodeEscapeSequences(result);
		if (isString(result)) return result;
		return result ? String(result) : "";
	};
}
var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __publicField$1 = (obj, key, value) => {
	__defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
	return value;
};
var EventEmitter = class {
	constructor() {
		__publicField$1(this, "_events", {});
	}
	on(event, listener) {
		var _a;
		(_a = this._events)[event] ?? (_a[event] = []);
		this._events[event].push(listener);
		return () => this.removeListener(event, listener);
	}
	removeListener(event, listener) {
		const maybeListeners = this._getListeners(event);
		if (!maybeListeners) return;
		const index = maybeListeners.indexOf(listener);
		if (~index) maybeListeners.splice(index, 1);
	}
	emit(event, ...args) {
		const maybeListeners = this._getListeners(event);
		if (!maybeListeners) return;
		maybeListeners.map((listener) => listener.apply(this, args));
	}
	_getListeners(event) {
		const maybeListeners = this._events[event];
		return Array.isArray(maybeListeners) ? maybeListeners : false;
	}
};
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __publicField = (obj, key, value) => {
	__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
	return value;
};
var I18n = class extends EventEmitter {
	constructor(params) {
		super();
		__publicField(this, "_locale", "");
		__publicField(this, "_locales");
		__publicField(this, "_localeData", {});
		__publicField(this, "_messages", {});
		__publicField(this, "_missing");
		__publicField(this, "_messageCompiler");
		/**
		* Alias for {@see I18n._}
		*/
		__publicField(this, "t", this._.bind(this));
		if (params.missing != null) this._missing = params.missing;
		if (params.messages != null) this.load(params.messages);
		if (params.localeData != null) this.loadLocaleData(params.localeData);
		if (typeof params.locale === "string" || params.locales) this.activate(params.locale ?? defaultLocale, params.locales);
	}
	get locale() {
		return this._locale;
	}
	get locales() {
		return this._locales;
	}
	get messages() {
		return this._messages[this._locale] ?? {};
	}
	/**
	* @deprecated this has no effect. Please remove this from the code. Deprecated in v4
	*/
	get localeData() {
		return this._localeData[this._locale] ?? {};
	}
	_loadLocaleData(locale, localeData) {
		const maybeLocaleData = this._localeData[locale];
		if (!maybeLocaleData) this._localeData[locale] = localeData;
		else Object.assign(maybeLocaleData, localeData);
	}
	/**
	* Registers a `MessageCompiler` to enable the use of uncompiled catalogs at runtime.
	*
	* In production builds, the `MessageCompiler` is typically excluded to reduce bundle size.
	* By default, message catalogs should be precompiled during the build process. However,
	* if you need to compile catalogs at runtime, you can use this method to set a message compiler.
	*
	* Example usage:
	*
	* ```ts
	* import { compileMessage } from "@lingui/message-utils/compileMessage";
	*
	* i18n.setMessagesCompiler(compileMessage);
	* ```
	*/
	setMessagesCompiler(compiler) {
		this._messageCompiler = compiler;
		return this;
	}
	/**
	* @deprecated Plurals automatically used from Intl.PluralRules you can safely remove this call. Deprecated in v4
	*/
	loadLocaleData(localeOrAllData, localeData) {
		if (typeof localeOrAllData === "string") this._loadLocaleData(localeOrAllData, localeData);
		else Object.keys(localeOrAllData).forEach((locale) => this._loadLocaleData(locale, localeOrAllData[locale]));
		this.emit("change");
	}
	_load(locale, messages) {
		const maybeMessages = this._messages[locale];
		if (!maybeMessages) this._messages[locale] = messages;
		else Object.assign(maybeMessages, messages);
	}
	load(localeOrMessages, messages) {
		if (typeof localeOrMessages == "string" && typeof messages === "object") this._load(localeOrMessages, messages);
		else Object.entries(localeOrMessages).forEach(([locale, messages2]) => this._load(locale, messages2));
		this.emit("change");
	}
	/**
	* @param options {@link LoadAndActivateOptions}
	*/
	loadAndActivate({ locale, locales, messages }) {
		this._locale = locale;
		this._locales = locales || void 0;
		this._messages[this._locale] = messages;
		this.emit("change");
	}
	activate(locale, locales) {
		this._locale = locale;
		this._locales = locales;
		this.emit("change");
	}
	_(id, values, options) {
		if (!this.locale) throw new Error("Lingui: Attempted to call a translation function without setting a locale.\nMake sure to call `i18n.activate(locale)` before using Lingui functions.\nThis issue may also occur due to a race condition in your initialization logic.");
		let message = options?.message;
		if (!id) id = "";
		if (!isString(id)) {
			values = id.values || values;
			message = id.message;
			id = id.id;
		}
		const messageForId = this.messages[id];
		const messageMissing = messageForId === void 0;
		const missing = this._missing;
		if (missing && messageMissing) return isFunction(missing) ? missing(this._locale, id) : missing;
		if (messageMissing) this.emit("missing", {
			id,
			locale: this._locale
		});
		let translation = messageForId || message || id;
		if (isString(translation)) {
			if (this._messageCompiler) translation = this._messageCompiler(translation);
			else console.warn(`Uncompiled message detected! Message:

> ${translation}

That means you use raw catalog or your catalog doesn't have a translation for the message and fallback was used.
ICU features such as interpolation and plurals will not work properly for that message. 

Please compile your catalog first. 
`);
		}
		if (isString(translation) && ESCAPE_SEQUENCE_REGEX.test(translation)) return decodeEscapeSequences(translation);
		if (isString(translation)) return translation;
		return interpolate(translation, this._locale, this._locales)(values, options?.formats);
	}
	date(value, format) {
		return date(this._locales || this._locale, value, format);
	}
	number(value, format) {
		return number(this._locales || this._locale, value, format);
	}
};
function setupI18n(params = {}) {
	return new I18n(params);
}
setupI18n();
export { loadServerMessages as n, setupI18n as t };
