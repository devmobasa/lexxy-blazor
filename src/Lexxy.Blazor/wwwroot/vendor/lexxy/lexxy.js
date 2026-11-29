/*! Lexxy v1.0.0 (ea8ab639e1a5032296089d08e2fe9fb2971c17ea), Lexical v0.50.0, patched and bundled for Lexxy.Blazor. MIT; see THIRD-PARTY-NOTICES.md. */
// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, u = /* @__PURE__ */ ((n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)))((/* @__PURE__ */ s(((e, t) => {
	/**
	* Prism: Lightweight, robust, elegant syntax highlighting
	*
	* @license MIT <https://opensource.org/licenses/MIT>
	* @author Lea Verou <https://lea.verou.me>
	* @namespace
	* @public
	*/
	var n = function(e) {
		var t = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i, n = 0, r = {}, i = {
			manual: e.Prism && e.Prism.manual,
			disableWorkerMessageHandler: e.Prism && e.Prism.disableWorkerMessageHandler,
			util: {
				encode: function e(t) {
					return t instanceof a ? new a(t.type, e(t.content), t.alias) : Array.isArray(t) ? t.map(e) : t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
				},
				type: function(e) {
					return Object.prototype.toString.call(e).slice(8, -1);
				},
				objId: function(e) {
					return e.__id || Object.defineProperty(e, "__id", { value: ++n }), e.__id;
				},
				clone: function e(t, n) {
					n ||= {};
					var r, a;
					switch (i.util.type(t)) {
						case "Object":
							if (a = i.util.objId(t), n[a]) return n[a];
							for (var o in r = {}, n[a] = r, t) t.hasOwnProperty(o) && (r[o] = e(t[o], n));
							return r;
						case "Array": return a = i.util.objId(t), n[a] ? n[a] : (r = [], n[a] = r, t.forEach(function(t, i) {
							r[i] = e(t, n);
						}), r);
						default: return t;
					}
				},
				getLanguage: function(e) {
					for (; e;) {
						var n = t.exec(e.className);
						if (n) return n[1].toLowerCase();
						e = e.parentElement;
					}
					return "none";
				},
				setLanguage: function(e, n) {
					e.className = e.className.replace(RegExp(t, "gi"), ""), e.classList.add("language-" + n);
				},
				currentScript: function() {
					if (typeof document > "u") return null;
					if (document.currentScript && document.currentScript.tagName === "SCRIPT") return document.currentScript;
					try {
						throw Error();
					} catch (r) {
						var e = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(r.stack) || [])[1];
						if (e) {
							var t = document.getElementsByTagName("script");
							for (var n in t) if (t[n].src == e) return t[n];
						}
						return null;
					}
				},
				isActive: function(e, t, n) {
					for (var r = "no-" + t; e;) {
						var i = e.classList;
						if (i.contains(t)) return !0;
						if (i.contains(r)) return !1;
						e = e.parentElement;
					}
					return !!n;
				}
			},
			languages: {
				plain: r,
				plaintext: r,
				text: r,
				txt: r,
				extend: function(e, t) {
					var n = i.util.clone(i.languages[e]);
					for (var r in t) n[r] = t[r];
					return n;
				},
				insertBefore: function(e, t, n, r) {
					r ||= i.languages;
					var a = r[e], o = {};
					for (var s in a) if (a.hasOwnProperty(s)) {
						if (s == t) for (var c in n) n.hasOwnProperty(c) && (o[c] = n[c]);
						n.hasOwnProperty(s) || (o[s] = a[s]);
					}
					var l = r[e];
					return r[e] = o, i.languages.DFS(i.languages, function(t, n) {
						n === l && t != e && (this[t] = o);
					}), o;
				},
				DFS: function e(t, n, r, a) {
					a ||= {};
					var o = i.util.objId;
					for (var s in t) if (t.hasOwnProperty(s)) {
						n.call(t, s, t[s], r || s);
						var c = t[s], l = i.util.type(c);
						l === "Object" && !a[o(c)] ? (a[o(c)] = !0, e(c, n, null, a)) : l === "Array" && !a[o(c)] && (a[o(c)] = !0, e(c, n, s, a));
					}
				}
			},
			plugins: {},
			highlightAll: function(e, t) {
				i.highlightAllUnder(document, e, t);
			},
			highlightAllUnder: function(e, t, n) {
				var r = {
					callback: n,
					container: e,
					selector: "code[class*=\"language-\"], [class*=\"language-\"] code, code[class*=\"lang-\"], [class*=\"lang-\"] code"
				};
				i.hooks.run("before-highlightall", r), r.elements = Array.prototype.slice.apply(r.container.querySelectorAll(r.selector)), i.hooks.run("before-all-elements-highlight", r);
				for (var a = 0, o; o = r.elements[a++];) i.highlightElement(o, t === !0, r.callback);
			},
			highlightElement: function(t, n, r) {
				var a = i.util.getLanguage(t), o = i.languages[a];
				i.util.setLanguage(t, a);
				var s = t.parentElement;
				s && s.nodeName.toLowerCase() === "pre" && i.util.setLanguage(s, a);
				var c = {
					element: t,
					language: a,
					grammar: o,
					code: t.textContent
				};
				function l(e) {
					c.highlightedCode = e, i.hooks.run("before-insert", c), c.element.innerHTML = c.highlightedCode, i.hooks.run("after-highlight", c), i.hooks.run("complete", c), r && r.call(c.element);
				}
				if (i.hooks.run("before-sanity-check", c), s = c.element.parentElement, s && s.nodeName.toLowerCase() === "pre" && !s.hasAttribute("tabindex") && s.setAttribute("tabindex", "0"), !c.code) i.hooks.run("complete", c), r && r.call(c.element);
				else if (i.hooks.run("before-highlight", c), !c.grammar) l(i.util.encode(c.code));
				else if (n && e.Worker) {
					var u = new Worker(i.filename);
					u.onmessage = function(e) {
						l(e.data);
					}, u.postMessage(JSON.stringify({
						language: c.language,
						code: c.code,
						immediateClose: !0
					}));
				} else l(i.highlight(c.code, c.grammar, c.language));
			},
			highlight: function(e, t, n) {
				var r = {
					code: e,
					grammar: t,
					language: n
				};
				if (i.hooks.run("before-tokenize", r), !r.grammar) throw Error("The language \"" + r.language + "\" has no grammar.");
				return r.tokens = i.tokenize(r.code, r.grammar), i.hooks.run("after-tokenize", r), a.stringify(i.util.encode(r.tokens), r.language);
			},
			tokenize: function(e, t) {
				var n = t.rest;
				if (n) {
					for (var r in n) t[r] = n[r];
					delete t.rest;
				}
				var i = new c();
				return l(i, i.head, e), s(e, i, t, i.head, 0), d(i);
			},
			hooks: {
				all: {},
				add: function(e, t) {
					var n = i.hooks.all;
					n[e] = n[e] || [], n[e].push(t);
				},
				run: function(e, t) {
					var n = i.hooks.all[e];
					if (n && n.length) for (var r = 0, a; a = n[r++];) a(t);
				}
			},
			Token: a
		};
		e.Prism = i;
		function a(e, t, n, r) {
			this.type = e, this.content = t, this.alias = n, this.length = (r || "").length | 0;
		}
		a.stringify = function e(t, n) {
			if (typeof t == "string") return t;
			if (Array.isArray(t)) {
				var r = "";
				return t.forEach(function(t) {
					r += e(t, n);
				}), r;
			}
			var a = {
				type: t.type,
				content: e(t.content, n),
				tag: "span",
				classes: ["token", t.type],
				attributes: {},
				language: n
			}, o = t.alias;
			o && (Array.isArray(o) ? Array.prototype.push.apply(a.classes, o) : a.classes.push(o)), i.hooks.run("wrap", a);
			var s = "";
			for (var c in a.attributes) s += " " + c + "=\"" + (a.attributes[c] || "").replace(/"/g, "&quot;") + "\"";
			return "<" + a.tag + " class=\"" + a.classes.join(" ") + "\"" + s + ">" + a.content + "</" + a.tag + ">";
		};
		function o(e, t, n, r) {
			e.lastIndex = t;
			var i = e.exec(n);
			if (i && r && i[1]) {
				var a = i[1].length;
				i.index += a, i[0] = i[0].slice(a);
			}
			return i;
		}
		function s(e, t, n, r, c, d) {
			for (var f in n) if (n.hasOwnProperty(f) && n[f]) {
				var p = n[f];
				p = Array.isArray(p) ? p : [p];
				for (var m = 0; m < p.length; ++m) {
					if (d && d.cause == f + "," + m) return;
					var h = p[m], g = h.inside, _ = !!h.lookbehind, v = !!h.greedy, y = h.alias;
					if (v && !h.pattern.global) {
						var ee = h.pattern.toString().match(/[imsuy]*$/)[0];
						h.pattern = RegExp(h.pattern.source, ee + "g");
					}
					for (var te = h.pattern || h, b = r.next, x = c; b !== t.tail && !(d && x >= d.reach); x += b.value.length, b = b.next) {
						var ne = b.value;
						if (t.length > e.length) return;
						if (!(ne instanceof a)) {
							var re = 1, ie;
							if (v) {
								if (ie = o(te, x, e, _), !ie || ie.index >= e.length) break;
								var ae = ie.index, oe = ie.index + ie[0].length, se = x;
								for (se += b.value.length; ae >= se;) b = b.next, se += b.value.length;
								if (se -= b.value.length, x = se, b.value instanceof a) continue;
								for (var ce = b; ce !== t.tail && (se < oe || typeof ce.value == "string"); ce = ce.next) re++, se += ce.value.length;
								re--, ne = e.slice(x, se), ie.index -= x;
							} else if (ie = o(te, 0, ne, _), !ie) continue;
							var ae = ie.index, le = ie[0], ue = ne.slice(0, ae), de = ne.slice(ae + le.length), fe = x + ne.length;
							d && fe > d.reach && (d.reach = fe);
							var pe = b.prev;
							ue && (pe = l(t, pe, ue), x += ue.length), u(t, pe, re);
							var me = new a(f, g ? i.tokenize(le, g) : le, y, le);
							if (b = l(t, pe, me), de && l(t, b, de), re > 1) {
								var he = {
									cause: f + "," + m,
									reach: fe
								};
								s(e, t, n, b.prev, x, he), d && he.reach > d.reach && (d.reach = he.reach);
							}
						}
					}
				}
			}
		}
		function c() {
			var e = {
				value: null,
				prev: null,
				next: null
			}, t = {
				value: null,
				prev: e,
				next: null
			};
			e.next = t, this.head = e, this.tail = t, this.length = 0;
		}
		function l(e, t, n) {
			var r = t.next, i = {
				value: n,
				prev: t,
				next: r
			};
			return t.next = i, r.prev = i, e.length++, i;
		}
		function u(e, t, n) {
			for (var r = t.next, i = 0; i < n && r !== e.tail; i++) r = r.next;
			t.next = r, r.prev = t, e.length -= i;
		}
		function d(e) {
			for (var t = [], n = e.head.next; n !== e.tail;) t.push(n.value), n = n.next;
			return t;
		}
		if (!e.document) return e.addEventListener && (i.disableWorkerMessageHandler || e.addEventListener("message", function(t) {
			var n = JSON.parse(t.data), r = n.language, a = n.code, o = n.immediateClose;
			e.postMessage(i.highlight(a, i.languages[r], r)), o && e.close();
		}, !1)), i;
		var f = i.util.currentScript();
		f && (i.filename = f.src, f.hasAttribute("data-manual") && (i.manual = !0));
		function p() {
			i.manual || i.highlightAll();
		}
		if (!i.manual) {
			var m = document.readyState;
			m === "loading" || m === "interactive" && f && f.defer ? document.addEventListener("DOMContentLoaded", p) : window.requestAnimationFrame ? window.requestAnimationFrame(p) : window.setTimeout(p, 16);
		}
		return i;
	}(typeof window < "u" ? window : typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope ? self : {});
	t !== void 0 && t.exports && (t.exports = n), typeof global < "u" && (global.Prism = n), n.languages.markup = {
		comment: {
			pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
			greedy: !0
		},
		prolog: {
			pattern: /<\?[\s\S]+?\?>/,
			greedy: !0
		},
		doctype: {
			pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
			greedy: !0,
			inside: {
				"internal-subset": {
					pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
					lookbehind: !0,
					greedy: !0,
					inside: null
				},
				string: {
					pattern: /"[^"]*"|'[^']*'/,
					greedy: !0
				},
				punctuation: /^<!|>$|[[\]]/,
				"doctype-tag": /^DOCTYPE/i,
				name: /[^\s<>'"]+/
			}
		},
		cdata: {
			pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
			greedy: !0
		},
		tag: {
			pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
			greedy: !0,
			inside: {
				tag: {
					pattern: /^<\/?[^\s>\/]+/,
					inside: {
						punctuation: /^<\/?/,
						namespace: /^[^\s>\/:]+:/
					}
				},
				"special-attr": [],
				"attr-value": {
					pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
					inside: { punctuation: [{
						pattern: /^=/,
						alias: "attr-equals"
					}, {
						pattern: /^(\s*)["']|["']$/,
						lookbehind: !0
					}] }
				},
				punctuation: /\/?>/,
				"attr-name": {
					pattern: /[^\s>\/]+/,
					inside: { namespace: /^[^\s>\/:]+:/ }
				}
			}
		},
		entity: [{
			pattern: /&[\da-z]{1,8};/i,
			alias: "named-entity"
		}, /&#x?[\da-f]{1,8};/i]
	}, n.languages.markup.tag.inside["attr-value"].inside.entity = n.languages.markup.entity, n.languages.markup.doctype.inside["internal-subset"].inside = n.languages.markup, n.hooks.add("wrap", function(e) {
		e.type === "entity" && (e.attributes.title = e.content.replace(/&amp;/, "&"));
	}), Object.defineProperty(n.languages.markup.tag, "addInlined", { value: function(e, t) {
		var r = {};
		r["language-" + t] = {
			pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
			lookbehind: !0,
			inside: n.languages[t]
		}, r.cdata = /^<!\[CDATA\[|\]\]>$/i;
		var i = { "included-cdata": {
			pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
			inside: r
		} };
		i["language-" + t] = {
			pattern: /[\s\S]+/,
			inside: n.languages[t]
		};
		var a = {};
		a[e] = {
			pattern: RegExp("(<__[^>]*>)(?:<!\\[CDATA\\[(?:[^\\]]|\\](?!\\]>))*\\]\\]>|(?!<!\\[CDATA\\[)[\\s\\S])*?(?=<\\/__>)".replace(/__/g, function() {
				return e;
			}), "i"),
			lookbehind: !0,
			greedy: !0,
			inside: i
		}, n.languages.insertBefore("markup", "cdata", a);
	} }), Object.defineProperty(n.languages.markup.tag, "addAttribute", { value: function(e, t) {
		n.languages.markup.tag.inside["special-attr"].push({
			pattern: RegExp("(^|[\"'\\s])(?:" + e + ")\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s'\">=]+(?=[\\s>]))", "i"),
			lookbehind: !0,
			inside: {
				"attr-name": /^[^\s=]+/,
				"attr-value": {
					pattern: /=[\s\S]+/,
					inside: {
						value: {
							pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
							lookbehind: !0,
							alias: [t, "language-" + t],
							inside: n.languages[t]
						},
						punctuation: [{
							pattern: /^=/,
							alias: "attr-equals"
						}, /"|'/]
					}
				}
			}
		});
	} }), n.languages.html = n.languages.markup, n.languages.mathml = n.languages.markup, n.languages.svg = n.languages.markup, n.languages.xml = n.languages.extend("markup", {}), n.languages.ssml = n.languages.xml, n.languages.atom = n.languages.xml, n.languages.rss = n.languages.xml, (function(e) {
		var t = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
		e.languages.css = {
			comment: /\/\*[\s\S]*?\*\//,
			atrule: {
				pattern: RegExp("@[\\w-](?:[^;{\\s\"']|\\s+(?!\\s)|" + t.source + ")*?(?:;|(?=\\s*\\{))"),
				inside: {
					rule: /^@[\w-]+/,
					"selector-function-argument": {
						pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
						lookbehind: !0,
						alias: "selector"
					},
					keyword: {
						pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
						lookbehind: !0
					}
				}
			},
			url: {
				pattern: RegExp("\\burl\\((?:" + t.source + "|(?:[^\\\\\\r\\n()\"']|\\\\[\\s\\S])*)\\)", "i"),
				greedy: !0,
				inside: {
					function: /^url/i,
					punctuation: /^\(|\)$/,
					string: {
						pattern: RegExp("^" + t.source + "$"),
						alias: "url"
					}
				}
			},
			selector: {
				pattern: RegExp("(^|[{}\\s])[^{}\\s](?:[^{};\"'\\s]|\\s+(?![\\s{])|" + t.source + ")*(?=\\s*\\{)"),
				lookbehind: !0
			},
			string: {
				pattern: t,
				greedy: !0
			},
			property: {
				pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
				lookbehind: !0
			},
			important: /!important\b/i,
			function: {
				pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
				lookbehind: !0
			},
			punctuation: /[(){};:,]/
		}, e.languages.css.atrule.inside.rest = e.languages.css;
		var n = e.languages.markup;
		n && (n.tag.addInlined("style", "css"), n.tag.addAttribute("style", "css"));
	})(n), n.languages.clike = {
		comment: [{
			pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
			lookbehind: !0,
			greedy: !0
		}, {
			pattern: /(^|[^\\:])\/\/.*/,
			lookbehind: !0,
			greedy: !0
		}],
		string: {
			pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
			greedy: !0
		},
		"class-name": {
			pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
			lookbehind: !0,
			inside: { punctuation: /[.\\]/ }
		},
		keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
		boolean: /\b(?:false|true)\b/,
		function: /\b\w+(?=\()/,
		number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
		operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
		punctuation: /[{}[\];(),.:]/
	}, n.languages.javascript = n.languages.extend("clike", {
		"class-name": [n.languages.clike["class-name"], {
			pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
			lookbehind: !0
		}],
		keyword: [{
			pattern: /((?:^|\})\s*)catch\b/,
			lookbehind: !0
		}, {
			pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
			lookbehind: !0
		}],
		function: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
		number: {
			pattern: RegExp("(^|[^\\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\\dA-Fa-f]+(?:_[\\dA-Fa-f]+)*n?|\\d+(?:_\\d+)*n|(?:\\d+(?:_\\d+)*(?:\\.(?:\\d+(?:_\\d+)*)?)?|\\.\\d+(?:_\\d+)*)(?:[Ee][+-]?\\d+(?:_\\d+)*)?)(?![\\w$])"),
			lookbehind: !0
		},
		operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
	}), n.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/, n.languages.insertBefore("javascript", "keyword", {
		regex: {
			pattern: RegExp("((?:^|[^$\\w\\xA0-\\uFFFF.\"'\\])\\s]|\\b(?:return|yield))\\s*)\\/(?:(?:\\[(?:[^\\]\\\\\\r\\n]|\\\\.)*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}|(?:\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.)*\\])*\\])*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}v[dgimyus]{0,7})(?=(?:\\s|\\/\\*(?:[^*]|\\*(?!\\/))*\\*\\/)*(?:$|[\\r\\n,.;:})\\]]|\\/\\/))"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				"regex-source": {
					pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
					lookbehind: !0,
					alias: "language-regex",
					inside: n.languages.regex
				},
				"regex-delimiter": /^\/|\/$/,
				"regex-flags": /^[a-z]+$/
			}
		},
		"function-variable": {
			pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
			alias: "function"
		},
		parameter: [
			{
				pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
				lookbehind: !0,
				inside: n.languages.javascript
			},
			{
				pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
				lookbehind: !0,
				inside: n.languages.javascript
			},
			{
				pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
				lookbehind: !0,
				inside: n.languages.javascript
			},
			{
				pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
				lookbehind: !0,
				inside: n.languages.javascript
			}
		],
		constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/
	}), n.languages.insertBefore("javascript", "string", {
		hashbang: {
			pattern: /^#!.*/,
			greedy: !0,
			alias: "comment"
		},
		"template-string": {
			pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
			greedy: !0,
			inside: {
				"template-punctuation": {
					pattern: /^`|`$/,
					alias: "string"
				},
				interpolation: {
					pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
					lookbehind: !0,
					inside: {
						"interpolation-punctuation": {
							pattern: /^\$\{|\}$/,
							alias: "punctuation"
						},
						rest: n.languages.javascript
					}
				},
				string: /[\s\S]+/
			}
		},
		"string-property": {
			pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
			lookbehind: !0,
			greedy: !0,
			alias: "property"
		}
	}), n.languages.insertBefore("javascript", "operator", { "literal-property": {
		pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
		lookbehind: !0,
		alias: "property"
	} }), n.languages.markup && (n.languages.markup.tag.addInlined("script", "javascript"), n.languages.markup.tag.addAttribute("on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)", "javascript")), n.languages.js = n.languages.javascript, (function() {
		if (n === void 0 || typeof document > "u") return;
		Element.prototype.matches || (Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector);
		var e = "Loading…", t = function(e, t) {
			return "✖ Error " + e + " while fetching file: " + t;
		}, r = "✖ Error: File does not exist or is empty", i = {
			js: "javascript",
			py: "python",
			rb: "ruby",
			ps1: "powershell",
			psm1: "powershell",
			sh: "bash",
			bat: "batch",
			h: "c",
			tex: "latex"
		}, a = "data-src-status", o = "loading", s = "loaded", c = "failed", l = "pre[data-src]:not([" + a + "=\"" + s + "\"]):not([" + a + "=\"" + o + "\"])";
		function u(e, n, i) {
			var a = new XMLHttpRequest();
			a.open("GET", e, !0), a.onreadystatechange = function() {
				a.readyState == 4 && (a.status < 400 && a.responseText ? n(a.responseText) : a.status >= 400 ? i(t(a.status, a.statusText)) : i(r));
			}, a.send(null);
		}
		function d(e) {
			var t = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(e || "");
			if (t) {
				var n = Number(t[1]), r = t[2], i = t[3];
				return r ? i ? [n, Number(i)] : [n, void 0] : [n, n];
			}
		}
		n.hooks.add("before-highlightall", function(e) {
			e.selector += ", " + l;
		}), n.hooks.add("before-sanity-check", function(t) {
			var r = t.element;
			if (r.matches(l)) {
				t.code = "", r.setAttribute(a, o);
				var f = r.appendChild(document.createElement("CODE"));
				f.textContent = e;
				var p = r.getAttribute("data-src"), m = t.language;
				if (m === "none") {
					var h = (/\.(\w+)$/.exec(p) || [, "none"])[1];
					m = i[h] || h;
				}
				n.util.setLanguage(f, m), n.util.setLanguage(r, m);
				var g = n.plugins.autoloader;
				g && g.loadLanguages(m), u(p, function(e) {
					r.setAttribute(a, s);
					var t = d(r.getAttribute("data-range"));
					if (t) {
						var i = e.split(/\r\n?|\n/g), o = t[0], c = t[1] == null ? i.length : t[1];
						o < 0 && (o += i.length), o = Math.max(0, Math.min(o - 1, i.length)), c < 0 && (c += i.length), c = Math.max(0, Math.min(c, i.length)), e = i.slice(o, c).join("\n"), r.hasAttribute("data-start") || r.setAttribute("data-start", String(o + 1));
					}
					f.textContent = e, n.highlightElement(f);
				}, function(e) {
					r.setAttribute(a, c), f.textContent = e;
				});
			}
		}), n.plugins.fileHighlight = { highlight: function(e) {
			for (var t = (e || document).querySelectorAll(l), r = 0, i; i = t[r++];) n.highlightElement(i);
		} };
		var f = !1;
		n.fileHighlight = function() {
			f ||= (console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."), !0), n.plugins.fileHighlight.highlight.apply(this, arguments);
		};
	})();
})))());
u.default.languages.clike = {
	comment: [{
		pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
		lookbehind: !0,
		greedy: !0
	}, {
		pattern: /(^|[^\\:])\/\/.*/,
		lookbehind: !0,
		greedy: !0
	}],
	string: {
		pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
		greedy: !0
	},
	"class-name": {
		pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
		lookbehind: !0,
		inside: { punctuation: /[.\\]/ }
	},
	keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
	boolean: /\b(?:false|true)\b/,
	function: /\b\w+(?=\()/,
	number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
	operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
	punctuation: /[{}[\];(),.:]/
}, (function(e) {
	e.languages.diff = { coord: [
		/^(?:\*{3}|-{3}|\+{3}).*$/m,
		/^@@.*@@$/m,
		/^\d.*$/m
	] };
	var t = {
		"deleted-sign": "-",
		"deleted-arrow": "<",
		"inserted-sign": "+",
		"inserted-arrow": ">",
		unchanged: " ",
		diff: "!"
	};
	Object.keys(t).forEach(function(n) {
		var r = t[n], i = [];
		/^\w+$/.test(n) || i.push(/\w+/.exec(n)[0]), n === "diff" && i.push("bold"), e.languages.diff[n] = {
			pattern: RegExp("^(?:[" + r + "].*(?:\r\n?|\n|(?![\\s\\S])))+", "m"),
			alias: i,
			inside: {
				line: {
					pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/,
					lookbehind: !0
				},
				prefix: {
					pattern: /[\s\S]/,
					alias: /\w+/.exec(n)[0]
				}
			}
		};
	}), Object.defineProperty(e.languages.diff, "PREFIXES", { value: t });
})(u.default), u.default.languages.javascript = u.default.languages.extend("clike", {
	"class-name": [u.default.languages.clike["class-name"], {
		pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
		lookbehind: !0
	}],
	keyword: [{
		pattern: /((?:^|\})\s*)catch\b/,
		lookbehind: !0
	}, {
		pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
		lookbehind: !0
	}],
	function: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
	number: {
		pattern: RegExp("(^|[^\\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\\dA-Fa-f]+(?:_[\\dA-Fa-f]+)*n?|\\d+(?:_\\d+)*n|(?:\\d+(?:_\\d+)*(?:\\.(?:\\d+(?:_\\d+)*)?)?|\\.\\d+(?:_\\d+)*)(?:[Ee][+-]?\\d+(?:_\\d+)*)?)(?![\\w$])"),
		lookbehind: !0
	},
	operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
}), u.default.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/, u.default.languages.insertBefore("javascript", "keyword", {
	regex: {
		pattern: RegExp("((?:^|[^$\\w\\xA0-\\uFFFF.\"'\\])\\s]|\\b(?:return|yield))\\s*)\\/(?:(?:\\[(?:[^\\]\\\\\\r\\n]|\\\\.)*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}|(?:\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.)*\\])*\\])*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}v[dgimyus]{0,7})(?=(?:\\s|\\/\\*(?:[^*]|\\*(?!\\/))*\\*\\/)*(?:$|[\\r\\n,.;:})\\]]|\\/\\/))"),
		lookbehind: !0,
		greedy: !0,
		inside: {
			"regex-source": {
				pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
				lookbehind: !0,
				alias: "language-regex",
				inside: u.default.languages.regex
			},
			"regex-delimiter": /^\/|\/$/,
			"regex-flags": /^[a-z]+$/
		}
	},
	"function-variable": {
		pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
		alias: "function"
	},
	parameter: [
		{
			pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
			lookbehind: !0,
			inside: u.default.languages.javascript
		},
		{
			pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
			lookbehind: !0,
			inside: u.default.languages.javascript
		},
		{
			pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
			lookbehind: !0,
			inside: u.default.languages.javascript
		},
		{
			pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
			lookbehind: !0,
			inside: u.default.languages.javascript
		}
	],
	constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/
}), u.default.languages.insertBefore("javascript", "string", {
	hashbang: {
		pattern: /^#!.*/,
		greedy: !0,
		alias: "comment"
	},
	"template-string": {
		pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
		greedy: !0,
		inside: {
			"template-punctuation": {
				pattern: /^`|`$/,
				alias: "string"
			},
			interpolation: {
				pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
				lookbehind: !0,
				inside: {
					"interpolation-punctuation": {
						pattern: /^\$\{|\}$/,
						alias: "punctuation"
					},
					rest: u.default.languages.javascript
				}
			},
			string: /[\s\S]+/
		}
	},
	"string-property": {
		pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
		lookbehind: !0,
		greedy: !0,
		alias: "property"
	}
}), u.default.languages.insertBefore("javascript", "operator", { "literal-property": {
	pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
	lookbehind: !0,
	alias: "property"
} }), u.default.languages.markup && (u.default.languages.markup.tag.addInlined("script", "javascript"), u.default.languages.markup.tag.addAttribute("on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)", "javascript")), u.default.languages.js = u.default.languages.javascript, u.default.languages.markup = {
	comment: {
		pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
		greedy: !0
	},
	prolog: {
		pattern: /<\?[\s\S]+?\?>/,
		greedy: !0
	},
	doctype: {
		pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
		greedy: !0,
		inside: {
			"internal-subset": {
				pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
				lookbehind: !0,
				greedy: !0,
				inside: null
			},
			string: {
				pattern: /"[^"]*"|'[^']*'/,
				greedy: !0
			},
			punctuation: /^<!|>$|[[\]]/,
			"doctype-tag": /^DOCTYPE/i,
			name: /[^\s<>'"]+/
		}
	},
	cdata: {
		pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
		greedy: !0
	},
	tag: {
		pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
		greedy: !0,
		inside: {
			tag: {
				pattern: /^<\/?[^\s>\/]+/,
				inside: {
					punctuation: /^<\/?/,
					namespace: /^[^\s>\/:]+:/
				}
			},
			"special-attr": [],
			"attr-value": {
				pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
				inside: { punctuation: [{
					pattern: /^=/,
					alias: "attr-equals"
				}, {
					pattern: /^(\s*)["']|["']$/,
					lookbehind: !0
				}] }
			},
			punctuation: /\/?>/,
			"attr-name": {
				pattern: /[^\s>\/]+/,
				inside: { namespace: /^[^\s>\/:]+:/ }
			}
		}
	},
	entity: [{
		pattern: /&[\da-z]{1,8};/i,
		alias: "named-entity"
	}, /&#x?[\da-f]{1,8};/i]
}, u.default.languages.markup.tag.inside["attr-value"].inside.entity = u.default.languages.markup.entity, u.default.languages.markup.doctype.inside["internal-subset"].inside = u.default.languages.markup, u.default.hooks.add("wrap", function(e) {
	e.type === "entity" && (e.attributes.title = e.content.replace(/&amp;/, "&"));
}), Object.defineProperty(u.default.languages.markup.tag, "addInlined", { value: function(e, t) {
	var n = {};
	n["language-" + t] = {
		pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
		lookbehind: !0,
		inside: u.default.languages[t]
	}, n.cdata = /^<!\[CDATA\[|\]\]>$/i;
	var r = { "included-cdata": {
		pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
		inside: n
	} };
	r["language-" + t] = {
		pattern: /[\s\S]+/,
		inside: u.default.languages[t]
	};
	var i = {};
	i[e] = {
		pattern: RegExp("(<__[^>]*>)(?:<!\\[CDATA\\[(?:[^\\]]|\\](?!\\]>))*\\]\\]>|(?!<!\\[CDATA\\[)[\\s\\S])*?(?=<\\/__>)".replace(/__/g, function() {
			return e;
		}), "i"),
		lookbehind: !0,
		greedy: !0,
		inside: r
	}, u.default.languages.insertBefore("markup", "cdata", i);
} }), Object.defineProperty(u.default.languages.markup.tag, "addAttribute", { value: function(e, t) {
	u.default.languages.markup.tag.inside["special-attr"].push({
		pattern: RegExp("(^|[\"'\\s])(?:" + e + ")\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s'\">=]+(?=[\\s>]))", "i"),
		lookbehind: !0,
		inside: {
			"attr-name": /^[^\s=]+/,
			"attr-value": {
				pattern: /=[\s\S]+/,
				inside: {
					value: {
						pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
						lookbehind: !0,
						alias: [t, "language-" + t],
						inside: u.default.languages[t]
					},
					punctuation: [{
						pattern: /^=/,
						alias: "attr-equals"
					}, /"|'/]
				}
			}
		}
	});
} }), u.default.languages.html = u.default.languages.markup, u.default.languages.mathml = u.default.languages.markup, u.default.languages.svg = u.default.languages.markup, u.default.languages.xml = u.default.languages.extend("markup", {}), u.default.languages.ssml = u.default.languages.xml, u.default.languages.atom = u.default.languages.xml, u.default.languages.rss = u.default.languages.xml, (function(e) {
	function t(e) {
		return e = e.replace(/<inner>/g, function() {
			return "(?:\\\\.|[^\\\\\\n\\r]|(?:\\n|\\r\\n?)(?![\\r\\n]))";
		}), RegExp("((?:^|[^\\\\])(?:\\\\{2})*)(?:" + e + ")");
	}
	var n = "(?:\\\\.|``(?:[^`\\r\\n]|`(?!`))+``|`[^`\\r\\n]+`|[^\\\\|\\r\\n`])+", r = "\\|?__(?:\\|__)+\\|?(?:(?:\\n|\\r\\n?)|(?![\\s\\S]))".replace(/__/g, function() {
		return n;
	}), i = "\\|?[ \\t]*:?-{3,}:?[ \\t]*(?:\\|[ \\t]*:?-{3,}:?[ \\t]*)+\\|?(?:\\n|\\r\\n?)";
	e.languages.markdown = e.languages.extend("markup", {}), e.languages.insertBefore("markdown", "prolog", {
		"front-matter-block": {
			pattern: /(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,
			lookbehind: !0,
			greedy: !0,
			inside: {
				punctuation: /^---|---$/,
				"front-matter": {
					pattern: /\S+(?:\s+\S+)*/,
					alias: ["yaml", "language-yaml"],
					inside: e.languages.yaml
				}
			}
		},
		blockquote: {
			pattern: /^>(?:[\t ]*>)*/m,
			alias: "punctuation"
		},
		table: {
			pattern: RegExp("^" + r + i + "(?:" + r + ")*", "m"),
			inside: {
				"table-data-rows": {
					pattern: RegExp("^(" + r + i + ")(?:" + r + ")*$"),
					lookbehind: !0,
					inside: {
						"table-data": {
							pattern: RegExp(n),
							inside: e.languages.markdown
						},
						punctuation: /\|/
					}
				},
				"table-line": {
					pattern: RegExp("^(" + r + ")" + i + "$"),
					lookbehind: !0,
					inside: { punctuation: /\||:?-{3,}:?/ }
				},
				"table-header-row": {
					pattern: RegExp("^" + r + "$"),
					inside: {
						"table-header": {
							pattern: RegExp(n),
							alias: "important",
							inside: e.languages.markdown
						},
						punctuation: /\|/
					}
				}
			}
		},
		code: [{
			pattern: /((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,
			lookbehind: !0,
			alias: "keyword"
		}, {
			pattern: /^```[\s\S]*?^```$/m,
			greedy: !0,
			inside: {
				"code-block": {
					pattern: /^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,
					lookbehind: !0
				},
				"code-language": {
					pattern: /^(```).+/,
					lookbehind: !0
				},
				punctuation: /```/
			}
		}],
		title: [{
			pattern: /\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,
			alias: "important",
			inside: { punctuation: /==+$|--+$/ }
		}, {
			pattern: /(^\s*)#.+/m,
			lookbehind: !0,
			alias: "important",
			inside: { punctuation: /^#+|#+$/ }
		}],
		hr: {
			pattern: /(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,
			lookbehind: !0,
			alias: "punctuation"
		},
		list: {
			pattern: /(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,
			lookbehind: !0,
			alias: "punctuation"
		},
		"url-reference": {
			pattern: /!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,
			inside: {
				variable: {
					pattern: /^(!?\[)[^\]]+/,
					lookbehind: !0
				},
				string: /(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,
				punctuation: /^[\[\]!:]|[<>]/
			},
			alias: "url"
		},
		bold: {
			pattern: t("\\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\\b|\\*\\*(?:(?!\\*)<inner>|\\*(?:(?!\\*)<inner>)+\\*)+\\*\\*"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				content: {
					pattern: /(^..)[\s\S]+(?=..$)/,
					lookbehind: !0,
					inside: {}
				},
				punctuation: /\*\*|__/
			}
		},
		italic: {
			pattern: t("\\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\\b|\\*(?:(?!\\*)<inner>|\\*\\*(?:(?!\\*)<inner>)+\\*\\*)+\\*"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				content: {
					pattern: /(^.)[\s\S]+(?=.$)/,
					lookbehind: !0,
					inside: {}
				},
				punctuation: /[*_]/
			}
		},
		strike: {
			pattern: t("(~~?)(?:(?!~)<inner>)+\\2"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				content: {
					pattern: /(^~~?)[\s\S]+(?=\1$)/,
					lookbehind: !0,
					inside: {}
				},
				punctuation: /~~?/
			}
		},
		"code-snippet": {
			pattern: /(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,
			lookbehind: !0,
			greedy: !0,
			alias: ["code", "keyword"]
		},
		url: {
			pattern: t("!?\\[(?:(?!\\])<inner>)+\\](?:\\([^\\s)]+(?:[\\t ]+\"(?:\\\\.|[^\"\\\\])*\")?\\)|[ \\t]?\\[(?:(?!\\])<inner>)+\\])"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				operator: /^!/,
				content: {
					pattern: /(^\[)[^\]]+(?=\])/,
					lookbehind: !0,
					inside: {}
				},
				variable: {
					pattern: /(^\][ \t]?\[)[^\]]+(?=\]$)/,
					lookbehind: !0
				},
				url: {
					pattern: /(^\]\()[^\s)]+/,
					lookbehind: !0
				},
				string: {
					pattern: /(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,
					lookbehind: !0
				}
			}
		}
	}), [
		"url",
		"bold",
		"italic",
		"strike"
	].forEach(function(t) {
		[
			"url",
			"bold",
			"italic",
			"strike",
			"code-snippet"
		].forEach(function(n) {
			t !== n && (e.languages.markdown[t].inside.content.inside[n] = e.languages.markdown[n]);
		});
	}), e.hooks.add("after-tokenize", function(e) {
		if (e.language !== "markdown" && e.language !== "md") return;
		function t(e) {
			if (e && typeof e != "string") for (var n = 0, r = e.length; n < r; n++) {
				var i = e[n];
				if (i.type !== "code") t(i.content);
				else {
					var a = i.content[1], o = i.content[3];
					if (a && o && a.type === "code-language" && o.type === "code-block" && typeof a.content == "string") {
						var s = a.content.replace(/\b#/g, "sharp").replace(/\b\+\+/g, "pp");
						s = (/[a-z][\w-]*/i.exec(s) || [""])[0].toLowerCase();
						var c = "language-" + s;
						o.alias ? typeof o.alias == "string" ? o.alias = [o.alias, c] : o.alias.push(c) : o.alias = [c];
					}
				}
			}
		}
		t(e.tokens);
	}), e.hooks.add("wrap", function(t) {
		if (t.type === "code-block") {
			for (var n = "", r = 0, i = t.classes.length; r < i; r++) {
				var a = t.classes[r], o = /language-(.+)/.exec(a);
				if (o) {
					n = o[1];
					break;
				}
			}
			var s = e.languages[n];
			if (s) t.content = e.highlight(c(t.content), s, n);
			else if (n && n !== "none" && e.plugins.autoloader) {
				var l = "md-" + (/* @__PURE__ */ new Date()).valueOf() + "-" + Math.floor(Math.random() * 0x2386f26fc10000);
				t.attributes.id = l, e.plugins.autoloader.loadLanguages(n, function() {
					var t = document.getElementById(l);
					t && (t.innerHTML = e.highlight(t.textContent, e.languages[n], n));
				});
			}
		}
	});
	var a = RegExp(e.languages.markup.tag.pattern.source, "gi"), o = {
		amp: "&",
		lt: "<",
		gt: ">",
		quot: "\""
	}, s = String.fromCodePoint || String.fromCharCode;
	function c(e) {
		var t = e.replace(a, "");
		return t = t.replace(/&(\w{1,8}|#x?[\da-f]{1,8});/gi, function(e, t) {
			return t = t.toLowerCase(), t[0] === "#" ? s(t[1] === "x" ? parseInt(t.slice(2), 16) : Number(t.slice(1))) : o[t] || e;
		}), t;
	}
	e.languages.md = e.languages.markdown;
})(u.default), u.default.languages.c = u.default.languages.extend("clike", {
	comment: {
		pattern: /\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,
		greedy: !0
	},
	string: {
		pattern: /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
		greedy: !0
	},
	"class-name": {
		pattern: /(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,
		lookbehind: !0
	},
	keyword: /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,
	function: /\b[a-z_]\w*(?=\s*\()/i,
	number: /(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,
	operator: />>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/
}), u.default.languages.insertBefore("c", "string", { char: {
	pattern: /'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/,
	greedy: !0
} }), u.default.languages.insertBefore("c", "string", { macro: {
	pattern: /(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,
	lookbehind: !0,
	greedy: !0,
	alias: "property",
	inside: {
		string: [{
			pattern: /^(#\s*include\s*)<[^>]+>/,
			lookbehind: !0
		}, u.default.languages.c.string],
		char: u.default.languages.c.char,
		comment: u.default.languages.c.comment,
		"macro-name": [{
			pattern: /(^#\s*define\s+)\w+\b(?!\()/i,
			lookbehind: !0
		}, {
			pattern: /(^#\s*define\s+)\w+\b(?=\()/i,
			lookbehind: !0,
			alias: "function"
		}],
		directive: {
			pattern: /^(#\s*)[a-z]+/,
			lookbehind: !0,
			alias: "keyword"
		},
		"directive-hash": /^#/,
		punctuation: /##|\\(?=[\r\n])/,
		expression: {
			pattern: /\S[\s\S]*/,
			inside: u.default.languages.c
		}
	}
} }), u.default.languages.insertBefore("c", "function", { constant: /\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/ }), delete u.default.languages.c.boolean, (function(e) {
	var t = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
	e.languages.css = {
		comment: /\/\*[\s\S]*?\*\//,
		atrule: {
			pattern: RegExp("@[\\w-](?:[^;{\\s\"']|\\s+(?!\\s)|" + t.source + ")*?(?:;|(?=\\s*\\{))"),
			inside: {
				rule: /^@[\w-]+/,
				"selector-function-argument": {
					pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
					lookbehind: !0,
					alias: "selector"
				},
				keyword: {
					pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
					lookbehind: !0
				}
			}
		},
		url: {
			pattern: RegExp("\\burl\\((?:" + t.source + "|(?:[^\\\\\\r\\n()\"']|\\\\[\\s\\S])*)\\)", "i"),
			greedy: !0,
			inside: {
				function: /^url/i,
				punctuation: /^\(|\)$/,
				string: {
					pattern: RegExp("^" + t.source + "$"),
					alias: "url"
				}
			}
		},
		selector: {
			pattern: RegExp("(^|[{}\\s])[^{}\\s](?:[^{};\"'\\s]|\\s+(?![\\s{])|" + t.source + ")*(?=\\s*\\{)"),
			lookbehind: !0
		},
		string: {
			pattern: t,
			greedy: !0
		},
		property: {
			pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
			lookbehind: !0
		},
		important: /!important\b/i,
		function: {
			pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
			lookbehind: !0
		},
		punctuation: /[(){};:,]/
	}, e.languages.css.atrule.inside.rest = e.languages.css;
	var n = e.languages.markup;
	n && (n.tag.addInlined("style", "css"), n.tag.addAttribute("style", "css"));
})(u.default), u.default.languages.objectivec = u.default.languages.extend("c", {
	string: {
		pattern: /@?"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
		greedy: !0
	},
	keyword: /\b(?:asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|in|inline|int|long|register|return|self|short|signed|sizeof|static|struct|super|switch|typedef|typeof|union|unsigned|void|volatile|while)\b|(?:@interface|@end|@implementation|@protocol|@class|@public|@protected|@private|@property|@try|@catch|@finally|@throw|@synthesize|@dynamic|@selector)\b/,
	operator: /-[->]?|\+\+?|!=?|<<?=?|>>?=?|==?|&&?|\|\|?|[~^%?*\/@]/
}), delete u.default.languages.objectivec["class-name"], u.default.languages.objc = u.default.languages.objectivec, u.default.languages.sql = {
	comment: {
		pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,
		lookbehind: !0
	},
	variable: [{
		pattern: /@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,
		greedy: !0
	}, /@[\w.$]+/],
	string: {
		pattern: /(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,
		greedy: !0,
		lookbehind: !0
	},
	identifier: {
		pattern: /(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,
		greedy: !0,
		lookbehind: !0,
		inside: { punctuation: /^`|`$/ }
	},
	function: /\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,
	keyword: /\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,
	boolean: /\b(?:FALSE|NULL|TRUE)\b/i,
	number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,
	operator: /[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,
	punctuation: /[;[\]()`,.]/
}, (function(e) {
	var t = e.languages.powershell = {
		comment: [{
			pattern: /(^|[^`])<#[\s\S]*?#>/,
			lookbehind: !0
		}, {
			pattern: /(^|[^`])#.*/,
			lookbehind: !0
		}],
		string: [{
			pattern: /"(?:`[\s\S]|[^`"])*"/,
			greedy: !0,
			inside: null
		}, {
			pattern: /'(?:[^']|'')*'/,
			greedy: !0
		}],
		namespace: /\[[a-z](?:\[(?:\[[^\]]*\]|[^\[\]])*\]|[^\[\]])*\]/i,
		boolean: /\$(?:false|true)\b/i,
		variable: /\$\w+\b/,
		function: [/\b(?:Add|Approve|Assert|Backup|Block|Checkpoint|Clear|Close|Compare|Complete|Compress|Confirm|Connect|Convert|ConvertFrom|ConvertTo|Copy|Debug|Deny|Disable|Disconnect|Dismount|Edit|Enable|Enter|Exit|Expand|Export|Find|ForEach|Format|Get|Grant|Group|Hide|Import|Initialize|Install|Invoke|Join|Limit|Lock|Measure|Merge|Move|New|Open|Optimize|Out|Ping|Pop|Protect|Publish|Push|Read|Receive|Redo|Register|Remove|Rename|Repair|Request|Reset|Resize|Resolve|Restart|Restore|Resume|Revoke|Save|Search|Select|Send|Set|Show|Skip|Sort|Split|Start|Step|Stop|Submit|Suspend|Switch|Sync|Tee|Test|Trace|Unblock|Undo|Uninstall|Unlock|Unprotect|Unpublish|Unregister|Update|Use|Wait|Watch|Where|Write)-[a-z]+\b/i, /\b(?:ac|cat|chdir|clc|cli|clp|clv|compare|copy|cp|cpi|cpp|cvpa|dbp|del|diff|dir|ebp|echo|epal|epcsv|epsn|erase|fc|fl|ft|fw|gal|gbp|gc|gci|gcs|gdr|gi|gl|gm|gp|gps|group|gsv|gu|gv|gwmi|iex|ii|ipal|ipcsv|ipsn|irm|iwmi|iwr|kill|lp|ls|measure|mi|mount|move|mp|mv|nal|ndr|ni|nv|ogv|popd|ps|pushd|pwd|rbp|rd|rdr|ren|ri|rm|rmdir|rni|rnp|rp|rv|rvpa|rwmi|sal|saps|sasv|sbp|sc|select|set|shcm|si|sl|sleep|sls|sort|sp|spps|spsv|start|sv|swmi|tee|trcm|type|write)\b/i],
		keyword: /\b(?:Begin|Break|Catch|Class|Continue|Data|Define|Do|DynamicParam|Else|ElseIf|End|Exit|Filter|Finally|For|ForEach|From|Function|If|InlineScript|Parallel|Param|Process|Return|Sequence|Switch|Throw|Trap|Try|Until|Using|Var|While|Workflow)\b/i,
		operator: {
			pattern: /(^|\W)(?:!|-(?:b?(?:and|x?or)|as|(?:Not)?(?:Contains|In|Like|Match)|eq|ge|gt|is(?:Not)?|Join|le|lt|ne|not|Replace|sh[lr])\b|-[-=]?|\+[+=]?|[*\/%]=?)/i,
			lookbehind: !0
		},
		punctuation: /[|{}[\];(),.]/
	};
	t.string[0].inside = {
		function: {
			pattern: /(^|[^`])\$\((?:\$\([^\r\n()]*\)|(?!\$\()[^\r\n)])*\)/,
			lookbehind: !0,
			inside: t
		},
		boolean: t.boolean,
		variable: t.variable
	};
})(u.default), u.default.languages.python = {
	comment: {
		pattern: /(^|[^\\])#.*/,
		lookbehind: !0,
		greedy: !0
	},
	"string-interpolation": {
		pattern: /(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,
		greedy: !0,
		inside: {
			interpolation: {
				pattern: /((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,
				lookbehind: !0,
				inside: {
					"format-spec": {
						pattern: /(:)[^:(){}]+(?=\}$)/,
						lookbehind: !0
					},
					"conversion-option": {
						pattern: /![sra](?=[:}]$)/,
						alias: "punctuation"
					},
					rest: null
				}
			},
			string: /[\s\S]+/
		}
	},
	"triple-quoted-string": {
		pattern: /(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,
		greedy: !0,
		alias: "string"
	},
	string: {
		pattern: /(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,
		greedy: !0
	},
	function: {
		pattern: /((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,
		lookbehind: !0
	},
	"class-name": {
		pattern: /(\bclass\s+)\w+/i,
		lookbehind: !0
	},
	decorator: {
		pattern: /(^[\t ]*)@\w+(?:\.\w+)*/m,
		lookbehind: !0,
		alias: ["annotation", "punctuation"],
		inside: { punctuation: /\./ }
	},
	keyword: /\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,
	builtin: /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,
	boolean: /\b(?:False|None|True)\b/,
	number: /\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,
	operator: /[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,
	punctuation: /[{}[\];(),.:]/
}, u.default.languages.python["string-interpolation"].inside.interpolation.inside.rest = u.default.languages.python, u.default.languages.py = u.default.languages.python, (function(e) {
	for (var t = "\\/\\*(?:[^*/]|\\*(?!\\/)|\\/(?!\\*)|<self>)*\\*\\/", n = 0; n < 2; n++) t = t.replace(/<self>/g, function() {
		return t;
	});
	t = t.replace(/<self>/g, function() {
		return "[^\\s\\S]";
	}), e.languages.rust = {
		comment: [{
			pattern: RegExp("(^|[^\\\\])" + t),
			lookbehind: !0,
			greedy: !0
		}, {
			pattern: /(^|[^\\:])\/\/.*/,
			lookbehind: !0,
			greedy: !0
		}],
		string: {
			pattern: /b?"(?:\\[\s\S]|[^\\"])*"|b?r(#*)"(?:[^"]|"(?!\1))*"\1/,
			greedy: !0
		},
		char: {
			pattern: /b?'(?:\\(?:x[0-7][\da-fA-F]|u\{(?:[\da-fA-F]_*){1,6}\}|.)|[^\\\r\n\t'])'/,
			greedy: !0
		},
		attribute: {
			pattern: /#!?\[(?:[^\[\]"]|"(?:\\[\s\S]|[^\\"])*")*\]/,
			greedy: !0,
			alias: "attr-name",
			inside: { string: null }
		},
		"closure-params": {
			pattern: /([=(,:]\s*|\bmove\s*)\|[^|]*\||\|[^|]*\|(?=\s*(?:\{|->))/,
			lookbehind: !0,
			greedy: !0,
			inside: {
				"closure-punctuation": {
					pattern: /^\||\|$/,
					alias: "punctuation"
				},
				rest: null
			}
		},
		"lifetime-annotation": {
			pattern: /'\w+/,
			alias: "symbol"
		},
		"fragment-specifier": {
			pattern: /(\$\w+:)[a-z]+/,
			lookbehind: !0,
			alias: "punctuation"
		},
		variable: /\$\w+/,
		"function-definition": {
			pattern: /(\bfn\s+)\w+/,
			lookbehind: !0,
			alias: "function"
		},
		"type-definition": {
			pattern: /(\b(?:enum|struct|trait|type|union)\s+)\w+/,
			lookbehind: !0,
			alias: "class-name"
		},
		"module-declaration": [{
			pattern: /(\b(?:crate|mod)\s+)[a-z][a-z_\d]*/,
			lookbehind: !0,
			alias: "namespace"
		}, {
			pattern: /(\b(?:crate|self|super)\s*)::\s*[a-z][a-z_\d]*\b(?:\s*::(?:\s*[a-z][a-z_\d]*\s*::)*)?/,
			lookbehind: !0,
			alias: "namespace",
			inside: { punctuation: /::/ }
		}],
		keyword: [/\b(?:Self|abstract|as|async|await|become|box|break|const|continue|crate|do|dyn|else|enum|extern|final|fn|for|if|impl|in|let|loop|macro|match|mod|move|mut|override|priv|pub|ref|return|self|static|struct|super|trait|try|type|typeof|union|unsafe|unsized|use|virtual|where|while|yield)\b/, /\b(?:bool|char|f(?:32|64)|[ui](?:8|16|32|64|128|size)|str)\b/],
		function: /\b[a-z_]\w*(?=\s*(?:::\s*<|\())/,
		macro: {
			pattern: /\b\w+!/,
			alias: "property"
		},
		constant: /\b[A-Z_][A-Z_\d]+\b/,
		"class-name": /\b[A-Z]\w*\b/,
		namespace: {
			pattern: /(?:\b[a-z][a-z_\d]*\s*::\s*)*\b[a-z][a-z_\d]*\s*::(?!\s*<)/,
			inside: { punctuation: /::/ }
		},
		number: /\b(?:0x[\dA-Fa-f](?:_?[\dA-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|(?:(?:\d(?:_?\d)*)?\.)?\d(?:_?\d)*(?:[Ee][+-]?\d+)?)(?:_?(?:f32|f64|[iu](?:8|16|32|64|size)?))?\b/,
		boolean: /\b(?:false|true)\b/,
		punctuation: /->|\.\.=|\.{1,3}|::|[{}[\];(),:]/,
		operator: /[-+*\/%!^]=?|=[=>]?|&[&=]?|\|[|=]?|<<?=?|>>?=?|[@?]/
	}, e.languages.rust["closure-params"].inside.rest = e.languages.rust, e.languages.rust.attribute.inside.string = e.languages.rust.string;
})(u.default), u.default.languages.swift = {
	comment: {
		pattern: /(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/,
		lookbehind: !0,
		greedy: !0
	},
	"string-literal": [{
		pattern: RegExp("(^|[^\"#])(?:\"(?:\\\\(?:\\((?:[^()]|\\([^()]*\\))*\\)|\\r\\n|[^(])|[^\\\\\\r\\n\"])*\"|\"\"\"(?:\\\\(?:\\((?:[^()]|\\([^()]*\\))*\\)|[^(])|[^\\\\\"]|\"(?!\"\"))*\"\"\")(?![\"#])"),
		lookbehind: !0,
		greedy: !0,
		inside: {
			interpolation: {
				pattern: /(\\\()(?:[^()]|\([^()]*\))*(?=\))/,
				lookbehind: !0,
				inside: null
			},
			"interpolation-punctuation": {
				pattern: /^\)|\\\($/,
				alias: "punctuation"
			},
			punctuation: /\\(?=[\r\n])/,
			string: /[\s\S]+/
		}
	}, {
		pattern: RegExp("(^|[^\"#])(#+)(?:\"(?:\\\\(?:#+\\((?:[^()]|\\([^()]*\\))*\\)|\\r\\n|[^#])|[^\\\\\\r\\n])*?\"|\"\"\"(?:\\\\(?:#+\\((?:[^()]|\\([^()]*\\))*\\)|[^#])|[^\\\\])*?\"\"\")\\2"),
		lookbehind: !0,
		greedy: !0,
		inside: {
			interpolation: {
				pattern: /(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/,
				lookbehind: !0,
				inside: null
			},
			"interpolation-punctuation": {
				pattern: /^\)|\\#+\($/,
				alias: "punctuation"
			},
			string: /[\s\S]+/
		}
	}],
	directive: {
		pattern: RegExp("#(?:(?:elseif|if)\\b(?:[ 	]*(?:![ \\t]*)?(?:\\b\\w+\\b(?:[ \\t]*\\((?:[^()]|\\([^()]*\\))*\\))?|\\((?:[^()]|\\([^()]*\\))*\\))(?:[ \\t]*(?:&&|\\|\\|))?)+|(?:else|endif)\\b)"),
		alias: "property",
		inside: {
			"directive-name": /^#\w+/,
			boolean: /\b(?:false|true)\b/,
			number: /\b\d+(?:\.\d+)*\b/,
			operator: /!|&&|\|\||[<>]=?/,
			punctuation: /[(),]/
		}
	},
	literal: {
		pattern: /#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/,
		alias: "constant"
	},
	"other-directive": {
		pattern: /#\w+\b/,
		alias: "property"
	},
	attribute: {
		pattern: /@\w+/,
		alias: "atrule"
	},
	"function-definition": {
		pattern: /(\bfunc\s+)\w+/,
		lookbehind: !0,
		alias: "function"
	},
	label: {
		pattern: /\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/,
		lookbehind: !0,
		alias: "important"
	},
	keyword: /\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/,
	boolean: /\b(?:false|true)\b/,
	nil: {
		pattern: /\bnil\b/,
		alias: "constant"
	},
	"short-argument": /\$\d+\b/,
	omit: {
		pattern: /\b_\b/,
		alias: "keyword"
	},
	number: /\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i,
	"class-name": /\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/,
	function: /\b[a-z_]\w*(?=\s*\()/i,
	constant: /\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/,
	operator: /[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/,
	punctuation: /[{}[\]();,.:\\]/
}, u.default.languages.swift["string-literal"].forEach(function(e) {
	e.inside.interpolation.inside = u.default.languages.swift;
}), (function(e) {
	e.languages.typescript = e.languages.extend("javascript", {
		"class-name": {
			pattern: /(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,
			lookbehind: !0,
			greedy: !0,
			inside: null
		},
		builtin: /\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/
	}), e.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/, /\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/, /\btype\b(?=\s*(?:[\{*]|$))/), delete e.languages.typescript.parameter, delete e.languages.typescript["literal-property"];
	var t = e.languages.extend("typescript", {});
	delete t["class-name"], e.languages.typescript["class-name"].inside = t, e.languages.insertBefore("typescript", "function", {
		decorator: {
			pattern: /@[$\w\xA0-\uFFFF]+/,
			inside: {
				at: {
					pattern: /^@/,
					alias: "operator"
				},
				function: /^[\s\S]+/
			}
		},
		"generic-function": {
			pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,
			greedy: !0,
			inside: {
				function: /^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,
				generic: {
					pattern: /<[\s\S]+/,
					alias: "class-name",
					inside: t
				}
			}
		}
	}), e.languages.ts = e.languages.typescript;
})(u.default), (function(e) {
	var t = /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/, n = "(?:[a-z]\\w*\\s*\\.\\s*)*(?:[A-Z]\\w*\\s*\\.\\s*)*", r = {
		pattern: RegExp("(^|[^\\w.])" + n + "[A-Z](?:[\\d_A-Z]*[a-z]\\w*)?\\b"),
		lookbehind: !0,
		inside: {
			namespace: {
				pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,
				inside: { punctuation: /\./ }
			},
			punctuation: /\./
		}
	};
	e.languages.java = e.languages.extend("clike", {
		string: {
			pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"/,
			lookbehind: !0,
			greedy: !0
		},
		"class-name": [
			r,
			{
				pattern: RegExp("(^|[^\\w.])" + n + "[A-Z]\\w*(?=\\s+\\w+\\s*[;,=()]|\\s*(?:\\[[\\s,]*\\]\\s*)?::\\s*new\\b)"),
				lookbehind: !0,
				inside: r.inside
			},
			{
				pattern: RegExp("(\\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\\s+)" + n + "[A-Z]\\w*\\b"),
				lookbehind: !0,
				inside: r.inside
			}
		],
		keyword: t,
		function: [e.languages.clike.function, {
			pattern: /(::\s*)[a-z_]\w*/,
			lookbehind: !0
		}],
		number: /\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i,
		operator: {
			pattern: /(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m,
			lookbehind: !0
		},
		constant: /\b[A-Z][A-Z_\d]+\b/
	}), e.languages.insertBefore("java", "string", {
		"triple-quoted-string": {
			pattern: /"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/,
			greedy: !0,
			alias: "string"
		},
		char: {
			pattern: /'(?:\\.|[^'\\\r\n]){1,6}'/,
			greedy: !0
		}
	}), e.languages.insertBefore("java", "class-name", {
		annotation: {
			pattern: /(^|[^.])@\w+(?:\s*\.\s*\w+)*/,
			lookbehind: !0,
			alias: "punctuation"
		},
		generics: {
			pattern: /<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/,
			inside: {
				"class-name": r,
				keyword: t,
				punctuation: /[<>(),.:]/,
				operator: /[?&|]/
			}
		},
		import: [{
			pattern: RegExp("(\\bimport\\s+)" + n + "(?:[A-Z]\\w*|\\*)(?=\\s*;)"),
			lookbehind: !0,
			inside: {
				namespace: r.inside.namespace,
				punctuation: /\./,
				operator: /\*/,
				"class-name": /\w+/
			}
		}, {
			pattern: RegExp("(\\bimport\\s+static\\s+)" + n + "(?:\\w+|\\*)(?=\\s*;)"),
			lookbehind: !0,
			alias: "static",
			inside: {
				namespace: r.inside.namespace,
				static: /\b\w+$/,
				punctuation: /\./,
				operator: /\*/,
				"class-name": /\w+/
			}
		}],
		namespace: {
			pattern: RegExp("(\\b(?:exports|import(?:\\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\\s+)(?!<keyword>)[a-z]\\w*(?:\\.[a-z]\\w*)*\\.?".replace(/<keyword>/g, function() {
				return t.source;
			})),
			lookbehind: !0,
			inside: { punctuation: /\./ }
		}
	});
})(u.default), (function(e) {
	var t = /\b(?:alignas|alignof|asm|auto|bool|break|case|catch|char|char16_t|char32_t|char8_t|class|co_await|co_return|co_yield|compl|concept|const|const_cast|consteval|constexpr|constinit|continue|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|final|float|for|friend|goto|if|import|inline|int|int16_t|int32_t|int64_t|int8_t|long|module|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|register|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|try|typedef|typeid|typename|uint16_t|uint32_t|uint64_t|uint8_t|union|unsigned|using|virtual|void|volatile|wchar_t|while)\b/, n = "\\b(?!<keyword>)\\w+(?:\\s*\\.\\s*\\w+)*\\b".replace(/<keyword>/g, function() {
		return t.source;
	});
	e.languages.cpp = e.languages.extend("c", {
		"class-name": [
			{
				pattern: RegExp("(\\b(?:class|concept|enum|struct|typename)\\s+)(?!<keyword>)\\w+".replace(/<keyword>/g, function() {
					return t.source;
				})),
				lookbehind: !0
			},
			/\b[A-Z]\w*(?=\s*::\s*\w+\s*\()/,
			/\b[A-Z_]\w*(?=\s*::\s*~\w+\s*\()/i,
			/\b\w+(?=\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>\s*::\s*\w+\s*\()/
		],
		keyword: t,
		number: {
			pattern: /(?:\b0b[01']+|\b0x(?:[\da-f']+(?:\.[\da-f']*)?|\.[\da-f']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/i,
			greedy: !0
		},
		operator: />>=?|<<=?|->|--|\+\+|&&|\|\||[?:~]|<=>|[-+*/%&|^!=<>]=?|\b(?:and|and_eq|bitand|bitor|not|not_eq|or|or_eq|xor|xor_eq)\b/,
		boolean: /\b(?:false|true)\b/
	}), e.languages.insertBefore("cpp", "string", {
		module: {
			pattern: RegExp("(\\b(?:import|module)\\s+)(?:\"(?:\\\\(?:\\r\\n|[\\s\\S])|[^\"\\\\\\r\\n])*\"|<[^<>\\r\\n]*>|" + "<mod-name>(?:\\s*:\\s*<mod-name>)?|:\\s*<mod-name>".replace(/<mod-name>/g, function() {
				return n;
			}) + ")"),
			lookbehind: !0,
			greedy: !0,
			inside: {
				string: /^[<"][\s\S]+/,
				operator: /:/,
				punctuation: /\./
			}
		},
		"raw-string": {
			pattern: /R"([^()\\ ]{0,16})\([\s\S]*?\)\1"/,
			alias: "string",
			greedy: !0
		}
	}), e.languages.insertBefore("cpp", "keyword", { "generic-function": {
		pattern: /\b(?!operator\b)[a-z_]\w*\s*<(?:[^<>]|<[^<>]*>)*>(?=\s*\()/i,
		inside: {
			function: /^\w+/,
			generic: {
				pattern: /<[\s\S]+/,
				alias: "class-name",
				inside: e.languages.cpp
			}
		}
	} }), e.languages.insertBefore("cpp", "operator", { "double-colon": {
		pattern: /::/,
		alias: "punctuation"
	} }), e.languages.insertBefore("cpp", "class-name", { "base-clause": {
		pattern: /(\b(?:class|struct)\s+\w+\s*:\s*)[^;{}"'\s]+(?:\s+[^;{}"'\s]+)*(?=\s*[;{])/,
		lookbehind: !0,
		greedy: !0,
		inside: e.languages.extend("cpp", {})
	} }), e.languages.insertBefore("inside", "double-colon", { "class-name": /\b[a-z_]\w*\b(?!\s*::)/i }, e.languages.cpp["base-clause"]);
})(u.default), (function(e) {
	function t(e, t) {
		return "___" + e.toUpperCase() + t + "___";
	}
	Object.defineProperties(e.languages["markup-templating"] = {}, {
		buildPlaceholders: { value: function(n, r, i, a) {
			if (n.language === r) {
				var o = n.tokenStack = [];
				n.code = n.code.replace(i, function(e) {
					if (typeof a == "function" && !a(e)) return e;
					for (var i = o.length, s; n.code.indexOf(s = t(r, i)) !== -1;) ++i;
					return o[i] = e, s;
				}), n.grammar = e.languages.markup;
			}
		} },
		tokenizePlaceholders: { value: function(n, r) {
			if (n.language !== r || !n.tokenStack) return;
			n.grammar = e.languages[r];
			var i = 0, a = Object.keys(n.tokenStack);
			function o(s) {
				for (var c = 0; c < s.length && !(i >= a.length); c++) {
					var l = s[c];
					if (typeof l == "string" || l.content && typeof l.content == "string") {
						var u = a[i], d = n.tokenStack[u], f = typeof l == "string" ? l : l.content, p = t(r, u), m = f.indexOf(p);
						if (m > -1) {
							++i;
							var h = f.substring(0, m), g = new e.Token(r, e.tokenize(d, n.grammar), "language-" + r, d), _ = f.substring(m + p.length), v = [];
							h && v.push.apply(v, o([h])), v.push(g), _ && v.push.apply(v, o([_])), typeof l == "string" ? s.splice.apply(s, [c, 1].concat(v)) : l.content = v;
						}
					} else l.content && o(l.content);
				}
				return s;
			}
			o(n.tokens);
		} }
	});
})(u.default), (function(e) {
	e.languages.ruby = e.languages.extend("clike", {
		comment: {
			pattern: /#.*|^=begin\s[\s\S]*?^=end/m,
			greedy: !0
		},
		"class-name": {
			pattern: /(\b(?:class|module)\s+|\bcatch\s+\()[\w.\\]+|\b[A-Z_]\w*(?=\s*\.\s*new\b)/,
			lookbehind: !0,
			inside: { punctuation: /[.\\]/ }
		},
		keyword: /\b(?:BEGIN|END|alias|and|begin|break|case|class|def|define_method|defined|do|each|else|elsif|end|ensure|extend|for|if|in|include|module|new|next|nil|not|or|prepend|private|protected|public|raise|redo|require|rescue|retry|return|self|super|then|throw|undef|unless|until|when|while|yield)\b/,
		operator: /\.{2,3}|&\.|===|<?=>|[!=]?~|(?:&&|\|\||<<|>>|\*\*|[+\-*/%<>!^&|=])=?|[?:]/,
		punctuation: /[(){}[\].,;]/
	}), e.languages.insertBefore("ruby", "operator", { "double-colon": {
		pattern: /::/,
		alias: "punctuation"
	} });
	var t = {
		pattern: /((?:^|[^\\])(?:\\{2})*)#\{(?:[^{}]|\{[^{}]*\})*\}/,
		lookbehind: !0,
		inside: {
			content: {
				pattern: /^(#\{)[\s\S]+(?=\}$)/,
				lookbehind: !0,
				inside: e.languages.ruby
			},
			delimiter: {
				pattern: /^#\{|\}$/,
				alias: "punctuation"
			}
		}
	};
	delete e.languages.ruby.function;
	var n = "(?:([^a-zA-Z0-9\\s{(\\[<=])(?:(?!\\1)[^\\\\]|\\\\[\\s\\S])*\\1|\\((?:[^()\\\\]|\\\\[\\s\\S]|\\((?:[^()\\\\]|\\\\[\\s\\S])*\\))*\\)|\\{(?:[^{}\\\\]|\\\\[\\s\\S]|\\{(?:[^{}\\\\]|\\\\[\\s\\S])*\\})*\\}|\\[(?:[^\\[\\]\\\\]|\\\\[\\s\\S]|\\[(?:[^\\[\\]\\\\]|\\\\[\\s\\S])*\\])*\\]|<(?:[^<>\\\\]|\\\\[\\s\\S]|<(?:[^<>\\\\]|\\\\[\\s\\S])*>)*>)", r = "(?:\"(?:\\\\.|[^\"\\\\\\r\\n])*\"|(?:\\b[a-zA-Z_]\\w*|[^\\s\\0-\\x7F]+)[?!]?|\\$.)";
	e.languages.insertBefore("ruby", "keyword", {
		"regex-literal": [{
			pattern: RegExp("%r" + n + "[egimnosux]{0,6}"),
			greedy: !0,
			inside: {
				interpolation: t,
				regex: /[\s\S]+/
			}
		}, {
			pattern: /(^|[^/])\/(?!\/)(?:\[[^\r\n\]]+\]|\\.|[^[/\\\r\n])+\/[egimnosux]{0,6}(?=\s*(?:$|[\r\n,.;})#]))/,
			lookbehind: !0,
			greedy: !0,
			inside: {
				interpolation: t,
				regex: /[\s\S]+/
			}
		}],
		variable: /[@$]+[a-zA-Z_]\w*(?:[?!]|\b)/,
		symbol: [{
			pattern: RegExp("(^|[^:]):" + r),
			lookbehind: !0,
			greedy: !0
		}, {
			pattern: RegExp("([\\r\\n{(,][ \\t]*)" + r + "(?=:(?!:))"),
			lookbehind: !0,
			greedy: !0
		}],
		"method-definition": {
			pattern: /(\bdef\s+)\w+(?:\s*\.\s*\w+)?/,
			lookbehind: !0,
			inside: {
				function: /\b\w+$/,
				keyword: /^self\b/,
				"class-name": /^\w+/,
				punctuation: /\./
			}
		}
	}), e.languages.insertBefore("ruby", "string", {
		"string-literal": [
			{
				pattern: RegExp("%[qQiIwWs]?" + n),
				greedy: !0,
				inside: {
					interpolation: t,
					string: /[\s\S]+/
				}
			},
			{
				pattern: /("|')(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|(?!\1)[^\\#\r\n])*\1/,
				greedy: !0,
				inside: {
					interpolation: t,
					string: /[\s\S]+/
				}
			},
			{
				pattern: /<<[-~]?([a-z_]\w*)[\r\n](?:.*[\r\n])*?[\t ]*\1/i,
				alias: "heredoc-string",
				greedy: !0,
				inside: {
					delimiter: {
						pattern: /^<<[-~]?[a-z_]\w*|\b[a-z_]\w*$/i,
						inside: {
							symbol: /\b\w+/,
							punctuation: /^<<[-~]?/
						}
					},
					interpolation: t,
					string: /[\s\S]+/
				}
			},
			{
				pattern: /<<[-~]?'([a-z_]\w*)'[\r\n](?:.*[\r\n])*?[\t ]*\1/i,
				alias: "heredoc-string",
				greedy: !0,
				inside: {
					delimiter: {
						pattern: /^<<[-~]?'[a-z_]\w*'|\b[a-z_]\w*$/i,
						inside: {
							symbol: /\b\w+/,
							punctuation: /^<<[-~]?'|'$/
						}
					},
					string: /[\s\S]+/
				}
			}
		],
		"command-literal": [{
			pattern: RegExp("%x" + n),
			greedy: !0,
			inside: {
				interpolation: t,
				command: {
					pattern: /[\s\S]+/,
					alias: "string"
				}
			}
		}, {
			pattern: /`(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|[^\\`#\r\n])*`/,
			greedy: !0,
			inside: {
				interpolation: t,
				command: {
					pattern: /[\s\S]+/,
					alias: "string"
				}
			}
		}]
	}), delete e.languages.ruby.string, e.languages.insertBefore("ruby", "number", {
		builtin: /\b(?:Array|Bignum|Binding|Class|Continuation|Dir|Exception|FalseClass|File|Fixnum|Float|Hash|IO|Integer|MatchData|Method|Module|NilClass|Numeric|Object|Proc|Range|Regexp|Stat|String|Struct|Symbol|TMS|Thread|ThreadGroup|Time|TrueClass)\b/,
		constant: /\b[A-Z][A-Z0-9_]*(?:[?!]|\b)/
	}), e.languages.rb = e.languages.ruby;
})(u.default), (function(e) {
	var t = /\/\*[\s\S]*?\*\/|\/\/.*|#(?!\[).*/, n = [
		{
			pattern: /\b(?:false|true)\b/i,
			alias: "boolean"
		},
		{
			pattern: /(::\s*)\b[a-z_]\w*\b(?!\s*\()/i,
			greedy: !0,
			lookbehind: !0
		},
		{
			pattern: /(\b(?:case|const)\s+)\b[a-z_]\w*(?=\s*[;=])/i,
			greedy: !0,
			lookbehind: !0
		},
		/\b(?:null)\b/i,
		/\b[A-Z_][A-Z0-9_]*\b(?!\s*\()/
	], r = /\b0b[01]+(?:_[01]+)*\b|\b0o[0-7]+(?:_[0-7]+)*\b|\b0x[\da-f]+(?:_[\da-f]+)*\b|(?:\b\d+(?:_\d+)*\.?(?:\d+(?:_\d+)*)?|\B\.\d+)(?:e[+-]?\d+)?/i, i = /<?=>|\?\?=?|\.{3}|\??->|[!=]=?=?|::|\*\*=?|--|\+\+|&&|\|\||<<|>>|[?~]|[/^|%*&<>.+-]=?/, a = /[{}\[\](),:;]/;
	e.languages.php = {
		delimiter: {
			pattern: /\?>$|^<\?(?:php(?=\s)|=)?/i,
			alias: "important"
		},
		comment: t,
		variable: /\$+(?:\w+\b|(?=\{))/,
		package: {
			pattern: /(namespace\s+|use\s+(?:function\s+)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
			lookbehind: !0,
			inside: { punctuation: /\\/ }
		},
		"class-name-definition": {
			pattern: /(\b(?:class|enum|interface|trait)\s+)\b[a-z_]\w*(?!\\)\b/i,
			lookbehind: !0,
			alias: "class-name"
		},
		"function-definition": {
			pattern: /(\bfunction\s+)[a-z_]\w*(?=\s*\()/i,
			lookbehind: !0,
			alias: "function"
		},
		keyword: [
			{
				pattern: /(\(\s*)\b(?:array|bool|boolean|float|int|integer|object|string)\b(?=\s*\))/i,
				alias: "type-casting",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /([(,?]\s*)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|object|self|static|string)\b(?=\s*\$)/i,
				alias: "type-hint",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /(\)\s*:\s*(?:\?\s*)?)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|never|object|self|static|string|void)\b/i,
				alias: "return-type",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /\b(?:array(?!\s*\()|bool|float|int|iterable|mixed|object|string|void)\b/i,
				alias: "type-declaration",
				greedy: !0
			},
			{
				pattern: /(\|\s*)(?:false|null)\b|\b(?:false|null)(?=\s*\|)/i,
				alias: "type-declaration",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /\b(?:parent|self|static)(?=\s*::)/i,
				alias: "static-context",
				greedy: !0
			},
			{
				pattern: /(\byield\s+)from\b/i,
				lookbehind: !0
			},
			/\bclass\b/i,
			{
				pattern: /((?:^|[^\s>:]|(?:^|[^-])>|(?:^|[^:]):)\s*)\b(?:abstract|and|array|as|break|callable|case|catch|clone|const|continue|declare|default|die|do|echo|else|elseif|empty|enddeclare|endfor|endforeach|endif|endswitch|endwhile|enum|eval|exit|extends|final|finally|fn|for|foreach|function|global|goto|if|implements|include|include_once|instanceof|insteadof|interface|isset|list|match|namespace|never|new|or|parent|print|private|protected|public|readonly|require|require_once|return|self|static|switch|throw|trait|try|unset|use|var|while|xor|yield|__halt_compiler)\b/i,
				lookbehind: !0
			}
		],
		"argument-name": {
			pattern: /([(,]\s*)\b[a-z_]\w*(?=\s*:(?!:))/i,
			lookbehind: !0
		},
		"class-name": [
			{
				pattern: /(\b(?:extends|implements|instanceof|new(?!\s+self|\s+static))\s+|\bcatch\s*\()\b[a-z_]\w*(?!\\)\b/i,
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /(\|\s*)\b[a-z_]\w*(?!\\)\b/i,
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /\b[a-z_]\w*(?!\\)\b(?=\s*\|)/i,
				greedy: !0
			},
			{
				pattern: /(\|\s*)(?:\\?\b[a-z_]\w*)+\b/i,
				alias: "class-name-fully-qualified",
				greedy: !0,
				lookbehind: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /(?:\\?\b[a-z_]\w*)+\b(?=\s*\|)/i,
				alias: "class-name-fully-qualified",
				greedy: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /(\b(?:extends|implements|instanceof|new(?!\s+self\b|\s+static\b))\s+|\bcatch\s*\()(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
				alias: "class-name-fully-qualified",
				greedy: !0,
				lookbehind: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /\b[a-z_]\w*(?=\s*\$)/i,
				alias: "type-declaration",
				greedy: !0
			},
			{
				pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i,
				alias: ["class-name-fully-qualified", "type-declaration"],
				greedy: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /\b[a-z_]\w*(?=\s*::)/i,
				alias: "static-context",
				greedy: !0
			},
			{
				pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*::)/i,
				alias: ["class-name-fully-qualified", "static-context"],
				greedy: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /([(,?]\s*)[a-z_]\w*(?=\s*\$)/i,
				alias: "type-hint",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /([(,?]\s*)(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i,
				alias: ["class-name-fully-qualified", "type-hint"],
				greedy: !0,
				lookbehind: !0,
				inside: { punctuation: /\\/ }
			},
			{
				pattern: /(\)\s*:\s*(?:\?\s*)?)\b[a-z_]\w*(?!\\)\b/i,
				alias: "return-type",
				greedy: !0,
				lookbehind: !0
			},
			{
				pattern: /(\)\s*:\s*(?:\?\s*)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
				alias: ["class-name-fully-qualified", "return-type"],
				greedy: !0,
				lookbehind: !0,
				inside: { punctuation: /\\/ }
			}
		],
		constant: n,
		function: {
			pattern: /(^|[^\\\w])\\?[a-z_](?:[\w\\]*\w)?(?=\s*\()/i,
			lookbehind: !0,
			inside: { punctuation: /\\/ }
		},
		property: {
			pattern: /(->\s*)\w+/,
			lookbehind: !0
		},
		number: r,
		operator: i,
		punctuation: a
	};
	var o = {
		pattern: /\{\$(?:\{(?:\{[^{}]+\}|[^{}]+)\}|[^{}])+\}|(^|[^\\{])\$+(?:\w+(?:\[[^\r\n\[\]]+\]|->\w+)?)/,
		lookbehind: !0,
		inside: e.languages.php
	}, s = [
		{
			pattern: /<<<'([^']+)'[\r\n](?:.*[\r\n])*?\1;/,
			alias: "nowdoc-string",
			greedy: !0,
			inside: { delimiter: {
				pattern: /^<<<'[^']+'|[a-z_]\w*;$/i,
				alias: "symbol",
				inside: { punctuation: /^<<<'?|[';]$/ }
			} }
		},
		{
			pattern: /<<<(?:"([^"]+)"[\r\n](?:.*[\r\n])*?\1;|([a-z_]\w*)[\r\n](?:.*[\r\n])*?\2;)/i,
			alias: "heredoc-string",
			greedy: !0,
			inside: {
				delimiter: {
					pattern: /^<<<(?:"[^"]+"|[a-z_]\w*)|[a-z_]\w*;$/i,
					alias: "symbol",
					inside: { punctuation: /^<<<"?|[";]$/ }
				},
				interpolation: o
			}
		},
		{
			pattern: /`(?:\\[\s\S]|[^\\`])*`/,
			alias: "backtick-quoted-string",
			greedy: !0
		},
		{
			pattern: /'(?:\\[\s\S]|[^\\'])*'/,
			alias: "single-quoted-string",
			greedy: !0
		},
		{
			pattern: /"(?:\\[\s\S]|[^\\"])*"/,
			alias: "double-quoted-string",
			greedy: !0,
			inside: { interpolation: o }
		}
	];
	e.languages.insertBefore("php", "variable", {
		string: s,
		attribute: {
			pattern: /#\[(?:[^"'\/#]|\/(?![*/])|\/\/.*$|#(?!\[).*$|\/\*(?:[^*]|\*(?!\/))*\*\/|"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*')+\](?=\s*[a-z$#])/im,
			greedy: !0,
			inside: {
				"attribute-content": {
					pattern: /^(#\[)[\s\S]+(?=\]$)/,
					lookbehind: !0,
					inside: {
						comment: t,
						string: s,
						"attribute-class-name": [{
							pattern: /([^:]|^)\b[a-z_]\w*(?!\\)\b/i,
							alias: "class-name",
							greedy: !0,
							lookbehind: !0
						}, {
							pattern: /([^:]|^)(?:\\?\b[a-z_]\w*)+/i,
							alias: ["class-name", "class-name-fully-qualified"],
							greedy: !0,
							lookbehind: !0,
							inside: { punctuation: /\\/ }
						}],
						constant: n,
						number: r,
						operator: i,
						punctuation: a
					}
				},
				delimiter: {
					pattern: /^#\[|\]$/,
					alias: "punctuation"
				}
			}
		}
	}), e.hooks.add("before-tokenize", function(t) {
		/<\?/.test(t.code) && e.languages["markup-templating"].buildPlaceholders(t, "php", /<\?(?:[^"'/#]|\/(?![*/])|("|')(?:\\[\s\S]|(?!\1)[^\\])*\1|(?:\/\/|#(?!\[))(?:[^?\n\r]|\?(?!>))*(?=$|\?>|[\r\n])|#\[|\/\*(?:[^*]|\*(?!\/))*(?:\*\/|$))*?(?:\?>|$)/g);
	}), e.hooks.add("after-tokenize", function(t) {
		e.languages["markup-templating"].tokenizePlaceholders(t, "php");
	});
})(u.default), u.default.languages.go = u.default.languages.extend("clike", {
	string: {
		pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/,
		lookbehind: !0,
		greedy: !0
	},
	keyword: /\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/,
	boolean: /\b(?:_|false|iota|nil|true)\b/,
	number: [
		/\b0(?:b[01_]+|o[0-7_]+)i?\b/i,
		/\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i,
		/(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i
	],
	operator: /[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./,
	builtin: /\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/
}), u.default.languages.insertBefore("go", "string", { char: {
	pattern: /'(?:\\.|[^'\\\r\n]){0,10}'/,
	greedy: !0
} }), delete u.default.languages.go["class-name"], (function(e) {
	var t = "\\b(?:BASH|BASHOPTS|BASH_ALIASES|BASH_ARGC|BASH_ARGV|BASH_CMDS|BASH_COMPLETION_COMPAT_DIR|BASH_LINENO|BASH_REMATCH|BASH_SOURCE|BASH_VERSINFO|BASH_VERSION|COLORTERM|COLUMNS|COMP_WORDBREAKS|DBUS_SESSION_BUS_ADDRESS|DEFAULTS_PATH|DESKTOP_SESSION|DIRSTACK|DISPLAY|EUID|GDMSESSION|GDM_LANG|GNOME_KEYRING_CONTROL|GNOME_KEYRING_PID|GPG_AGENT_INFO|GROUPS|HISTCONTROL|HISTFILE|HISTFILESIZE|HISTSIZE|HOME|HOSTNAME|HOSTTYPE|IFS|INSTANCE|JOB|LANG|LANGUAGE|LC_ADDRESS|LC_ALL|LC_IDENTIFICATION|LC_MEASUREMENT|LC_MONETARY|LC_NAME|LC_NUMERIC|LC_PAPER|LC_TELEPHONE|LC_TIME|LESSCLOSE|LESSOPEN|LINES|LOGNAME|LS_COLORS|MACHTYPE|MAILCHECK|MANDATORY_PATH|NO_AT_BRIDGE|OLDPWD|OPTERR|OPTIND|ORBIT_SOCKETDIR|OSTYPE|PAPERSIZE|PATH|PIPESTATUS|PPID|PS1|PS2|PS3|PS4|PWD|RANDOM|REPLY|SECONDS|SELINUX_INIT|SESSION|SESSIONTYPE|SESSION_MANAGER|SHELL|SHELLOPTS|SHLVL|SSH_AUTH_SOCK|TERM|UID|UPSTART_EVENTS|UPSTART_INSTANCE|UPSTART_JOB|UPSTART_SESSION|USER|WINDOWID|XAUTHORITY|XDG_CONFIG_DIRS|XDG_CURRENT_DESKTOP|XDG_DATA_DIRS|XDG_GREETER_DATA_DIR|XDG_MENU_PREFIX|XDG_RUNTIME_DIR|XDG_SEAT|XDG_SEAT_PATH|XDG_SESSION_DESKTOP|XDG_SESSION_ID|XDG_SESSION_PATH|XDG_SESSION_TYPE|XDG_VTNR|XMODIFIERS)\\b", n = {
		pattern: /(^(["']?)\w+\2)[ \t]+\S.*/,
		lookbehind: !0,
		alias: "punctuation",
		inside: null
	}, r = {
		bash: n,
		environment: {
			pattern: RegExp("\\$" + t),
			alias: "constant"
		},
		variable: [
			{
				pattern: /\$?\(\([\s\S]+?\)\)/,
				greedy: !0,
				inside: {
					variable: [{
						pattern: /(^\$\(\([\s\S]+)\)\)/,
						lookbehind: !0
					}, /^\$\(\(/],
					number: /\b0x[\dA-Fa-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:[Ee]-?\d+)?/,
					operator: /--|\+\+|\*\*=?|<<=?|>>=?|&&|\|\||[=!+\-*/%<>^&|]=?|[?~:]/,
					punctuation: /\(\(?|\)\)?|,|;/
				}
			},
			{
				pattern: /\$\((?:\([^)]+\)|[^()])+\)|`[^`]+`/,
				greedy: !0,
				inside: { variable: /^\$\(|^`|\)$|`$/ }
			},
			{
				pattern: /\$\{[^}]+\}/,
				greedy: !0,
				inside: {
					operator: /:[-=?+]?|[!\/]|##?|%%?|\^\^?|,,?/,
					punctuation: /[\[\]]/,
					environment: {
						pattern: RegExp("(\\{)" + t),
						lookbehind: !0,
						alias: "constant"
					}
				}
			},
			/\$(?:\w+|[#?*!@$])/
		],
		entity: /\\(?:[abceEfnrtv\\"]|O?[0-7]{1,3}|U[0-9a-fA-F]{8}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{1,2})/
	};
	e.languages.bash = {
		shebang: {
			pattern: /^#!\s*\/.*/,
			alias: "important"
		},
		comment: {
			pattern: /(^|[^"{\\$])#.*/,
			lookbehind: !0
		},
		"function-name": [{
			pattern: /(\bfunction\s+)[\w-]+(?=(?:\s*\(?:\s*\))?\s*\{)/,
			lookbehind: !0,
			alias: "function"
		}, {
			pattern: /\b[\w-]+(?=\s*\(\s*\)\s*\{)/,
			alias: "function"
		}],
		"for-or-select": {
			pattern: /(\b(?:for|select)\s+)\w+(?=\s+in\s)/,
			alias: "variable",
			lookbehind: !0
		},
		"assign-left": {
			pattern: /(^|[\s;|&]|[<>]\()\w+(?:\.\w+)*(?=\+?=)/,
			inside: { environment: {
				pattern: RegExp("(^|[\\s;|&]|[<>]\\()" + t),
				lookbehind: !0,
				alias: "constant"
			} },
			alias: "variable",
			lookbehind: !0
		},
		parameter: {
			pattern: /(^|\s)-{1,2}(?:\w+:[+-]?)?\w+(?:\.\w+)*(?=[=\s]|$)/,
			alias: "variable",
			lookbehind: !0
		},
		string: [
			{
				pattern: /((?:^|[^<])<<-?\s*)(\w+)\s[\s\S]*?(?:\r?\n|\r)\2/,
				lookbehind: !0,
				greedy: !0,
				inside: r
			},
			{
				pattern: /((?:^|[^<])<<-?\s*)(["'])(\w+)\2\s[\s\S]*?(?:\r?\n|\r)\3/,
				lookbehind: !0,
				greedy: !0,
				inside: { bash: n }
			},
			{
				pattern: /(^|[^\\](?:\\\\)*)"(?:\\[\s\S]|\$\([^)]+\)|\$(?!\()|`[^`]+`|[^"\\`$])*"/,
				lookbehind: !0,
				greedy: !0,
				inside: r
			},
			{
				pattern: /(^|[^$\\])'[^']*'/,
				lookbehind: !0,
				greedy: !0
			},
			{
				pattern: /\$'(?:[^'\\]|\\[\s\S])*'/,
				greedy: !0,
				inside: { entity: r.entity }
			}
		],
		environment: {
			pattern: RegExp("\\$?" + t),
			alias: "constant"
		},
		variable: r.variable,
		function: {
			pattern: /(^|[\s;|&]|[<>]\()(?:add|apropos|apt|apt-cache|apt-get|aptitude|aspell|automysqlbackup|awk|basename|bash|bc|bconsole|bg|bzip2|cal|cargo|cat|cfdisk|chgrp|chkconfig|chmod|chown|chroot|cksum|clear|cmp|column|comm|composer|cp|cron|crontab|csplit|curl|cut|date|dc|dd|ddrescue|debootstrap|df|diff|diff3|dig|dir|dircolors|dirname|dirs|dmesg|docker|docker-compose|du|egrep|eject|env|ethtool|expand|expect|expr|fdformat|fdisk|fg|fgrep|file|find|fmt|fold|format|free|fsck|ftp|fuser|gawk|git|gparted|grep|groupadd|groupdel|groupmod|groups|grub-mkconfig|gzip|halt|head|hg|history|host|hostname|htop|iconv|id|ifconfig|ifdown|ifup|import|install|ip|java|jobs|join|kill|killall|less|link|ln|locate|logname|logrotate|look|lpc|lpr|lprint|lprintd|lprintq|lprm|ls|lsof|lynx|make|man|mc|mdadm|mkconfig|mkdir|mke2fs|mkfifo|mkfs|mkisofs|mknod|mkswap|mmv|more|most|mount|mtools|mtr|mutt|mv|nano|nc|netstat|nice|nl|node|nohup|notify-send|npm|nslookup|op|open|parted|passwd|paste|pathchk|ping|pkill|pnpm|podman|podman-compose|popd|pr|printcap|printenv|ps|pushd|pv|quota|quotacheck|quotactl|ram|rar|rcp|reboot|remsync|rename|renice|rev|rm|rmdir|rpm|rsync|scp|screen|sdiff|sed|sendmail|seq|service|sftp|sh|shellcheck|shuf|shutdown|sleep|slocate|sort|split|ssh|stat|strace|su|sudo|sum|suspend|swapon|sync|sysctl|tac|tail|tar|tee|time|timeout|top|touch|tr|traceroute|tsort|tty|umount|uname|unexpand|uniq|units|unrar|unshar|unzip|update-grub|uptime|useradd|userdel|usermod|users|uudecode|uuencode|v|vcpkg|vdir|vi|vim|virsh|vmstat|wait|watch|wc|wget|whereis|which|who|whoami|write|xargs|xdg-open|yarn|yes|zenity|zip|zsh|zypper)(?=$|[)\s;|&])/,
			lookbehind: !0
		},
		keyword: {
			pattern: /(^|[\s;|&]|[<>]\()(?:case|do|done|elif|else|esac|fi|for|function|if|in|select|then|until|while)(?=$|[)\s;|&])/,
			lookbehind: !0
		},
		builtin: {
			pattern: /(^|[\s;|&]|[<>]\()(?:\.|:|alias|bind|break|builtin|caller|cd|command|continue|declare|echo|enable|eval|exec|exit|export|getopts|hash|help|let|local|logout|mapfile|printf|pwd|read|readarray|readonly|return|set|shift|shopt|source|test|times|trap|type|typeset|ulimit|umask|unalias|unset)(?=$|[)\s;|&])/,
			lookbehind: !0,
			alias: "class-name"
		},
		boolean: {
			pattern: /(^|[\s;|&]|[<>]\()(?:false|true)(?=$|[)\s;|&])/,
			lookbehind: !0
		},
		"file-descriptor": {
			pattern: /\B&\d\b/,
			alias: "important"
		},
		operator: {
			pattern: /\d?<>|>\||\+=|=[=~]?|!=?|<<[<-]?|[&\d]?>>|\d[<>]&?|[<>][&=]?|&[>&]?|\|[&|]?/,
			inside: { "file-descriptor": {
				pattern: /^\d/,
				alias: "important"
			} }
		},
		punctuation: /\$?\(\(?|\)\)?|\.\.|[{}[\];\\]/,
		number: {
			pattern: /(^|\s)(?:[1-9]\d*|0)(?:[.,]\d+)?\b/,
			lookbehind: !0
		}
	}, n.inside = e.languages.bash;
	for (var i = [
		"comment",
		"function-name",
		"for-or-select",
		"assign-left",
		"parameter",
		"string",
		"environment",
		"function",
		"keyword",
		"builtin",
		"boolean",
		"file-descriptor",
		"operator",
		"punctuation",
		"number"
	], a = r.variable[1].inside, o = 0; o < i.length; o++) a[i[o]] = e.languages.bash[i[o]];
	e.languages.sh = e.languages.bash, e.languages.shell = e.languages.bash;
})(u.default), u.default.languages.json = {
	property: {
		pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/,
		lookbehind: !0,
		greedy: !0
	},
	string: {
		pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/,
		lookbehind: !0,
		greedy: !0
	},
	comment: {
		pattern: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/,
		greedy: !0
	},
	number: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,
	punctuation: /[{}[\],]/,
	operator: /:/,
	boolean: /\b(?:false|true)\b/,
	null: {
		pattern: /\bnull\b/,
		alias: "keyword"
	}
}, u.default.languages.webmanifest = u.default.languages.json, (function(e) {
	e.languages.kotlin = e.languages.extend("clike", {
		keyword: {
			pattern: /(^|[^.])\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|dynamic|else|enum|expect|external|final|finally|for|fun|get|if|import|in|infix|init|inline|inner|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|set|super|suspend|tailrec|this|throw|to|try|typealias|val|var|vararg|when|where|while)\b/,
			lookbehind: !0
		},
		function: [{
			pattern: /(?:`[^\r\n`]+`|\b\w+)(?=\s*\()/,
			greedy: !0
		}, {
			pattern: /(\.)(?:`[^\r\n`]+`|\w+)(?=\s*\{)/,
			lookbehind: !0,
			greedy: !0
		}],
		number: /\b(?:0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*|0[bB][01]+(?:_[01]+)*|\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?[fFL]?)\b/,
		operator: /\+[+=]?|-[-=>]?|==?=?|!(?:!|==?)?|[\/*%<>]=?|[?:]:?|\.\.|&&|\|\||\b(?:and|inv|or|shl|shr|ushr|xor)\b/
	}), delete e.languages.kotlin["class-name"];
	var t = {
		"interpolation-punctuation": {
			pattern: /^\$\{?|\}$/,
			alias: "punctuation"
		},
		expression: {
			pattern: /[\s\S]+/,
			inside: e.languages.kotlin
		}
	};
	e.languages.insertBefore("kotlin", "string", {
		"string-literal": [{
			pattern: /"""(?:[^$]|\$(?:(?!\{)|\{[^{}]*\}))*?"""/,
			alias: "multiline",
			inside: {
				interpolation: {
					pattern: /\$(?:[a-z_]\w*|\{[^{}]*\})/i,
					inside: t
				},
				string: /[\s\S]+/
			}
		}, {
			pattern: /"(?:[^"\\\r\n$]|\\.|\$(?:(?!\{)|\{[^{}]*\}))*"/,
			alias: "singleline",
			inside: {
				interpolation: {
					pattern: /((?:^|[^\\])(?:\\{2})*)\$(?:[a-z_]\w*|\{[^{}]*\})/i,
					lookbehind: !0,
					inside: t
				},
				string: /[\s\S]+/
			}
		}],
		char: {
			pattern: /'(?:[^'\\\r\n]|\\(?:.|u[a-fA-F0-9]{0,4}))'/,
			greedy: !0
		}
	}), delete e.languages.kotlin.string, e.languages.insertBefore("kotlin", "keyword", { annotation: {
		pattern: /\B@(?:\w+:)?(?:[A-Z]\w*|\[[^\]]+\])/,
		alias: "builtin"
	} }), e.languages.insertBefore("kotlin", "function", { label: {
		pattern: /\b\w+@|@\w+\b/,
		alias: "symbol"
	} }), e.languages.kt = e.languages.kotlin, e.languages.kts = e.languages.kotlin;
})(u.default), window.Prism ||= {}, window.Prism.manual = !0;
var d = u.default, f = [
	"0.75em",
	"1em",
	"1.5em",
	"2.5em"
], p = [
	"sans-serif",
	"serif",
	"monospace"
], m = [
	"0.25",
	"0.35",
	"0.5",
	"0.75",
	"1",
	"1.15",
	"1.5",
	"2",
	"2.5",
	"3"
];
function h(e, t) {
	let n = String(t ?? "").trim().toLowerCase();
	if (e === "font-size") return f.includes(n) ? n : null;
	if (e === "font-family") return p.includes(n) ? n : null;
	if (e === "text-align") return [
		"left",
		"center",
		"right",
		"justify",
		"start",
		"end"
	].includes(n) ? n : null;
	if (e === "line-height") {
		let e = String(Number(n));
		return m.includes(e) ? e : null;
	}
	if (e === "padding-inline-start") {
		let e = /^(\d+)em$/.exec(n), t = e ? Number(e[1]) : -1;
		return t >= 0 && t <= 24 && t % 3 == 0 ? `${t}em` : null;
	}
	return null;
}
/*! @license DOMPurify 3.4.13 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.13/LICENSE */
function g(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function _(e) {
	if (Array.isArray(e)) return e;
}
function v(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t !== 0) for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function y() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ee(e, t) {
	return _(e) || v(e, t) || te(e, t) || y();
}
function te(e, t) {
	if (e) {
		if (typeof e == "string") return g(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0;
	}
}
var b = Object.entries, x = Object.setPrototypeOf, ne = Object.isFrozen, re = Object.getPrototypeOf, ie = Object.getOwnPropertyDescriptor, ae = Object.freeze, oe = Object.seal, se = Object.create, ce = typeof Reflect < "u" && Reflect, le = ce.apply, ue = ce.construct;
ae ||= function(e) {
	return e;
}, oe ||= function(e) {
	return e;
}, le ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, ue ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var de = je(Array.prototype.forEach), fe = je(Array.prototype.lastIndexOf), pe = je(Array.prototype.pop), me = je(Array.prototype.push), he = je(Array.prototype.splice), ge = Array.isArray, _e = je(String.prototype.toLowerCase), ve = je(String.prototype.toString), ye = je(String.prototype.match), be = je(String.prototype.replace), xe = je(String.prototype.indexOf), Se = je(String.prototype.trim), Ce = je(Number.prototype.toString), we = je(Boolean.prototype.toString), Te = typeof BigInt > "u" ? null : je(BigInt.prototype.toString), Ee = typeof Symbol > "u" ? null : je(Symbol.prototype.toString), De = je(Object.prototype.hasOwnProperty), Oe = je(Object.prototype.toString), ke = je(RegExp.prototype.test), Ae = Me(TypeError);
function je(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return le(e, t, n);
	};
}
function Me(e) {
	return function() {
		return ue(e, [...arguments]);
	};
}
function S(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : _e;
	if (x && x(e, null), !ge(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (ne(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Ne(e) {
	for (let t = 0; t < e.length; t++) De(e, t) || (e[t] = null);
	return e;
}
function Pe(e) {
	let t = se(null);
	for (let r of b(e)) {
		var n = ee(r, 2);
		let i = n[0], a = n[1];
		De(e, i) && (t[i] = ge(a) ? Ne(a) : a && typeof a == "object" && a.constructor === Object ? Pe(a) : a);
	}
	return t;
}
function Fe(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return Ce(e);
		case "boolean": return we(e);
		case "bigint": return Te ? Te(e) : "0";
		case "symbol": return Ee ? Ee(e) : "Symbol()";
		case "undefined": return Oe(e);
		case "function":
		case "object": {
			if (e === null) return Oe(e);
			let t = e, n = Ie(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : Oe(e);
			}
			return Oe(e);
		}
		default: return Oe(e);
	}
}
function Ie(e, t) {
	for (; e !== null;) {
		let n = ie(e, t);
		if (n) {
			if (n.get) return je(n.get);
			if (typeof n.value == "function") return je(n.value);
		}
		e = re(e);
	}
	function n() {
		return null;
	}
	return n;
}
function Le(e) {
	try {
		return ke(e, ""), !0;
	} catch {
		return !1;
	}
}
var Re = ae(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ze = ae(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Be = ae([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), Ve = ae([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), He = ae(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Ue = ae([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), We = ae(["#text"]), Ge = ae(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), Ke = ae(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), qe = ae(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), Je = ae([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), Ye = oe(/{{[\w\W]*|^[\w\W]*}}/g), Xe = oe(/<%[\w\W]*|^[\w\W]*%>/g), Ze = oe(/\${[\w\W]*/g), Qe = oe(/^data-[\-\w.\u00B7-\uFFFF]+$/), $e = oe(/^aria-[\-\w]+$/), et = oe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), tt = oe(/^(?:\w+script|data):/i), nt = oe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), rt = oe(/^html$/i), it = oe(/^[a-z][.\w]*(-[.\w]+)+$/i), at = oe(/<[/\w!]/g), ot = oe(/<[/\w]/g), st = oe(/<\/no(script|embed|frames)/i), ct = oe(/\/>/i), lt = {
	element: 1,
	attribute: 2,
	text: 3,
	cdataSection: 4,
	entityReference: 5,
	entityNode: 6,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentType: 10,
	documentFragment: 11,
	notation: 12
}, ut = function() {
	return typeof window > "u" ? null : window;
}, dt = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, ft = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, pt = function(e, t, n, r) {
	return De(e, t) && ge(e[t]) ? S(r.base ? Pe(r.base) : {}, e[t], r.transform) : n;
};
function mt() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ut(), t = (e) => mt(e);
	if (t.version = "3.4.13", t.removed = [], !e || !e.document || e.document.nodeType !== lt.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript;
	e.DocumentFragment;
	let a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter;
	e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
	let l = e.DOMParser, u = e.trustedTypes, d = s.prototype, f = Ie(d, "cloneNode"), p = Ie(d, "remove"), m = Ie(d, "nextSibling"), h = Ie(d, "childNodes"), g = Ie(d, "parentNode"), _ = Ie(d, "shadowRoot"), v = Ie(d, "attributes"), y = o && o.prototype ? Ie(o.prototype, "nodeType") : null, ee = o && o.prototype ? Ie(o.prototype, "nodeName") : null, te = o && o.prototype ? Ie(o.prototype, "ownerDocument") : null;
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let x, ne = "", re, ie = !1, ce = 0, le = function() {
		if (ce > 0) throw Ae("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ue = function(e) {
		le(), ce++;
		try {
			return x.createHTML(e);
		} finally {
			ce--;
		}
	}, Ce = function(e) {
		le(), ce++;
		try {
			return x.createScriptURL(e);
		} finally {
			ce--;
		}
	}, we = function() {
		return ie ||= (re = dt(u, i), !0), re;
	}, Te = n, Ee = Te.implementation, Oe = Te.createNodeIterator, je = Te.createDocumentFragment, Me = Te.getElementsByTagName, Ne = r.importNode, ht = ft();
	t.isSupported = typeof b == "function" && typeof g == "function" && Ee && Ee.createHTMLDocument !== void 0;
	let gt = Ye, C = Xe, _t = Ze, vt = Qe, yt = $e, bt = tt, xt = nt, St = it, Ct = et, wt = null, Tt = S({}, [
		...Re,
		...ze,
		...Be,
		...He,
		...We
	]), Et = null, Dt = S({}, [
		...Ge,
		...Ke,
		...qe,
		...Je
	]), Ot = Object.seal(se(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), kt = null, At = null, jt = Object.seal(se(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), Mt = !0, Nt = !0, Pt = !1, Ft = !0, It = !1, Lt = !0, Rt = !1, zt = !1, Bt = null, Vt = null, Ht = !1, Ut = !1, Wt = !1, Gt = !1, w = !0, Kt = !1, qt = "user-content-", Jt = !0, Yt = !1, Xt = {}, Zt = null, Qt = S({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), $t = null, en = S({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), tn = null, nn = S({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), rn = "http://www.w3.org/1998/Math/MathML", an = "http://www.w3.org/2000/svg", on = "http://www.w3.org/1999/xhtml", sn = on, cn = !1, ln = null, un = S({}, [
		rn,
		an,
		on
	], ve), dn = ae([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), fn = S({}, dn), pn = ae(["annotation-xml"]), mn = S({}, pn), hn = S({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), gn = null, _n = ["application/xhtml+xml", "text/html"], vn = null, yn = null, bn = n.createElement("form"), xn = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Sn = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (yn && yn === e) return;
		e && typeof e == "object" || (e = {}), e = Pe(e), gn = _n.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, vn = gn === "application/xhtml+xml" ? ve : _e, wt = pt(e, "ALLOWED_TAGS", Tt, { transform: vn }), Et = pt(e, "ALLOWED_ATTR", Dt, { transform: vn }), ln = pt(e, "ALLOWED_NAMESPACES", un, { transform: ve }), tn = pt(e, "ADD_URI_SAFE_ATTR", nn, {
			transform: vn,
			base: nn
		}), $t = pt(e, "ADD_DATA_URI_TAGS", en, {
			transform: vn,
			base: en
		}), Zt = pt(e, "FORBID_CONTENTS", Qt, { transform: vn }), kt = pt(e, "FORBID_TAGS", Pe({}), { transform: vn }), At = pt(e, "FORBID_ATTR", Pe({}), { transform: vn }), Xt = De(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Pe(e.USE_PROFILES) : e.USE_PROFILES : !1, Mt = e.ALLOW_ARIA_ATTR !== !1, Nt = e.ALLOW_DATA_ATTR !== !1, Pt = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Ft = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, It = e.SAFE_FOR_TEMPLATES || !1, Lt = e.SAFE_FOR_XML !== !1, Rt = e.WHOLE_DOCUMENT || !1, Ut = e.RETURN_DOM || !1, Wt = e.RETURN_DOM_FRAGMENT || !1, Gt = e.RETURN_TRUSTED_TYPE || !1, Ht = e.FORCE_BODY || !1, w = e.SANITIZE_DOM !== !1, Kt = e.SANITIZE_NAMED_PROPS || !1, Jt = e.KEEP_CONTENT !== !1, Yt = e.IN_PLACE || !1, Ct = Le(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : et, sn = typeof e.NAMESPACE == "string" ? e.NAMESPACE : on, fn = De(e, "MATHML_TEXT_INTEGRATION_POINTS") && e.MATHML_TEXT_INTEGRATION_POINTS && typeof e.MATHML_TEXT_INTEGRATION_POINTS == "object" ? Pe(e.MATHML_TEXT_INTEGRATION_POINTS) : S({}, dn), mn = De(e, "HTML_INTEGRATION_POINTS") && e.HTML_INTEGRATION_POINTS && typeof e.HTML_INTEGRATION_POINTS == "object" ? Pe(e.HTML_INTEGRATION_POINTS) : S({}, pn);
		let t = De(e, "CUSTOM_ELEMENT_HANDLING") && e.CUSTOM_ELEMENT_HANDLING && typeof e.CUSTOM_ELEMENT_HANDLING == "object" ? Pe(e.CUSTOM_ELEMENT_HANDLING) : se(null);
		if (Ot = se(null), De(t, "tagNameCheck") && xn(t.tagNameCheck) && (Ot.tagNameCheck = t.tagNameCheck), De(t, "attributeNameCheck") && xn(t.attributeNameCheck) && (Ot.attributeNameCheck = t.attributeNameCheck), De(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (Ot.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), oe(Ot), It && (Nt = !1), Wt && (Ut = !0), Xt && (wt = S({}, We), Et = se(null), Xt.html === !0 && (S(wt, Re), S(Et, Ge)), Xt.svg === !0 && (S(wt, ze), S(Et, Ke), S(Et, Je)), Xt.svgFilters === !0 && (S(wt, Be), S(Et, Ke), S(Et, Je)), Xt.mathMl === !0 && (S(wt, He), S(Et, qe), S(Et, Je))), jt.tagCheck = null, jt.attributeCheck = null, De(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? jt.tagCheck = e.ADD_TAGS : ge(e.ADD_TAGS) && (wt === Tt && (wt = Pe(wt)), S(wt, e.ADD_TAGS, vn))), De(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? jt.attributeCheck = e.ADD_ATTR : ge(e.ADD_ATTR) && (Et === Dt && (Et = Pe(Et)), S(Et, e.ADD_ATTR, vn))), De(e, "ADD_URI_SAFE_ATTR") && ge(e.ADD_URI_SAFE_ATTR) && S(tn, e.ADD_URI_SAFE_ATTR, vn), De(e, "FORBID_CONTENTS") && ge(e.FORBID_CONTENTS) && (Zt === Qt && (Zt = Pe(Zt)), S(Zt, e.FORBID_CONTENTS, vn)), De(e, "ADD_FORBID_CONTENTS") && ge(e.ADD_FORBID_CONTENTS) && (Zt === Qt && (Zt = Pe(Zt)), S(Zt, e.ADD_FORBID_CONTENTS, vn)), Jt && (wt["#text"] = !0), Rt && S(wt, [
			"html",
			"head",
			"body"
		]), wt.table && (S(wt, ["tbody"]), delete kt.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ae("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ae("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = x;
			x = e.TRUSTED_TYPES_POLICY;
			try {
				ne = ue("");
			} catch (e) {
				throw x = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (x = void 0, ne = "") : (x === void 0 && (x = we()), x && typeof ne == "string" && (ne = ue("")));
		ae && ae(e), yn = e;
	}, Cn = S({}, [
		...ze,
		...Be,
		...Ve
	]), wn = S({}, [...He, ...Ue]), Tn = function(e, t, n) {
		return t.namespaceURI === on ? e === "svg" : t.namespaceURI === rn ? e === "svg" && (n === "annotation-xml" || fn[n]) : !!Cn[e];
	}, En = function(e, t, n) {
		return t.namespaceURI === on ? e === "math" : t.namespaceURI === an ? e === "math" && mn[n] : !!wn[e];
	}, Dn = function(e, t, n) {
		return t.namespaceURI === an && !mn[n] || t.namespaceURI === rn && !fn[n] ? !1 : !wn[e] && (hn[e] || !Cn[e]);
	}, On = function(e) {
		let t = g(e);
		t && t.tagName || (t = {
			namespaceURI: sn,
			tagName: "template"
		});
		let n = _e(e.tagName), r = _e(t.tagName);
		return ln[e.namespaceURI] ? e.namespaceURI === an ? Tn(n, t, r) : e.namespaceURI === rn ? En(n, t, r) : e.namespaceURI === on ? Dn(n, t, r) : !!(gn === "application/xhtml+xml" && ln[e.namespaceURI]) : !1;
	}, kn = function(e) {
		me(t.removed, { element: e });
		try {
			g(e).removeChild(e);
		} catch {
			if (p(e), !g(e)) throw Ae("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, An = function(e) {
		Nn(e);
		let t = h(e);
		if (t) {
			let e = [];
			de(t, (t) => {
				me(e, t);
			}), de(e, (e) => {
				try {
					p(e);
				} catch {}
			});
		}
		let n = v(e);
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			if (typeof i == "string") try {
				e.removeAttribute(i);
			} catch {}
		}
	}, jn = function(e, n) {
		try {
			me(t.removed, {
				attribute: n.getAttributeNode(e),
				from: n
			});
		} catch {
			me(t.removed, {
				attribute: null,
				from: n
			});
		}
		if (n.removeAttribute(e), e === "is") {
			if (Ut || Wt) try {
				kn(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, Mn = function(e) {
		let t = v(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			if (!(typeof i != "string" || Et[vn(i)])) try {
				e.removeAttribute(i);
			} catch {}
		}
	}, Nn = function(e) {
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop();
			(y ? y(e) : e.nodeType) === lt.element && Mn(e);
			let n = h(e);
			if (n) for (let e = n.length - 1; e >= 0; --e) t.push(n[e]);
		}
	}, Pn = function(e) {
		if (!Lt) return;
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop(), n = y ? y(e) : e.nodeType;
			if (n === lt.processingInstruction || n === lt.comment && ke(ot, e.data)) {
				try {
					p(e);
				} catch {}
				continue;
			}
			if (n === lt.element) {
				let t = e, n = vn(ee ? ee(e) : e.nodeName);
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && n !== "label" && n !== "output" && t.removeAttribute("for");
				} catch {}
			}
			let r = h(e);
			if (r) for (let e = r.length - 1; e >= 0; --e) t.push(r[e]);
		}
	}, Fn = function(e) {
		let t = null, r = null;
		if (Ht) e = "<remove></remove>" + e;
		else {
			let t = ye(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		gn === "application/xhtml+xml" && sn === on && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = x ? ue(e) : e;
		if (sn === on) try {
			t = new l().parseFromString(i, gn);
		} catch {}
		if (!t || !t.documentElement) {
			t = Ee.createDocument(sn, "template", null);
			try {
				t.documentElement.innerHTML = cn ? ne : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), sn === on ? Me.call(t, Rt ? "html" : "body")[0] : Rt ? t.documentElement : a;
	}, In = function(e) {
		let t = te ? te(e) : e.ownerDocument;
		return Oe.call(t || e, e, c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Ln = function(e) {
		return e = be(e, gt, " "), e = be(e, C, " "), e = be(e, _t, " "), e;
	}, Rn = function(e) {
		e.normalize();
		let t = te ? te(e) : e.ownerDocument, n = Oe.call(t || e, e, c.SHOW_TEXT | c.SHOW_COMMENT | c.SHOW_CDATA_SECTION | c.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = Ln(r.data), r = n.nextNode();
		let i = e.querySelectorAll?.call(e, "template");
		i && de(i, (e) => {
			Bn(e.content) && Rn(e.content);
		});
	}, zn = function(e) {
		let t = ee ? ee(e) : null;
		return typeof t != "string" || vn(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== v(e) || typeof e.removeAttribute != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== y(e) || e.childNodes !== h(e);
	}, Bn = function(e) {
		if (!y || typeof e != "object" || !e) return !1;
		try {
			return y(e) === lt.documentFragment;
		} catch {
			return !1;
		}
	}, Vn = function(e) {
		if (!y || typeof e != "object" || !e) return !1;
		try {
			return typeof y(e) == "number";
		} catch {
			return !1;
		}
	};
	function Hn(e, n, r) {
		e.length !== 0 && de(e, (e) => {
			e.call(t, n, r, yn);
		});
	}
	let Un = function(e, t) {
		return !!(Lt && e.hasChildNodes() && !Vn(e.firstElementChild) && ke(at, e.textContent) && ke(at, e.innerHTML) || Lt && e.namespaceURI === on && t === "style" && Vn(e.firstElementChild) || e.nodeType === lt.processingInstruction || Lt && e.nodeType === lt.comment && ke(ot, e.data));
	}, Wn = function(e, t, n) {
		if (!kt[t] && Yn(t) && (Ot.tagNameCheck instanceof RegExp && ke(Ot.tagNameCheck, t) || Ot.tagNameCheck instanceof Function && Ot.tagNameCheck(t))) return !1;
		if (Jt && !Zt[t]) {
			let t = g(e), r = h(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? f(r[a], !0) : r[a];
					t.insertBefore(i, m(e));
				}
			}
		}
		return kn(e), !0;
	}, Gn = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Pe(t) : t;
	}, Kn = function(e, n) {
		if (Hn(ht.beforeSanitizeElements, e, null), e !== n && g(e) === null) return Yt && Nn(e), !0;
		if (zn(e)) return kn(e), !0;
		let r = vn(ee ? ee(e) : e.nodeName);
		if (wt = Gn(ht.uponSanitizeElement, wt, Tt, Bt), Hn(ht.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: wt
		}), e !== n && g(e) === null) return Yt && Nn(e), !0;
		if (Un(e, r)) return kn(e), !0;
		if (kt[r] || !(jt.tagCheck instanceof Function && jt.tagCheck(r)) && !wt[r]) {
			let t = Wn(e, r, n);
			return t === !1 && Hn(ht.afterSanitizeElements, e, null), t;
		}
		if ((y ? y(e) : e.nodeType) === lt.element && !On(e) || (r === "noscript" || r === "noembed" || r === "noframes") && ke(st, e.innerHTML)) return kn(e), !0;
		if (It && e.nodeType === lt.text) {
			let n = Ln(e.textContent);
			e.textContent !== n && (me(t.removed, { element: e.cloneNode() }), e.textContent = n);
		}
		return Hn(ht.afterSanitizeElements, e, null), !1;
	}, qn = function(e, t, r) {
		if (At[t] || Lt && t === "patchsrc" || Lt && t === "for" && e !== "label" && e !== "output" || w && (t === "id" || t === "name") && (r in n || r in bn)) return !1;
		let i = Et[t] || jt.attributeCheck instanceof Function && jt.attributeCheck(t, e);
		if (!(Nt && ke(vt, t)) && !(Mt && ke(yt, t))) {
			if (!i) {
				if (!(Yn(e) && (Ot.tagNameCheck instanceof RegExp && ke(Ot.tagNameCheck, e) || Ot.tagNameCheck instanceof Function && Ot.tagNameCheck(e)) && (Ot.attributeNameCheck instanceof RegExp && ke(Ot.attributeNameCheck, t) || Ot.attributeNameCheck instanceof Function && Ot.attributeNameCheck(t, e)) || t === "is" && Ot.allowCustomizedBuiltInElements && (Ot.tagNameCheck instanceof RegExp && ke(Ot.tagNameCheck, r) || Ot.tagNameCheck instanceof Function && Ot.tagNameCheck(r)))) return !1;
			} else if (!tn[t] && !ke(Ct, be(r, xt, "")) && (t !== "src" && t !== "xlink:href" && t !== "href" || e === "script" || xe(r, "data:") !== 0 || !$t[e]) && (!Pt || ke(bt, be(r, xt, ""))) && r) return !1;
		}
		return !0;
	}, Jn = S({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Yn = function(e) {
		return !Jn[_e(e)] && ke(St, e);
	}, Xn = function(e, t, n, r) {
		if (x && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return ue(r);
			case "TrustedScriptURL": return Ce(r);
		}
		return r;
	}, Zn = function(e, n, r, i) {
		try {
			r ? e.setAttributeNS(r, n, i) : e.setAttribute(n, i), zn(e) ? kn(e) : pe(t.removed);
		} catch {
			jn(n, e);
		}
	}, Qn = function(e) {
		Hn(ht.beforeSanitizeAttributes, e, null);
		let t = e.attributes;
		if (!t || zn(e)) return;
		Et = Gn(ht.uponSanitizeAttribute, Et, Dt, Vt);
		let n = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: Et,
			forceKeepAttr: void 0
		}, r = t.length, i = vn(e.nodeName);
		for (; r--;) {
			let a = t[r], o = a.name, s = a.namespaceURI, c = a.value, l = vn(o), u = c, d = o === "value" ? u : Se(u);
			n.attrName = l, n.attrValue = d, n.keepAttr = !0, n.forceKeepAttr = void 0, Hn(ht.uponSanitizeAttribute, e, n), d = n.attrValue, Kt && (l === "id" || l === "name") && xe(d, qt) !== 0 && (jn(o, e), d = qt + d), Lt && ke(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, d) || l === "attributename" && ye(d, "href") ? jn(o, e) : n.forceKeepAttr || (n.keepAttr ? !Ft && ke(ct, d) ? jn(o, e) : (It && (d = Ln(d)), qn(i, l, d) ? (d = Xn(i, l, s, d), d !== u && Zn(e, o, s, d)) : jn(o, e)) : jn(o, e));
		}
		Hn(ht.afterSanitizeAttributes, e, null);
	}, T = function(e) {
		let t = null, n = In(e);
		for (Hn(ht.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (Hn(ht.uponSanitizeShadowNode, t, null), Kn(t, e), Qn(t), Bn(t.content) && T(t.content), (y ? y(t) : t.nodeType) === lt.element) {
			let e = _(t);
			Bn(e) && ($n(e), T(e));
		}
		Hn(ht.afterSanitizeShadowDOM, e, null);
	}, $n = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				T(e.shadow);
				continue;
			}
			let n = e.node, r = (y ? y(n) : n.nodeType) === lt.element, i = h(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = ee ? ee(n) : null;
				if (typeof e == "string" && vn(e) === "template") {
					let e = n.content;
					Bn(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = _(n);
				Bn(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (cn = !e, cn && (e = "<!-->"), typeof e != "string" && !Vn(e) && (e = Fe(e), typeof e != "string")) throw Ae("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		zt ? (wt = Bt, Et = Vt) : Sn(n), (ht.uponSanitizeElement.length > 0 || ht.uponSanitizeAttribute.length > 0) && (wt = Pe(wt)), ht.uponSanitizeAttribute.length > 0 && (Et = Pe(Et)), t.removed = [];
		let c = Yt && typeof e != "string" && Vn(e);
		if (c) {
			Pn(e);
			let t = ee ? ee(e) : e.nodeName;
			if (typeof t == "string") {
				let n = vn(t);
				if (!wt[n] || kt[n]) throw An(e), Ae("root node is forbidden and cannot be sanitized in-place");
			}
			if (zn(e)) throw An(e), Ae("root node is clobbered and cannot be sanitized in-place");
			try {
				$n(e);
			} catch (t) {
				throw An(e), t;
			}
		} else if (Vn(e)) i = Fn("<!---->"), a = i.ownerDocument.importNode(e, !0), a.nodeType === lt.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), $n(a);
		else {
			if (!Ut && !It && !Rt && e.indexOf("<") === -1) return x && Gt ? ue(e) : e;
			if (i = Fn(e), !i) return Ut ? null : Gt ? ne : "";
		}
		i && Ht && kn(i.firstChild);
		let l = c ? e : i;
		try {
			let e = In(l);
			for (; o = e.nextNode();) Kn(o, l), Qn(o), Bn(o.content) && T(o.content);
		} catch (n) {
			throw c && (An(e), de(t.removed, (e) => {
				e.element && Nn(e.element);
			})), n;
		}
		if (c) return de(t.removed, (e) => {
			e.element && Nn(e.element);
		}), It && Rn(e), e;
		if (Ut) {
			if (It && Rn(i), Wt) for (s = je.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (Et.shadowroot || Et.shadowrootmode) && (s = Ne.call(r, s, !0)), s;
		}
		let u = Rt ? i.outerHTML : i.innerHTML;
		return Rt && wt["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && ke(rt, i.ownerDocument.doctype.name) && (u = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + u), It && (u = Ln(u)), x && Gt ? ue(u) : u;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Sn(e), zt = !0, Bt = wt, Vt = Et;
	}, t.clearConfig = function() {
		yn = null, zt = !1, Bt = null, Vt = null, x = re, ne = "";
	}, t.isValidAttribute = function(e, t, n) {
		yn || Sn({});
		let r = vn(e), i = vn(t);
		return qn(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && De(ht, e) && me(ht[e], t);
	}, t.removeHook = function(e, t) {
		if (De(ht, e)) {
			if (t !== void 0) {
				let n = fe(ht[e], t);
				return n === -1 ? void 0 : he(ht[e], n, 1)[0];
			}
			return pe(ht[e]);
		}
	}, t.removeHooks = function(e) {
		De(ht, e) && (ht[e] = []);
	}, t.removeAllHooks = function() {
		ht = ft();
	}, t;
}
var ht = mt(), gt = /* @__PURE__ */ c({
	$addUpdateTag: () => Ql,
	$applyNodeReplacement: () => su,
	$assumeActiveEditor: () => js,
	$caretFromPoint: () => pc,
	$caretRangeFromSelection: () => _c,
	$cloneWithProperties: () => Yu,
	$cloneWithPropertiesEphemeral: () => Xu,
	$comparePointCaretNext: () => ff,
	$copyNode: () => ou,
	$create: () => ud,
	$createChildrenArray: () => dd,
	$createLineBreakNode: () => lc,
	$createNodeSelection: () => Zo,
	$createParagraphNode: () => I,
	$createPoint: () => bo,
	$createRangeSelection: () => Xo,
	$createRangeSelectionFromDom: () => Qo,
	$createTabNode: () => _o,
	$createTextNode: () => mo,
	$extendCaretToRange: () => cf,
	$findMatchingParent: () => W,
	$flushSyncAfterUpdate: () => Ks,
	$formatText: () => jo,
	$fullReconcile: () => Ms,
	$generateNodesFromRawText: () => ds,
	$getAdjacentChildCaret: () => nf,
	$getAdjacentNode: () => Kl,
	$getAdjacentSiblingOrParentSiblingCaret: () => Ec,
	$getCaretInDirection: () => sf,
	$getCaretRange: () => uf,
	$getCaretRangeInDirection: () => wc,
	$getCharacterOffsets: () => No,
	$getChildCaret: () => ef,
	$getChildCaretAtIndex: () => Tc,
	$getChildCaretOrSelf: () => tf,
	$getCollapsedCaretRange: () => lf,
	$getCommonAncestor: () => gf,
	$getCommonAncestorResultBranchOrder: () => pf,
	$getDOMSlot: () => Vu,
	$getDOMTextNode: () => Gu,
	$getDocument: () => V,
	$getEditor: () => U,
	$getEditorDOMRenderConfig: () => Bu,
	$getNearestNodeFromDOMNode: () => bl,
	$getNearestRootOrShadowRoot: () => iu,
	$getNodeByKey: () => L,
	$getNodeByKeyOrThrow: () => lu,
	$getNodeFromDOMNode: () => _l,
	$getPreviousSelection: () => es,
	$getRoot: () => Cl,
	$getSelection: () => j,
	$getSelectionSlotFrame: () => bd,
	$getSiblingCaret: () => G,
	$getSlot: () => Cd,
	$getSlotFrame: () => yd,
	$getSlotHost: () => _d,
	$getSlotNameWithinHost: () => vd,
	$getSlotNames: () => Sd,
	$getState: () => An,
	$getStateChange: () => jn,
	$getTextContent: () => fs,
	$getTextNodeOffset: () => Qd,
	$getTextPointCaret: () => Zd,
	$getTextPointCaretSlice: () => $d,
	$getWritableNodeState: () => In,
	$hasAncestor: () => eu,
	$hasUpdateTag: () => Zl,
	$insertNodeToNearestRootAtCaret: () => Ac,
	$insertNodes: () => ls,
	$isBlockElementNode: () => Jo,
	$isBlockFullySelected: () => jc,
	$isChildCaret: () => qd,
	$isDecoratorNode: () => P,
	$isEditorState: () => ic,
	$isElementDOMSlot: () => Wu,
	$isElementNode: () => N,
	$isExtendableTextPointCaret: () => Cc,
	$isInlineElementOrDecoratorNode: () => ru,
	$isInlineFormattable: () => ro,
	$isLeafNode: () => ul,
	$isLexicalNode: () => Pa,
	$isLineBreakNode: () => F,
	$isNodeCaret: () => Gd,
	$isNodeSelection: () => A,
	$isParagraphNode: () => Pc,
	$isRangeSelection: () => k,
	$isRootNode: () => ec,
	$isRootOrShadowRoot: () => B,
	$isSelectionCapturedInDecoratorInput: () => Zc,
	$isShadowRootNode: () => au,
	$isSiblingCaret: () => Kd,
	$isSlotChild: () => hd,
	$isSlotHost: () => md,
	$isTabNode: () => vo,
	$isTextNode: () => O,
	$isTextPointCaret: () => Wd,
	$isTextPointCaretSlice: () => of,
	$isTokenOrSegmented: () => al,
	$isTokenOrTab: () => il,
	$markSlotEditable: () => nd,
	$needsBlockCursorBeside: () => uu,
	$nodesOfType: () => Wl,
	$normalizeCaret: () => Sc,
	$normalizeSelection__EXPERIMENTAL: () => Kn,
	$onUpdate: () => $l,
	$parseSerializedNode: () => Rs,
	$removeFromParent: () => fl,
	$removeSlot: () => Pd,
	$removeTextFromCaretRange: () => xc,
	$rewindSiblingCaret: () => vc,
	$selectAll: () => Bl,
	$setCompositionKey: () => hl,
	$setDirectionFromDOM: () => Qu,
	$setFormatFromDOM: () => $u,
	$setPointFromCaret: () => mc,
	$setSelection: () => R,
	$setSelectionFromCaretRange: () => hc,
	$setSlot: () => Nd,
	$setState: () => Mn,
	$setTextFormat: () => Ao,
	$splitAtPointCaretNext: () => kc,
	$splitNode: () => ku,
	$updateDOMSelection: () => cs,
	$updateRangeSelectionFromCaretRange: () => gc,
	ArtificialNode__DO_NOT_USE: () => oc,
	BEFORE_INPUT_COMMAND: () => Jr,
	BLUR_COMMAND: () => zi,
	CAN_REDO_COMMAND: () => Ii,
	CAN_UNDO_COMMAND: () => Li,
	CAN_USE_BEFORE_INPUT: () => St,
	CAN_USE_DOM: () => vt,
	CLEAR_EDITOR_COMMAND: () => Pi,
	CLEAR_HISTORY_COMMAND: () => Fi,
	CLICK_COMMAND: () => qr,
	COLLABORATION_TAG: () => za,
	COMMAND_PRIORITY_BEFORE_CRITICAL: () => -4,
	COMMAND_PRIORITY_BEFORE_EDITOR: () => -8,
	COMMAND_PRIORITY_BEFORE_HIGH: () => -5,
	COMMAND_PRIORITY_BEFORE_LOW: () => -7,
	COMMAND_PRIORITY_BEFORE_NORMAL: () => -6,
	COMMAND_PRIORITY_CRITICAL: () => 4,
	COMMAND_PRIORITY_EDITOR: () => 0,
	COMMAND_PRIORITY_HIGH: () => 3,
	COMMAND_PRIORITY_LOW: () => 1,
	COMMAND_PRIORITY_NORMAL: () => 2,
	COMPOSITION_END_COMMAND: () => Zr,
	COMPOSITION_END_TAG: () => Ga,
	COMPOSITION_START_COMMAND: () => Xr,
	COMPOSITION_START_TAG: () => Wa,
	CONTROLLED_TEXT_INSERTION_COMMAND: () => ti,
	CONTROL_OR_ALT: () => Hi,
	CONTROL_OR_META: () => Vi,
	CONTROL_OR_OTHER_KEY: () => Zt,
	COPY_COMMAND: () => ji,
	CUT_COMMAND: () => Mi,
	CUT_TAG: () => "cut",
	DEFAULT_EDITOR_DOM_CONFIG: () => Rc,
	DELETE_CHARACTER_COMMAND: () => Qr,
	DELETE_LINE_COMMAND: () => ai,
	DELETE_WORD_COMMAND: () => ii,
	DRAGEND_COMMAND: () => Ai,
	DRAGOVER_COMMAND: () => ki,
	DRAGSTART_COMMAND: () => Oi,
	DROP_COMMAND: () => Ei,
	DecoratorNode: () => Qs,
	ElementNode: () => Xs,
	FOCUS_COMMAND: () => Ri,
	FORMAT_ELEMENT_COMMAND: () => Di,
	FORMAT_TEXT_COMMAND: () => oi,
	HISTORIC_TAG: () => Fa,
	HISTORY_MERGE_TAG: () => La,
	HISTORY_PUSH_TAG: () => Ia,
	INDENT_CONTENT_COMMAND: () => wi,
	INPUT_COMMAND: () => Yr,
	INSERT_LINE_BREAK_COMMAND: () => $r,
	INSERT_PARAGRAPH_COMMAND: () => ei,
	INSERT_TAB_COMMAND: () => Ci,
	INTERNAL_$expandSelectionToWholeDocument: () => Fo,
	INTERNAL_$isBlock: () => zu,
	IS_ALL_FORMATTING: () => Mt,
	IS_ANDROID: () => wt,
	IS_ANDROID_CHROME: () => Dt,
	IS_APPLE: () => bt,
	IS_APPLE_WEBKIT: () => Ot,
	IS_BOLD: () => 1,
	IS_CHROME: () => Et,
	IS_CODE: () => 16,
	IS_FIREFOX: () => xt,
	IS_HIGHLIGHT: () => 128,
	IS_IOS: () => Ct,
	IS_ITALIC: () => 2,
	IS_SAFARI: () => Tt,
	IS_STRIKETHROUGH: () => 4,
	IS_SUBSCRIPT: () => 32,
	IS_SUPERSCRIPT: () => 64,
	IS_UNDERLINE: () => 8,
	KEY_ARROW_DOWN_COMMAND: () => gi,
	KEY_ARROW_LEFT_COMMAND: () => pi,
	KEY_ARROW_RIGHT_COMMAND: () => di,
	KEY_ARROW_UP_COMMAND: () => hi,
	KEY_BACKSPACE_COMMAND: () => yi,
	KEY_DELETE_COMMAND: () => xi,
	KEY_DOWN_COMMAND: () => ui,
	KEY_ENTER_COMMAND: () => _i,
	KEY_ESCAPE_COMMAND: () => bi,
	KEY_MODIFIER_COMMAND: () => Bi,
	KEY_SPACE_COMMAND: () => vi,
	KEY_TAB_COMMAND: () => Si,
	LineBreakNode: () => sc,
	MOVE_TO_END: () => fi,
	MOVE_TO_START: () => mi,
	NODE_STATE_DIRECT: () => En,
	NODE_STATE_KEY: () => "$",
	NODE_STATE_LATEST: () => Dn,
	OUTDENT_CONTENT_COMMAND: () => Ti,
	PASTE_COMMAND: () => ni,
	PASTE_TAG: () => Ra,
	ParagraphNode: () => Mc,
	REDO_COMMAND: () => li,
	REMOVE_TEXT_COMMAND: () => ri,
	RootNode: () => $s,
	SELECTION_CHANGE_COMMAND: () => Gr,
	SELECTION_INSERT_CLIPBOARD_NODES_COMMAND: () => Kr,
	SELECT_ALL_COMMAND: () => Ni,
	SET_TEXT_FORMAT_COMMAND: () => si,
	SKIP_COLLAB_TAG: () => Ba,
	SKIP_DOM_SELECTION_TAG: () => Ha,
	SKIP_SCROLL_INTO_VIEW_TAG: () => Va,
	SKIP_SELECTION_FOCUS_TAG: () => Ua,
	TEXT_TYPE_TO_FORMAT: () => w,
	TabNode: () => go,
	TextNode: () => io,
	UNDO_COMMAND: () => ci,
	addClassNamesToElement: () => Cf,
	buildImportMap: () => ka,
	compileKeyboardShortcuts: () => Ki,
	configExtension: () => vf,
	createCommand: () => D,
	createEditor: () => zc,
	createRefCountedRegistry: () => qi,
	createSharedNodeState: () => Nn,
	createState: () => kn,
	declarePeerDependency: () => yf,
	defineExtension: () => _f,
	findAllLexicalElementsDeep: () => _u,
	flipDirection: () => Bd,
	getActiveElement: () => Eu,
	getActiveElementDeep: () => Du,
	getComposedEventTarget: () => Ou,
	getComposedStaticRange: () => yu,
	getDOMOwnerDocument: () => Xl,
	getDOMSelection: () => fu,
	getDOMSelectionFromTarget: () => pu,
	getDOMSelectionPoints: () => xu,
	getDOMSelectionRange: () => bu,
	getDOMSelectionRangeAndPoints: () => Su,
	getDOMShadowRoots: () => gu,
	getDOMTextNode: () => cl,
	getDeclaredSlots: () => kd,
	getEditorPropertyFromDOMNode: () => nl,
	getNearestEditorFromDOMNode: () => tl,
	getParentElement: () => Yl,
	getRegisteredNode: () => Yc,
	getRegisteredNodeOrThrow: () => Jc,
	getRegisteredSubtypeMap: () => ld,
	getRootOwnerDocument: () => vu,
	getStaticNodeConfig: () => sd,
	getStyleObjectFromCSS: () => qa,
	getTextDirection: () => rl,
	getTransformSetFromKlass: () => Lc,
	isBlockDomNode: () => Ru,
	isCurrentlyReadOnlyMode: () => Ds,
	isDOMCapturingSelection: () => rd,
	isDOMDocumentNode: () => sl,
	isDOMNode: () => Nu,
	isDOMShadowRoot: () => mu,
	isDOMTextNode: () => ol,
	isDOMUnmanaged: () => td,
	isDocumentFragment: () => Pu,
	isExactShortcutMatch: () => Ll,
	isHTMLAnchorElement: () => Au,
	isHTMLElement: () => H,
	isHTMLTableCellElement: () => Mu,
	isHTMLTableRowElement: () => ju,
	isInlineDomNode: () => Iu,
	isLastChildInBlockNode: () => dc,
	isLexicalEditor: () => el,
	isModifierMatch: () => Il,
	isOnlyChildInBlockNode: () => uc,
	isSelectionCapturedInDecoratorInput: () => Qc,
	isSelectionWithinEditor: () => $c,
	iterStaticNodeConfigChain: () => cd,
	keyboardEventMaskForPlatform: () => Pl,
	makeStepwiseIterator: () => df,
	mergeRegister: () => Tf,
	mountSlotContainer: () => Hu,
	normalizeClassNames: () => Sf,
	registerEventListener: () => Ji,
	registerEventListeners: () => Ef,
	removeClassNamesFromElement: () => wf,
	removeFromParent: () => pl,
	resetRandomKey: () => qc,
	safeCast: () => bf,
	setDOMStyleFromCSS: () => Xa,
	setDOMStyleObject: () => Ya,
	setDOMUnmanaged: () => ed,
	setNodeIndentFromDOM: () => Zu,
	shallowMergeConfig: () => xf,
	stopLexicalPropagation: () => Ta,
	toggleTextFormatType: () => ll,
	tokenizeRawText: () => us,
	unmountSlotContainer: () => Uu
});
function C(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function _t(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	n.search = r.toString(), console.warn(`Minified Lexical warning #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var vt = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, yt = vt && "documentMode" in document ? document.documentMode : null, bt = vt && /Mac|iPod|iPhone|iPad/.test(navigator.platform), xt = vt && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent), St = !(!vt || !("InputEvent" in window) || yt) && "getTargetRanges" in new window.InputEvent("input"), Ct = vt && !window.MSStream && (/iPad|iPhone|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), wt = vt && /Android/.test(navigator.userAgent), Tt = vt && /Version\/[\d.]+.*Safari/.test(navigator.userAgent) && !wt, Et = vt && /^(?=.*Chrome).*/i.test(navigator.userAgent), Dt = vt && wt && Et, Ot = vt && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && bt && !Et, kt = 0, At = 1, jt = 2, Mt = 2047, Nt = 1, Pt = 2, Ft = 3, It = 4, Lt = 5, Rt = 6, zt = Tt || Ct || Ot ? "\xA0" : "​", Bt = "\n\n", Vt = xt ? "\xA0" : zt, Ht = "֑-߿יִ-﷽ﹰ-ﻼ", Ut = "A-Za-zÀ-ÖØ-öø-ʸ̀-֐ࠀ-῿‎Ⰰ-﬜︀-﹯﻽-￿", Wt = RegExp("^[^" + Ut + "]*[" + Ht + "]"), Gt = RegExp("^[^" + Ht + "]*[" + Ut + "]"), w = {
	bold: 1,
	capitalize: 1024,
	code: 16,
	highlight: 128,
	italic: 2,
	lowercase: 256,
	strikethrough: 4,
	subscript: 32,
	superscript: 64,
	underline: 8,
	uppercase: 512
}, Kt = {
	directionless: 1,
	unmergeable: 2
}, qt = {
	center: 2,
	end: 6,
	justify: 4,
	left: 1,
	right: 3,
	start: 5
}, Jt = {
	[Pt]: "center",
	[Rt]: "end",
	[It]: "justify",
	[Nt]: "left",
	[Ft]: "right",
	[Lt]: "start"
}, Yt = {
	normal: 0,
	segmented: 2,
	token: 1
}, Xt = {
	[kt]: "normal",
	[jt]: "segmented",
	[At]: "token"
}, Zt = Symbol.for("@lexical/ctrlOrOtherKey"), Qt = "$config";
function $t() {
	return U()._blockCursorElement;
}
function en(e) {
	return e !== null && e.nodeType === 1 && e.hasAttribute("data-lexical-slot");
}
var tn = Ot || Ct || Tt;
function nn() {
	let e = V().createElement("img");
	e.setAttribute("data-lexical-decorator-boundary", "true"), e.alt = "";
	for (let [t, n] of [
		["position", "absolute"],
		["width", "0px"],
		["height", "0px"],
		["border", "0px"],
		["margin", "0px"],
		["padding", "0px"]
	]) e.style.setProperty(t, n, "important");
	return e;
}
function rn(e) {
	return e !== null && e.nodeType === 1 && e.hasAttribute("data-lexical-decorator-boundary");
}
var an = class e {
	element;
	before;
	after;
	constructor(e, t, n) {
		this.element = e, this.before = t || null, this.after = n || null;
	}
	withBefore(t) {
		return new e(this.element, t, this.after);
	}
	withAfter(t) {
		return new e(this.element, this.before, t);
	}
	withElement(t) {
		return this.element === t ? this : new e(t, this.before, this.after);
	}
	insertChild(e) {
		let t = this.getInsertionAnchor();
		return t !== null && t.parentElement !== this.element && C(357), this.element.insertBefore(e, t), this;
	}
	removeChild(e) {
		return e.parentElement !== this.element && C(358), this.element.removeChild(e), this;
	}
	replaceChild(e, t) {
		return t.parentElement !== this.element && C(359), this.element.replaceChild(e, t), this;
	}
	getFirstChild() {
		let e = this.getFirstChildAnchor(), t = e ? e.nextSibling : this.element.firstChild;
		return t === this.getInsertionAnchor() ? null : t;
	}
	getFirstChildAnchor() {
		return this.after;
	}
	resolveLeafPosition(e, t, n) {
		if (this.element === e) return t === e && n === 0 ? "before" : "after";
		let r = on(e, this.element);
		if (r === null) return "after";
		let i = Array.prototype.indexOf.call(e.childNodes, r);
		if (i < 0) return "after";
		if (t === e) return n <= i ? "before" : "after";
		let a = on(e, t);
		if (a === null) return "after";
		let o = Array.prototype.indexOf.call(e.childNodes, a);
		return o >= 0 && o <= i ? "before" : "after";
	}
	getInsertionAnchor() {
		return this.before;
	}
};
function on(e, t) {
	let n = t;
	for (; n !== null && n.parentNode !== e;) n = n.parentNode;
	return n;
}
var sn = class e extends an {
	withBefore(t) {
		return new e(this.element, t, this.after);
	}
	withAfter(t) {
		return new e(this.element, this.before, t);
	}
	withElement(t) {
		return this.element === t ? this : new e(t, this.before, this.after);
	}
	getInsertionAnchor() {
		return super.getInsertionAnchor() || this.getManagedLineBreak() || this.getDecoratorBoundaryAnchor("trailing");
	}
	getFirstChildAnchor() {
		let e = super.getFirstChildAnchor(), t = e ? e.nextSibling : this.element.firstChild;
		for (; en(t);) e = t, t = t.nextSibling;
		rn(t) && (e = t, t = t.nextSibling);
		let n = e ? e.nextSibling : this.element.firstChild;
		return n !== null && n === $t() ? n : e;
	}
	getDecoratorBoundaryAnchor(e) {
		let t;
		if (e === "leading") {
			let e = super.getFirstChildAnchor();
			for (t = e ? e.nextSibling : this.element.firstChild; en(t);) t = t.nextSibling;
		} else t = this.before ? this.before.previousSibling : this.element.lastChild, t !== null && t === $t() && (t = t.previousSibling);
		return rn(t) ? t : null;
	}
	setDecoratorBoundaryAnchor(e, t) {
		let n = this.getDecoratorBoundaryAnchor(e);
		if (t !== (n !== null)) {
			if (n !== null) this.element.removeChild(n);
			else if (e === "leading") {
				let e = this.getFirstChildAnchor();
				this.element.insertBefore(nn(), e ? e.nextSibling : this.element.firstChild);
			} else this.element.insertBefore(nn(), this.before);
		}
	}
	getManagedLineBreak() {
		return this.element.__lexicalLineBreak || null;
	}
	setManagedLineBreak(e) {
		let t = this.element, n = this.after === null ? t.firstChild : this.after.nextSibling, r = e === "empty" && en(n) ? null : e;
		if (t.__lexicalLastChildKind !== r) {
			if (t.__lexicalLastChildKind = r, r === null) this.removeManagedLineBreak();
			else {
				let e = r === "decorator" && tn;
				this.insertManagedLineBreak(e);
			}
		}
	}
	removeManagedLineBreak() {
		let e = this.getManagedLineBreak();
		if (e) {
			let t = this.element, n = e.nodeName === "IMG" ? e.nextSibling : null;
			n && t.removeChild(n), t.removeChild(e), t.__lexicalLineBreak = void 0;
		}
	}
	insertManagedLineBreak(e) {
		let t = this.getManagedLineBreak();
		if (t) {
			if (e === (t.nodeName === "IMG")) return;
			this.removeManagedLineBreak();
		}
		let n = this.element, r = this.before || this.getDecoratorBoundaryAnchor("trailing"), i = V().createElement("br");
		if (i.setAttribute("data-lexical-managed-linebreak", "true"), n.insertBefore(i, r), e) {
			let e = V().createElement("img");
			e.setAttribute("data-lexical-managed-linebreak", "true"), e.style.setProperty("display", "inline", "important"), e.style.setProperty("border", "0px", "important"), e.style.setProperty("margin", "0px", "important"), e.alt = "", n.insertBefore(e, i), n.__lexicalLineBreak = e;
		} else n.__lexicalLineBreak = i;
	}
	getFirstChildOffset() {
		let e = this.getFirstChild(), t = this.getInsertionAnchor(), n = 0;
		for (let r = this.element.firstChild; r !== null && r !== e && r !== t; r = r.nextSibling) n++;
		return n;
	}
	resolveChildIndex(e, t, n, r) {
		if (n === this.element) {
			let t = this.getFirstChildOffset(), n = $t(), i = this.element.childNodes, a = Math.min(r, i.length), o = 0;
			for (let e = t; e < a; e++) i[e] !== n && o++;
			return [e, Math.min(o, e.getChildrenSize())];
		}
		let i = cn(t, n);
		i.push(r);
		let a = cn(t, this.element), o = e.getIndexWithinParent();
		for (let e = 0; e < a.length; e++) {
			let t = i[e], n = a[e];
			if (t === void 0 || t < n) break;
			if (t > n) {
				o += 1;
				break;
			}
		}
		return [e.getParentOrThrow(), o];
	}
};
function cn(e, t) {
	let n = [], r = t;
	for (; r !== e && r !== null; r = r.parentNode) {
		let e = 0;
		for (let t = r.previousSibling; t !== null; t = t.previousSibling) e++;
		n.push(e);
	}
	return r !== e && C(225), n.reverse();
}
var ln;
try {
	ln = "0.50.0+prod.esm";
} catch {}
var un = ln ?? "\"<unknown>+source\"", dn = class {
	_front = /* @__PURE__ */ new Set();
	_back = /* @__PURE__ */ new Set();
	_cache;
	get size() {
		return this._front.size + this._back.size;
	}
	addBack(e) {
		return delete this._cache, this._front.has(e) || this._back.add(e), this;
	}
	addFront(e) {
		return delete this._cache, this._back.has(e) || this._front.add(e), this;
	}
	delete(e) {
		return delete this._cache, this._front.delete(e) || this._back.delete(e);
	}
	toArray() {
		let e = Array.from(this._front).reverse();
		for (let t of this._back) e.push(t);
		return e;
	}
	toReadonlyArray() {
		return this._cache = this._cache || this.toArray(), this._cache;
	}
	[Symbol.iterator]() {
		return this.toReadonlyArray()[Symbol.iterator]();
	}
}, fn = null;
function pn(e, t = 1e3) {
	return e instanceof mn ? e.clone() : e.size < t ? new Map(e) : new mn().init(new Map(e), void 0, e.size);
}
var mn = class e {
	_mutable = !1;
	_old = void 0;
	_nursery = void 0;
	_size = 0;
	clone() {
		return this._mutable = !1, new e().init(this._old, this._nursery, this._size);
	}
	init(e, t, n) {
		return this._old = e, this._nursery = t, this._size = n, this;
	}
	get size() {
		return this._size;
	}
	has(e) {
		return this.get(e) !== void 0;
	}
	getWithTombstone(e) {
		let t = this._nursery && this._nursery.get(e);
		return t === void 0 ? this._old && this._old.get(e) : t;
	}
	get(e) {
		let t = this.getWithTombstone(e);
		return t === fn ? void 0 : t;
	}
	shouldCompact() {
		return this._nursery !== void 0 && 2 * this._nursery.size > this._size;
	}
	getNursery() {
		return this._mutable && this._nursery || (this.compact(), this._nursery = new Map(this._nursery), this._mutable = !0), this._nursery;
	}
	compact(e = !1) {
		if (this._nursery && this._nursery.size > 0 && (e || this.shouldCompact())) {
			let e = new Map(this._old);
			for (let [t, n] of this._nursery) n === fn ? e.delete(t) : e.set(t, n);
			this._old = e, this._nursery = void 0;
		}
		return this._mutable = !1, this;
	}
	set(e, t) {
		let n = this.getWithTombstone(e);
		if (n === t) return this;
		let r = this.getNursery();
		return n !== fn && n !== void 0 || (this._size++, n === fn && r.delete(e)), r.set(e, t), this;
	}
	delete(e) {
		let t = this.has(e);
		return t && (this.getNursery().set(e, fn), this._size--), t;
	}
	getOrInsert(e, t) {
		let n = this.get(e);
		return n === void 0 ? (this.set(e, t), t) : n;
	}
	getOrInsertComputed(e, t) {
		let n = this.get(e);
		if (n !== void 0) return n;
		let r = t(e);
		return this.set(e, r), r;
	}
	clear() {
		this._mutable = !1, this._old = void 0, this._nursery = void 0, this._size = 0;
	}
	*keys() {
		for (let e of this.entries()) yield e[0];
	}
	*values() {
		for (let e of this.entries()) yield e[1];
	}
	*entries() {
		let e = this._nursery, t = this._old;
		if (t) for (let n of t) {
			let t = n[0], r = e ? e.get(t) : void 0;
			r !== fn && (r !== void 0 && (n[1] = r), yield n);
		}
		if (e) for (let n of e) n[1] === fn || t && t.has(n[0]) || (yield n);
	}
	forEach(e, t) {
		t !== void 0 && (e = e.bind(t));
		for (let [t, n] of this.entries()) e(n, t, this);
	}
	get [Symbol.toStringTag]() {
		return "GenMap";
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
function hn(e, t, n, r, i, a) {
	if (N(e)) {
		let o = e.getFirstChild();
		for (; o !== null;) {
			let e = o.__key;
			o.__parent === t && ((N(o) || md(o) && o.__slots !== null) && hn(o, e, n, r, i, a), n.has(e) || a.delete(e), i.push(e)), o = o.getNextSibling();
		}
	}
	for (let o of md(e) && e.__slots !== null ? e.__slots.values() : []) {
		let e = r.get(o);
		e !== void 0 && hd(e) && e.__slotHost === t && ((N(e) || md(e) && e.__slots !== null) && hn(e, o, n, r, i, a), n.has(o) || a.delete(o), i.push(o));
	}
}
var gn = !1, _n = 0;
function vn(e) {
	_n = e.timeStamp;
}
function yn(e, t, n) {
	let r = e.nodeName === "BR", i = t.__lexicalLineBreak;
	return i && (e === i || r && e.previousSibling === i) || r && yl(e, n) !== void 0;
}
function bn(e, t, n) {
	let r = fu(nu(n)), i = r && xu(r, n._rootElement), a = null, o = null;
	i !== null && i.anchorNode === e && (a = i.anchorOffset, o = i.focusOffset);
	let s = e.nodeValue;
	s !== null && Ml(t, s, a, o, !1);
}
function xn(e, t, n) {
	if (k(e)) {
		let t = e.anchor.getNode();
		if (t.is(n) && e.format !== t.getFormat()) return !1;
	}
	return ol(t) && n.isAttached();
}
function Sn(e, t, n) {
	for (let r = e; r && !td(r); r = Yl(r)) {
		let e = yl(r, t);
		if (e !== void 0) {
			let t = L(e, n);
			if (t) return P(t) || !H(r) ? void 0 : [r, t];
		}
	}
}
function Cn(e, t, n) {
	gn = !0;
	let r = performance.now() - _n > 100;
	try {
		Js(e, () => {
			let i = j() || function(e) {
				return e.read("latest", () => {
					let e = j();
					return e === null ? null : e.clone();
				});
			}(e), a = /* @__PURE__ */ new Map(), o = e._editorState, s = e._blockCursorElement, c = !1, l = "";
			for (let n = 0; n < t.length; n++) {
				let u = t[n], d = u.type, f = u.target, p = Sn(f, e, o);
				if (!p) continue;
				let [m, h] = p;
				if (d === "characterData") r && O(h) && ol(f) && xn(i, f, h) && bn(f, h, e);
				else if (d === "childList") {
					c = !0;
					let t = u.addedNodes;
					for (let n = 0; n < t.length; n++) {
						let r = t[n], i = _l(r), a = r.parentNode;
						if (!(a == null || r === s || i !== null || yn(r, a, e) || rn(r) || e._slotsUsed && H(r) && r.hasAttribute("data-lexical-slot") || td(r))) {
							if (xt) {
								let e = (H(r) ? r.innerText : null) || r.nodeValue;
								e && (l += e);
							}
							a.removeChild(r);
						}
					}
					let n = u.removedNodes, r = n.length;
					if (r > 0) {
						let t = 0;
						for (let i = 0; i < r; i++) {
							let r = n[i];
							yn(r, f, e) || s === r ? (f.appendChild(r), t++) : rn(r) && t++;
						}
						r !== t && a.set(m, h);
					}
				}
			}
			if (a.size > 0) for (let [t, n] of a) n.reconcileObservedMutation(t, e);
			let u = n.takeRecords();
			if (u.length > 0) {
				for (let t = 0; t < u.length; t++) {
					let n = u[t], r = n.addedNodes, i = n.target;
					for (let t = 0; t < r.length; t++) {
						let n = r[t], a = n.parentNode;
						a == null || n.nodeName !== "BR" || yn(n, i, e) || a.removeChild(n);
					}
				}
				n.takeRecords();
			}
			i !== null && (c && R(i), xt && ql(e) && i.insertRawText(l));
		});
	} finally {
		gn = !1;
	}
}
function wn(e) {
	let t = e._observer;
	t !== null && Cn(e, t.takeRecords(), t);
}
function Tn(e) {
	(function(e) {
		_n === 0 && nu(e).addEventListener("textInput", vn, !0);
	})(e), e._observer = new MutationObserver((t, n) => {
		Cn(e, t, n);
	});
}
var En = "direct", Dn = "latest", On = class {
	key;
	parse;
	unparse;
	isEqual;
	defaultValue;
	resetOnCopyNode;
	constructor(e, t) {
		this.key = e, this.parse = t.parse.bind(t), this.unparse = (t.unparse || zn).bind(t), this.isEqual = (t.isEqual || Object.is).bind(t), this.defaultValue = this.parse(void 0), this.resetOnCopyNode = t.resetOnCopyNode || !1;
	}
};
function kn(e, t) {
	return new On(e, t);
}
function An(e, t, n = Dn) {
	let r = (n === "latest" ? e.getLatest() : e).__state;
	return r ? r.getValue(t) : t.defaultValue;
}
function jn(e, t, n) {
	let r = An(e, n, En), i = An(t, n, En);
	return n.isEqual(r, i) ? null : [r, i];
}
function Mn(e, t, n) {
	let r;
	if (Os(), typeof n == "function") {
		let i = e.getLatest(), a = An(i, t);
		if (r = n(a), t.isEqual(a, r)) return i;
	} else r = n;
	let i = e.getWritable();
	return In(i).updateFromKnown(t, r), i;
}
function Nn(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
	for (let { ownNodeConfig: r } of cd(typeof e == "function" ? e : e.replace)) if (r && r.stateConfigs) for (let e of r.stateConfigs) {
		let r;
		"stateConfig" in e ? (r = e.stateConfig, e.flat && n.add(r.key)) : r = e, t.set(r.key, r);
	}
	return {
		flatKeys: n,
		sharedConfigMap: t
	};
}
var Pn = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), Fn = class e {
	node;
	knownState;
	unknownState;
	sharedNodeState;
	size;
	constructor(e, t, n = void 0, r = /* @__PURE__ */ new Map(), i = void 0) {
		this.node = e, this.sharedNodeState = t, this.unknownState = n, this.knownState = r;
		let { sharedConfigMap: a } = this.sharedNodeState, o = i === void 0 ? function(e, t, n) {
			let r = n.size;
			if (t) for (let i in t) {
				let t = e.get(i);
				t && n.has(t) || r++;
			}
			return r;
		}(a, n, r) : i;
		this.size = o;
	}
	getValue(e) {
		let t = this.knownState.get(e);
		if (t !== void 0) return t;
		this.sharedNodeState.sharedConfigMap.set(e.key, e);
		let n = e.defaultValue;
		if (this.unknownState && e.key in this.unknownState) {
			let t = this.unknownState[e.key];
			t !== void 0 && (n = e.parse(t)), this.updateFromKnown(e, n);
		}
		return n;
	}
	getInternalState() {
		return [this.unknownState, this.knownState];
	}
	toJSON() {
		let e = { ...this.unknownState }, t = {};
		for (let [t, n] of this.knownState) t.isEqual(n, t.defaultValue) ? delete e[t.key] : e[t.key] = t.unparse(n);
		for (let n of this.sharedNodeState.flatKeys) n in e && (t[n] = e[n], delete e[n]);
		return Rn(e) && (t.$ = e), t;
	}
	getWritable(t) {
		if (this.node === t) return this;
		let { sharedNodeState: n, unknownState: r } = this, i = new Map(this.knownState);
		return new e(t, n, function(e, t, n) {
			let r;
			if (n) for (let [i, a] of Object.entries(n)) {
				if (Pn.has(i)) continue;
				let n = e.get(i);
				n ? t.has(n) || t.set(n, n.parse(a)) : (r ||= {}, r[i] = a);
			}
			return r;
		}(n.sharedConfigMap, i, r), i, this.size);
	}
	resetOnCopyNode() {
		for (let e of this.knownState.keys()) e.resetOnCopyNode && this.knownState.set(e, e.defaultValue);
		return this;
	}
	updateFromKnown(e, t) {
		let n = e.key;
		this.sharedNodeState.sharedConfigMap.set(n, e);
		let { knownState: r, unknownState: i } = this;
		r.has(e) || i && n in i || (i && (delete i[n], this.unknownState = Rn(i)), this.size++), r.set(e, t);
	}
	updateFromUnknown(e, t) {
		if (Pn.has(e)) return;
		let n = this.sharedNodeState.sharedConfigMap.get(e);
		n ? this.updateFromKnown(n, n.parse(t)) : (this.unknownState = this.unknownState || {}, e in this.unknownState || this.size++, this.unknownState[e] = t);
	}
	updateFromJSON(e) {
		let { knownState: t } = this;
		for (let e of t.keys()) t.set(e, e.defaultValue);
		if (this.size = t.size, this.unknownState = void 0, e) for (let [t, n] of Object.entries(e)) this.updateFromUnknown(t, n);
	}
};
function In(e) {
	let t = e.getWritable(), n = t.__state ? t.__state.getWritable(t) : new Fn(t, Ln(t));
	return t.__state = n, n;
}
function Ln(e) {
	return e.__state ? e.__state.sharedNodeState : Jc(U(), e.getType()).sharedNodeState;
}
function Rn(e) {
	if (e) for (let t in e) return e;
}
function zn(e) {
	return e;
}
function Bn(e, t, n) {
	for (let [r, i] of t.knownState) {
		if (e.has(r.key)) continue;
		e.add(r.key);
		let t = n ? n.getValue(r) : r.defaultValue;
		if (t !== i && !r.isEqual(t, i)) return !0;
	}
	return !1;
}
function Vn(e, t, n) {
	let { unknownState: r } = t, i = n ? n.unknownState : void 0;
	if (r) {
		for (let [t, n] of Object.entries(r)) if (!e.has(t) && (e.add(t), n !== (i ? i[t] : void 0))) return !0;
	}
	return !1;
}
function Hn(e, t) {
	let n = e.__state;
	return n && n.node === e ? n.getWritable(t) : n;
}
function Un(e, t) {
	let n = e.__mode, r = e.__format, i = e.__style, a = t.__mode, o = t.__format, s = t.__style, c = e.__state, l = t.__state;
	return (n === null || n === a) && (r === null || r === o) && (i === null || i === s) && (e.__state === null || c === l || function(e, t) {
		if (e === t) return !0;
		let n = /* @__PURE__ */ new Set();
		return !(e && Bn(n, e, t) || t && Bn(n, t, e) || e && Vn(n, e, t) || t && Vn(n, t, e));
	}(c, l));
}
function Wn(e, t) {
	let n = e.mergeWithSibling(t), r = M()._normalizedNodes;
	return r.add(e.__key), r.add(t.__key), n;
}
function Gn(e) {
	let t, n, r = e;
	if (r.__text !== "" || !r.isSimpleText() || r.isUnmergeable()) {
		for (; (t = r.getPreviousSibling()) !== null && O(t) && t.isSimpleText() && !t.isUnmergeable();) {
			if (t.__text !== "") {
				if (Un(t, r)) {
					r = Wn(t, r);
					break;
				}
				break;
			}
			t.remove();
		}
		for (; (n = r.getNextSibling()) !== null && O(n) && n.isSimpleText() && !n.isUnmergeable();) {
			if (n.__text !== "") {
				if (Un(r, n)) {
					r = Wn(r, n);
					break;
				}
				break;
			}
			n.remove();
		}
	} else r.remove();
}
function Kn(e) {
	return qn(e.anchor), qn(e.focus), e;
}
function qn(e) {
	for (; e.type === "element";) {
		let t = e.getNode(), n = e.offset, r, i;
		if (n === t.getChildrenSize() ? (r = t.getChildAtIndex(n - 1), i = !0) : (r = t.getChildAtIndex(n), i = !1), O(r)) {
			e.set(r.__key, i ? r.getTextContentSize() : 0, "text", !0);
			break;
		}
		if (!N(r)) break;
		e.set(r.__key, i ? r.getChildrenSize() : 0, "element", !0);
	}
}
var Jn = Symbol.for("@lexical/CachedTextSize");
function Yn(e, t) {
	return ur.read(() => {
		let n = 0, r = e;
		for (let e = 0; e < t && r !== null; e++) {
			let i = lr.get(r);
			if (i === void 0 && C(345, r), N(i)) {
				let a = dr.get(r);
				if (a !== void 0 && N(a) && a.__parent !== i.__parent) n += i.getTextContentSize();
				else {
					let e = fr.get(r), t = e && e.__lexicalTextContent;
					typeof t != "string" && C(346, i.getType()), n += t.length;
				}
				e < t - 1 && !i.isInline() && (n += 2);
			} else {
				let e = i[Jn];
				e === void 0 && C(347, i.getType(), r), n += e;
			}
			r = i.__next;
		}
		return n;
	}, { editor: T });
}
function Xn(e) {
	N(e) || e[Jn] === void 0 && (e[Jn] = O(e) ? e.__text.length : e.getTextContentSize());
}
var Zn = 4, Qn, T, $n, E = "", er = null, tr = null, nr = null;
function rr() {
	return {
		firstTextKey: nr,
		format: er,
		style: tr
	};
}
function ir(e) {
	e.firstTextKey !== null && (er = e.format, tr = e.style, nr = e.firstTextKey);
}
function ar(e) {
	if (nr !== null) return;
	let t = e.__lexicalFirstTextKey;
	if (t === void 0 && C(348), t === null) return;
	let n = dr.get(t);
	O(n) && (er = n.getFormat(), tr = n.getStyle(), nr = t);
}
var or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr = !1, _r = !1;
function vr(e, t) {
	let n = lr.get(e), r = dr.has(e);
	if (t !== null) {
		let n = Wr(e);
		n.parentNode === t && t.removeChild(n);
	}
	if (!r) {
		if (T._keyToDOMMap.delete(e), N(n)) {
			let e = dd(n, lr);
			yr(e, 0, e.length - 1, null);
		}
		if (n !== void 0) {
			for (let e of Or(n).values()) {
				let t = Ar(e);
				vr(e, null), t !== null && t.remove();
			}
			Ul(mr, $n, or, n, "destroyed");
		}
	}
}
function yr(e, t, n, r) {
	for (let i = t; i <= n; ++i) {
		let t = e[i];
		t !== void 0 && vr(t, r);
	}
}
function br(e, t) {
	e.setProperty("text-align", t);
}
var xr = "40px";
function Sr(e, t) {
	let n = Qn.theme.indent;
	if (typeof n == "string") {
		let r = e.classList.contains(n);
		t > 0 && !r ? e.classList.add(n) : t < 1 && r && e.classList.remove(n);
	}
	e.style.setProperty("padding-inline-start", t === 0 ? "" : `calc(${t} * var(--lexical-indent-base-value, ${xr}))`), Vl(e, "class"), Vl(e, "style");
}
function Cr(e, t) {
	let n = e.style;
	t === 0 ? br(n, "") : t === 1 ? br(n, "left") : t === 2 ? br(n, "center") : t === 3 ? br(n, "right") : t === 4 ? br(n, "justify") : t === 5 ? br(n, "start") : t === 6 && br(n, "end"), Vl(e, "style");
}
function wr(e, t) {
	let n = function(e) {
		let t = e.__dir;
		if (t !== null) return t;
		if (ec(e)) return null;
		let n = e.getParent();
		return n === null || B(n) && n.__dir === null ? "auto" : null;
	}(t);
	n === null ? e.removeAttribute("dir") : e.dir = n;
}
function Tr(e) {
	let t = V().createElement("div");
	return t.setAttribute("data-lexical-slot", e), t.style.display = "none", t;
}
function Er(e, t, n) {
	t || e.contentEditable === "false" ? nd(n, T) : n.removeAttribute("contenteditable");
}
function Dr(e, t, n) {
	let r = E, i = rr();
	E = "";
	let a = "", o = P(e);
	for (let [r, i] of n) {
		let n = Tr(r);
		Er(t, o, n), t.appendChild(n), E = "";
		let s = rr();
		Mr(i, Vu(e, n, T)), ir(s), kr(e, r, t, n), a += E;
	}
	return ir(i), E = r, a;
}
function Or(e) {
	return md(e) && e.__slots !== null ? e.__slots : pd;
}
function kr(e, t, n, r) {
	let i = hr.$getSlotTargetElement(e, t, n, T);
	i !== null && (r.parentElement !== i && i.appendChild(r), r.style.display = "");
}
function Ar(e) {
	let t = fr.get(e);
	return t === void 0 ? null : t.parentElement;
}
function jr(e, t, n) {
	let r = Or(e), i = Or(t);
	for (let [e, t] of r) if (!i.has(e)) {
		let e = Ar(t);
		vr(t, null), e !== null && e.remove();
	}
	let a = E, o = rr(), s = "", c = null, l = P(t);
	for (let [e, a] of i) {
		let i = r.get(e), o = i === void 0 ? null : Ar(i);
		E = "";
		let u = rr();
		if (o === null) {
			o = Tr(e);
			let r = null;
			for (let e of n.children) if (!e.hasAttribute("data-lexical-slot")) {
				r = e;
				break;
			}
			n.insertBefore(o, r), Mr(a, Vu(t, o, T));
		} else i === a ? zr(a, o) : (i !== void 0 && vr(i, o), Mr(a, Vu(t, o, T)));
		if (ir(u), Er(n, l, o), kr(t, e, n, o), s += E, o.parentElement === n) {
			let e = c === null ? n.firstChild : c.nextSibling;
			e !== o && n.insertBefore(o, e), c = o;
		}
	}
	return ir(o), E = a, s;
}
function Mr(e, t) {
	let n = dr.get(e);
	if (n === void 0 && C(60), t !== null) {
		let r = lr.get(e);
		if (r !== void 0) {
			let i = fr.get(e);
			if (i !== void 0) {
				let a = hd(r) ? r.__slotHost : null, o = hd(n) ? n.__slotHost : null, s = r.__parent !== n.__parent || a !== o, c = o !== null && i.parentElement !== t.element;
				if (s || c) return t.insertChild(i), zr(e, t.element);
			}
		}
	}
	let r = hr.$createDOM(n, T);
	if (function(e, t, n) {
		let r = n._keyToDOMMap;
		vl(t, n, e), r.set(e, t);
	}(e, r, T), O(n) ? r.setAttribute("data-lexical-text", "true") : P(n) && (r.setAttribute("data-lexical-decorator", "true"), ed(r, { captureSelection: !0 })), N(n)) {
		let e = n.__indent, t = n.__size;
		wr(r, n), e !== 0 && Sr(r, e);
		let i = Or(n), a = i.size > 0 ? Dr(n, r, i) : "";
		if (t === 0) r.__lexicalTextContent = a, r.__lexicalFirstTextKey = null, E += a, i.size > 0 && (r.__lexicalSlotTextLength = a.length);
		else {
			let e = E, o = t - 1;
			if (Nr(dd(n, dr), n, 0, o, Vu(n, r, T)), a !== "") {
				let t = r.__lexicalTextContent || "";
				r.__lexicalTextContent = a + t, E = e + a + t;
			}
			i.size > 0 && (r.__lexicalSlotTextLength = a.length);
		}
		let o = n.__format;
		o !== 0 && Cr(r, o), n.isInline() || (Ir(null, n, r), Fr(n, r));
	} else {
		let t = n.getTextContent();
		if (P(n)) {
			let t = n.decorate(T, Qn);
			t !== null && Br(e, t), r.contentEditable = "false";
			let i = Or(n);
			i.size > 0 && Dr(n, r, i);
		}
		E += t;
	}
	return t !== null && t.insertChild(r), hr.$decorateDOM(n, null, r, T), Xn(n), Ul(mr, $n, or, n, "created"), r;
}
function Nr(e, t, n, r, i) {
	let a = E, o = rr();
	E = "", er = null, tr = null, nr = null;
	let s = n;
	for (; s <= r; ++s) {
		let t = rr();
		Mr(e[s], i);
		let n = dr.get(e[s]);
		n !== null && O(n) ? er === null && (er = n.getFormat(), tr = n.getStyle(), nr = n.__key) : N(n) && s < r && !n.isInline() && (E += Bt), ir(t);
	}
	let c = T._keyToDOMMap.get(t.__key);
	c === void 0 && C(349, t.__key), c.__lexicalTextContent = E, c.__lexicalFirstTextKey = nr, E = a + E, ir(o);
}
function Pr(e, t) {
	if (!e) return !1;
	let n = t.get(e);
	return P(n) && !n.isInline();
}
function Fr(e, t) {
	let n = Vu(e, t, T);
	n.setDecoratorBoundaryAnchor("leading", Pr(e.__first, dr)), n.setDecoratorBoundaryAnchor("trailing", Pr(e.__last, dr));
}
function Ir(e, t, n) {
	let r = Vu(t, n, T), i = function(e, t) {
		if (e) {
			let n = e.__last;
			if (n) {
				let e = t.get(n);
				if (e) return F(e) ? "line-break" : P(e) && e.isInline() ? "decorator" : null;
			}
			return "empty";
		}
		return null;
	}(t, dr);
	r.setManagedLineBreak(i);
}
function Lr(e, t, n) {
	var r;
	er = null, tr = null, nr = null, function(e, t, n) {
		let r = E, i = e.__size, a = t.__size;
		E = "";
		let o = n.element, s = T._keyToDOMMap.get(t.__key);
		s === void 0 && C(351, t.__key);
		let c = a - i;
		if (!gr && Math.abs(c) <= 1 && i >= Zn && e.__first === t.__first && (c !== 0 || !T._cloneNotNeeded.has(e.__key))) {
			let i = s.__lexicalTextContent, l = pr.get(e.__key);
			if (!gr && typeof i == "string" && l !== void 0) {
				let a = function(e, t) {
					let n = t.size;
					if (n === 0 || n >= e.__size) return null;
					let r = e.__last, i = null, a = 0;
					for (; r !== null && a < n;) {
						if (!t.has(r)) return null;
						i = r;
						let e = dr.get(r);
						if (e === void 0) return null;
						r = e.__prev, a++;
					}
					return a !== n || r !== null && t.has(r) ? null : i;
				}(t, l);
				if (a !== null) {
					let u = l.size;
					if (c === 0) {
						let e = Yn(a, u), n = a, c = 0;
						for (; n !== null && c < u;) {
							let e = dr.get(n);
							if (e === void 0) break;
							let t = rr();
							zr(n, o), O(e) && er === null && (er = e.getFormat(), tr = e.getStyle(), nr = e.__key), ir(t), n = e.__next, c++;
						}
						let d = "";
						for (n = a, c = 0; n !== null && c < u;) {
							let e = dr.get(n);
							if (e === void 0) break;
							let t;
							if (N(e)) {
								let r = T._keyToDOMMap.get(n), i = r && r.__lexicalTextContent;
								typeof i != "string" && C(352, e.getType()), t = i;
							} else t = e.getTextContent();
							d += t, c < u - 1 && N(e) && !e.isInline() && (d += Bt), n = e.__next, c++;
						}
						let f = s.__lexicalSlotTextLength || 0, p = f > 0 ? i.slice(f) : i, m = p.slice(0, p.length - e) + d;
						s.__lexicalTextContent = m, E = r + m, Rr(t, s, l);
						return;
					}
					if (function(e, t, n, r, i, a, o, s) {
						if (s !== 1 && s !== -1 || o !== (s === 1 ? 2 : 1)) return !1;
						let c = o - s, l = e.__last;
						for (let e = 0; e < c - 1; e++) {
							if (l === null) return !1;
							let e = lr.get(l);
							if (e === void 0) return !1;
							l = e.__prev;
						}
						if (l === null) return !1;
						let u = dr.get(a), d = lr.get(l);
						if (u === void 0 || d === void 0 || u.__prev !== d.__prev) return !1;
						let f = [], p = a;
						for (let e = 0; e < o; e++) {
							if (p === null) return !1;
							f.push(p);
							let e = dr.get(p);
							p = e ? e.__next : null;
						}
						let m = [];
						p = l;
						for (let e = 0; e < c; e++) {
							if (p === null) return !1;
							m.push(p);
							let e = lr.get(p);
							p = e ? e.__next : null;
						}
						let h = new Set(m), g = new Set(f), _ = [], v = 0, y = 0;
						for (; v < c && y < o;) if (f[y] === m[v]) _.push({
							key: f[y],
							kind: "reconcile"
						}), v++, y++;
						else if (g.has(m[v])) {
							if (h.has(f[y])) return !1;
							_.push({
								key: f[y],
								kind: "create",
								nextIndex: y
							}), y++;
						} else _.push({
							key: m[v],
							kind: "destroy"
						}), v++;
						for (; v < c;) _.push({
							key: m[v++],
							kind: "destroy"
						});
						for (; y < o;) _.push({
							key: f[y],
							kind: "create",
							nextIndex: y
						}), y++;
						let ee = Yn(l, c);
						for (let e of _) {
							let t = rr();
							if (e.kind === "reconcile") zr(e.key, n.element);
							else if (e.kind === "destroy") vr(e.key, n.element);
							else {
								let t = null;
								for (let n = e.nextIndex + 1; n < o; n++) {
									let e = T._keyToDOMMap.get(f[n]);
									if (e !== void 0) {
										t = e;
										break;
									}
								}
								Mr(e.key, n.withBefore(t ?? n.before));
							}
							if (e.kind !== "destroy") {
								let t = dr.get(e.key);
								t && O(t) && er === null && (er = t.getFormat(), tr = t.getStyle(), nr = t.__key);
							}
							ir(t);
						}
						let te = "";
						for (let e = 0; e < o; e++) {
							let t = dr.get(f[e]);
							if (t === void 0) return !1;
							let n;
							if (N(t)) {
								let r = T._keyToDOMMap.get(f[e]), i = r && r.__lexicalTextContent;
								typeof i != "string" && C(350, t.getType()), n = i;
							} else n = t.getTextContent();
							te += n, e < o - 1 && N(t) && !t.isInline() && (te += Bt);
						}
						let b = r.__lexicalSlotTextLength || 0, x = b > 0 ? i.slice(b) : i;
						return r.__lexicalTextContent = x.slice(0, x.length - ee) + te, !0;
					}(e, 0, n, s, i, a, u, c)) {
						let e = s.__lexicalTextContent;
						typeof e != "string" && C(353), E = r + e, Rr(t, s, l);
						return;
					}
				}
			}
			if (c === 0) {
				let t = e.__first, n = 0;
				for (; t !== null;) {
					let e = dr.get(t);
					if (e === void 0) break;
					let r = gr || cr.has(t) || sr.has(t), i = rr();
					if (r) zr(t, o);
					else {
						let n, r;
						if (N(e)) {
							r = fr.get(t);
							let i = r && r.__lexicalTextContent;
							typeof i != "string" && C(354, e.getType()), n = i;
						} else n = e.getTextContent();
						E += n, r !== void 0 && ar(r);
					}
					O(e) ? er === null && (er = e.getFormat(), tr = e.getStyle(), nr = e.__key) : N(e) && n < a - 1 && !e.isInline() && (E += Bt), ir(i), t = e.__next, n++;
				}
				s.__lexicalTextContent = E, s.__lexicalFirstTextKey = nr, E = r + E;
				return;
			}
		}
		if (i === 1 && a === 1) {
			let r = e.__first, i = t.__first;
			if (r === i) zr(r, o);
			else {
				let e = Wr(r), t = Mr(i, null);
				try {
					e.parentNode === o ? o.replaceChild(t, e) : n.insertChild(t);
				} catch (n) {
					if (typeof n == "object" && n) {
						let a = `${n.toString()} Parent: ${o.tagName}, new child: {tag: ${t.tagName} key: ${i}}, old child: {tag: ${e.tagName}, key: ${r}}.`;
						throw Error(a);
					}
					throw n;
				}
				vr(r, null);
			}
			let a = dr.get(i);
			O(a) && er === null && (er = a.getFormat(), tr = a.getStyle(), nr = a.__key);
		} else {
			let r = dd(e, lr), s = dd(t, dr);
			if (r.length !== i && C(227), s.length !== a && C(228), i === 0) a !== 0 && Nr(s, t, 0, a - 1, n);
			else if (a === 0) {
				if (i !== 0) {
					let e = n.after == null && n.before == null && Or(t).size === 0 && n.element.__lexicalLineBreak == null;
					yr(r, 0, i - 1, e ? null : o), e && (o.textContent = "");
				}
			} else (function(e, t, n, r, i, a) {
				let o = r - 1, s = i - 1, c, l, u = a.getFirstChild(), d = 0, f = 0;
				for (; d <= o && f <= s;) {
					let e = t[d], r = n[f], i = rr();
					if (e === r) u = Vr(zr(r, a.element)), d++, f++;
					else {
						if (l === void 0 && (l = Hr(n, f)), c === void 0) c = Hr(t, d);
						else if (!c.has(e)) {
							d++, ir(i);
							continue;
						}
						if (!l.has(e)) {
							u = Vr(Wr(e)), vr(e, a.element), d++, c.delete(e), ir(i);
							continue;
						}
						if (c.has(r)) {
							let e = Jl(T, r);
							e !== u && a.withBefore(u ?? a.before).insertChild(e), u = Vr(zr(r, a.element)), d++, f++;
						} else Mr(r, a.withBefore(u ?? a.before)), f++;
					}
					let o = dr.get(r);
					o !== null && O(o) ? er === null && (er = o.getFormat(), tr = o.getStyle(), nr = o.__key) : N(o) && f <= s && !o.isInline() && (E += Bt), ir(i);
				}
				let p = d > o, m = f > s;
				if (p && !m) {
					let t = n[s + 1], r = t === void 0 ? null : T.getElementByKey(t);
					Nr(n, e, f, s, a.withBefore(r ?? a.before));
				} else m && !p && yr(t, d, o, a.element);
			})(t, r, s, i, a, n);
		}
		s.__lexicalTextContent = E, s.__lexicalFirstTextKey = nr, E = r + E;
	}(e, t, Vu(t, n, T)), B(t) || (r = t, er == null || er === r.__textFormat || _r || r.setTextFormat(er), function(e) {
		tr == null || tr === e.__textStyle || _r || e.setTextStyle(tr);
	}(t));
}
function Rr(e, t, n) {
	let r = t.__lexicalFirstTextKey;
	if (r != null) {
		let t = e.__key, i = r;
		for (; i !== null;) {
			let e = dr.get(i);
			if (e === void 0) {
				i = null;
				break;
			}
			if (e.__parent === t) break;
			i = e.__parent;
		}
		if (i !== null && !n.has(i)) {
			let e = dr.get(r);
			if (O(e)) return er = e.getFormat(), void (tr = e.getStyle());
		}
	}
	t.__lexicalFirstTextKey = nr;
}
function zr(e, t) {
	let n = lr.get(e), r = dr.get(e);
	n !== void 0 && r !== void 0 || C(61);
	let i = gr || cr.has(e) || sr.has(e), a = Jl(T, e);
	if (n === r && !i) {
		let e;
		if (N(n)) {
			let t = a.__lexicalTextContent;
			typeof t != "string" && C(355, n.getType()), e = t, ar(a);
		} else e = n.getTextContent();
		return E += e, a;
	}
	if (n !== r && i && Ul(mr, $n, or, r, "updated"), hr.$updateDOM(r, n, a, T)) {
		let n = Mr(e, null);
		return t === null && C(62), t.replaceChild(n, a), vr(e, null), n;
	}
	if (N(n)) {
		N(r) || C(334, e);
		let t = r.__indent;
		(gr || t !== n.__indent) && Sr(a, t);
		let o = r.__format;
		(gr || o !== n.__format) && Cr(a, o);
		let s = i && (Or(r).size > 0 || Or(n).size > 0) ? jr(n, r, a) : "";
		if (i) {
			let e = E;
			if (Lr(n, r, a), r.isInline() || (ec(r) || Ir(0, r, a), Fr(r, a)), s !== "") {
				let t = a.__lexicalTextContent || "";
				a.__lexicalTextContent = s + t, E = e + s + t, a.__lexicalSlotTextLength = s.length;
			} else (Or(r).size > 0 || Or(n).size > 0) && (a.__lexicalSlotTextLength = 0);
		} else {
			let e = a.__lexicalTextContent;
			typeof e != "string" && C(356, n.getType()), E += e, ar(a);
		}
		if ((gr || r.__dir !== n.__dir || r.__parent !== n.__parent) && (wr(a, r), ec(r) && !gr)) for (let e of r.getChildren()) N(e) && wr(Jl(T, e.getKey()), e);
	} else {
		let t = r.getTextContent();
		if (P(r)) {
			let t = r.decorate(T, Qn);
			t !== null && Br(e, t), i && (Or(r).size > 0 || Or(n).size > 0) && jr(n, r, a);
		}
		E += t;
	}
	if (!_r && ec(r)) {
		let e = r.getLatest();
		if (e.__cachedText !== E) {
			let t = e.getWritable();
			t.__cachedText = E, r = t;
		}
	}
	return hr.$decorateDOM(r, n, a, T), Xn(r), a;
}
function Br(e, t) {
	let n = T._pendingDecorators, r = T._decorators;
	if (n === null) {
		if (r[e] === t) return;
		n = xl(T);
	}
	n[e] = t;
}
function Vr(e) {
	let t = e.nextSibling;
	return t !== null && t === T._blockCursorElement && (t = t.nextSibling), t;
}
function Hr(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r = t; r < e.length; r++) n.add(e[r]);
	return n;
}
function Ur(e, t, n, r, i, a) {
	E = "", er = null, tr = null, nr = null, gr = r === 2, T = n, Qn = n._config, hr = n._config.dom || Rc, $n = n._nodes, or = T._listeners.mutation, sr = i, cr = a, lr = e._nodeMap, ur = e, dr = t._nodeMap, _r = t._readOnly, fr = pn(n._keyToDOMMap), pr = function() {
		let e = /* @__PURE__ */ new Map(), t = (t) => {
			for (let n of t) {
				let t = dr.get(n);
				if (t === void 0) continue;
				let r = t.__parent;
				if (r === null) continue;
				let i = e.get(r);
				i === void 0 && (i = /* @__PURE__ */ new Set(), e.set(r, i)), i.add(n);
			}
		};
		return t(sr.keys()), t(cr), e;
	}();
	let o = /* @__PURE__ */ new Map();
	return mr = o, zr("root", null), T = void 0, $n = void 0, sr = void 0, cr = void 0, lr = void 0, ur = void 0, dr = void 0, Qn = void 0, fr = void 0, pr = void 0, mr = void 0, hr = Rc, o;
}
function Wr(e) {
	let t = fr.get(e);
	return t === void 0 && C(75, e), t;
}
function D(e) {
	return { type: e };
}
var Gr = /* @__PURE__ */ D("SELECTION_CHANGE_COMMAND"), Kr = /* @__PURE__ */ D("SELECTION_INSERT_CLIPBOARD_NODES_COMMAND"), qr = /* @__PURE__ */ D("CLICK_COMMAND"), Jr = /* @__PURE__ */ D("BEFORE_INPUT_COMMAND"), Yr = /* @__PURE__ */ D("INPUT_COMMAND"), Xr = /* @__PURE__ */ D("COMPOSITION_START_COMMAND"), Zr = /* @__PURE__ */ D("COMPOSITION_END_COMMAND"), Qr = /* @__PURE__ */ D("DELETE_CHARACTER_COMMAND"), $r = /* @__PURE__ */ D("INSERT_LINE_BREAK_COMMAND"), ei = /* @__PURE__ */ D("INSERT_PARAGRAPH_COMMAND"), ti = /* @__PURE__ */ D("CONTROLLED_TEXT_INSERTION_COMMAND"), ni = /* @__PURE__ */ D("PASTE_COMMAND"), ri = /* @__PURE__ */ D("REMOVE_TEXT_COMMAND"), ii = /* @__PURE__ */ D("DELETE_WORD_COMMAND"), ai = /* @__PURE__ */ D("DELETE_LINE_COMMAND"), oi = /* @__PURE__ */ D("FORMAT_TEXT_COMMAND"), si = /* @__PURE__ */ D("SET_TEXT_FORMAT_COMMAND"), ci = /* @__PURE__ */ D("UNDO_COMMAND"), li = /* @__PURE__ */ D("REDO_COMMAND"), ui = /* @__PURE__ */ D("KEYDOWN_COMMAND"), di = /* @__PURE__ */ D("KEY_ARROW_RIGHT_COMMAND"), fi = /* @__PURE__ */ D("MOVE_TO_END"), pi = /* @__PURE__ */ D("KEY_ARROW_LEFT_COMMAND"), mi = /* @__PURE__ */ D("MOVE_TO_START"), hi = /* @__PURE__ */ D("KEY_ARROW_UP_COMMAND"), gi = /* @__PURE__ */ D("KEY_ARROW_DOWN_COMMAND"), _i = /* @__PURE__ */ D("KEY_ENTER_COMMAND"), vi = /* @__PURE__ */ D("KEY_SPACE_COMMAND"), yi = /* @__PURE__ */ D("KEY_BACKSPACE_COMMAND"), bi = /* @__PURE__ */ D("KEY_ESCAPE_COMMAND"), xi = /* @__PURE__ */ D("KEY_DELETE_COMMAND"), Si = /* @__PURE__ */ D("KEY_TAB_COMMAND"), Ci = /* @__PURE__ */ D("INSERT_TAB_COMMAND"), wi = /* @__PURE__ */ D("INDENT_CONTENT_COMMAND"), Ti = /* @__PURE__ */ D("OUTDENT_CONTENT_COMMAND"), Ei = /* @__PURE__ */ D("DROP_COMMAND"), Di = /* @__PURE__ */ D("FORMAT_ELEMENT_COMMAND"), Oi = /* @__PURE__ */ D("DRAGSTART_COMMAND"), ki = /* @__PURE__ */ D("DRAGOVER_COMMAND"), Ai = /* @__PURE__ */ D("DRAGEND_COMMAND"), ji = /* @__PURE__ */ D("COPY_COMMAND"), Mi = /* @__PURE__ */ D("CUT_COMMAND"), Ni = /* @__PURE__ */ D("SELECT_ALL_COMMAND"), Pi = /* @__PURE__ */ D("CLEAR_EDITOR_COMMAND"), Fi = /* @__PURE__ */ D("CLEAR_HISTORY_COMMAND"), Ii = /* @__PURE__ */ D("CAN_REDO_COMMAND"), Li = /* @__PURE__ */ D("CAN_UNDO_COMMAND"), Ri = /* @__PURE__ */ D("FOCUS_COMMAND"), zi = /* @__PURE__ */ D("BLUR_COMMAND"), Bi = /* @__PURE__ */ D("KEY_MODIFIER_COMMAND"), Vi = {
	[Zt]: "metaKey",
	ctrlKey: !bt,
	metaKey: bt
}, Hi = {
	[Zt]: "altKey",
	altKey: bt,
	ctrlKey: !bt
}, Ui = [
	["altKey", 1],
	["ctrlKey", 2],
	["metaKey", 4],
	["shiftKey", 8]
];
function Wi(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
var Gi = class {
	byKey = /* @__PURE__ */ new Map();
	byCode = /* @__PURE__ */ new Map();
	add(e) {
		let { key: t, modifiers: n = {} } = e;
		t.length > 0 || C(399);
		let r = t.toLowerCase();
		for (let i of function(e) {
			let t = [0];
			for (let [n, r] of Ui) {
				let i = e[n] || !1;
				i === "any" ? t = t.concat(t.map((e) => e | r)) : i && (t = t.map((e) => e | r));
			}
			return t;
		}(n)) Wi(this.byKey, `${i}:${r}`, e), t.length === 1 && (/[0-9]/.test(t) ? Wi(this.byCode, `${i}:Digit${t}`, e) : /[a-z]/.test(r) && Wi(this.byCode, `${i}:Key${r.toUpperCase()}`, e));
		return this;
	}
	matches(e) {
		let t = e.key;
		if (!t) return [];
		let n = function(e) {
			let t = 0;
			for (let [n, r] of Ui) e[n] && (t |= r);
			return t;
		}(e), r = this.byKey.get(`${n}:${t.toLowerCase()}`), i = r ? r.slice() : [];
		if (this.byCode.size > 0 && !(t.length === 1 && t.charCodeAt(0) <= 127)) {
			let t = this.byCode.get(`${n}:${e.code}`);
			t && i.push(...t);
		}
		return i;
	}
	match(e) {
		return this.matches(e)[0];
	}
};
function Ki(e) {
	let t = new Gi();
	for (let n of e) t.add(n);
	return t;
}
function qi(e) {
	let t = /* @__PURE__ */ new Map();
	return {
		dispose() {
			for (let e of t.values()) e.dispose();
			t.clear();
		},
		register(n, r) {
			let i = t.get(n);
			i === void 0 && (i = {
				dispose: e(n, r),
				holders: /* @__PURE__ */ new Set()
			}, t.set(n, i));
			let a = () => {
				let e = t.get(n);
				e && e.holders.delete(a) && e.holders.size === 0 && (t.delete(n), e.dispose());
			};
			return i.holders.add(a), a;
		}
	};
}
function Ji(e, t, n, r) {
	return e.addEventListener(t, n, r), e.removeEventListener.bind(e, t, n, r);
}
var Yi = Object.freeze({}), Xi = [
	["keydown", function(e, t) {
		let n = t._inputState;
		n.lastKeyDownTimeStamp = e.timeStamp, n.lastKeyCode = e.key, e.key !== "Backspace" && sa(n), t.isComposing() || z(t, ui, e);
	}],
	["pointerdown", function(e, t) {
		let n = Ou(e), r = e.pointerType;
		Nu(n) && r !== "touch" && r !== "pen" && e.button === 0 && Js(t, () => {
			rd(n, t) || (t._inputState.isSelectionChangeFromMouseDown = !0);
		});
	}],
	["compositionstart", function(e, t) {
		z(t, Xr, e);
	}],
	["compositionend", function(e, t) {
		let n = t._inputState;
		xt ? n.compositionPhase = "ending-firefox" : Ct || !Tt && !Ot ? z(t, Zr, e) : (n.compositionPhase = "ending-safari", n.compositionEndData = e.data);
	}],
	["input", function(e, t) {
		e.stopPropagation();
		let n = t._inputState;
		sa(n), Js(t, () => {
			la(e, t) || t.dispatchCommand(Yr, e);
		}, { event: e }), n.unprocessedBeforeInputData = null;
	}],
	["click", function(e, t) {
		Js(t, () => {
			let n = j(), r = fu(nu(t)), i = es();
			if (r) {
				if (k(n)) {
					let e = n.anchor, t = e.getNode();
					e.type === "element" && e.offset === 0 && n.isCollapsed() && !ec(t) && Cl().getChildrenSize() === 1 && t.getTopLevelElementOrThrow().isEmpty() && i !== null && n.is(i) && (r.removeAllRanges(), n.dirty = !0);
				} else if (e.pointerType === "touch" || e.pointerType === "pen") {
					let n = xu(r, t._rootElement).anchorNode;
					(H(n) || ol(n)) && R($o(i, r, t, e));
				}
			}
			if (xt && r !== null && r.rangeCount === 0) {
				let n = t._rootElement;
				if (n !== null && e.target === n) {
					let a = e.clientY, o = n.childNodes.length;
					for (let e = 0; e < n.childNodes.length; e++) {
						let t = n.childNodes[e];
						if (H(t)) {
							let n = t.getBoundingClientRect();
							if (a <= (n.top + n.bottom) / 2) {
								o = e;
								break;
							}
						}
					}
					r.setBaseAndExtent(n, o, n, o);
					let s = $o(i, r, t, e);
					s === null ? r.removeAllRanges() : R(s);
				}
			}
			z(t, qr, e);
		});
	}],
	["cut", Yi],
	["copy", Yi],
	["dragstart", Yi],
	["dragover", Yi],
	["dragend", Yi],
	["paste", Yi],
	["focus", Yi],
	["blur", Yi],
	["drop", Yi]
];
St && Xi.push(["beforeinput", (e, t) => function(e, t) {
	let n = e.inputType;
	n === "deleteCompositionText" || xt && ql(t) || n !== "insertCompositionText" && Js(t, () => {
		la(e, t) || z(t, Jr, e);
	}, { event: e });
}(e, t)]);
var Zi = /* @__PURE__ */ new WeakMap(), Qi = /* @__PURE__ */ new WeakMap(), $i = qi((e) => (e.addEventListener("selectionchange", wa), () => e.removeEventListener("selectionchange", wa)));
function ea(e, t, n, r, i, a) {
	let o = e.anchor, s = e.focus, c = o.getNode(), l = M(), u;
	if (a !== void 0) u = a;
	else {
		let e = fu(nu(l));
		u = e === null ? null : xu(e, l._rootElement);
	}
	let d = u === null ? null : u.anchorNode, f = o.key, p = l.getElementByKey(f), m = n.length;
	return f !== s.key || !O(c) || (!i && (!St || l._inputState.lastBeforeInputInsertTextTimeStamp < r + 50) || c.isDirty() && m < 2 || Dl(n)) && o.offset !== s.offset && !c.isComposing() || al(c) || c.isDirty() && m > 1 || (i || !St) && p !== null && !c.isComposing() && d !== Gu(c, p, l) || u !== null && t !== null && (!t.collapsed || t.startContainer !== u.anchorNode || t.startOffset !== u.anchorOffset) || !c.isComposing() && (c.getFormat() !== e.format || c.getStyle() !== e.style) || function(e, t) {
		if (t.isSegmented()) return !0;
		if (!e.isCollapsed()) return !1;
		let n = e.anchor.offset, r = t.getParentOrThrow(), i = il(t);
		return n === 0 ? !t.canInsertTextBefore() || !r.canInsertTextBefore() && !t.isComposing() || i || function(e) {
			let t = e.getPreviousSibling();
			return (O(t) || N(t) && t.isInline()) && !t.canInsertTextAfter();
		}(t) : n === t.getTextContentSize() && (!t.canInsertTextAfter() || !r.canInsertTextAfter() && !t.isComposing() || i);
	}(e, c);
}
function ta(e, t) {
	return ol(e) && e.nodeValue !== null && t !== 0 && t !== e.nodeValue.length;
}
function na(e, t, n) {
	let { anchorNode: r, anchorOffset: i, focusNode: a, focusOffset: o } = xu(e, t._rootElement), s = t._inputState;
	if (s.isSelectionChangeFromDOMUpdate) {
		s.isSelectionChangeFromDOMUpdate = !1;
		let e = s.selectionChangeFromDOMUpdatePoints;
		if (s.selectionChangeFromDOMUpdatePoints = null, ta(r, i) && ta(a, o) && !s.postDeleteSelectionToRestore && (e === null || e.anchorNode === r && e.anchorOffset === i && e.focusNode === a && e.focusOffset === o)) return;
	}
	Js(t, () => {
		if (!n) return void R(null);
		if (!$c(t, r, a)) return;
		let c = j();
		if (s.postDeleteSelectionToRestore && k(c) && c.isCollapsed()) {
			let e = c.anchor, t = s.postDeleteSelectionToRestore.anchor;
			(e.key === t.key && e.offset === t.offset + 1 || e.offset === 1 && t.getNode().is(e.getNode().getPreviousSibling())) && (c = s.postDeleteSelectionToRestore.clone(), R(c));
		}
		if (s.postDeleteSelectionToRestore = null, k(c)) {
			let n = c.anchor, l = n.getNode();
			if (c.isCollapsed()) {
				e.type === "Range" && r === a && (c.dirty = !0);
				let i = nu(t).event, o = i ? i.timeStamp : performance.now(), { format: u, style: d, offset: f, key: p, timeStamp: m } = s.collapsedSelectionFormat, h = Cl(), g = !1 === t.isComposing() && h.getTextContent() === "";
				if (o < m + 200 && n.offset === f && n.key === p) ra(c, u, d);
				else if (n.type === "text") O(l) || C(141), ia(c, l);
				else if (n.type === "element" && !g) {
					N(l) || C(259);
					let e = n.getNode();
					e.isEmpty() ? function(e, t) {
						ra(e, t.getTextFormat(), t.getTextStyle());
					}(c, e) : ra(c, c.format, "");
				}
			} else {
				let e = n.key, t = c.focus.key, r = c.getNodes(), a = r.length, s = c.isBackward(), l = s ? o : i, u = s ? i : o, d = s ? t : e, f = s ? e : t, p = 2047, m = !1;
				for (let e = 0; e < a; e++) {
					let t = r[e], n = t.getTextContentSize();
					if (O(t) && n !== 0 && !(e === 0 && t.__key === d && l === n || e === a - 1 && t.__key === f && u === 0) && (m = !0, p &= t.getFormat(), p === 0)) break;
				}
				c.format = m ? p : 0;
			}
		}
		z(t, Gr);
	});
}
function ra(e, t, n) {
	e.format === t && e.style === n || (e.format = t, e.style = n, e.dirty = !0);
}
function ia(e, t) {
	ra(e, t.getFormat(), t.getStyle());
}
function aa(e) {
	if (!e.getTargetRanges) return null;
	let t = e.getTargetRanges();
	return t.length === 0 ? null : t[0];
}
function oa(e) {
	let { lastKeyCode: t } = M()._inputState;
	if (e == null || e.length <= 1 || t == null) return;
	let n = t.length === 1 ? t : t === "Enter" ? "\n" : t === "Tab" ? "	" : null;
	if (!n) return;
	let r = j();
	if (!k(r) || !r.isCollapsed()) return;
	let i = r.anchor.getNode();
	if (!O(i)) return;
	let { offset: a } = r.anchor;
	if (i.getTextContentSize() === a) {
		let e = i.getNextSibling();
		if (n === "\n") {
			if (Ct) return;
			if (F(e)) e.selectEnd();
			else if (!e) {
				let e = W(i, Jo), t = e && e.getNextSibling();
				N(t) && t.selectStart();
			}
		} else n === "	" ? vo(e) && e.selectEnd() : O(e) && e.getTextContent()[0] === n && e.select(1, 1);
	} else i.getTextContent()[a] === n && i.select(a + 1, a + 1);
}
function sa(e) {
	e.isInsertTextAfterHandledSelectionCommand = !1, e.handledSelectionCommandTimeoutId !== null && (clearTimeout(e.handledSelectionCommandTimeoutId), e.handledSelectionCommandTimeoutId = null);
}
function ca(e) {
	sa(e), e.isInsertTextAfterHandledSelectionCommand = !0, e.handledSelectionCommandTimeoutId = setTimeout(() => sa(e), 0);
}
function la(e, t) {
	let n = Ou(e);
	if (H(n) && rd(n, t)) return !0;
	let r = t.getRootElement();
	if (r === null) return !1;
	let i = Du(r.ownerDocument);
	return i !== null && r.contains(i) && rd(i, t);
}
function ua(e) {
	let t = e.inputType, n = aa(e), r = M(), i = r._inputState, a = j();
	if (t === "insertText" && e.data && i.isInsertTextAfterHandledSelectionCommand) {
		if (sa(i), e.preventDefault(), k(a) && !a.isCollapsed()) {
			let e = a.isBackward() ? a.anchor : a.focus;
			a.anchor.set(e.key, e.offset, e.type), a.focus.set(e.key, e.offset, e.type);
		}
		return !0;
	}
	if (t === "deleteContentBackward") {
		if (a === null) {
			let e = es();
			if (!k(e)) return !0;
			R(e.clone());
		}
		if (k(a)) {
			let t = a.anchor.key === a.focus.key;
			if (function(e, t) {
				return e.lastKeyCode === "MediaLast" && t < e.lastKeyDownTimeStamp + 30;
			}(i, e.timeStamp) && r.isComposing() && t) {
				if (hl(null), i.lastKeyDownTimeStamp = 0, setTimeout(() => {
					Js(r, () => {
						hl(null);
					});
				}, 30), k(a)) {
					let e = a.anchor.getNode();
					e.markDirty(), O(e) || C(142), ia(a, e);
				}
			} else {
				if (hl(null), Ct && n !== null && !n.collapsed && (a.applyDOMRange(n), !a.isCollapsed())) return e.preventDefault(), a.removeText(), !0;
				e.preventDefault();
				let o = a.anchor.getNode(), s = o.getTextContent(), c = o.canInsertTextAfter(), l = a.anchor.offset === 0 && a.focus.offset === s.length, u = Dt && t && !l && c;
				if (u && a.isCollapsed() && (u = !P(Kl(a.anchor, !0))), !u) {
					z(r, Qr, !0);
					let e = j();
					Dt && k(e) && e.isCollapsed() && (i.postDeleteSelectionToRestore = e, setTimeout(() => i.postDeleteSelectionToRestore = null));
				}
			}
			return !0;
		}
	}
	if (!k(a)) return t !== "historyUndo" && t !== "historyRedo" || (e.preventDefault(), z(r, t === "historyUndo" ? ci : li)), !0;
	let o = e.data;
	i.unprocessedBeforeInputData !== null && jl(!1, r, i.unprocessedBeforeInputData), a.dirty && i.unprocessedBeforeInputData === null || !a.isCollapsed() || ec(a.anchor.getNode()) || n === null || a.applyDOMRange(n), i.unprocessedBeforeInputData = null;
	let s = a.anchor, c = a.focus, l = s.getNode(), u = c.getNode();
	if (t === "insertText" || t === "insertTranspose") {
		if (o === "\n") e.preventDefault(), z(r, $r, !1);
		else if (o === Bt) e.preventDefault(), z(r, ei);
		else if (o == null && e.dataTransfer) {
			let t = e.dataTransfer.getData("text/plain");
			e.preventDefault(), a.insertRawText(t);
		} else o != null && ea(a, n, o, e.timeStamp, !0) ? (e.preventDefault(), z(r, ti, o), oa(o)) : i.unprocessedBeforeInputData = o;
		return i.lastBeforeInputInsertTextTimeStamp = e.timeStamp, !0;
	}
	switch (e.preventDefault(), t) {
		case "insertFromYank":
		case "insertFromDrop":
		case "insertReplacementText":
			z(r, ti, e), oa((e.dataTransfer ? e.dataTransfer.getData("text/plain") : null) ?? e.data);
			break;
		case "insertFromComposition": {
			let t = i.hadOrphanedCompositionEvents;
			i.hadOrphanedCompositionEvents = !1;
			let n = r._compositionKey;
			hl(null), t || z(r, ti, e), ma(n);
			break;
		}
		case "insertLineBreak":
			hl(null), z(r, $r, !1);
			break;
		case "insertParagraph":
			hl(null), i.isInsertLineBreak && !Ct ? (i.isInsertLineBreak = !1, z(r, $r, !1)) : z(r, ei);
			break;
		case "insertFromPaste":
		case "insertFromPasteAsQuotation":
			z(r, ni, e);
			break;
		case "deleteByComposition":
			(function(e, t) {
				return e !== t || N(e) || N(t) || !il(e) || !il(t);
			})(l, u) && z(r, ri, e);
			break;
		case "deleteByDrag":
			Ql(Ua), z(r, ri, e);
			break;
		case "deleteByCut":
			z(r, ri, e);
			break;
		case "deleteContent":
			z(r, Qr, !1);
			break;
		case "deleteWordBackward":
			z(r, ii, !0);
			break;
		case "deleteWordForward":
			z(r, ii, !1);
			break;
		case "deleteHardLineBackward":
		case "deleteSoftLineBackward":
			z(r, ai, !0);
			break;
		case "deleteContentForward":
		case "deleteHardLineForward":
		case "deleteSoftLineForward":
			z(r, ai, !1);
			break;
		case "formatStrikeThrough":
			z(r, oi, "strikethrough");
			break;
		case "formatBold":
			z(r, oi, "bold");
			break;
		case "formatItalic":
			z(r, oi, "italic");
			break;
		case "formatUnderline":
			z(r, oi, "underline");
			break;
		case "historyUndo":
			z(r, ci);
			break;
		case "historyRedo": z(r, li);
	}
	return !0;
}
function da(e) {
	let t = M(), n = t._inputState, r = j(), i = e.data, a = aa(e), o = !1;
	if (i != null && k(r)) {
		let s = fu(nu(t)), c = s === null ? null : xu(s, t._rootElement), l = e.inputType === "insertCompositionText" && n.compositionPhase !== "ending-firefox" && !t.isComposing();
		l && (n.hadOrphanedCompositionEvents = !0);
		let u = r.anchor.getNode(), d = e.inputType === "insertCompositionText" && n.compositionPhase !== "ending-firefox" && t.isComposing() && O(u) && al(u);
		if (!l && !d && ea(r, a, i, e.timeStamp, !1, c)) {
			if (o = !0, n.compositionPhase === "ending-firefox") {
				let e = ha(t, i);
				if (n.compositionPhase = "idle", e) return Ql(Ga), Tl(), !0;
			}
			let a = r.anchor.getNode();
			if (s === null || c === null) return !0;
			let l = r.isBackward(), u = l ? r.anchor.offset : r.focus.offset, d = l ? r.focus.offset : r.anchor.offset;
			St && !r.isCollapsed() && O(a) && c.anchorNode !== null && a.getTextContent().slice(0, u) + i + a.getTextContent().slice(u + d) === Al(c.anchorNode) || z(t, ti, i);
			let f = i.length;
			xt && f > 1 && e.inputType === "insertCompositionText" && !t.isComposing() && (r.anchor.offset -= f, r._cachedNodes = null, r._cachedIsBackward = null), Dt && t.isComposing() && (n.lastKeyDownTimeStamp = 0, hl(null));
		}
	}
	return o || (jl(!1, t, i === null ? void 0 : i), n.compositionPhase === "ending-firefox" && (ha(t, i || void 0), Ql("composition-end"), n.compositionPhase = "idle")), Tl(), !0;
}
function fa(e) {
	let t = M(), n = t._inputState, r = j();
	if (k(r) && !t.isComposing()) {
		n.compositionPhase = "composing", n.hadOrphanedCompositionEvents = !1;
		let i = r.anchor, a = r.anchor.getNode();
		if (hl(i.key), Ql("composition-start"), e.timeStamp < n.lastKeyDownTimeStamp + 30 || i.type === "element" || !r.isCollapsed() || !Dt && (a.getFormat() !== r.format || O(a) && a.getStyle() !== r.style) || O(a) && (al(a) || i.offset === 0 && !a.canInsertTextBefore() || i.offset === a.getTextContentSize() && !a.canInsertTextAfter())) {
			z(t, ti, Vt);
			let e = j();
			k(e) && hl(e.anchor.key);
		}
	}
	return !0;
}
function pa(e) {
	let t = M();
	return t._inputState.compositionPhase = "idle", ha(t, e.data), Ql(Ga), !0;
}
function ma(e) {
	if (e === null) return;
	let t = L(e);
	if (!O(t) || t.getType() === "text" || al(t) || !t.isAttached()) return;
	let n = j(), r = k(n) && n.anchor.key === e ? n.anchor.offset : null, i = mo(t.getTextContent());
	if (i.setFormat(t.getFormat()), i.setStyle(t.getStyle()), t.replace(i), r !== null) {
		let e = Math.min(r, i.getTextContentSize());
		i.select(e, e);
	}
}
function ha(e, t) {
	let n = e._compositionKey;
	if (hl(null), n !== null && t != null) {
		if (t === "") {
			let t = L(n), r = e.getElementByKey(n), i = r !== null && O(t) ? Gu(t, r, e) : null;
			if (i !== null && i.nodeValue !== null && O(t)) {
				let n = fu(nu(e)), r = n && xu(n, e._rootElement), a = null, o = null;
				r !== null && r.anchorNode === i && (a = r.anchorOffset, o = r.focusOffset), Ml(t, i.nodeValue, a, o, !0);
			}
			return ma(n), !1;
		}
		if (t[t.length - 1] === "\n") {
			let t = j();
			if (k(t) || A(t)) {
				if (k(t)) {
					let e = t.focus;
					t.anchor.set(e.key, e.offset, e.type);
				}
				return z(e, _i, null), ma(n), !1;
			}
		}
		let r = L(n);
		if (r !== null && O(r) && al(r)) {
			r.markDirty();
			let e = j(), i = r.getTextContentSize(), a = k(e) && e.anchor.key === n ? e.anchor.offset : i;
			return r.select(a, a).insertText(t), !0;
		}
	}
	return jl(!0, e, t), ma(n), !1;
}
var ga = {
	altKey: "any",
	ctrlKey: "any",
	metaKey: "any",
	shiftKey: "any"
}, _a = { ctrlKey: !0 }, va = { metaKey: !0 }, ya = { shiftKey: "any" }, ba = {
	...ya,
	altKey: "any"
};
function xa(e) {
	let t = M(), n = t._inputState;
	if (e.key == null) return !0;
	if (n.compositionPhase === "ending-safari") {
		let r = function(e) {
			return e.key === "Backspace";
		}(e);
		if (r && Js(t, () => {
			ha(t, n.compositionEndData);
		}), n.compositionPhase = "idle", n.compositionEndData = "", r) return !0;
	}
	let r = t._keyDownShortcuts;
	r === null && (r = Ki(function() {
		let e = (e, t, n) => ({
			key: e,
			modifiers: t,
			onMatch: (e, t) => {
				z(t, n, e);
			}
		}), t = (e, t, n, r) => ({
			key: e,
			modifiers: t,
			onMatch: (e, t) => {
				e.preventDefault(), z(t, n, r);
			}
		}), n = (e, t) => ({
			key: "Enter",
			modifiers: e,
			onMatch: (e, n) => {
				n._inputState.isInsertLineBreak = t, z(n, _i, e);
			}
		}), r = (e, t) => ({
			key: e,
			modifiers: Vi,
			onMatch: (e, n) => {
				let r = n._editorState._selection;
				r === null || k(r) || (e.preventDefault(), z(n, t, e));
			}
		});
		return [
			e("ArrowRight", ya, di),
			e("ArrowLeft", ya, pi),
			e("ArrowUp", ba, hi),
			e("ArrowDown", ba, gi),
			n({
				...ga,
				shiftKey: !0
			}, !0),
			n({
				...ga,
				shiftKey: !1
			}, !1),
			e(" ", ga, vi),
			{
				key: "Backspace",
				modifiers: ya,
				onMatch: (e, t) => {
					z(t, yi, e) && ca(t._inputState);
				}
			},
			e("Escape", ga, bi),
			e("Delete", {}, xi),
			t("Backspace", Hi, ii, !0),
			t("Delete", Hi, ii, !1),
			t("b", Vi, oi, "bold"),
			t("u", Vi, oi, "underline"),
			t("i", Vi, oi, "italic"),
			e("Tab", ya, Si),
			t("z", Vi, ci, void 0),
			t("z", {
				...Vi,
				shiftKey: !0
			}, li, void 0),
			...bt ? [
				{
					key: "o",
					modifiers: _a,
					onMatch: (e, t) => {
						e.preventDefault(), t._inputState.isInsertLineBreak = !0, z(t, $r, !0);
					}
				},
				e("ArrowLeft", {
					metaKey: !0,
					...ya
				}, mi),
				e("ArrowRight", {
					metaKey: !0,
					...ya
				}, fi),
				t("h", _a, Qr, !0),
				t("d", _a, Qr, !1),
				t("Backspace", va, ai, !0),
				t("Delete", va, ai, !1),
				t("k", _a, ai, !1)
			] : [
				e("Home", ya, mi),
				e("End", ya, fi),
				t("y", _a, li, void 0)
			],
			{
				key: "a",
				modifiers: Vi,
				onMatch: (e, t) => {
					e.preventDefault(), z(t, Ni, e) && ca(t._inputState);
				}
			},
			r("c", ji),
			r("x", Mi)
		];
	}()), t._keyDownShortcuts = r);
	let i = r.match(e);
	return i && i.onMatch(e, t), function(e) {
		return e.ctrlKey || e.shiftKey || e.altKey || e.metaKey;
	}(e) && t.dispatchCommand(Bi, e), !0;
}
function Sa(e) {
	let t = e.__lexicalEventHandles;
	return t === void 0 && (t = [], e.__lexicalEventHandles = t), t;
}
var Ca = /* @__PURE__ */ new Map();
function wa(e) {
	let t = pu(e.target);
	if (t === null) return;
	let n = Xl(e.target), r = null, i = null, a = n === null ? void 0 : Qi.get(n);
	if (n !== null) {
		if (a !== void 0) {
			let e = a.editors, n = a.hasShadowEditor;
			if (n === void 0) {
				n = !1;
				for (let t of e) if (t._rootElement !== null && mu(t._rootElement.getRootNode())) {
					n = !0;
					break;
				}
				a.hasShadowEditor = n;
			}
			if (n) {
				let n = null, a = null;
				for (let o of e) {
					let e = o._rootElement;
					if (e === null) continue;
					let s = xu(t, e).anchorNode;
					if (s !== null && tl(s) === o) {
						if (mu(e.getRootNode())) {
							r = o, i = s;
							break;
						}
						n === null && (n = o, a = s);
					}
				}
				r === null && n !== null && (r = n, i = a);
			} else {
				let e = t.anchorNode;
				e === null || H(e) && e.shadowRoot !== null || (r = tl(e), r !== null && (i = e));
			}
		}
		if (r === null) {
			let e = Du(n);
			r = e === null ? null : tl(e);
		}
	}
	if (r === null) return;
	if (r._inputState.isSelectionChangeFromMouseDown) {
		if (a !== void 0) for (let e of a.editors) e._inputState.isSelectionChangeFromMouseDown = !1;
		Js(r, () => {
			let n = es(), a = i ?? xu(t, r._rootElement).anchorNode;
			(H(a) || ol(a)) && R($o(n, t, r, e));
		});
	}
	let o = Ol(r), s = o[o.length - 1], c = s._key, l = Ca.get(c), u = l || s;
	u !== r && na(t, u, !1), na(t, r, !0), r === s ? l && Ca.delete(c) : Ca.set(c, r);
}
function Ta(e) {
	e._lexicalHandled = !0;
}
function Ea(e) {
	return !0 === e._lexicalHandled;
}
function Da(e) {
	let t = Zi.get(e);
	if (t === void 0) return;
	let n = Qi.get(t);
	if (n === void 0) return;
	Zi.delete(e);
	let r = nl(e);
	el(r) ? (function(e) {
		if (e._parentEditor !== null) {
			let t = Ol(e), n = t[t.length - 1]._key;
			Ca.get(n) === e && Ca.delete(n);
		} else Ca.delete(e._key);
	}(r), n.editors.delete(r), n.hasShadowEditor = void 0, e.__lexicalEditor = null) : r && C(198);
	let i = Sa(e);
	for (let e = 0; e < i.length; e++) i[e]();
	e.__lexicalEventHandles = [];
}
function Oa(e, t, n) {
	Os();
	let r = e.__key, i = e.getParent();
	if (i === null) return void (gd(e) !== null && C(367, r, String(gd(e))));
	let a = function(e) {
		let t = j();
		if (!k(t) || !N(e)) return t;
		let { anchor: n, focus: r } = t, i = n.getNode(), a = r.getNode();
		return eu(i, e) && n.set(e.__key, 0, "element"), eu(a, e) && r.set(e.__key, 0, "element"), t;
	}(e), o = !1;
	if (k(a) && t) {
		let t = a.anchor, n = a.focus;
		t.key === r && (is(t, e, i, e.getPreviousSibling(), e.getNextSibling()), o = !0), n.key === r && (is(n, e, i, e.getPreviousSibling(), e.getNextSibling()), o = !0);
	} else A(a) && t && e.isSelected() && e.selectPrevious();
	if (k(a) && t && !o && ts(a, i)) {
		let t = e.getIndexWithinParent();
		fl(e), ns(a, i, t, -1);
	} else fl(e);
	n || B(i) || i.canBeEmpty() || !i.isEmpty() || Oa(i, t), t && a && ec(i) && i.isEmpty() && i.selectEnd();
}
function ka(e) {
	return e;
}
var Aa = Symbol.for("ephemeral");
function ja(e) {
	return e[Aa] || !1;
}
var Ma = {
	configurable: !0,
	enumerable: !1,
	value: void 0,
	writable: !0
}, Na = class {
	__type;
	__key;
	__parent;
	__prev;
	__next;
	__state;
	[Jn];
	static getType() {
		let { ownNodeType: e } = sd(this);
		return e === void 0 && C(64, this.name), e;
	}
	static clone(e) {
		C(65, this.name);
	}
	$config() {
		return {};
	}
	config(e, t) {
		let n = t.extends || fd(this.constructor);
		return Object.assign(t, { extends: n }), typeof e == "string" && Object.assign(t, { type: e }), { [e]: t };
	}
	afterCloneFrom(e) {
		this.__key === e.__key ? (this.__parent = e.__parent, this.__next = e.__next, this.__prev = e.__prev, this.__state = e.__state) : e.__state && (this.__state = e.__state.getWritable(this));
	}
	resetOnCopyNodeFrom(e) {
		this.__state &&= this.__state.getWritable(this).resetOnCopyNode();
	}
	static importDOM;
	constructor(e) {
		this.__type = this.constructor.getType(), this.__parent = null, this.__prev = null, this.__next = null, Object.defineProperty(this, "__state", Ma), Object.defineProperty(this, Jn, Ma), dl(this, e);
	}
	getType() {
		return this.__type;
	}
	isInline() {
		C(137, this.constructor.name);
	}
	isAttached() {
		let e = this.__key;
		for (; e !== null;) {
			if (e === "root") return !0;
			let t = L(e);
			if (t === null) break;
			e = t.__parent === null ? gd(t) : t.__parent;
		}
		return !1;
	}
	isSelected(e) {
		let t = e || j();
		if (t == null) return !1;
		let n = t.getNodes().some((e) => e.__key === this.__key);
		if (O(this)) return n;
		if (k(t) && t.anchor.type === "element" && t.focus.type === "element") {
			if (t.isCollapsed()) return !1;
			let e = this.getParent();
			if (P(this) && this.isInline() && e) {
				let n = t.isBackward() ? t.focus : t.anchor;
				if (e.is(n.getNode()) && n.offset === e.getChildrenSize() && this.is(e.getLastChild())) return !1;
			}
		}
		return n;
	}
	getKey() {
		return this.__key;
	}
	getIndexWithinParent() {
		let e = this.getParent();
		if (e === null) return -1;
		let t = e.getFirstChild(), n = 0;
		for (; t !== null;) {
			if (this.is(t)) return n;
			n++, t = t.getNextSibling();
		}
		return -1;
	}
	getParent() {
		let e = this.getLatest().__parent;
		return e === null ? null : L(e);
	}
	getParentOrThrow() {
		let e = this.getParent();
		return e === null && C(66, this.__key), e;
	}
	getTopLevelElement() {
		let e = this;
		for (; e !== null;) {
			let t = e.getParent();
			if (B(t) || gd(e) !== null) return N(e) || e === this && P(e) || C(194), e;
			e = t;
		}
		return null;
	}
	getTopLevelElementOrThrow() {
		let e = this.getTopLevelElement();
		return e === null && C(67, this.__key), e;
	}
	getParents() {
		let e = [], t = this.getParent();
		for (; t !== null;) e.push(t), t = t.getParent();
		return e;
	}
	getParentKeys() {
		let e = [], t = this.getParent();
		for (; t !== null;) e.push(t.__key), t = t.getParent();
		return e;
	}
	getPreviousSibling() {
		let e = this.getLatest().__prev;
		return e === null ? null : L(e);
	}
	getPreviousSiblings() {
		let e = [], t = this.getParent();
		if (t === null) return e;
		let n = t.getFirstChild();
		for (; n !== null && !n.is(this);) e.push(n), n = n.getNextSibling();
		return e;
	}
	getNextSibling() {
		let e = this.getLatest().__next;
		return e === null ? null : L(e);
	}
	getNextSiblings() {
		let e = [], t = this.getNextSibling();
		for (; t !== null;) e.push(t), t = t.getNextSibling();
		return e;
	}
	getCommonAncestor(e) {
		let t = N(this) ? this : this.getParent(), n = N(e) ? e : e.getParent(), r = t && n ? gf(t, n) : null;
		return r ? r.commonAncestor : null;
	}
	is(e) {
		return e != null && this.__key === e.__key;
	}
	isBefore(e) {
		let t = gf(this, e);
		return t !== null && (t.type === "descendant" || (t.type === "branch" ? pf(t) === -1 : (t.type !== "same" && t.type !== "ancestor" && C(279), !1)));
	}
	isParentOf(e) {
		return eu(e, this);
	}
	getNodesBetween(e) {
		let t = this.isBefore(e), n = [], r = /* @__PURE__ */ new Set(), i = this;
		for (; i !== null;) {
			let a = i.__key;
			if (r.has(a) || (r.add(a), n.push(i)), i === e) break;
			let o = N(i) ? t ? i.getFirstChild() : i.getLastChild() : null;
			if (o !== null) {
				i = o;
				continue;
			}
			let s = t ? i.getNextSibling() : i.getPreviousSibling();
			if (s !== null) {
				i = s;
				continue;
			}
			let c = i.getParentOrThrow();
			if (r.has(c.__key) || n.push(c), c === e) break;
			let l = null, u = c;
			do {
				if (u === null && C(68), l = t ? u.getNextSibling() : u.getPreviousSibling(), u = u.getParent(), u === null) break;
				l !== null || r.has(u.__key) || n.push(u);
			} while (l === null);
			i = l;
		}
		return t || n.reverse(), n;
	}
	isDirty() {
		let e = M()._dirtyLeaves;
		return e !== null && e.has(this.__key);
	}
	getLatest() {
		if (ja(this)) return this;
		let e = L(this.__key);
		return e === null && C(113), e;
	}
	getWritable() {
		if (ja(this)) return this;
		Os();
		let e = As(), t = M(), n = e._nodeMap, r = this.__key, i = this.getLatest(), a = t._cloneNotNeeded, o = j();
		if (o !== null && o.setCachedNodes(null), a.has(r)) return ml(i), i;
		let s = Yu(i);
		return a.add(r), ml(s), n.set(r, s), s;
	}
	getTextContent() {
		return Ad(this);
	}
	getTextContentSize() {
		return this.getTextContent().length;
	}
	createDOM(e, t) {
		C(70);
	}
	updateDOM(e, t, n) {
		C(71);
	}
	getDOMSlot(e) {
		return new an(e);
	}
	exportDOM(e) {
		return { element: this.createDOM(e._config, e) };
	}
	exportJSON() {
		let e = this.__state ? this.__state.toJSON() : void 0;
		return {
			type: this.__type,
			version: 1,
			...e
		};
	}
	static importJSON(e) {
		C(18, this.name);
	}
	updateFromJSON(e) {
		return function(e, t) {
			let n = e.getWritable(), r = t.$, i = r;
			for (let e of Ln(n).flatKeys) e in t && (i !== void 0 && i !== r || (i = { ...r }), i[e] = t[e]);
			return (n.__state || i) && In(e).updateFromJSON(i), n;
		}(this, e);
	}
	static transform() {
		return null;
	}
	remove(e) {
		Oa(this, !0, e);
	}
	replace(e, t) {
		Os();
		let n = j();
		n !== null && (n = n.clone()), cu(this, e);
		let r = this.getLatest(), i = this.__key, a = _d(r);
		a !== null && C(400, i, r.getType(), a.getKey(), a.getType());
		let o = e.__key, s = e.getWritable(), c = this.getParentOrThrow().getWritable(), l = c.__size, u = s.getParent(), d = u !== null && k(n) && ts(n, u), f = d ? s.getIndexWithinParent() : -1;
		fl(s), d && u !== null && k(n) && ns(n, u, f, -1);
		let p = r.getPreviousSibling(), m = r.getNextSibling(), h = r.__prev, g = r.__next, _ = r.__parent;
		Oa(r, !1, !0), p === null ? c.__first = o : p.getWritable().__next = o, s.__prev = h, m === null ? c.__last = o : m.getWritable().__prev = o, s.__next = g, s.__parent = _, c.__size = u !== null && u.is(c) ? l - 1 : l;
		let v = 0;
		if (t && (N(this) && N(s) || C(139), v = s.getChildrenSize(), s.splice(v, 0, this.getChildren())), k(n)) {
			R(n);
			let e = n.anchor, r = n.focus;
			e.key === i && (t && e.type === "element" ? e.set(s.__key, v + e.offset, "element") : So(e, s)), r.key === i && (t && r.type === "element" ? r.set(s.__key, v + r.offset, "element") : So(r, s));
		}
		return gl() === i && hl(o), s;
	}
	insertAfter(e, t = !0) {
		Os(), cu(this, e);
		let n = this.getWritable(), r = e.getWritable();
		this.getParentOrThrow();
		let i = r.getParent(), a = j(), o = !1, s = !1, c = -1;
		if (i !== null && t && k(a) && ts(a, i)) {
			let t = i.__key, n = a.anchor, r = a.focus;
			c = e.getIndexWithinParent(), o = n.type === "element" && n.key === t && n.offset === c + 1, s = r.type === "element" && r.key === t && r.offset === c + 1;
		}
		fl(r), c !== -1 && i !== null && k(a) && ns(a, i, c, -1);
		let l = this.getNextSibling(), u = this.getParentOrThrow().getWritable(), d = r.__key, f = n.__next;
		if (l === null ? u.__last = d : l.getWritable().__prev = d, u.__size++, n.__next = d, r.__next = f, r.__prev = n.__key, r.__parent = n.__parent, t && k(a)) {
			let e = u.__key;
			if (o || s || ts(a, u)) {
				let t = this.getIndexWithinParent();
				ns(a, u, t + 1), o && a.anchor.set(e, t + 2, "element"), s && a.focus.set(e, t + 2, "element");
			}
		}
		return e;
	}
	insertBefore(e, t = !0) {
		Os(), cu(this, e);
		let n = this.getWritable(), r = e.getWritable();
		this.getParentOrThrow();
		let i = r.__key, a = j(), o = r.getParent(), s = o !== null && t && k(a) && ts(a, o), c = s ? r.getIndexWithinParent() : -1;
		fl(r), s && o !== null && k(a) && ns(a, o, c, -1);
		let l = this.getPreviousSibling(), u = this.getParentOrThrow().getWritable(), d = n.__prev, f = t && k(a) && ts(a, u), p = f ? this.getIndexWithinParent() : -1;
		return l === null ? u.__first = i : l.getWritable().__next = i, u.__size++, n.__prev = i, r.__prev = d, r.__next = n.__key, r.__parent = n.__parent, f && k(a) && ns(a, u, p), e;
	}
	isParentRequired() {
		return !1;
	}
	createParentElementNode() {
		return I();
	}
	selectStart() {
		return this.selectPrevious();
	}
	selectEnd() {
		return this.selectNext(0, 0);
	}
	selectPrevious(e, t) {
		Os();
		let n = _d(this);
		if (n !== null) return n.selectPrevious(e, t);
		let r = this.getPreviousSibling(), i = this.getParentOrThrow();
		if (r === null) return i.select(0, 0);
		if (N(r)) return r.select();
		if (!O(r)) {
			let e = r.getIndexWithinParent() + 1;
			return i.select(e, e);
		}
		return r.select(e, t);
	}
	selectNext(e, t) {
		Os();
		let n = _d(this);
		if (n !== null) return n.selectNext(e, t);
		let r = this.getNextSibling(), i = this.getParentOrThrow();
		if (r === null) return i.select();
		if (N(r)) return r.select(0, 0);
		if (!O(r)) {
			let e = r.getIndexWithinParent();
			return i.select(e, e);
		}
		return r.select(e, t);
	}
	markDirty() {
		this.getWritable();
	}
	reconcileObservedMutation(e, t) {
		this.markDirty();
	}
};
function Pa(e) {
	return e instanceof Na;
}
var Fa = "historic", Ia = "history-push", La = "history-merge", Ra = "paste", za = "collaboration", Ba = "skip-collab", Va = "skip-scroll-into-view", Ha = "skip-dom-selection", Ua = "skip-selection-focus", Wa = "composition-start", Ga = "composition-end", Ka = "!important";
function qa(e) {
	let t = {};
	if (!e) return t;
	let n = "", r = "", i = null, a = !1, o = !1, s = !1, c = 0, l = e.length, u = -1;
	for (let d = 0; d < l; d++) {
		let l = e[d];
		if (a) l === "*" && e[d + 1] === "/" && (a = !1, d++);
		else if (o) u === -1 && (u = d), o = !1;
		else if (i === null) {
			if (l !== "/" || e[d + 1] !== "*") {
				if (l !== "\"" && l !== "'") {
					if (l !== "(") {
						if (l !== ")") {
							if (s || l !== ":" || c !== 0) {
								if (l === ";" && c === 0) {
									u !== -1 && (s ? r += e.slice(u, d) : n += e.slice(u, d), u = -1);
									let i = n.trim(), a = r.trim();
									i !== "" && a !== "" && (t[i] = a), n = "", r = "", s = !1;
									continue;
								}
								u === -1 && (u = d);
							} else u !== -1 && (n += e.slice(u, d), u = -1), s = !0;
						} else u === -1 && (u = d), c = Math.max(0, c - 1);
					} else u === -1 && (u = d), c++;
				} else u === -1 && (u = d), i = l;
			} else u !== -1 && (s ? r += e.slice(u, d) : n += e.slice(u, d), u = -1), a = !0, d++;
		} else u === -1 && (u = d), l === "\\" ? o = !0 : l === i && (i = null);
	}
	u !== -1 && (s ? r += e.slice(u, l) : n += e.slice(u, l));
	let d = n.trim(), f = r.trim();
	return d !== "" && f !== "" && (t[d] = f), t;
}
function Ja(e, t, n) {
	let r = n.trimEnd(), i = r.length - 10;
	i >= 0 && r.slice(i).toLowerCase() === Ka ? e.setProperty(t, r.slice(0, i).trim(), "important") : e.setProperty(t, n, "");
}
function Ya(e, t) {
	for (let n in t) {
		let r = t[n];
		r == null ? e.removeProperty(n) : Ja(e, n, r);
	}
}
function Xa(e, t, n = "") {
	if (t === n) return;
	let r = qa(n), i = qa(t);
	for (let t in i) delete r[t], Ja(e, t, i[t]);
	for (let t in r) e.removeProperty(t);
}
function Za(e, t) {
	return 16 & t ? "code" : t & 128 ? "mark" : 32 & t ? "sub" : 64 & t ? "sup" : null;
}
function Qa(e, t) {
	return 1 & t ? "strong" : 2 & t ? "em" : "span";
}
function $a(e, t, n, r, i) {
	let a = r.classList, o = Hl(i, "base");
	o !== void 0 && a.add(...o), o = Hl(i, "underlineStrikethrough");
	let s = !1, c = 8 & t && 4 & t;
	o !== void 0 && (8 & n && 4 & n ? (s = !0, c || a.add(...o)) : c && a.remove(...o));
	for (let e in w) {
		let r = w[e];
		if (o = Hl(i, e), o !== void 0) {
			if (n & r) {
				if (s && (e === "underline" || e === "strikethrough")) {
					t & r && a.remove(...o);
					continue;
				}
				((t & r) === 0 || c && e === "underline" || e === "strikethrough") && a.add(...o);
			} else t & r && a.remove(...o);
		}
	}
	Vl(r, "class");
}
function eo(e, t, n) {
	let r = n.isComposing(), i = e + (r ? zt : ""), a = U(), o = Bu(a).$getDOMSlot(n, t, a), s = o.getFirstChild();
	if (s === null || s.nodeType !== Node.TEXT_NODE) return void o.insertChild(V().createTextNode(i));
	let c = s, l = c.nodeValue;
	if (l !== i) {
		if (r || xt) {
			let [e, t, n] = function(e, t) {
				let n = e.length, r = t.length, i = 0, a = 0;
				for (; i < n && i < r && e[i] === t[i];) i++;
				for (; a + i < n && a + i < r && e[n - a - 1] === t[r - a - 1];) a++;
				return [
					i,
					n - i - a,
					t.slice(i, r - a)
				];
			}(l, i);
			t !== 0 && c.deleteData(e, t), c.insertData(e, n);
		} else c.nodeValue = i;
	}
}
function to(e, t, n, r, i, a) {
	eo(i, e, t);
	let o = a.theme.text;
	o !== void 0 && $a(0, 0, r, e, o);
}
function no(e, t) {
	let n = V().createElement(t);
	return n.appendChild(e), n;
}
function ro(e) {
	return e != null && !0 === e.__isInlineFormattable;
}
var io = class extends Na {
	__text;
	__format;
	__style;
	__mode;
	__detail;
	get __isInlineFormattable() {
		return !0;
	}
	$config() {
		return this.config("text", { importDOM: {
			"#text": () => ({
				conversion: lo,
				priority: 0
			}),
			b: () => ({
				conversion: oo,
				priority: 0
			}),
			code: () => ({
				conversion: po,
				priority: 0
			}),
			em: () => ({
				conversion: po,
				priority: 0
			}),
			i: () => ({
				conversion: po,
				priority: 0
			}),
			mark: () => ({
				conversion: po,
				priority: 0
			}),
			s: () => ({
				conversion: po,
				priority: 0
			}),
			span: () => ({
				conversion: ao,
				priority: 0
			}),
			strong: () => ({
				conversion: po,
				priority: 0
			}),
			sub: () => ({
				conversion: po,
				priority: 0
			}),
			sup: () => ({
				conversion: po,
				priority: 0
			}),
			u: () => ({
				conversion: po,
				priority: 0
			})
		} });
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__text = e.__text, this.__format = e.__format, this.__style = e.__style, this.__mode = e.__mode, this.__detail = e.__detail;
	}
	constructor(e = "", t) {
		super(t), this.__text = e, this.__format = 0, this.__style = "", this.__mode = 0, this.__detail = 0;
	}
	getFormat() {
		return this.getLatest().__format;
	}
	getDetail() {
		return this.getLatest().__detail;
	}
	getMode() {
		return Xt[this.getLatest().__mode];
	}
	getStyle() {
		return this.getLatest().__style;
	}
	isToken() {
		return this.getLatest().__mode === 1;
	}
	isComposing() {
		return this.__key === gl();
	}
	isSegmented() {
		return this.getLatest().__mode === 2;
	}
	isDirectionless() {
		return !!(1 & this.getLatest().__detail);
	}
	isUnmergeable() {
		return !!(2 & this.getLatest().__detail);
	}
	hasFormat(e) {
		let t = w[e];
		return (this.getFormat() & t) !== 0;
	}
	isSimpleText() {
		return this.__type === "text" && this.__mode === 0;
	}
	getTextContent() {
		return this.getLatest().__text;
	}
	getFormatFlags(e, t) {
		return ll(this.getLatest().__format, e, t);
	}
	canHaveFormat() {
		return !0;
	}
	isInline() {
		return !0;
	}
	createDOM(e, t) {
		let n = this.__format, r = Za(0, n), i = Qa(0, n), a = r === null ? i : r, o = V().createElement(a), s = o;
		this.hasFormat("code") && o.setAttribute("spellcheck", "false"), r !== null && (s = V().createElement(i), o.appendChild(s)), to(s, this, 0, n, this.__text, e);
		let c = this.__style;
		return c !== "" && Xa(o.style, c), o;
	}
	updateDOM(e, t, n) {
		let r = this.__text, i = e.__format, a = this.__format, o = Za(0, i), s = Za(0, a), c = Qa(0, i), l = Qa(0, a);
		if ((o === null ? c : o) !== (s === null ? l : s)) return !0;
		if (o === s && c !== l) {
			let e = t.firstChild;
			e ?? C(48);
			let i = V().createElement(l);
			return to(i, this, 0, a, r, n), t.replaceChild(i, e), !1;
		}
		let u = t;
		s !== null && o !== null && (u = t.firstChild, u ?? C(49)), eo(r, u, this);
		let d = n.theme.text;
		d !== void 0 && i !== a && $a(0, i, a, u, d);
		let f = e.__style, p = this.__style;
		return f !== p && (Xa(t.style, p, f), Vl(t, "style")), !1;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setTextContent(e.text).setFormat(e.format).setDetail(e.detail).setMode(e.mode).setStyle(e.style);
	}
	exportDOM(e) {
		let { element: t } = super.exportDOM(e);
		return H(t) || C(132), t.style.whiteSpace = "pre-wrap", this.hasFormat("lowercase") ? t.style.textTransform = "lowercase" : this.hasFormat("uppercase") ? t.style.textTransform = "uppercase" : this.hasFormat("capitalize") && (t.style.textTransform = "capitalize"), this.hasFormat("bold") && (t = no(t, "b")), this.hasFormat("italic") && (t = no(t, "i")), this.hasFormat("strikethrough") && (t = no(t, "s")), this.hasFormat("underline") && (t = no(t, "u")), { element: t };
	}
	exportJSON() {
		return {
			detail: this.getDetail(),
			format: this.getFormat(),
			mode: this.getMode(),
			style: this.getStyle(),
			text: this.getTextContent(),
			...super.exportJSON()
		};
	}
	selectionTransform(e, t) {}
	setFormat(e) {
		let t = this.getWritable();
		return t.__format = typeof e == "string" ? w[e] : e, t;
	}
	setDetail(e) {
		let t = this.getWritable();
		return t.__detail = typeof e == "string" ? Kt[e] : e, t;
	}
	setStyle(e) {
		let t = this.getWritable();
		return t.__style = e, t;
	}
	toggleFormat(e) {
		let t = ll(this.getFormat(), e, null);
		return this.setFormat(t);
	}
	toggleDirectionless() {
		let e = this.getWritable();
		return e.__detail ^= 1, e;
	}
	toggleUnmergeable() {
		let e = this.getWritable();
		return e.__detail ^= 2, e;
	}
	setMode(e) {
		let t = Yt[e];
		if (this.__mode === t) return this;
		let n = this.getWritable();
		return n.__mode = t, n;
	}
	setTextContent(e) {
		if (this.__text === e) return this;
		let t = this.getWritable();
		return t.__text = e, t;
	}
	select(e, t) {
		Os();
		let n = e, r = t, i = j(), a = this.getTextContent(), o = this.__key;
		if (typeof a == "string") {
			let e = a.length;
			n === void 0 && (n = e), r === void 0 && (r = e);
		} else n = 0, r = 0;
		if (!k(i)) return Yo(o, n, o, r, "text", "text");
		{
			let e = gl();
			e !== i.anchor.key && e !== i.focus.key || hl(o), i.setTextNodeRange(this, n, this, r);
		}
		return i;
	}
	selectStart() {
		return this.select(0, 0);
	}
	selectEnd() {
		let e = this.getTextContentSize();
		return this.select(e, e);
	}
	spliceText(e, t, n, r) {
		let i = this.getWritable(), a = i.__text, o = n.length, s = e;
		s < 0 && (s = o + s, s < 0 && (s = 0));
		let c = j();
		if (r && k(c)) {
			let t = e + o;
			c.setTextNodeRange(i, t, i, t);
		}
		return i.__text = a.slice(0, s) + n + a.slice(s + t), i;
	}
	canInsertTextBefore() {
		return !0;
	}
	canInsertTextAfter() {
		return !0;
	}
	splitText(...e) {
		Os();
		let t = this.getLatest(), n = t.getTextContent();
		if (n === "") return [];
		let r = t.__key, i = gl(), a = n.length;
		e.sort((e, t) => e - t), e.push(a);
		let o = [], s = e.length;
		for (let t = 0, r = 0; t < a && r <= s; r++) {
			let i = e[r];
			i > t && (o.push(n.slice(t, i)), t = i);
		}
		let c = o.length;
		if (c === 1) return [t];
		let l = o[0], u = t.getParent(), d, f = t.getFormat(), p = t.getStyle(), m = t.__detail, h = !1, g = null, _ = null, v = j();
		if (k(v)) {
			let [e, t] = v.isBackward() ? [v.focus, v.anchor] : [v.anchor, v.focus];
			e.type === "text" && e.key === r && (g = e), t.type === "text" && t.key === r && (_ = t);
		}
		t.isSegmented() ? (d = mo(l), d.__format = f, d.__style = p, d.__detail = m, d.__state = Hn(t, d), h = !0) : d = t.setTextContent(l);
		let y = [d];
		for (let e = 1; e < c; e++) {
			let n = mo(o[e]);
			n.__format = f, n.__style = p, n.__detail = m, n.__state = Hn(t, n);
			let a = n.__key;
			i === r && hl(a), y.push(n);
		}
		let ee = g ? g.offset : null, te = _ ? _.offset : null, b = 0;
		for (let e of y) {
			if (!g && !_) break;
			let t = b + e.getTextContentSize();
			if (g !== null && ee !== null && ee <= t && ee >= b && (g.set(e.getKey(), ee - b, "text"), ee < t && (g = null)), _ !== null && te !== null && te <= t && te >= b) {
				_.set(e.getKey(), te - b, "text");
				break;
			}
			b = t;
		}
		if (u !== null) {
			(function(e) {
				let t = e.getPreviousSibling(), n = e.getNextSibling();
				t !== null && ml(t), n !== null && ml(n);
			})(this);
			let e = u.getWritable(), t = this.getIndexWithinParent();
			h ? (e.splice(t, 0, y), this.remove()) : e.splice(t, 1, y), k(v) && ns(v, u, t, c - 1);
		}
		return y;
	}
	mergeWithSibling(e) {
		let t = e === this.getPreviousSibling();
		t || e === this.getNextSibling() || C(50);
		let n = this.__key, r = e.__key, i = this.__text, a = i.length;
		gl() === r && hl(n);
		let o = j();
		if (k(o)) {
			let i = o.anchor, s = o.focus;
			i !== null && i.key === r && as(i, t, n, e, a), s !== null && s.key === r && as(s, t, n, e, a);
		}
		let s = e.__text, c = t ? s + i : i + s;
		this.setTextContent(c);
		let l = this.getWritable();
		return e.remove(), l;
	}
	isTextEntity() {
		return !1;
	}
};
function ao(e) {
	return {
		forChild: ho(e.style),
		node: null
	};
}
function oo(e) {
	let t = e, n = t.style.fontWeight === "normal";
	return {
		forChild: ho(t.style, n ? void 0 : "bold"),
		node: null
	};
}
var so = /* @__PURE__ */ new WeakMap();
function co(e) {
	if (!H(e)) return !1;
	if (e.nodeName === "PRE") return !0;
	let t = e.style.whiteSpace;
	return typeof t == "string" && t.startsWith("pre");
}
function lo(e) {
	let t = e;
	e.parentElement === null && C(129);
	let n = t.textContent || "";
	if (function(e) {
		let t, n = e.parentNode, r = [e];
		for (; n !== null && (t = so.get(n)) === void 0 && !co(n);) r.push(n), n = n.parentNode;
		let i = t === void 0 ? n : t;
		for (let e = 0; e < r.length; e++) so.set(r[e], i);
		return i;
	}(t) !== null) return { node: ds(n) };
	if (n = n.replace(/\r/g, "").replace(/[ \t\n]+/g, " "), n === "") return { node: null };
	if (n[0] === " ") {
		let e = t, r = !0;
		for (; e !== null && (e = uo(e, !1)) !== null;) {
			let t = e.textContent || "";
			if (t.length > 0) {
				/[ \t\n]$/.test(t) && (n = n.slice(1)), r = !1;
				break;
			}
		}
		r && (n = n.slice(1));
	}
	if (n[n.length - 1] === " ") {
		let e = t, r = !0;
		for (; e !== null && (e = uo(e, !0)) !== null;) if ((e.textContent || "").replace(/^( |\t|\r?\n)+/, "").length > 0) {
			r = !1;
			break;
		}
		r && (n = n.slice(0, n.length - 1));
	}
	return n === "" ? { node: null } : { node: mo(n) };
}
function uo(e, t) {
	let n = e;
	for (;;) {
		let e;
		for (; (e = t ? n.nextSibling : n.previousSibling) === null;) {
			let e = n.parentElement;
			if (e === null) return null;
			n = e;
		}
		if (n = e, H(n)) {
			let e = n.style.display;
			if (e === "" && !Iu(n) || e !== "" && !e.startsWith("inline")) return null;
		}
		let r = n;
		for (; (r = t ? n.firstChild : n.lastChild) !== null;) n = r;
		if (ol(n)) return n;
		if (n.nodeName === "BR") return null;
	}
}
var fo = {
	code: "code",
	em: "italic",
	i: "italic",
	mark: "highlight",
	s: "strikethrough",
	strong: "bold",
	sub: "subscript",
	sup: "superscript",
	u: "underline"
};
function po(e) {
	let t = fo[e.nodeName.toLowerCase()];
	return t === void 0 ? { node: null } : {
		forChild: ho(e.style, t),
		node: null
	};
}
function mo(e = "") {
	return su(new io(e));
}
function O(e) {
	return e instanceof io;
}
function ho(e, t) {
	let n = e.fontWeight, r = e.textDecoration.split(" "), i = n === "700" || n === "bold", a = r.includes("line-through"), o = e.fontStyle === "italic", s = r.includes("underline"), c = e.verticalAlign, l = e.textTransform;
	return (e) => ((O(e) || ro(e)) && (i && !e.hasFormat("bold") && e.toggleFormat("bold"), a && !e.hasFormat("strikethrough") && e.toggleFormat("strikethrough"), o && !e.hasFormat("italic") && e.toggleFormat("italic"), s && !e.hasFormat("underline") && e.toggleFormat("underline"), c !== "sub" || e.hasFormat("subscript") || e.toggleFormat("subscript"), c !== "super" || e.hasFormat("superscript") || e.toggleFormat("superscript"), l !== "lowercase" && l !== "uppercase" && l !== "capitalize" || e.hasFormat(l) || e.toggleFormat(l), t && !e.hasFormat(t) && e.toggleFormat(t)), e);
}
var go = class extends io {
	$config() {
		return this.config("tab", { extends: io });
	}
	constructor(e = void 0) {
		super("	", e), this.__detail = 2;
	}
	createDOM(e) {
		let t = super.createDOM(e), n = Hl(e.theme, "tab");
		return n !== void 0 && t.classList.add(...n), t;
	}
	setTextContent(e) {
		return super.setTextContent("	");
	}
	spliceText(e, t, n, r) {
		return n === "" && t === 0 || n === "	" && t === 1 || C(286), this;
	}
	setDetail(e) {
		return e !== 2 && C(127), this;
	}
	setMode(e) {
		return e !== "normal" && C(128), this;
	}
	canInsertTextBefore() {
		return !1;
	}
	canInsertTextAfter() {
		return !1;
	}
};
function _o() {
	return su(new go());
}
function vo(e) {
	return e instanceof go;
}
var yo = class {
	key;
	offset;
	type;
	_selection;
	constructor(e, t, n) {
		this._selection = null, this.key = e, this.offset = t, this.type = n;
	}
	is(e) {
		return this.key === e.key && this.offset === e.offset && this.type === e.type;
	}
	isBefore(e) {
		return this.key === e.key ? this.offset < e.offset : ff(Sc(pc(this, "next")), Sc(pc(e, "next"))) < 0;
	}
	getNode() {
		let e = L(this.key);
		return e === null && C(20), e;
	}
	set(e, t, n, r) {
		let i = this._selection, a = this.key;
		r && this.key === e && this.offset === t && this.type === n || (this.key = e, this.offset = t, this.type = n, Ds() || (gl() === a && hl(e), i !== null && (i.setCachedNodes(null), k(i) && (i._cachedIsBackward = null), i.dirty = !0)));
	}
};
function bo(e, t, n) {
	return new yo(e, t, n);
}
function xo(e, t) {
	let n = t.__key, r = e.offset, i = "element";
	if (O(t)) {
		i = "text";
		let e = t.getTextContentSize();
		r > e && (r = e);
	} else if (!N(t)) {
		let e = t.getNextSibling();
		if (O(e)) n = e.__key, r = 0, i = "text";
		else {
			let e = t.getParent();
			e && (n = e.__key, r = t.getIndexWithinParent() + 1);
		}
	}
	e.set(n, r, i);
}
function So(e, t) {
	if (N(t)) {
		let n = t.getLastDescendant();
		N(n) || O(n) ? xo(e, n) : xo(e, t);
	} else xo(e, t);
}
function Co(e, t, n, r) {
	let i = e.getNode(), a = i.getChildAtIndex(e.offset), o = mo();
	if (o.setFormat(n), o.setStyle(r), Pc(a)) a.splice(0, 0, [o]);
	else if (a !== null) {
		let e = B(i) ? I().append(o) : o;
		a.insertBefore(e);
	} else if (B(i)) {
		let e = i.getLastChild();
		N(e) && !e.isInline() && e.isEmpty() ? e.append(o) : i.append(I().append(o));
	} else i.append(o);
	e.is(t) && t.set(o.__key, 0, "text"), e.set(o.__key, 0, "text");
}
function wo(e, t, n, r) {
	let i = e.anchor.getNode();
	O(i) || C(398);
	let a = e.anchor.offset, o = mo(t);
	o.setFormat(n), o.setStyle(r);
	let s = i.getParentOrThrow();
	if (a === 0) s.isInline() && !i.__prev ? s.insertBefore(o) : i.insertBefore(o, !1);
	else if (a === i.getTextContentSize()) s.isInline() && !i.__next ? s.insertAfter(o) : i.insertAfter(o, !1);
	else {
		let [e] = i.splitText(a);
		e.insertAfter(o, !1);
	}
	i.getTextContent() === "" && i.isAttached() && i.remove(), o.selectEnd(), o.isComposing() && e.anchor.type === "text" && e.anchor.set(e.anchor.key, e.anchor.offset - t.length, e.anchor.type);
}
var To = class e {
	_nodes;
	_cachedNodes;
	dirty;
	constructor(e) {
		this._cachedNodes = null, this._nodes = e, this.dirty = !1;
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(e) {
		this._cachedNodes = e;
	}
	is(e) {
		if (!A(e)) return !1;
		let t = this._nodes, n = e._nodes;
		return t.size === n.size && Array.from(t).every((e) => n.has(e));
	}
	isCollapsed() {
		return !1;
	}
	isBackward() {
		return !1;
	}
	getStartEndPoints() {
		return null;
	}
	add(e) {
		this.dirty = !0, this._nodes.add(e), this._cachedNodes = null;
	}
	delete(e) {
		this.dirty = !0, this._nodes.delete(e), this._cachedNodes = null;
	}
	clear() {
		this.dirty = !0, this._nodes.clear(), this._cachedNodes = null;
	}
	has(e) {
		return this._nodes.has(e);
	}
	clone() {
		return new e(new Set(this._nodes));
	}
	extract() {
		return this.getNodes();
	}
	insertRawText(e) {}
	insertText() {}
	insertNodes(e) {
		let t = this.getNodes().filter((e) => gd(e) === null), n = t.length;
		if (n === 0) return;
		let r = t[n - 1], i;
		if (O(r)) i = r.select();
		else {
			let e = r.getIndexWithinParent() + 1;
			i = r.getParentOrThrow().select(e, e);
		}
		i.insertNodes(e);
		for (let e = 0; e < n; e++) t[e].remove();
	}
	getNodes() {
		let e = this._cachedNodes;
		if (e !== null) return e;
		let t = this._nodes, n = [];
		for (let e of t) {
			let t = L(e);
			t !== null && n.push(t);
		}
		return Ds() || (this._cachedNodes = n), n;
	}
	getTextContent() {
		let e = this.getNodes(), t = "";
		for (let n = 0; n < e.length; n++) t += e[n].getTextContent();
		return t;
	}
	deleteNodes() {
		let e = this.getNodes().filter((e) => gd(e) === null);
		if ((j() || es()) === this && e[0]) {
			let t = G(e[0], "next");
			hc(uf(t, t));
		}
		for (let t of e) t.remove();
		Eo();
	}
};
function Eo() {
	let e = Cl();
	if (e.isEmpty()) {
		let t = I();
		e.append(t), t.select();
	}
}
function Do(e) {
	let t = function(e) {
		let t = e.getNode();
		if (e.offset > 0) return e.type === "element" && N(t) ? t.getChildAtIndex(e.offset - 1) : null;
		for (let e = t; e !== null && !zu(e) && !B(e); e = e.getParent()) {
			let t = e.getPreviousSibling();
			if (t !== null) return t;
		}
		return null;
	}(e);
	return F(t) && F(t.getPreviousSibling());
}
function k(e) {
	return e instanceof Oo;
}
var Oo = class e {
	format;
	style;
	anchor;
	focus;
	_cachedNodes;
	_cachedIsBackward;
	dirty;
	constructor(e, t, n, r) {
		this.anchor = e, this.focus = t, e._selection = this, t._selection = this, this._cachedNodes = null, this._cachedIsBackward = null, this.format = n, this.style = r, this.dirty = !1;
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(e) {
		this._cachedNodes = e;
	}
	is(e) {
		return !!k(e) && this.anchor.is(e.anchor) && this.focus.is(e.focus) && this.format === e.format && this.style === e.style;
	}
	isCollapsed() {
		return this.anchor.is(this.focus);
	}
	getNodes() {
		let e = this._cachedNodes;
		if (e !== null) return e;
		let t = function(e) {
			let t = [], [n, r] = e.getTextSlices();
			n && t.push(n.caret.origin);
			let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
			for (let n of e) if (qd(n)) {
				let { origin: e } = n;
				t.length === 0 ? i.add(e) : (a.add(e), t.push(e));
			} else {
				let { origin: e } = n;
				N(e) && a.has(e) || t.push(e);
			}
			if (r && t.push(r.caret.origin), Kd(e.focus) && N(e.focus.origin) && e.focus.getNodeAtCaret() === null) for (let n = ef(e.focus.origin, "previous"); qd(n) && i.has(n.origin) && !n.origin.isEmpty() && n.origin.is(t[t.length - 1]); n = nf(n)) i.delete(n.origin), t.pop();
			for (; t.length > 1;) {
				let e = t[t.length - 1];
				if (!N(e) || a.has(e) || e.isEmpty() || i.has(e)) break;
				t.pop();
			}
			if (t.length === 0 && e.isCollapsed()) {
				let n = Sc(e.anchor), r = Sc(e.anchor.getFlipped()), i = (e) => Wd(e) ? e.origin : e.getNodeAtCaret(), a = i(n) || i(r) || (e.anchor.getNodeAtCaret() ? n.origin : r.origin);
				t.push(a);
			}
			return t;
		}(wc(_c(this), "next"));
		return Ds() || (this._cachedNodes = t), t;
	}
	setTextNodeRange(e, t, n, r) {
		return this.anchor.set(e.__key, t, "text"), this.focus.set(n.__key, r, "text"), this;
	}
	getTextContent() {
		let e = this.getNodes();
		if (e.length === 0) return "";
		let t = e[0], n = e[e.length - 1], r = this.anchor, i = this.focus, a = r.isBefore(i), [o, s] = No(this), c = "", l = !0;
		for (let u = 0; u < e.length; u++) {
			let d = e[u];
			if (N(d) && !d.isInline()) {
				l || (c += "\n");
				let e = "";
				for (let t of Sd(d)) {
					let n = Cd(d, t);
					n !== null && (e += n.getTextContent());
				}
				e === "" ? l = !d.isEmpty() : (c += e, l = !1);
			} else if (l = !1, O(d)) {
				let e = d.getTextContent();
				d === t ? d === n ? r.type === "element" && i.type === "element" && i.offset !== r.offset || (e = o < s ? e.slice(o, s) : e.slice(s, o)) : e = a ? e.slice(o) : e.slice(s) : d === n && (e = a ? e.slice(0, s) : e.slice(0, o)), c += e;
			} else !P(d) && !F(d) || d === n && this.isCollapsed() || (c += d.getTextContent());
		}
		return c;
	}
	applyDOMRange(e) {
		let t = M(), n = t.getEditorState()._selection, r = qo(e.startContainer, e.startOffset, e.endContainer, e.endOffset, t, n);
		if (r === null) return;
		let [i, a, o] = r;
		this.anchor.set(i.key, i.offset, i.type, !0), this.focus.set(a.key, a.offset, a.type, !0), o && (this.dirty = !0), Kn(this);
	}
	clone() {
		let t = this.anchor, n = this.focus;
		return new e(bo(t.key, t.offset, t.type), bo(n.key, n.offset, n.type), this.format, this.style);
	}
	toggleFormat(e) {
		this.format = ll(this.format, e, null), this.dirty = !0;
	}
	setFormat(e) {
		this.format = e, this.dirty = !0;
	}
	setStyle(e) {
		this.style = e, this.dirty = !0;
	}
	hasFormat(e) {
		let t = w[e];
		return (this.format & t) !== 0;
	}
	insertRawText(e) {
		this.insertNodes(ds(e));
	}
	insertText(e) {
		let t = this.format, n = this.style;
		if (!this.isCollapsed()) {
			let r = (this.focus.isBefore(this.anchor) ? this.focus : this.anchor).getNode();
			if (O(r) && (t = r.getFormat(), n = r.getStyle()), this.removeText(), this.format = t, this.style = n, e === "") return;
			if (gl() === null) return this.anchor.type === "element" && Co(this.anchor, this.focus, t, n), void wo(this, e, t, n);
		}
		this.anchor.type === "element" && Co(this.anchor, this.focus, t, n);
		let r = this.anchor.getNode();
		O(r) || C(398);
		let i = this.anchor.offset, a = r.getParentOrThrow(), o = r.getTextContentSize();
		if (al(r) || i === 0 && (!r.canInsertTextBefore() || !a.canInsertTextBefore() && !r.__prev) || i === o && (!r.canInsertTextAfter() || !a.canInsertTextAfter() && !r.__next)) {
			if (r.isSegmented() && i !== 0 && i !== o) {
				if (gl() !== null) r.setMode("normal").setFormat(t).setStyle(n);
				else {
					let e = mo(r.getTextContent());
					e.setFormat(t), e.setStyle(n);
					let a = j() === this;
					r.replace(e), this.setTextNodeRange(e, i, e, i), a && j() !== this && R(this);
				}
				e !== "" && this.insertText(e);
				return;
			}
			if (e === "") return;
			if (i === 0) {
				let i = r.getPreviousSibling();
				if (O(i) && i.canInsertTextAfter() && !al(i)) i.select();
				else {
					let e = mo();
					e.setFormat(t), e.setStyle(n), a.canInsertTextBefore() ? r.insertBefore(e) : a.insertBefore(e), e.select();
				}
				this.insertText(e);
				return;
			}
			if (i === o) {
				let i = r.getNextSibling();
				if (O(i) && i.canInsertTextBefore() && !al(i)) i.select(0, 0);
				else {
					let e = mo();
					e.setFormat(t), e.setStyle(n), a.canInsertTextAfter() ? r.insertAfter(e) : a.insertAfter(e), e.select(0, 0);
				}
				this.insertText(e);
				return;
			}
			let s = mo(e);
			s.setFormat(t), s.setStyle(n), r.replace(s), s.select();
			return;
		}
		if (e === "") return;
		let s = a.isInline() && i === 0 && !r.__prev, c = a.isInline() && i === o && !r.__next, l = r.getFormat() !== t || r.getStyle() !== n;
		if (s || c || l) {
			if (r.getTextContent() !== "" || s || c) return void wo(this, e, t, n);
			r.setFormat(t), r.setStyle(n);
		}
		r.spliceText(i, 0, e, !0), r.isComposing() && this.anchor.type === "text" && this.anchor.set(this.anchor.key, this.anchor.offset - e.length, this.anchor.type);
	}
	removeText() {
		let e = j() === this, t = this.anchor.key;
		gc(this, xc(_c(this))), this.isCollapsed() && function(e, t) {
			let n = e.anchor;
			if (n.key === t) return;
			let r = n.getNode(), i = 0, a = "";
			O(r) ? (i = r.getFormat(), a = r.getStyle()) : N(r) && (i = r.getTextFormat(), a = r.getTextStyle()), e.format === i && e.style === a || (e.format = i, e.style = a, e.dirty = !0);
		}(this, t), e && j() !== this && R(this);
	}
	formatText(e, t = null) {
		jo(this, e, t);
	}
	insertNodes(e) {
		if (e.length === 0) return;
		this.isCollapsed() || this.removeText();
		let t = this.anchor.getNode();
		if (this.anchor.type === "element" && N(t) && t.isShadowRoot() && gd(t) !== null) {
			let n = t.getFirstChild() ?? t.append(I()).getFirstChild();
			if (n !== null && !N(n)) {
				let e = I();
				n.insertBefore(e), n = e;
			}
			if (n !== null) {
				n.selectStart();
				let t = j();
				return k(t) || C(369), t.insertNodes(e);
			}
		}
		if (this.anchor.type === "element" && B(t)) {
			let n = _s(e), r = n.getLastDescendant();
			t.splice(this.anchor.offset, 0, n.getChildren()), r !== null && r.selectEnd();
			return;
		}
		let n = this.isBackward() ? this.focus : this.anchor, r = n.getNode(), i = W(r, zu), a = e[e.length - 1];
		if (N(i) && "__language" in i) {
			if ("__language" in e[0]) this.insertText(e[0].getTextContent());
			else {
				let [, t] = ms(this);
				i.splice(t, 0, e), a.selectEnd();
			}
			return;
		}
		if (!e.some((e) => (N(e) || P(e)) && !e.isInline())) {
			N(i) || C(211, r.constructor.name, r.getType());
			let [t, n] = ms(this, !0);
			(N(t) ? t : i).splice(n, 0, e), a.selectEnd();
			return;
		}
		if (N(i) && gd(i) !== null) {
			let [, t] = ms(this), n = ps(e);
			i.splice(t, 0, n);
			let r = n[n.length - 1];
			r === void 0 ? i.select(t, t) : r.selectEnd();
			return;
		}
		if (i === null) {
			let t = _s(e), n = t.getLastDescendant(), r = pc(this.anchor, "next");
			for (let e of t.getChildren()) r = Ac(e, r);
			n !== null && n.selectEnd();
			return;
		}
		if (N(i) && !i.isParentRequired() && !B(i.getParentOrThrow())) {
			let [, t] = ms(this), n = ps(e);
			i.splice(t, 0, n);
			let r = n[n.length - 1];
			r === void 0 ? i.select(t, t) : r.selectEnd();
			return;
		}
		let o = _s(e), s = o.getLastDescendant(), c = o.getChildren(), l = Do(n), u = !N(i) || !i.isEmpty() ? this.insertParagraph() : null;
		u && !i.isAttached() && (r = this.anchor.getNode(), i = W(r, zu));
		let d = c[c.length - 1], f = c[0];
		var p = f;
		l || !N(p) || !zu(p) || p.isEmpty() || !N(i) || i.isEmpty() && !i.canMergeWhenEmpty() || (N(i) || C(211, r.constructor.name, r.getType()), i.append(...f.getChildren()), f = c[1]), f && (i === null && C(212, r.constructor.name, r.getType()), function(e, t) {
			let n = t.getParentOrThrow().getLastChild(), r = t, i = [t];
			for (; r !== n;) r.getNextSibling() || C(140), r = r.getNextSibling(), i.push(r);
			let a = e;
			for (let e of i) a = a.insertAfter(e);
		}(i, f));
		let m = W(s, zu), h = s.selectEnd();
		u && (N(m) && (u.canMergeWhenEmpty() || zu(d)) ? (m.append(...u.getChildren()), u.remove()) : u.isEmpty() && u.remove()), N(i) && i.isEmpty() && i.remove();
		let g = N(i) ? i.getLastChild() : null;
		F(g) && m !== i && g.remove();
		let _ = Sc(pc(h.anchor, "next"));
		mc(h.anchor, _), mc(h.focus, _);
	}
	insertParagraph() {
		this.isCollapsed() || this.removeText();
		let e = this.anchor.getNode();
		if (this.anchor.type === "element" && B(e)) {
			let t = I();
			return e.splice(this.anchor.offset, 0, [t]), t.select(), t;
		}
		let [, t] = ms(this), n = W(this.anchor.getNode(), zu);
		if (n !== null && gd(n) !== null) return null;
		N(n) || C(213);
		let r = n.getChildAtIndex(t), i = r ? [r, ...r.getNextSiblings()] : [], a = n.insertNewAfter(this, !1);
		return a ? (a.append(...i), a.selectStart(), a) : null;
	}
	insertLineBreak(e) {
		let t = lc();
		if (this.insertNodes([t]), e) {
			let e = t.getParentOrThrow(), n = t.getIndexWithinParent();
			e.select(n, n);
		}
	}
	extract() {
		let e = [...this.getNodes()], t = e.length, n = e[0], r = e[t - 1], [i, a] = No(this), o = this.isBackward(), [s, c] = o ? [this.focus, this.anchor] : [this.anchor, this.focus], [l, u] = o ? [a, i] : [i, a];
		if (t === 0) return [];
		if (t === 1) {
			if (O(n) && !this.isCollapsed()) {
				let e = n.splitText(l, u), t = l === 0 ? e[0] : e[1];
				return t ? (s.set(t.getKey(), 0, "text"), c.set(t.getKey(), t.getTextContentSize(), "text"), [t]) : [];
			}
			return [n];
		}
		if (O(n) && (l === n.getTextContentSize() ? e.shift() : l !== 0 && ([, n] = n.splitText(l), e[0] = n, s.set(n.getKey(), 0, "text"))), O(r)) {
			let t = r.getTextContent().length;
			u === 0 ? e.pop() : u !== t && ([r] = r.splitText(u), e[e.length - 1] = r, c.set(r.getKey(), r.getTextContentSize(), "text"));
		}
		return e;
	}
	modify(e, t, n) {
		if (vs(this, e, t, n)) return;
		let r = e === "move", i = M(), a = fu(nu(i));
		if (!a) return;
		let o = i._blockCursorElement, s = i._rootElement, c = this.focus.getNode();
		s === null || o === null || !N(c) || c.isInline() || c.canBeEmpty() || du(o, i, s);
		let l = Jl(i, this.focus.key), u = l;
		if (this.focus.type === "text" && (u = O(c) ? Gu(c, l, i) : null), this.dirty) {
			let e = Jl(i, this.anchor.key), t = e;
			if (this.anchor.type === "text") {
				let n = this.anchor.getNode();
				t = O(n) ? Gu(n, e, i) : null;
			}
			t && u && os(a, t, this.anchor.offset, u, this.focus.offset);
		}
		if (n === "character" && O(c) && c.isUnmergeable() && (t ? this.focus.offset === 0 : this.focus.offset === c.getTextContentSize())) {
			let e = G(c, t ? "previous" : "next").getNodeAtCaret();
			if (O(e)) {
				if (!r) {
					let n = e.getTextContentSize();
					t ? this.focus.set(e.__key, n - 1, "text") : this.focus.set(e.__key, 1, "text"), this.dirty = !0;
					return;
				}
				{
					let n = i.getElementByKey(e.getKey()), r = n ? Gu(e, n, i) : null;
					if (r) {
						let e = t ? r.length : 0;
						os(a, r, e, r, e);
					}
				}
			}
		}
		if (Lo(a, e, t ? "backward" : "forward", n, s), a.rangeCount > 0) {
			let e = yu(a, i._rootElement), n = e || a.getRangeAt(0), o = this.anchor.getNode(), s = ec(o) ? o : iu(o);
			this.applyDOMRange(n), this.dirty = !0, r || (Ro(this, t, s), (e ? a.direction !== "backward" : a.anchorNode === n.startContainer && a.anchorOffset === n.startOffset) || Io(this));
		}
		n === "lineboundary" && vs(this, e, t, n, "decorators");
	}
	forwardDeletion(e, t, n) {
		if (!n && (e.type === "element" && N(t) && e.offset === t.getChildrenSize() || e.type === "text" && e.offset === t.getTextContentSize())) {
			let e = t.getParent(), n = t.getNextSibling() || (e === null ? null : e.getNextSibling());
			if (N(n) && n.isShadowRoot()) return !0;
		}
		return !1;
	}
	deleteCharacter(e) {
		let t = this.isCollapsed();
		if (this.isCollapsed()) {
			let t = this.anchor, n = t.getNode();
			if (this.forwardDeletion(t, n, e)) {
				let e = N(n) ? n.getNextSibling() : null;
				if (!(N(n) && n.isEmpty() && N(e) && e.isShadowRoot())) return;
			}
			let r = pc(t, e ? "previous" : "next"), i = cf(r);
			if (i.getTextSlices().every((e) => e === null || e.distance === 0)) {
				if (t.type === "element") {
					let e = r.getNodeAtCaret();
					if (N(e) && uu(e)) {
						let t = e.getParent();
						e.remove();
						let n = wl(t, e);
						n !== null && n.selectStart();
						return;
					}
				}
				let e = { type: "initial" };
				for (let t of i.iterNodeCarets("shadowRoot")) if (qd(t)) {
					if (!t.origin.isInline()) {
						if (t.origin.isShadowRoot()) {
							if (e.type === "merge-block") break;
							if (N(i.anchor.origin) && i.anchor.origin.isEmpty()) {
								let e = Sc(t);
								gc(this, uf(e, e)), i.anchor.origin.remove();
							}
							return;
						}
						e.type !== "merge-next-block" && e.type !== "merge-block" || (e = {
							block: e.block,
							caret: t,
							type: "merge-block"
						});
					}
				} else {
					if (e.type === "merge-block") break;
					if (Kd(t)) {
						if (N(t.origin)) {
							if (t.origin.isInline()) {
								if (!t.origin.isParentOf(i.anchor.origin)) break;
							} else e = {
								block: t.origin,
								type: "merge-next-block"
							};
							continue;
						}
						if (P(t.origin)) {
							if (!t.origin.isIsolated()) {
								if (e.type === "merge-next-block" && (t.origin.isKeyboardSelectable() || !t.origin.isInline()) && N(i.anchor.origin) && i.anchor.origin.isEmpty()) {
									i.anchor.origin.remove();
									let e = Zo();
									e.add(t.origin.getKey()), R(e);
								} else {
									let e = t.origin, n = e.getParent();
									e.remove();
									let r = wl(n, e);
									r !== null && r.selectStart();
								}
							}
							return;
						}
						if (F(t.origin)) return void t.origin.remove();
						break;
					}
				}
				if (e.type === "merge-block") {
					let { caret: t, block: n } = e;
					return Sd(n).length > 0 ? void 0 : t.origin.isEmpty() && !n.isEmpty() && t.origin.getParent() === n.getParent() ? void t.origin.remove(!0) : (gc(this, uf(!t.origin.isEmpty() && n.isEmpty() ? vc(G(n, t.direction)) : i.anchor, t)), this.removeText());
				}
				for (let e = t.getNode(); e !== null;) {
					if (gd(e) !== null) return;
					if (N(e) && e.isShadowRoot()) break;
					e = e.getParent();
				}
			}
			let a = this.focus;
			if (zo(this, e, "character"), this.isCollapsed()) {
				if (e && t.offset === 0 && Po(this, t.getNode())) return;
			} else {
				let r = a.type === "text" ? a.getNode() : null;
				if (n = t.type === "text" ? t.getNode() : null, r !== null && r.isSegmented()) {
					let t = a.offset, i = r.getTextContentSize();
					if (r.is(n) || e && t !== i || !e && t !== 0) return void Vo(r, e, t);
				} else if (n !== null && n.isSegmented()) {
					let i = t.offset, a = n.getTextContentSize();
					if (n.is(r) || e && i !== 0 || !e && i !== a) return void Vo(n, e, i);
				}
				(function(e, t) {
					let n = e.anchor, r = e.focus, i = n.getNode();
					if (i === r.getNode() && n.type === "text" && r.type === "text") {
						let e = n.offset, a = r.offset, o = e < a, s = o ? e : a, c = o ? a : e, l = c - 1;
						s !== l && (function(e) {
							return !(Dl(e) || Bo(e));
						})(i.getTextContent().slice(s, c)) && (t ? r.set(r.key, l, r.type) : n.set(n.key, l, n.type));
					}
				})(this, e);
			}
		}
		if (t || Fo(this), this.removeText(), e && !t && this.isCollapsed() && this.anchor.type === "element" && this.anchor.offset === 0) {
			let e = this.anchor.getNode();
			e.isEmpty() && ec(e.getParent()) && e.getPreviousSibling() === null && Po(this, e), Eo();
		}
	}
	deleteLine(e) {
		let t = this.isCollapsed(), n = Wo(this.anchor);
		if (n !== null && P(_d(n))) return this.isCollapsed() || this.focus.set(this.anchor.key, this.anchor.offset, this.anchor.type), void this.deleteCharacter(e);
		this.isCollapsed() && zo(this, e, "lineboundary"), this.isCollapsed() ? this.deleteCharacter(e) : W(this.anchor.getNode(), zu) === W(this.focus.getNode(), zu) ? (t || Fo(this), this.removeText()) : (this.focus.set(this.anchor.key, this.anchor.offset, this.anchor.type), this.deleteCharacter(e));
	}
	deleteWord(e) {
		let t = this.isCollapsed();
		if (this.isCollapsed()) {
			let t = this.anchor, n = t.getNode();
			if (this.forwardDeletion(t, n, e)) return;
			zo(this, e, "word");
		}
		this.isCollapsed() ? this.deleteCharacter(e) : (t || Fo(this), this.removeText());
	}
	isBackward() {
		let e = this._cachedIsBackward;
		if (e !== null) return e;
		let t = this.focus.isBefore(this.anchor);
		return Ds() || (this._cachedIsBackward = t), t;
	}
	getStartEndPoints() {
		return [this.anchor, this.focus];
	}
};
function A(e) {
	return e instanceof To;
}
function ko(e, t) {
	if (A(e)) {
		for (let n of e.getNodes()) ro(n) && n.setFormat(t(n.getFormat()));
		return;
	}
	if (e.isCollapsed()) return e.setFormat(t(e.format)), void hl(null);
	let n = [];
	for (let r of e.getNodes()) O(r) ? n.push(r) : N(r) ? r.setTextFormat(t(r.getTextFormat())) : ro(r) && r.setFormat(t(r.getFormat()));
	let r = n.length;
	if (r === 0) return e.setFormat(t(e.format)), void hl(null);
	let i = e.anchor, a = e.focus, o = e.isBackward(), s = o ? a : i, c = o ? i : a, l = 0, u = n[0], d = s.type === "element" ? 0 : s.offset;
	if (s.type === "text" && d === u.getTextContentSize() && (l = 1, u = n[1], d = 0), u == null) return;
	let f = r - 1, p = n[f], m = c.type === "text" ? c.offset : p.getTextContentSize();
	if (u.is(p)) {
		if (d === m) return;
		let n = t(u.getFormat());
		if (al(u) || d === 0 && m === u.getTextContentSize()) u.setFormat(n);
		else {
			let e = u.splitText(d, m), t = d === 0 ? e[0] : e[1];
			t.setFormat(n), s.type === "text" && s.set(t.__key, 0, "text"), c.type === "text" && c.set(t.__key, m - d, "text");
		}
		e.format = n;
		return;
	}
	d === 0 || al(u) || ([, u] = u.splitText(d), d = 0);
	let h = t(u.getFormat());
	u.setFormat(h);
	let g = t(p.getFormat());
	m > 0 && (m === p.getTextContentSize() || al(p) || ([p] = p.splitText(m)), p.setFormat(g));
	for (let e = l + 1; e < f; e++) {
		let r = n[e];
		r.setFormat(t(r.getFormat()));
	}
	s.type === "text" && s.set(u.__key, d, "text"), c.type === "text" && c.set(p.__key, m, "text"), e.format = h | g;
}
function Ao(e, t) {
	let n = [];
	for (let [e, r] of Object.entries(t)) typeof r == "boolean" && n.push([e, r]);
	n.length !== 0 && ko(e, (e) => {
		for (let [t, r] of n) e = ll(e, t, r ? w[t] : 0);
		return e;
	});
}
function jo(e, t, n = null) {
	let r = n === null && k(e) ? ll(e.format, t, null) : n;
	ko(e, (e) => ll(e, t, r));
}
function Mo(e) {
	let t = e.offset;
	if (e.type === "text") return t;
	let n = e.getNode();
	return t === n.getChildrenSize() ? n.getTextContent().length : 0;
}
function No(e) {
	let t = e.getStartEndPoints();
	if (t === null) return [0, 0];
	let [n, r] = t;
	return n.type === "element" && r.type === "element" && n.key === r.key && n.offset === r.offset ? [0, 0] : [Mo(n), Mo(r)];
}
function Po(e, t) {
	for (let n = t; n; n = n.getParent()) {
		if (N(n)) {
			if (n.collapseAtStart(e)) return !0;
			if (B(n)) break;
		}
		if (n.getPreviousSibling()) break;
	}
	return !1;
}
function Fo(e) {
	let t = Cl();
	!t.isEmpty() && jc(t, e) && (e.anchor.set(t.getKey(), 0, "element"), e.focus.set(t.getKey(), t.getChildrenSize(), "element"));
}
function Io(e) {
	let t = e.focus, n = e.anchor, r = n.key, i = n.offset, a = n.type;
	n.set(t.key, t.offset, t.type, !0), t.set(r, i, a, !0);
}
function Lo(e, t, n, r, i) {
	let a = r === "character" ? xu(e, i) : null, o = a && a.focusNode, s = a ? a.focusOffset : 0;
	if (e.modify(t, n, r), a === null || !function(e, t, n) {
		return e !== null && e.nodeType === 3 && (n === "backward" ? t > 0 : n === "forward" && t < e.length);
	}(o, s, n)) return;
	let c = xu(e, i);
	c.focusNode === o && c.focusOffset === s && e.modify(t, n, r);
}
function Ro(e, t, n) {
	let r = e.getNodes(), i = r.filter((e) => eu(e, n));
	if (i.length === 0 || i.length === r.length) return !1;
	let a = t ? i[0] : i[i.length - 1], o = N(a) ? a : a.getParentOrThrow();
	return t ? o.selectStart() : o.selectEnd(), !0;
}
function zo(e, t, n) {
	if (vs(e, "extend", t, n)) return;
	let r = M(), i = fu(nu(r));
	if (!i || typeof i.modify != "function") return;
	let a = r._blockCursorElement, o = r._rootElement, s = e.anchor, c = e.focus.getNode();
	o === null || a === null || !N(c) || c.isInline() || c.canBeEmpty() || du(a, r, o);
	let l = (e) => {
		let t = e.getNode(), n = r.getElementByKey(e.key);
		return n !== null && e.type === "text" && O(t) ? Gu(t, n, r) : n;
	}, u = s.getNode(), d = l(s);
	if (d === null) return;
	let f = s.offset, p = e.isCollapsed(), m = e.focus, h = p ? d : l(m);
	if (h === null) return;
	let g = m.offset;
	if (os(i, h, g, h, g), Lo(i, "move", t ? "backward" : "forward", n, o), i.rangeCount === 0) return;
	let _ = yu(i, o) || i.getRangeAt(0), v = _.startContainer, y = _.startOffset;
	if (p && n === "character" && s.type === "text" && O(u) && u.isUnmergeable() && f === (t ? 0 : u.getTextContentSize())) {
		let n = G(u, t ? "previous" : "next").getNodeAtCaret();
		if (O(n)) {
			let r = t ? n.getTextContentSize() - 1 : 1;
			e.focus.set(n.__key, r, "text"), e.dirty = !0;
			return;
		}
	}
	if (p && n === "character" && s.type === "text") {
		let n = t ? 0 : u.getTextContentSize(), r = v === d ? y : f === n ? -1 : n;
		if (r >= 0) return void (r !== f && (e.focus.set(s.key, r, "text"), e.dirty = !0));
	}
	let [ee, te, b, x] = t ? [
		v,
		y,
		d,
		f
	] : [
		d,
		f,
		v,
		y
	], ne = ec(u) ? u : iu(u);
	e.applyDOMRange({
		collapsed: !1,
		endContainer: b,
		endOffset: x,
		startContainer: ee,
		startOffset: te
	}), e.dirty = !0, !Ro(e, t, ne) && t && Io(e), n === "lineboundary" && vs(e, "extend", t, n, "decorators");
}
var Bo = (() => {
	try {
		let e = /* @__PURE__ */ RegExp("\\p{Emoji}", "u"), t = e.test.bind(e);
		if (t("❤️") && t("#️⃣") && t("👍")) return t;
	} catch {}
	return () => !1;
})();
function Vo(e, t, n) {
	let r = e, i = r.getTextContent().split(/(?=\s)/g), a = i.length, o = 0, s = 0;
	for (let e = 0; e < a; e++) {
		let r = e === a - 1;
		if (s = o, o += i[e].length, t && o === n || o > n || r) {
			i.splice(e, 1), r && (s = void 0);
			break;
		}
	}
	let c = i.join("").trim();
	c === "" ? r.remove() : (r.setTextContent(c), r.select(s, s));
}
function Ho(e, t, n, r) {
	let i, a = t, o = !1;
	if (H(e)) {
		let s = !1, c = e.childNodes, l = c.length, u = r._blockCursorElement;
		a === l && l > 0 && (s = !0, a = l - 1), yl(e, r) !== void 0 || rd(e, r) || (o = !0);
		let d = c[a], f = !1;
		if (d === u) d = c[a + 1], f = !0;
		else if (u !== null) {
			let n = u.parentNode;
			e === n && t > Array.prototype.indexOf.call(n.children, u) && a--;
		}
		if (i = El(d), O(i)) a = Qd(i, s ? "next" : "previous");
		else {
			let c = El(e);
			if (c === null) return null;
			if (N(c)) {
				let o = r.getElementByKey(c.getKey());
				o === null && C(214);
				let l = Vu(c, o, r);
				[c, a] = l.resolveChildIndex(c, o, e, t), N(c) || C(215), s && a >= c.getChildrenSize() && (a = Math.max(0, c.getChildrenSize() - 1));
				let u = c.getChildAtIndex(a);
				if (N(u) && function(e, t, n) {
					let r = e.getParent();
					return n === null || r === null || !r.canBeEmpty() || r !== n.getNode();
				}(u, 0, n)) {
					let e = s ? u.getLastDescendant() : u.getFirstDescendant();
					e === null ? c = u : (u = e, c = N(u) ? u : u.getParentOrThrow()), a = 0;
				}
				O(u) ? (i = u, c = null, a = Qd(u, s ? "next" : "previous")) : u !== c && s && !f && (N(c) || C(216), a = Math.min(c.getChildrenSize(), a + 1));
			} else {
				let n = _d(c), i = n === null ? c : n, o = i.getIndexWithinParent(), s = r.getElementByKey(c.getKey()), l = "after";
				if (s !== null && El(e) === c) {
					let n = Vu(c, s, r);
					n.element === s ? t === 0 && P(c) && (l = "before") : l = n.resolveLeafPosition(s, e, t);
				}
				a = l === "before" ? o : o + 1, c = i.getParentOrThrow();
			}
			if (N(c)) return [bo(c.__key, a, "element"), o];
		}
	} else i = El(e);
	return O(i) ? [bo(i.__key, Qd(i, a, "clamp"), "text"), o] : null;
}
function Uo(e, t, n) {
	let r = e.offset, i = e.getNode();
	if (r === 0) {
		let r = i.getPreviousSibling(), a = i.getParent();
		if (t) {
			if ((n || !t) && r === null && N(a) && a.isInline()) {
				let t = a.getPreviousSibling();
				O(t) && e.set(t.__key, t.getTextContent().length, "text");
			}
		} else N(r) && !n && r.isInline() ? e.set(r.__key, r.getChildrenSize(), "element") : O(r) && !i.isUnmergeable() && e.set(r.__key, r.getTextContent().length, "text");
	} else if (r === i.getTextContent().length) {
		let r = i.getNextSibling(), a = i.getParent();
		if (t && N(r) && r.isInline()) e.set(r.__key, 0, "element");
		else if ((n || t) && r === null && N(a) && a.isInline() && !a.canInsertTextAfter() && a.getTextContentSize() > 1) {
			let t = a.getNextSibling();
			O(t) && e.set(t.__key, 0, "text");
		}
	}
}
function Wo(e) {
	let t = L(e.key);
	return t === null ? null : yd(t);
}
function Go(e, t, n) {
	let r = Wo(e), i = Wo(t);
	if (r === i || r !== null && i !== null && r.is(i)) return !1;
	let a = n(r, i);
	if (r !== null) return N(r) ? t.set(r.getKey(), a ? r.getChildrenSize() : 0, "element") : t.set(r.getKey(), a ? r.getTextContentSize() : 0, "text"), !0;
	let o = _d(i);
	if (o === null) return !1;
	let s = o.getParent();
	if (s === null) return !1;
	let c = o.getIndexWithinParent();
	return t.set(s.getKey(), a ? c + 1 : c, "element"), !0;
}
function Ko(e) {
	let t = Go(e.anchor, e.focus, (t, n) => function(e, t, n, r) {
		if (n !== null && r !== null) {
			let e = _d(n), t = _d(r);
			if (e !== null && e.is(t)) {
				for (let t of xd(e).values()) {
					if (t === n.getKey()) return !0;
					if (t === r.getKey()) return !1;
				}
				return !0;
			}
			return e === null || t === null || e.isBefore(t);
		}
		if (n !== null) {
			let e = _d(n), r = L(t.key);
			return e === null || r === null || !(!e.is(r) && !e.isParentOf(r)) || e.isBefore(r);
		}
		let i = _d(r), a = L(e.key);
		return i !== null && a !== null && !i.is(a) && !i.isParentOf(a) && a.isBefore(i);
	}(e.anchor, e.focus, t, n));
	return t && (e.dirty = !0), t;
}
function qo(e, t, n, r, i, a) {
	if (e === null || n === null || !$c(i, e, n)) return null;
	let o = Ho(e, t, k(a) ? a.anchor : null, i);
	if (o === null) return null;
	let s = Ho(n, r, k(a) ? a.focus : null, i);
	if (s === null) return null;
	let [c, l] = o, [u, d] = s;
	if (c.type === "element" && u.type === "element") {
		let t = El(e), r = El(n);
		if (P(t) && P(r)) return null;
	}
	let f = i._slotsUsed && Go(c, u, () => (e.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
	return function(e, t) {
		if (e.type === "text" && t.type === "text") {
			let n = e.isBefore(t), r = e.is(t);
			Uo(e, n, r), Uo(t, !n, r), r && t.set(e.key, e.offset, e.type);
		}
	}(c, u), [
		c,
		u,
		l || d || f
	];
}
function Jo(e) {
	return N(e) && !e.isInline();
}
function Yo(e, t, n, r, i, a) {
	let o = As(), s = new Oo(bo(e, t, i), bo(n, r, a), 0, "");
	return s.dirty = !0, o._selection = s, s;
}
function Xo() {
	return new Oo(bo("root", 0, "element"), bo("root", 0, "element"), 0, "");
}
function Zo() {
	return new To(/* @__PURE__ */ new Set());
}
function Qo(e, t) {
	return $o(null, e, t, null);
}
function $o(e, t, n, r) {
	let i = n._window;
	if (i === null) return null;
	let a = r || i.event, o = a ? a.type : void 0, s = o === "selectionchange", c = !gn && (s || o === "beforeinput" || o === "compositionstart" || o === "compositionend" || o === "click" && a && a.detail === 3 || o === "drop" || o === void 0), l, u, d, f;
	if (k(e) && !c) return e.clone();
	{
		if (t === null) return null;
		let r = xu(t, n._rootElement);
		if (l = r.anchorNode, u = r.focusNode, d = r.anchorOffset, f = r.focusOffset, (s || o === void 0) && k(e) && !$c(n, l, u)) return e.clone();
	}
	let p = qo(l, d, u, f, n, e);
	if (p === null) return null;
	let [m, h, g] = p, _ = 0, v = "";
	if (k(e)) {
		let t = e.anchor;
		if (m.key === t.key) _ = e.format, v = e.style;
		else {
			let e = m.getNode();
			O(e) ? (_ = e.getFormat(), v = e.getStyle()) : N(e) && (_ = e.getTextFormat(), v = e.getTextStyle());
		}
	}
	let y = new Oo(m, h, _, v);
	return g && (y.dirty = !0), y;
}
function j() {
	return As()._selection;
}
function es() {
	return M()._editorState._selection;
}
function ts(e, t) {
	let n = t.__key;
	return e.anchor.key === n || e.focus.key === n;
}
function ns(e, t, n, r = 1) {
	if (!ts(e, t)) return;
	let i = e.anchor, a = e.focus, o = t.__key;
	if (e.isCollapsed()) {
		let t = i.offset;
		if (n <= t && r > 0 || n < t && r < 0) {
			let n = Math.max(0, t + r);
			i.set(o, n, "element"), a.set(o, n, "element"), rs(e);
		}
	} else {
		let s = e.isBackward(), c = s ? a : i, l = c.getNode(), u = s ? i : a, d = u.getNode();
		if (t.is(l)) {
			let e = c.offset;
			(n <= e && r > 0 || n < e && r < 0) && c.set(o, Math.max(0, e + r), "element");
		}
		if (t.is(d)) {
			let e = u.offset;
			(n <= e && r > 0 || n < e && r < 0) && u.set(o, Math.max(0, e + r), "element");
		}
	}
	rs(e);
}
function rs(e) {
	let t = e.anchor, n = t.offset, r = e.focus, i = r.offset, a = t.getNode(), o = r.getNode();
	if (e.isCollapsed()) {
		if (!N(a)) return;
		let e = a.getChildrenSize(), i = n >= e, o = i ? a.getChildAtIndex(e - 1) : a.getChildAtIndex(n);
		if (O(o)) {
			let e = 0;
			i && (e = o.getTextContentSize()), t.set(o.__key, e, "text"), r.set(o.__key, e, "text");
		}
	} else {
		if (N(a)) {
			let e = a.getChildrenSize(), r = n >= e, i = r ? a.getChildAtIndex(e - 1) : a.getChildAtIndex(n);
			if (O(i)) {
				let e = 0;
				r && (e = i.getTextContentSize()), t.set(i.__key, e, "text");
			}
		}
		if (N(o)) {
			let e = o.getChildrenSize(), t = i >= e, n = t ? o.getChildAtIndex(e - 1) : o.getChildAtIndex(i);
			if (O(n)) {
				let e = 0;
				t && (e = n.getTextContentSize()), r.set(n.__key, e, "text");
			}
		}
	}
}
function is(e, t, n, r, i) {
	let a = null, o = 0, s = null;
	r === null ? i !== null && (a = i.__key, O(i) ? s = "text" : N(i) && (s = "element")) : (a = r.__key, O(r) ? (o = r.getTextContentSize(), s = "text") : N(r) && (o = r.getChildrenSize(), s = "element")), a !== null && s !== null ? e.set(a, o, s) : (o = t.getIndexWithinParent(), o === -1 && (o = n.getChildrenSize()), e.set(n.__key, o, "element"));
}
function as(e, t, n, r, i) {
	e.type === "text" ? e.set(n, e.offset + (t ? 0 : i), "text") : e.offset > r.getIndexWithinParent() && e.set(e.key, e.offset - 1, "element");
}
function os(e, t, n, r, i) {
	try {
		e.setBaseAndExtent(t, n, r, i);
	} catch {}
}
function ss(e, t, n) {
	let r = Jl(e, t.getKey());
	if (N(t)) {
		let i = Vu(t, r, e);
		return [i.element, n + i.getFirstChildOffset()];
	}
	return [r, n];
}
function cs(e, t, n, r, i, a) {
	let o = a.getRootNode(), s = sl(o) || mu(o) ? Du(o) : null;
	if (i.has("collaboration") && s !== a || s !== null && Zc(s, s)) return;
	let c = xu(r, a), l;
	if (!k(t)) return void (e !== null && $c(n, c.anchorNode, c.focusNode) && r.removeAllRanges());
	let u = t.anchor, d = t.focus, f = u.getNode(), p = d.getNode(), [m, h] = ss(n, f, u.offset), [g, _] = ss(n, p, d.offset), v = t.format, y = t.style, ee = t.isCollapsed(), te = m, b = g, x = !1;
	if (u.type === "text" ? (te = O(f) ? Gu(f, m, n) : null, x = f.getFormat() !== v || f.getStyle() !== y) : k(e) && e.anchor.type === "text" && (x = !0), d.type === "text" && (b = O(p) ? Gu(p, g, n) : null), te !== null && b !== null) {
		if (ee && (e === null || x || k(e) && (e.format !== v || e.style !== y)) && function(e, t, n, r, i, a) {
			e._inputState.collapsedSelectionFormat = {
				format: t,
				key: i,
				offset: r,
				style: n,
				timeStamp: a
			};
		}(n, v, y, h, u.key, performance.now()), (r.type !== "Range" || !ee) && c.anchorOffset === h && c.focusOffset === _ && c.anchorNode === te && c.focusNode === b) {
			if (s === null || !a.contains(s)) {
				let e = s === null ? null : tl(s);
				e !== null && e !== n || i.has("skip-selection-focus") || a.focus({ preventScroll: !0 });
			}
			if (u.type !== "element") return;
		}
		if (os(r, te, h, b, _), xt && t.isCollapsed() && a !== null && !i.has("skip-selection-focus")) {
			let e = Eu(a);
			if (e === null || !a.contains(e)) {
				let e = Du(a.ownerDocument), t = e === null ? null : tl(e);
				t !== null && t !== n || a.focus({ preventScroll: !0 });
			}
		}
		if (!i.has("skip-scroll-into-view") && t.isCollapsed() && a !== null && a === Eu(a)) {
			let e = k(t) && t.anchor.type === "element" ? te.childNodes[h] || null : (l === void 0 && (l = bu(r, a)), l);
			if (e !== null) {
				let t;
				if (ol(e)) {
					let n = e.ownerDocument.createRange();
					n.selectNode(e), t = n.getBoundingClientRect();
				} else t = e.getBoundingClientRect();
				(function(e, t, n) {
					let r = Xl(n), i = tu(r);
					if (r === null || i === null) return;
					let a = n.getBoundingClientRect();
					if (t.bottom < a.top) return;
					let { top: o, bottom: s } = t, c = 0, l = 0, u = n;
					for (; u !== null;) {
						let t = u === r.body;
						if (t) {
							let t = i.visualViewport;
							if (t) {
								let e = t.offsetTop;
								c = e, l = e + t.height;
							} else c = 0, l = nu(e).innerHeight;
							let n = i.getComputedStyle(r.documentElement), a = parseFloat(n.scrollPaddingTop), o = parseFloat(n.scrollPaddingBottom);
							isFinite(a) && (c += a), isFinite(o) && (l -= o);
						} else {
							let e = u === n ? a : u.getBoundingClientRect();
							c = e.top, l = e.bottom;
						}
						let d = 0;
						if (o < c ? d = -(c - o) : s > l && (d = s - l), d !== 0) {
							if (t) i.scrollBy(0, d);
							else {
								let e = u.scrollTop;
								u.scrollTop += d;
								let t = u.scrollTop - e;
								o -= t, s -= t;
							}
						}
						if (t) break;
						u = Yl(u);
					}
				})(n, t, a);
			}
		}
		(function(e, t, n, r, i) {
			let a = e._inputState;
			a.isSelectionChangeFromDOMUpdate = !0, a.selectionChangeFromDOMUpdatePoints = t !== void 0 && n !== void 0 && r !== void 0 && i !== void 0 ? {
				anchorNode: t,
				anchorOffset: n,
				focusNode: r,
				focusOffset: i
			} : null;
		})(n, te, h, b, _);
	}
}
function ls(e) {
	let t = j() || es();
	t === null && (t = Cl().selectEnd()), t.insertNodes(e);
}
function us(e, t) {
	for (let n of e.split(/(\r?\n|\t)/)) n === "\n" || n === "\r\n" ? t.linebreak() : n === "	" ? t.tab() : n !== "" && t.text(n);
}
function ds(e) {
	let t = [];
	return us(e, {
		linebreak: () => t.push(lc()),
		tab: () => t.push(_o()),
		text: (e) => t.push(mo(e))
	}), t;
}
function fs() {
	let e = j();
	return e === null ? "" : e.getTextContent();
}
function ps(e) {
	let t = [];
	for (let n of e) F(n) || (!N(n) && !P(n) || n.isInline() ? t.push(n) : N(n) && t.push(...ps(n.getChildren())));
	return t;
}
function ms(e, t = !1) {
	let n = e;
	e.isCollapsed() || n.removeText();
	let r = j();
	k(r) && (n = r), k(n) || C(161);
	let i = n.anchor, a = i.getNode(), o = i.offset;
	for (; !zu(a) && gd(a) === null;) {
		let e = a;
		if ([a, o] = hs(a, o, t), e.is(a)) break;
	}
	return [a, o];
}
function hs(e, t, n = !1) {
	let r = e.getParent();
	if (!r) {
		let e = I();
		return Cl().append(e), e.select(), [Cl(), 0];
	}
	if (O(e)) {
		let n = e.splitText(t);
		if (n.length === 0) return [r, e.getIndexWithinParent()];
		let i = t === 0 ? 0 : 1;
		return [r, n[0].getIndexWithinParent() + i];
	}
	if (!N(e) || t === 0) return [r, e.getIndexWithinParent()];
	let i = e.getChildAtIndex(t);
	if (i) {
		let r = new Oo(bo(e.__key, t, "element"), bo(e.__key, t, "element"), 0, ""), a = e.insertNewAfter(r);
		if (a) a.append(i, ...i.getNextSiblings());
		else if (n) return [e, t];
	}
	return [r, e.getIndexWithinParent() + 1];
}
function gs(e) {
	return F(e) || ru(e) || O(e) || e.isParentRequired();
}
function _s(e) {
	let t = I(), n = null;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (gs(i)) {
			if (n === null) {
				n = i.createParentElementNode(), t.append(n);
				let a = e[r + 1];
				if (F(i) && (a === void 0 || !gs(a))) continue;
			}
			n.append(i);
		} else t.append(i), n = null;
	}
	return t;
}
function vs(e, t, n, r, i = "decorators-and-blocks") {
	if (t === "move" && r === "character" && !e.isCollapsed()) {
		let [t, r] = n === e.isBackward() ? [e.focus, e.anchor] : [e.anchor, e.focus];
		return r.set(t.key, t.offset, t.type), !0;
	}
	let a = pc(e.focus, n ? "previous" : "next"), o = r === "lineboundary", s = t === "move", c = a, l = i === "decorators-and-blocks", u = !1;
	if (!Cc(c)) {
		for (let e of c) {
			l = !1;
			let { origin: t } = e;
			if (P(t)) {
				if (t.isIsolated()) {
					u = !0;
					break;
				}
				if (c = e, o && t.isInline()) continue;
			}
			break;
		}
		if (u) return !0;
		if (l) for (let e of cf(a).iterNodeCarets(t === "extend" ? "shadowRoot" : "root")) {
			if (qd(e)) e.origin.isInline() || (c = e);
			else {
				if (N(e.origin)) continue;
				P(e.origin) && !e.origin.isInline() && (c = e);
			}
			break;
		}
	}
	if (c === a) return !1;
	if (s && !o && P(c.origin) && c.origin.isKeyboardSelectable()) {
		let e = Zo();
		return e.add(c.origin.getKey()), R(e), !0;
	}
	return c = Sc(c), s && mc(e.anchor, c), mc(e.focus, c), l || !o;
}
var ys = null, bs = null, xs = !1, Ss = !1, Cs = !1, ws = /* @__PURE__ */ new Set(), Ts = 0, Es = {
	characterData: !0,
	childList: !0,
	subtree: !0
};
function Ds() {
	return xs || ys !== null && ys._readOnly;
}
function Os() {
	xs && C(13);
}
function ks() {
	Ts > 99 && C(14);
}
function As() {
	return ys === null && C(195, Ns()), ys;
}
function js(e) {
	As() !== null && bs === null && (bs = e), bs !== e && _t(378);
}
function M() {
	return bs === null && C(337, Ns()), bs;
}
function Ms() {
	M()._dirtyType = 2;
}
function Ns() {
	let e = 0, t = /* @__PURE__ */ new Set(), n = Hc.version;
	if (typeof window < "u") for (let r of _u(document)) {
		let i = nl(r);
		if (el(i)) e++;
		else if (i) {
			let e = String(i.constructor.version || "<0.17.1");
			e === n && (e += " (separately built, likely a bundler configuration issue)"), t.add(e);
		}
	}
	let r = ` Detected on the page: ${e} compatible editor(s) with version ${n}`;
	return t.size && (r += ` and incompatible editors with versions ${Array.from(t).join(", ")}`), r;
}
function Ps() {
	return bs;
}
function Fs(e, t, n) {
	let r = t.__type, i = Jc(e, r), a = n.get(r);
	a === void 0 && (a = Array.from(i.transforms), n.set(r, a));
	let o = a.length;
	for (let e = 0; e < o && (a[e](t), t.isAttached()); e++);
}
function Is(e, t) {
	return e !== void 0 && e.__key !== t && e.isAttached();
}
function Ls(e, t) {
	if (!t) return;
	let n = e._updateTags, r = t;
	Array.isArray(t) || (r = [t]);
	for (let e of r) n.add(e);
}
function Rs(e) {
	return zs(e, M()._nodes);
}
function zs(e, t) {
	let n = e.type, r = t.get(n);
	r === void 0 && C(17, n);
	let i = r.klass;
	e.type !== i.getType() && C(18, i.name);
	let a = i.importJSON(e), o = e.children;
	if (N(a) && Array.isArray(o)) for (let e = 0; e < o.length; e++) {
		let n = zs(o[e], t);
		a.append(n);
	}
	let s = e.$slots;
	if (s) {
		md(a) || C(379, i.name);
		for (let e in s) Nd(a, e, zs(s[e], t));
	}
	return a;
}
function Bs(e, t, n) {
	let r = ys, i = xs, a = bs;
	ys = t, xs = !0, bs = e;
	try {
		return n();
	} finally {
		ys = r, xs = i, bs = a;
	}
}
function Vs(e, t) {
	let n = Cs;
	Cs = !0;
	try {
		(function(e, t) {
			let n = e._pendingEditorState, r = e._rootElement, i = e._headless || r === null;
			if (n === null) return void (!e._updating && e._deferred.length > 0 && Ws(e, e._deferred));
			let a = e._editorState, o = a._selection, s = n._selection, c = e._dirtyType !== 0, l = ys, u = xs, d = bs, f = e._updating, p = e._observer, m = null;
			if (e._pendingEditorState = null, e._editorState = n, !i && c && p !== null) {
				bs = e, ys = n, xs = !1, e._updating = !0;
				try {
					let t = e._dirtyType, r = e._dirtyElements, i = e._dirtyLeaves;
					p.disconnect(), m = Ur(a, n, e, t, r, i);
				} catch (t) {
					if (t instanceof Error && e._onError(t), Ss) throw t;
					Ic(e, null, r, n), Tn(e), e._dirtyType = 2, Ss = !0, Vs(e, a), Ss = !1;
					return;
				} finally {
					p.observe(r, Es), e._updating = f, ys = l, xs = u, bs = d;
				}
			}
			n._readOnly ||= !0;
			let h = e._dirtyLeaves, g = e._dirtyElements, _ = e._normalizedNodes, v = e._updateTags;
			c && (e._dirtyType = 0, e._cloneNotNeeded.clear(), e._dirtyLeaves = /* @__PURE__ */ new Set(), e._dirtyElements = /* @__PURE__ */ new Map(), e._normalizedNodes = /* @__PURE__ */ new Set()), e._updateTags = /* @__PURE__ */ new Set(), function(e, t) {
				let n = e._decorators, r = e._pendingDecorators || n, i = t._nodeMap, a;
				for (a in r) i.has(a) || (r === n && (r = xl(e)), delete r[a]);
			}(e, n);
			let y = i ? null : fu(nu(e));
			if (e._editable && y !== null && (c || s === null || s.dirty || !s.is(o)) && r !== null && !v.has("skip-dom-selection")) {
				bs = e, ys = n;
				try {
					if (p !== null && p.disconnect(), c || s === null || s.dirty) {
						let t = e._blockCursorElement;
						t !== null && du(t, e, r), cs(o, s, e, y, v, r);
					}
					(function(e, t, n) {
						let r = e._blockCursorElement;
						if (k(n) && n.isCollapsed() && n.anchor.type === "element" && t.contains(Eu(t))) {
							let i = n.anchor, a = i.getNode(), o = i.offset, s = !1, c = null;
							if (o === a.getChildrenSize()) uu(a.getChildAtIndex(o - 1)) && (s = !0);
							else {
								let t = a.getChildAtIndex(o);
								t !== null && uu(t) && (s = !0, c = e.getElementByKey(t.__key));
							}
							if (s) {
								let n = Vu(a, e.getElementByKey(a.__key), e).element;
								r === null && (e._blockCursorElement = r = function(e) {
									let t = e.theme, n = V().createElement("div");
									n.contentEditable = "false", n.setAttribute("data-lexical-cursor", "true");
									let r = t.blockCursor;
									return r !== void 0 && (typeof r == "string" && (r = t.blockCursor = Sf(r)), r !== void 0 && n.classList.add(...r)), n;
								}(e._config)), t.style.caretColor = "transparent", c === null ? n.appendChild(r) : n.insertBefore(r, c);
								return;
							}
						}
						r !== null && du(r, e, t);
					})(e, r, s);
				} finally {
					p !== null && p.observe(r, Es), bs = d, ys = l;
				}
			}
			m !== null && function(e, t, n, r, i) {
				let a = Array.from(e._listeners.mutation), o = a.length;
				for (let e = 0; e < o; e++) {
					let [o, s] = a[e];
					for (let e of s) {
						let a = t.get(e);
						a !== void 0 && o(a, {
							dirtyLeaves: r,
							prevEditorState: i,
							updateTags: n
						});
					}
				}
			}(e, m, v, h, a), k(s) || s === null || o !== null && o.is(s) || e.dispatchCommand(Gr);
			let ee = e._pendingDecorators;
			ee !== null && (e._decorators = ee, e._pendingDecorators = null, Hs("decorator", e, !0, ee)), function(e, t, n) {
				let r = Sl(t), i = Sl(n);
				r !== i && Hs("textcontent", e, !0, i);
			}(e, t || a, n), Hs("update", e, !0, {
				dirtyElements: g,
				dirtyLeaves: h,
				editorState: n,
				mutatedNodes: m,
				normalizedNodes: _,
				prevEditorState: t || a,
				tags: v
			}), f || Ws(e, e._deferred), (function(e) {
				let t = e._updates;
				if (t.length === 0) return void (e._cascadeCount = 0);
				if (function(e) {
					ws.has(e) || (ws.add(e), setTimeout(() => {
						ws.delete(e), e._cascadeCount = 0;
					}, 0));
				}(e), e._cascadeCount++ > 99) return e._updates = [], e._cascadeCount = 0, void e._onWarn(/* @__PURE__ */ Error(`One or more update listeners are endlessly enqueueing more updates. May have encountered infinite recursion caused by update listeners that trigger additional updates without a stop condition. Editor namespace: ${e._config.namespace}`));
				let n = t.shift();
				if (n) {
					let [t, r] = n;
					qs(e, t, r);
				}
			})(e);
		})(e, t);
	} finally {
		Cs = n;
	}
}
function Hs(e, t, n, ...r) {
	let i = t._updating;
	t._updating = n;
	try {
		let n = t._listeners[e], i = Array.from(n);
		for (let [e, t] of i) {
			t && t();
			let i = e(...r), a = typeof i == "function" ? i : void 0;
			n.has(e) ? n.set(e, a) : a && a();
		}
	} finally {
		t._updating = i;
	}
}
function Us(e, t, n, r) {
	let i = Ol(e), a;
	if (!Cs) for (let e = 0; e < i.length; e++) i[e]._updating || (i[e]._cascadeCount = 0);
	for (let e = 4; e >= 0; e--) for (let o = 0; o < i.length; o++) {
		let s = i[o];
		if (o > 0 && s._updating) {
			a = s;
			break;
		}
		let c = s._commands.get(t);
		if (c !== void 0) {
			let t = c[e];
			if (t.size > 0) {
				let e = !1;
				if (Js(s, () => {
					for (let i of t) if (i(n, r)) return void (e = !0);
				}), e) return e;
			}
		}
	}
	return a && a.update(() => {
		Us(a, t, n, r);
	}), !1;
}
function Ws(e, t) {
	if (e._deferred = [], t.length !== 0) {
		let n = e._updating;
		e._updating = !0;
		try {
			for (let e = 0; e < t.length; e++) t[e]();
		} finally {
			e._updating = n;
		}
	}
}
function Gs(e, t) {
	let n = e._updates, r = t || !1;
	for (; n.length !== 0;) {
		let t = n.shift();
		if (t) {
			let [n, i] = t, a = e._pendingEditorState, o;
			i !== void 0 && (o = i.onUpdate, i.skipTransforms && (r = !0), i.discrete && (a === null && C(191), a._flushSync = !0), o && e._deferred.push(o), Ls(e, i.tag)), a == null ? qs(e, n, i) : n();
		}
	}
	return r;
}
function Ks() {
	let e = As();
	Os(), e._flushSync = !0;
}
function qs(e, t, n) {
	let r = e._updateTags, i, a = !1, o = !1;
	n !== void 0 && (i = n.onUpdate, Ls(e, n.tag), a = n.skipTransforms || !1, o = n.discrete || !1), i && e._deferred.push(i);
	let s = e._editorState, c = e._pendingEditorState, l = !1;
	(c === null || c._readOnly) && (c = e._pendingEditorState = tc(c || s), l = !0), c._flushSync = o;
	let u = ys, d = xs, f = bs, p = e._updating;
	ys = c, xs = !1, e._updating = !0, bs = e;
	let m = e._headless || e.getRootElement() === null;
	Wc(null);
	try {
		l && (m ? s._selection !== null && (c._selection = s._selection.clone()) : c._selection = function(e, t) {
			let n = e.getEditorState()._selection, r = fu(nu(e));
			return k(n) || n == null ? $o(n, r, e, t) : n.clone();
		}(e, n && n.event || null));
		let r = e._compositionKey;
		t(), a = Gs(e, a), function(e, t) {
			let n = t.getEditorState()._selection, r = e._selection;
			if (k(r)) {
				let e = r.anchor, t = r.focus, i;
				if (e.type === "text" && (i = e.getNode(), i.selectionTransform(n, r)), t.type === "text") {
					let e = t.getNode();
					i !== e && e.selectionTransform(n, r);
				}
			}
		}(c, e), e._dirtyType !== 0 && (a ? function(e, t) {
			let n = t._dirtyLeaves, r = e._nodeMap;
			for (let e of n) {
				let t = r.get(e);
				O(t) && t.isAttached() && t.isSimpleText() && !t.isUnmergeable() && Gn(t);
			}
		}(c, e) : function(e, t) {
			let n = t._dirtyLeaves, r = t._dirtyElements, i = e._nodeMap, a = gl(), o = /* @__PURE__ */ new Map(), s = n, c = s.size, l = r, u = l.size;
			for (; c > 0 || u > 0;) {
				if (c > 0) {
					t._dirtyLeaves = /* @__PURE__ */ new Set();
					for (let e of s) {
						let r = i.get(e);
						O(r) && r.isAttached() && r.isSimpleText() && !r.isUnmergeable() && Gn(r), r !== void 0 && Is(r, a) && Fs(t, r, o), n.add(e);
					}
					if (s = t._dirtyLeaves, c = s.size, c > 0) {
						Ts++;
						continue;
					}
				}
				t._dirtyLeaves = /* @__PURE__ */ new Set(), t._dirtyElements = /* @__PURE__ */ new Map(), l.delete("root") && l.set("root", !0);
				for (let e of l) {
					let n = e[0], s = e[1];
					if (r.set(n, s), !s) continue;
					let c = i.get(n);
					c !== void 0 && Is(c, a) && Fs(t, c, o);
				}
				s = t._dirtyLeaves, c = s.size, l = t._dirtyElements, u = l.size, Ts++;
			}
			t._dirtyLeaves = n, t._dirtyElements = r;
		}(c, e), Gs(e), function(e, t, n, r) {
			let i = e._nodeMap, a = t._nodeMap, o = [];
			for (let [e] of r) {
				let t = a.get(e);
				t !== void 0 && (t.isAttached() || (N(t) && hn(t, e, i, a, o, r), i.has(e) || r.delete(e), o.push(e)));
			}
			for (let e of n) {
				let t = a.get(e);
				t === void 0 || t.isAttached() || (md(t) && t.__slots !== null && hn(t, e, i, a, o, n), i.has(e) || n.delete(e), o.push(e));
			}
			for (let e of o) a.delete(e);
			let s = M(), c = s._compositionKey;
			c === null || a.has(c) || (s._compositionKey = null);
		}(s, c, e._dirtyLeaves, e._dirtyElements)), r !== e._compositionKey && (c._flushSync = !0);
		let i = c._selection;
		if (k(i)) {
			e._slotsUsed && Ko(i);
			let t = c._nodeMap, n = i.anchor.key, r = i.focus.key;
			t.get(n) !== void 0 && t.get(r) !== void 0 || C(19);
		} else A(i) && i._nodes.size === 0 && (c._selection = null);
	} catch (t) {
		t instanceof Error && e._onError(t), e._pendingEditorState = s, e._dirtyType = 2, e._cloneNotNeeded.clear(), e._dirtyLeaves = /* @__PURE__ */ new Set(), e._dirtyElements.clear(), Vs(e);
		return;
	} finally {
		ys = u, xs = d, bs = f, e._updating = p, Ts = 0;
	}
	e._dirtyType !== 0 || e._deferred.length > 0 || function(e, t) {
		let n = t.getEditorState()._selection, r = e._selection;
		if (r !== null) {
			if (r.dirty || !r.is(n)) return !0;
		} else if (n !== null) return !0;
		return !1;
	}(c, e) ? c._flushSync ? (c._flushSync = !1, Vs(e)) : l && Xc(() => {
		Vs(e);
	}) : (c._flushSync = !1, l && (r.clear(), e._deferred = [], e._pendingEditorState = null));
}
function Js(e, t, n) {
	bs === e && n === void 0 ? Ds() ? qs(e, t, n) : t() : qs(e, t, n);
}
function Ys(e) {
	if (B(e)) {
		let t = null;
		for (let n of e.getChildren()) t = n.isInline() ? (t || n.replace(n.createParentElementNode())).append(n) : null;
	}
}
var Xs = class extends Na {
	__first;
	__last;
	__size;
	__format;
	__style;
	__indent;
	__dir;
	__textFormat;
	__textStyle;
	__slotHost;
	__slots;
	$config() {
		return this.config(Symbol.for("ElementNode"), {
			$transform: Ys,
			extends: Na
		});
	}
	constructor(e) {
		super(e), this.__first = null, this.__last = null, this.__size = 0, this.__format = 0, this.__style = "", this.__indent = 0, this.__dir = null, this.__textFormat = 0, this.__textStyle = "", this.__slotHost = null, this.__slots = null;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__key === e.__key && (this.__first = e.__first, this.__last = e.__last, this.__size = e.__size, this.__slotHost = e.__slotHost, this.__slotHost !== null && this.__parent !== null && C(384, this.__key, String(this.__slotHost), String(this.__parent)), this.__slots = e.__slots), this.__indent = e.__indent, this.__format = e.__format, this.__style = e.__style, this.__dir = e.__dir, this.__textFormat = e.__textFormat, this.__textStyle = e.__textStyle;
	}
	getFormat() {
		return this.getLatest().__format;
	}
	getFormatType() {
		return Jt[this.getFormat()] || "";
	}
	getStyle() {
		return this.getLatest().__style;
	}
	getIndent() {
		return this.getLatest().__indent;
	}
	getChildren() {
		let e = [], t = this.getFirstChild();
		for (; t !== null;) e.push(t), t = t.getNextSibling();
		return e;
	}
	getChildrenKeys() {
		let e = [], t = this.getFirstChild();
		for (; t !== null;) e.push(t.__key), t = t.getNextSibling();
		return e;
	}
	getChildrenSize() {
		return this.getLatest().__size;
	}
	isEmpty() {
		return this.getChildrenSize() === 0 && Sd(this).length === 0;
	}
	isDirty() {
		let e = M()._dirtyElements;
		return e !== null && e.has(this.__key);
	}
	isLastChild() {
		let e = this.getLatest(), t = this.getParentOrThrow().getLastChild();
		return t !== null && t.is(e);
	}
	getAllTextNodes() {
		let e = [];
		for (let t of Sd(this)) {
			let n = Cd(this, t);
			if (N(n)) for (let t of n.getAllTextNodes()) e.push(t);
		}
		let t = this.getFirstChild();
		for (; t !== null;) {
			if (O(t) && e.push(t), N(t)) for (let n of t.getAllTextNodes()) e.push(n);
			t = t.getNextSibling();
		}
		return e;
	}
	getFirstDescendant() {
		let e = this.getFirstChild();
		for (; N(e);) {
			let t = e.getFirstChild();
			if (t === null) break;
			e = t;
		}
		return e;
	}
	getLastDescendant() {
		let e = this.getLastChild();
		for (; N(e);) {
			let t = e.getLastChild();
			if (t === null) break;
			e = t;
		}
		return e;
	}
	getDescendantByIndex(e) {
		let t = this.getChildren(), n = t.length;
		if (e >= n) {
			let e = t[n - 1];
			return N(e) && e.getLastDescendant() || e || null;
		}
		let r = t[e];
		return N(r) && r.getFirstDescendant() || r || null;
	}
	getFirstChild() {
		let e = this.getLatest().__first;
		return e === null ? null : L(e);
	}
	getFirstChildOrThrow() {
		let e = this.getFirstChild();
		return e === null && C(45, this.__key), e;
	}
	getLastChild() {
		let e = this.getLatest().__last;
		return e === null ? null : L(e);
	}
	getLastChildOrThrow() {
		let e = this.getLastChild();
		return e === null && C(96, this.__key), e;
	}
	getChildAtIndex(e) {
		let t = this.getChildrenSize(), n, r;
		if (e < t / 2) {
			for (n = this.getFirstChild(), r = 0; n !== null && r <= e;) {
				if (r === e) return n;
				n = n.getNextSibling(), r++;
			}
			return null;
		}
		for (n = this.getLastChild(), r = t - 1; n !== null && r >= e;) {
			if (r === e) return n;
			n = n.getPreviousSibling(), r--;
		}
		return null;
	}
	getTextContent() {
		let e = Ad(this), t = this.getChildren(), n = t.length;
		for (let r = 0; r < n; r++) {
			let i = t[r];
			e += i.getTextContent(), N(i) && r !== n - 1 && !i.isInline() && (e += Bt);
		}
		return e;
	}
	getTextContentSize() {
		let e = function(e) {
			let t = 0;
			for (let n of Sd(e)) {
				let r = Cd(e, n);
				r !== null && (t += r.getTextContentSize());
			}
			return t;
		}(this), t = this.getChildren(), n = t.length;
		for (let r = 0; r < n; r++) {
			let i = t[r];
			e += i.getTextContentSize(), N(i) && r !== n - 1 && !i.isInline() && (e += 2);
		}
		return e;
	}
	getDirection() {
		return this.getLatest().__dir;
	}
	getTextFormat() {
		return this.getLatest().__textFormat;
	}
	hasFormat(e) {
		if (e !== "") {
			let t = qt[e];
			return (this.getFormat() & t) !== 0;
		}
		return !1;
	}
	hasTextFormat(e) {
		let t = w[e];
		return (this.getTextFormat() & t) !== 0;
	}
	getFormatFlags(e, t) {
		return ll(this.getLatest().__textFormat, e, t);
	}
	getTextStyle() {
		return this.getLatest().__textStyle;
	}
	select(e, t) {
		Os();
		let n = j(), r = e, i = t, a = this.getChildrenSize();
		if (!this.canBeEmpty()) {
			if (e === 0 && t === 0) {
				let e = this.getFirstChild();
				if (O(e) || N(e)) return e.select(0, 0);
			} else if (!(e !== void 0 && e !== a || t !== void 0 && t !== a)) {
				let e = this.getLastChild();
				if (O(e) || N(e)) return e.select();
			}
		}
		r === void 0 && (r = a), i === void 0 && (i = a);
		let o = this.__key;
		return k(n) ? (n.anchor.set(o, r, "element"), n.focus.set(o, i, "element"), n.dirty = !0, n) : Yo(o, r, o, i, "element", "element");
	}
	selectStart() {
		let e = this.getFirstDescendant();
		return e ? e.selectStart() : this.select();
	}
	selectEnd() {
		let e = this.getLastDescendant();
		return e ? e.selectEnd() : this.select();
	}
	clear() {
		let e = this.getWritable();
		return this.getChildren().forEach((e) => e.remove()), e;
	}
	append(...e) {
		return this.splice(this.getChildrenSize(), 0, e);
	}
	setDirection(e) {
		let t = this.getWritable();
		return t.__dir = e, t;
	}
	setFormat(e) {
		return this.getWritable().__format = e !== "" && qt[e] || 0, this;
	}
	setStyle(e) {
		return this.getWritable().__style = e || "", this;
	}
	setTextFormat(e) {
		let t = this.getWritable();
		return t.__textFormat = e, t;
	}
	setTextStyle(e) {
		let t = this.getWritable();
		return t.__textStyle = e, t;
	}
	setIndent(e) {
		return this.getWritable().__indent = e, this;
	}
	splice(e, t, n) {
		ja(this) && C(324, this.__key, this.__type);
		let r = this.getChildrenSize(), i = this.getWritable();
		e + t <= r || C(226, String(e), String(t), String(r));
		for (let e of n);
		let a = i.__key, o = [], s = [], c = this.getChildAtIndex(e + t), l = null, u = r - t + n.length;
		if (e !== 0) {
			if (e === r) l = this.getLastChild();
			else {
				let t = this.getChildAtIndex(e);
				t !== null && (l = t.getPreviousSibling());
			}
		}
		if (t > 0) {
			let e = l === null ? this.getFirstChild() : l.getNextSibling();
			for (let n = 0; n < t; n++) {
				e === null && C(100);
				let t = e.getNextSibling(), n = e.__key;
				fl(e.getWritable()), s.push(n), e = t;
			}
		}
		let d = l;
		for (let e of n) {
			d !== null && e.is(d) && (l = d = d.getPreviousSibling()), c !== null && e.is(c) && (c = c.getNextSibling());
			let t = e.getWritable();
			t.__parent === a && u--, fl(t);
			let n = e.__key;
			if (d === null) i.__first = n, t.__prev = null;
			else {
				let e = d.getWritable();
				e.__next = n, t.__prev = e.__key;
			}
			e.__key === a && C(76), t.__parent = a, o.push(n), d = e;
		}
		if (c === null) d !== null && (d.getWritable().__next = null, i.__last = d.__key);
		else {
			let e = c.getWritable();
			if (d !== null) {
				let t = d.getWritable();
				e.__prev = d.__key, t.__next = c.__key;
			} else e.__prev = null;
		}
		if (i.__size = u, s.length) {
			let e = j();
			if (k(e)) {
				let t = new Set(s), n = new Set(o), { anchor: r, focus: i } = e;
				Zs(r, t, n) && is(r, r.getNode(), this, l, c), Zs(i, t, n) && is(i, i.getNode(), this, l, c), u !== 0 || this.canBeEmpty() || B(this) || this.remove();
			}
		}
		return i;
	}
	getDOMSlot(e) {
		return new sn(e);
	}
	exportDOM(e) {
		let { element: t } = super.exportDOM(e);
		if (H(t)) {
			let e = this.getIndent();
			e > 0 && (t.style.paddingInlineStart = 40 * e + "px", t.setAttribute("data-lexical-indent", String(e)));
			let n = this.getDirection();
			n && (t.dir = n);
		}
		return { element: t };
	}
	exportJSON() {
		let e = {
			children: [],
			direction: this.getDirection(),
			format: this.getFormatType(),
			indent: this.getIndent(),
			...super.exportJSON()
		}, t = this.getTextFormat(), n = this.getTextStyle();
		return t === 0 && n === "" || B(this) || this.getChildren().some(O) || (t !== 0 && (e.textFormat = t), n !== "" && (e.textStyle = n)), e;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setFormat(e.format).setIndent(e.indent).setDirection(e.direction).setTextFormat(e.textFormat || 0).setTextStyle(e.textStyle || "");
	}
	insertNewAfter(e, t) {
		return null;
	}
	canIndent() {
		return !0;
	}
	collapseAtStart(e) {
		return !1;
	}
	excludeFromCopy(e) {
		return !1;
	}
	canReplaceWith(e) {
		return !0;
	}
	canInsertAfter(e) {
		return !0;
	}
	canBeEmpty() {
		return !0;
	}
	canInsertTextBefore() {
		return !0;
	}
	canInsertTextAfter() {
		return !0;
	}
	isInline() {
		return !1;
	}
	isShadowRoot() {
		return !1;
	}
	canMergeWith(e) {
		return !1;
	}
	extractWithChild(e, t, n) {
		return !1;
	}
	canMergeWhenEmpty() {
		return !1;
	}
	reconcileObservedMutation(e, t) {
		let n = Vu(this, e, t), r = n.getFirstChild();
		for (let e = this.getFirstChild(); e; e = e.getNextSibling()) {
			let i = t.getElementByKey(e.getKey());
			i !== null && (r == null ? (n.insertChild(i), r = i) : r !== i && n.replaceChild(i, r), r = r.nextSibling);
		}
	}
};
function N(e) {
	return e instanceof Xs;
}
function Zs(e, t, n) {
	let r = e.getNode();
	for (; r;) {
		let e = r.__key;
		if (t.has(e) && !n.has(e)) return !0;
		r = r.getParent();
	}
	return !1;
}
var Qs = class extends Na {
	__slotHost;
	__slots;
	constructor(e) {
		super(e), this.__slotHost = null, this.__slots = null;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__key === e.__key && (this.__slotHost = e.__slotHost, this.__slotHost !== null && this.__parent !== null && C(383, this.__key, String(this.__slotHost), String(this.__parent)), this.__slots = e.__slots);
	}
	decorate(e, t) {
		return null;
	}
	isIsolated() {
		return !1;
	}
	isInline() {
		return !0;
	}
	isKeyboardSelectable() {
		return !0;
	}
};
function P(e) {
	return e instanceof Qs;
}
var $s = class extends Xs {
	__cachedText;
	$config() {
		return this.config("root", { extends: Xs });
	}
	constructor() {
		super("root"), this.__cachedText = null;
	}
	getTopLevelElementOrThrow() {
		C(51);
	}
	getTextContent() {
		let e = this.__cachedText;
		return e === null || !Ds() && M()._dirtyType !== 0 ? super.getTextContent() : e;
	}
	remove() {
		C(52);
	}
	replace(e) {
		C(53);
	}
	insertBefore(e) {
		C(54);
	}
	insertAfter(e) {
		C(55);
	}
	updateDOM(e, t) {
		return !1;
	}
	splice(e, t, n) {
		for (let e of n) N(e) || P(e) || C(282);
		return super.splice(e, t, n);
	}
	static importJSON(e) {
		return Cl().updateFromJSON(e);
	}
	collapseAtStart() {
		return !0;
	}
};
function ec(e) {
	return e instanceof $s;
}
function tc(e) {
	return new ac(pn(e._nodeMap), null, e._slotsUsed);
}
function nc() {
	return new ac(/* @__PURE__ */ new Map([["root", new $s()]]), null, !1);
}
function rc(e) {
	let t = e.exportJSON(), n = e.constructor;
	if (t.type !== n.getType() && C(130, n.name), N(e)) {
		let r = t.children;
		Array.isArray(r) || C(59, n.name);
		let i = e.getChildren();
		for (let e = 0; e < i.length; e++) {
			let t = rc(i[e]);
			r.push(t);
		}
	}
	let r = Sd(e);
	if (r.length > 0) {
		let i = {};
		for (let t of r) {
			let r = Cd(e, t);
			r === null && C(366, n.name, t), i[t] = rc(r);
		}
		t.$slots = i;
	}
	return t;
}
function ic(e) {
	return e instanceof ac;
}
var ac = class e {
	_nodeMap;
	_selection;
	_flushSync;
	_readOnly;
	_parsed;
	_slotsUsed;
	constructor(e, t = null, n = !1) {
		this._nodeMap = e, this._selection = t || null, this._flushSync = !1, this._readOnly = !1, this._parsed = !1, this._slotsUsed = n;
	}
	isEmpty() {
		return this._nodeMap.size <= 1 && this._selection === null;
	}
	read(e, t) {
		return Bs(t && t.editor || null, this, e);
	}
	clone(t) {
		let n = new e(this._nodeMap, t === void 0 ? this._selection : t, this._slotsUsed);
		return n._readOnly = !0, n._parsed = this._parsed, n;
	}
	toJSON() {
		return Bs(null, this, () => ({ root: rc(Cl()) }));
	}
}, oc = class extends Xs {
	$config() {
		return this.config("artificial", { extends: Xs });
	}
	createDOM(e) {
		return V().createElement("div");
	}
}, sc = class extends Na {
	$config() {
		return this.config("linebreak", { importDOM: { br: (e) => uc(e) || dc(e) ? null : {
			conversion: cc,
			priority: 0
		} } });
	}
	getTextContent() {
		return "\n";
	}
	createDOM() {
		return V().createElement("br");
	}
	updateDOM() {
		return !1;
	}
	isInline() {
		return !0;
	}
};
function cc(e) {
	return { node: lc() };
}
function lc() {
	return su(new sc());
}
function F(e) {
	return e instanceof sc;
}
function uc(e) {
	let t = e.parentElement;
	if (t !== null && Ru(t)) {
		let n = t.firstChild;
		if (n === e || n.nextSibling === e && fc(n)) {
			let n = t.lastChild;
			if (n === e || n.previousSibling === e && fc(n)) return !0;
		}
	}
	return !1;
}
function dc(e) {
	let t = e.parentElement;
	if (t !== null && Ru(t)) {
		let n = t.firstChild;
		if (n === e || n.nextSibling === e && fc(n)) return !1;
		let r = t.lastChild;
		if (r === e || r.previousSibling === e && fc(r)) return !0;
	}
	return !1;
}
function fc(e) {
	return ol(e) && /^( |\t|\r?\n)+$/.test(e.textContent || "");
}
function pc(e, t) {
	let { type: n, key: r, offset: i } = e, a = lu(e.key);
	return n === "text" ? (O(a) || C(266, a.getType(), r), Zd(a, t, i)) : (N(a) || C(267, a.getType(), r), Tc(a, e.offset, t));
}
function mc(e, t) {
	let { origin: n, direction: r } = t, i = r === "next";
	Wd(t) ? e.set(n.getKey(), t.offset, "text") : Kd(t) ? O(n) ? e.set(n.getKey(), Qd(n, r), "text") : e.set(n.getParentOrThrow().getKey(), n.getIndexWithinParent() + +!!i, "element") : (qd(t) && N(n) || C(268), e.set(n.getKey(), i ? 0 : n.getChildrenSize(), "element"));
}
function hc(e) {
	let t = j(), n = k(t) ? t : Xo();
	return gc(n, e), R(n), n;
}
function gc(e, t) {
	mc(e.anchor, t.anchor), mc(e.focus, t.focus);
}
function _c(e) {
	let { anchor: t, focus: n } = e, r = pc(t, "next"), i = pc(n, "next"), a = ff(r, i) <= 0 ? "next" : "previous";
	return uf(sf(r, a), sf(i, a));
}
function vc(e) {
	let { direction: t, origin: n } = e, r = G(n, Bd(t)).getNodeAtCaret();
	return r ? G(r, t) : ef(n.getParentOrThrow(), t);
}
function yc(e, t = "root") {
	let n = [e];
	for (let r = qd(e) ? e.getParentCaret(t) : e.getSiblingCaret(); r !== null; r = r.getParentCaret(t)) n.push(vc(r));
	return n;
}
function bc(e) {
	return !!e && e.origin.isAttached();
}
function xc(e, t = "removeEmptySlices") {
	if (e.isCollapsed()) return e;
	let n = "root", r = "next", i = t, a = wc(e, r), o = a.anchor.origin;
	for (; o !== null && !B(o);) o = o.getParent();
	let s = N(o) ? o.getFirstChild() : null, c = yc(a.anchor, n), l = yc(a.focus.getFlipped(), n), u = /* @__PURE__ */ new Set(), d = [];
	for (let e of a.iterNodeCarets(n)) if (qd(e)) u.add(e.origin.getKey());
	else if (Kd(e)) {
		let { origin: t } = e;
		N(t) && !u.has(t.getKey()) || d.push(t);
	}
	let f = /* @__PURE__ */ new Set();
	for (let e of d) {
		let t = e.getParent();
		t === null || u.has(t.getKey()) || f.add(t), fl(e);
	}
	for (let e of f) !e.canBeEmpty() && !B(e) && e.isEmpty() && e.isAttached() && e.remove();
	for (let e of a.getTextSlices()) {
		if (!e) continue;
		let { origin: t } = e.caret, n = t.getTextContentSize(), a = vc(G(t, r)), o = t.getMode();
		if (Math.abs(e.distance) === n && i === "removeEmptySlices" || o === "token" && e.distance !== 0) a.remove();
		else if (e.distance !== 0) {
			i = "removeEmptySlices";
			let t = e.removeTextSlice(), n = e.caret.origin;
			if (o === "segmented") {
				let e = t.origin, n = mo(e.getTextContent()).setStyle(e.getStyle()).setFormat(e.getFormat());
				a.replaceOrInsert(n), t = Zd(n, r, t.offset);
			}
			n.is(c[0].origin) && (c[0] = t), n.is(l[0].origin) && (l[0] = t.getFlipped());
		}
	}
	let p, m;
	for (let e of c) if (bc(e)) {
		p = Sc(e);
		break;
	}
	for (let e of l) if (bc(e)) {
		m = Sc(e);
		break;
	}
	let h = function(e, t, n) {
		if (!e || !t) return null;
		let r = e.getParentAtCaret(), i = t.getParentAtCaret();
		if (!r || !i) return null;
		let a = r.getParents().reverse();
		a.push(r);
		let o = i.getParents().reverse();
		o.push(i);
		let s = Math.min(a.length, o.length), c = 0;
		for (; c < s && a[c] === o[c]; c++);
		let l = (e, t) => {
			let n;
			for (let r = c; r < e.length; r++) {
				let i = e[r];
				if (B(i)) return;
				!n && t(i) && (n = i);
			}
			return n;
		}, u = l(a, zu), d = u && l(o, (e) => n.has(e.getKey()) && zu(e));
		return d && Sd(d).length > 0 ? null : u && d ? [u, d] : null;
	}(p, m, u);
	if (h) {
		let [e, t] = h;
		ef(e, "previous").splice(0, t.getChildren());
		let n = t.getParent();
		for (t.remove(!0); n && n.isEmpty();) {
			let e = n;
			n = n.getParent(), e.remove(!0);
		}
	} else if (m) {
		let e = function(e) {
			if (qd(e)) {
				let t = e.origin;
				if (zu(t)) return t;
			} else {
				let t = e.getParentAtCaret();
				if (t && zu(t)) return t;
			}
			return null;
		}(m), t = e && e.getParent(), n = e && e.getParents().findLast(au);
		if (e && t && !ec(t) && e.isEmpty() && u.has(e.getKey()) && Sd(e).length === 0 && (!n || u.has(n.getKey()))) {
			e.remove(!0);
			let n = t;
			for (; n && !ec(n) && n.isEmpty();) {
				let e = n.getParent();
				if (e && ec(e) && e.getChildrenSize() <= 1) break;
				let t = n;
				n = e, t.remove(!0);
			}
		}
	}
	wl(o, s) === null && wl(Cl(), null);
	let g = [
		p,
		m,
		...c,
		...l
	].find(bc);
	if (g) return lf(sf(Sc(g), e.direction));
	C(269, JSON.stringify(c.map((e) => e.origin.__key)));
}
function Sc(e) {
	let t = function(e) {
		let t = e;
		for (; qd(t);) {
			let e = nf(t);
			if (!qd(e)) break;
			t = e;
		}
		return t;
	}(e.getLatest()), { direction: n } = t;
	if (O(t.origin)) return Wd(t) ? t : Zd(t.origin, n, n);
	let r = t.getAdjacentCaret();
	return Kd(r) && O(r.origin) ? Zd(r.origin, n, Bd(n)) : t;
}
function Cc(e) {
	return Wd(e) && e.offset !== Qd(e.origin, e.direction);
}
function wc(e, t) {
	return e.direction === t ? e : uf(sf(e.focus, t), sf(e.anchor, t));
}
function Tc(e, t, n) {
	let r = ef(e, "next");
	for (let e = 0; e < t; e++) {
		let e = r.getAdjacentCaret();
		if (e === null) break;
		r = e;
	}
	return sf(r, n);
}
function Ec(e, t = "root") {
	let n = 0, r = e, i = nf(r);
	for (; i === null;) {
		if (n--, i = r.getParentCaret(t), !i) return null;
		r = i, i = nf(r);
	}
	return i && [i, n];
}
function Dc(e) {
	let { origin: t, offset: n, direction: r } = e;
	if (n === Qd(t, r)) return e.getSiblingCaret();
	if (n === Qd(t, Bd(r))) return vc(e.getSiblingCaret());
	let [i] = t.splitText(n);
	return O(i) || C(281), sf(G(i, "next"), r);
}
function Oc(e, t) {
	return !0;
}
function kc(e, { $copyElementNode: t = ou, $splitTextPointCaretNext: n = Dc, rootMode: r = "shadowRoot", $shouldSplit: i = Oc, removeEmptyDestination: a = !1 } = {}) {
	if (Wd(e)) return n(e);
	let o = e.getParentCaret(r);
	if (o) {
		let { origin: n } = o;
		if (qd(e)) {
			let e = vc(o);
			if (a && n.isEmpty()) return n.remove(), e;
			if (!n.canBeEmpty() || !i(n, "first")) return e;
		}
		let r = function(e) {
			let t = [];
			for (let n = e.getAdjacentCaret(); n; n = n.getAdjacentCaret()) t.push(n.origin);
			return t;
		}(e);
		(r.length > 0 || !a && n.canBeEmpty() && i(n, "last")) && o.insert(t(n).splice(0, 0, r));
	}
	return o;
}
function Ac(e, t, n) {
	let r = sf(t, "next");
	Wd(r) && (r.offset === 0 ? r = G(r.origin, "previous").getFlipped() : r.offset === r.origin.getTextContentSize() && (r = G(r.origin, "next"))), r.origin.is(e) && (Kd(r) || C(342, e.getKey(), e.getType()), r = vc(r)), (e.is(r.getNodeAtCaret()) || e.is(r.getFlipped().getNodeAtCaret())) && e.remove(!0);
	for (let e = r; e; e = kc(e, n)) r = e;
	return Wd(r) && C(283), r.insert(e.isInline() ? I().append(e) : e), sf(G(e.getLatest(), "next"), t.direction);
}
function jc(e, t) {
	let n = wc(k(t) ? _c(t) : t, "next"), r = yd(n.anchor.origin), i = yd(e.getLatest());
	if (r === null ? i !== null : !r.is(i)) return !1;
	let a = Sc(ef(e, "next")), o = sf(Sc(ef(e, "previous")), "next");
	return ff(n.anchor, a) <= 0 && ff(n.focus, o) >= 0;
}
var Mc = class extends Xs {
	$config() {
		return this.config("paragraph", {
			extends: Xs,
			importDOM: { p: () => ({
				conversion: Nc,
				priority: 0
			}) }
		});
	}
	createDOM(e) {
		let t = V().createElement("p"), n = Hl(e.theme, "paragraph");
		return n !== void 0 && t.classList.add(...n), t;
	}
	updateDOM(e, t, n) {
		return !1;
	}
	exportDOM(e) {
		let { element: t } = super.exportDOM(e);
		if (H(t)) {
			this.isEmpty() && t.append(V().createElement("br"));
			let e = this.getFormatType();
			e && (t.style.textAlign = e);
		}
		return { element: t };
	}
	exportJSON() {
		let e = super.exportJSON();
		if (e.textFormat === void 0 || e.textStyle === void 0) {
			let t = this.getChildren().find(O);
			t ? (e.textFormat = t.getFormat(), e.textStyle = t.getStyle()) : (e.textFormat = this.getTextFormat(), e.textStyle = this.getTextStyle());
		}
		return e;
	}
	extractWithChild(e, t, n) {
		if (!k(t) || this.getFormatType() === "" && this.getIndent() === 0 && this.getStyle() === "") return !1;
		if (jc(this, t)) {
			let e = this.getTextContent();
			return e !== "" && t.getTextContent() === e;
		}
		return !1;
	}
	insertNewAfter(e, t) {
		let n = I();
		n.setTextFormat(e.format), n.setTextStyle(e.style);
		let r = this.getDirection();
		return n.setDirection(r), n.setFormat(this.getFormatType()), n.setStyle(this.getStyle()), this.insertAfter(n, t), n;
	}
	collapseAtStart() {
		if (this.getChildren().every((e) => O(e) && !/\S/.test(e.getTextContent()))) {
			if (this.getNextSibling() !== null) return this.selectNext(), this.remove(), !0;
			if (this.getPreviousSibling() !== null) return this.selectPrevious(), this.remove(), !0;
		}
		return !1;
	}
};
function Nc(e) {
	let t = I();
	if ($u(t, e), Zu(e, t), t.getFormatType() === "") {
		let n = e.getAttribute("align");
		n && n && n in qt && t.setFormat(n);
	}
	return Qu(t, e), { node: t };
}
function I() {
	return su(new Mc());
}
function Pc(e) {
	return e instanceof Mc;
}
function Fc(e) {
	console.warn(e);
}
function Ic(e, t, n, r, i) {
	let a = e._keyToDOMMap;
	a.clear(), e._editorState = nc(), e._pendingEditorState = r, e._compositionKey = null, e._dirtyType = 0, e._cloneNotNeeded.clear(), e._dirtyLeaves = /* @__PURE__ */ new Set(), e._dirtyElements.clear(), e._normalizedNodes = /* @__PURE__ */ new Set(), i && i.preserveUpdateQueue || (e._updateTags = /* @__PURE__ */ new Set(), e._updates = [], e._cascadeCount = 0), e._blockCursorElement = null, e._inputState.handledSelectionCommandTimeoutId !== null && clearTimeout(e._inputState.handledSelectionCommandTimeoutId), e._inputState = {
		collapsedSelectionFormat: {
			format: 0,
			key: "root",
			offset: 0,
			style: "",
			timeStamp: 0
		},
		compositionEndData: "",
		compositionPhase: "idle",
		hadOrphanedCompositionEvents: !1,
		handledSelectionCommandTimeoutId: null,
		isInsertLineBreak: !1,
		isInsertTextAfterHandledSelectionCommand: !1,
		isSelectionChangeFromDOMUpdate: !1,
		isSelectionChangeFromMouseDown: !1,
		lastBeforeInputInsertTextTimeStamp: 0,
		lastKeyCode: null,
		lastKeyDownTimeStamp: 0,
		postDeleteSelectionToRestore: null,
		selectionChangeFromDOMUpdatePoints: null,
		unprocessedBeforeInputData: null
	};
	let o = e._observer;
	o !== null && (o.disconnect(), e._observer = null), t !== null && (t.textContent = "", function(e, t) {
		let n = `__lexicalKey_${t._key}`;
		delete e[n];
	}(t, e)), n !== null && (n.textContent = "", a.set("root", n), vl(n, e, "root"));
}
function Lc(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let { klass: r, ownNodeConfig: i } of cd(e)) {
		let e = r.transform;
		if (!n.has(e)) {
			n.add(e);
			let i = r.transform();
			i && t.add(i);
		}
		if (i) {
			let e = i.$transform;
			e && t.add(e);
		}
	}
	return t;
}
var Rc = {
	$createDOM: (e, t) => e.createDOM(t._config, t),
	$decorateDOM: (e, t, n, r) => {},
	$exportDOM: (e, t) => {
		let n = Yc(t, e.getType());
		return n && n.exportDOM !== void 0 ? n.exportDOM(t, e) : e.exportDOM(t);
	},
	$extractWithChild: (e, t, n, r, i) => N(e) && e.extractWithChild(t, n, r),
	$getDOMSlot: (e, t, n) => e.getDOMSlot(t),
	$getSlotTargetElement: (e, t, n, r) => null,
	$shouldExclude: (e, t, n) => N(e) && e.excludeFromCopy("html"),
	$shouldInclude: (e, t, n) => !t || e.isSelected(t),
	$updateDOM: (e, t, n, r) => e.updateDOM(t, n, r._config)
};
function zc(e) {
	let t = e || {}, n = Ps(), r = t.theme || {}, i = e === void 0 ? n : t.parentEditor || null, a = t.disableEvents || !1, o = nc(), s = t.namespace || (i === null ? kl() : i._config.namespace), c = t.editorState, l = [
		$s,
		io,
		sc,
		go,
		Mc,
		oc,
		...t.nodes || []
	], { onError: u, onWarn: d, html: f } = t, p = t.editable === void 0 || t.editable, m;
	if (e === void 0 && n !== null) m = n._nodes;
	else {
		m = /* @__PURE__ */ new Map();
		for (let e = 0; e < l.length; e++) {
			let n = l[e], r = null, i = null;
			if (n && typeof n == "object") {
				let e = n;
				n = e.replace, r = e.with, i = e.withKlass || null;
			}
			if (typeof n != "function" || !n.prototype || !(n === Na || n.prototype instanceof Na)) {
				let r = "<unknown>";
				try {
					r = JSON.parse(un);
				} catch {}
				C(365, String(e - l.length + (t.nodes ? t.nodes.length : 0)), typeof n == "function" ? `${n.name}${typeof n.getType == "function" ? ` (type ${String(n.getType())})` : ""}` : String(n), String(r));
			}
			sd(n);
			let a = n.getType(), o = Lc(n);
			m.set(a, {
				exportDOM: f && f.export ? f.export.get(n) : void 0,
				klass: n,
				replace: r,
				replaceWithKlass: i,
				sharedNodeState: Nn(l[e]),
				transforms: o
			});
		}
	}
	let h = new Hc(o, i, m, {
		disableEvents: a,
		dom: {
			...Rc,
			...e && e.dom
		},
		namespace: s,
		theme: r
	}, u || console.error, d || Fc, function(e, t) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = (e) => {
			Object.keys(e).forEach((t) => {
				let r = n.get(t);
				r === void 0 && (r = [], n.set(t, r)), r.push(e[t]);
			});
		};
		return e.forEach((e) => {
			let t = e.klass.importDOM;
			if (t == null || r.has(t)) return;
			r.add(t);
			let n = t.call(e.klass);
			n !== null && i(n);
		}), t && i(t), n;
	}(m, f ? f.import : void 0), p, e);
	return c !== void 0 && (h._pendingEditorState = c, h._dirtyType = 2), function(e) {
		e.registerCommand(Jr, ua, 0), e.registerCommand(Yr, da, 0), e.registerCommand(Xr, fa, 0), e.registerCommand(Zr, pa, 0), e.registerCommand(ui, xa, 0);
	}(h), h;
}
function Bc(e, t) {
	let n = e.get(t);
	e.delete(t), n && n();
}
function Vc(e, t, n) {
	return e.set(t, n), Bc.bind(null, e, t);
}
var Hc = class {
	static version;
	_headless;
	_parentEditor;
	_rootElement;
	_editorState;
	_pendingEditorState;
	_compositionKey;
	_deferred;
	_keyToDOMMap;
	_updates;
	_updating;
	_cascadeCount;
	_listeners;
	_commands;
	_nodes;
	_decorators;
	_pendingDecorators;
	_config;
	_dirtyType;
	_cloneNotNeeded;
	_dirtyLeaves;
	_dirtyElements;
	_normalizedNodes;
	_updateTags;
	_observer;
	_key;
	_onError;
	_onWarn;
	_htmlConversions;
	_window;
	_editable;
	_blockCursorElement;
	_slotsUsed;
	_keyDownShortcuts;
	_inputState;
	_createEditorArgs;
	constructor(e, t, n, r, i, a, o, s, c) {
		this._createEditorArgs = c, this._parentEditor = t, this._rootElement = null, this._editorState = e, this._pendingEditorState = null, this._compositionKey = null, this._deferred = [], this._keyToDOMMap = new mn(), this._updates = [], this._updating = !1, this._cascadeCount = 0, this._listeners = {
			decorator: /* @__PURE__ */ new Map(),
			editable: /* @__PURE__ */ new Map(),
			mutation: /* @__PURE__ */ new Map(),
			root: /* @__PURE__ */ new Map(),
			textcontent: /* @__PURE__ */ new Map(),
			update: /* @__PURE__ */ new Map()
		}, this._commands = /* @__PURE__ */ new Map(), this._config = r, this._nodes = n, this._decorators = {}, this._pendingDecorators = null, this._dirtyType = 0, this._cloneNotNeeded = /* @__PURE__ */ new Set(), this._dirtyLeaves = /* @__PURE__ */ new Set(), this._dirtyElements = /* @__PURE__ */ new Map(), this._normalizedNodes = /* @__PURE__ */ new Set(), this._updateTags = /* @__PURE__ */ new Set(), this._observer = null, this._key = kl(), this._onError = i, this._onWarn = a, this._htmlConversions = o, this._editable = s, this._headless = t !== null && t._headless, this._window = null, this._blockCursorElement = null, this._slotsUsed = !1, this._keyDownShortcuts = null, this._inputState = {
			collapsedSelectionFormat: {
				format: 0,
				key: "root",
				offset: 0,
				style: "",
				timeStamp: 0
			},
			compositionEndData: "",
			compositionPhase: "idle",
			hadOrphanedCompositionEvents: !1,
			handledSelectionCommandTimeoutId: null,
			isInsertLineBreak: !1,
			isInsertTextAfterHandledSelectionCommand: !1,
			isSelectionChangeFromDOMUpdate: !1,
			isSelectionChangeFromMouseDown: !1,
			lastBeforeInputInsertTextTimeStamp: 0,
			lastKeyCode: null,
			lastKeyDownTimeStamp: 0,
			postDeleteSelectionToRestore: null,
			selectionChangeFromDOMUpdatePoints: null,
			unprocessedBeforeInputData: null
		};
	}
	isComposing() {
		return this._compositionKey != null;
	}
	registerUpdateListener(e) {
		return Vc(this._listeners.update, e);
	}
	registerEditableListener(e) {
		return Vc(this._listeners.editable, e);
	}
	registerDecoratorListener(e) {
		return Vc(this._listeners.decorator, e);
	}
	registerTextContentListener(e) {
		return Vc(this._listeners.textcontent, e);
	}
	registerRootListener(e) {
		let t = this._listeners.root;
		return Tf(Vc(t, e, e(this._rootElement, null) || void 0), () => function(e, t, n) {
			let r = e.get(t);
			r && r(), e.set(t, t(...n) || void 0);
		}(t, e, [null, this._rootElement]));
	}
	registerCommand(e, t, n) {
		n === void 0 && C(35);
		let r = this._commands;
		r.has(e) || r.set(e, [
			new dn(),
			new dn(),
			new dn(),
			new dn(),
			new dn()
		]);
		let i = r.get(e);
		i === void 0 && C(36, String(e));
		let a = function(e) {
			return 7 & e;
		}(n), o = i[a];
		return a === n ? o.addBack(t) : o.addFront(t), () => {
			o.delete(t), i.every((e) => e.size === 0) && r.delete(e);
		};
	}
	registerMutationListener(e, t, n) {
		let r = this.resolveRegisteredNodeAfterReplacements(this.getRegisteredNode(e)).klass, i = this._listeners.mutation, a = i.get(t);
		a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a)), a.add(r);
		let o = n && n.skipInitialization;
		return o !== void 0 && o || this.initializeMutationListener(t, r), () => {
			a.delete(r), a.size === 0 && i.delete(t);
		};
	}
	getRegisteredNode(e) {
		let t = this._nodes.get(e.getType());
		return t === void 0 && C(37, e.name), t;
	}
	resolveRegisteredNodeAfterReplacements(e) {
		for (; e.replaceWithKlass;) e = this.getRegisteredNode(e.replaceWithKlass);
		return e;
	}
	initializeMutationListener(e, t) {
		let n = this._editorState, r = Ju(n).get(t.getType());
		if (!r) return;
		let i = /* @__PURE__ */ new Map();
		for (let e of r.keys()) i.set(e, "created");
		i.size > 0 && e(i, {
			dirtyLeaves: /* @__PURE__ */ new Set(),
			prevEditorState: n,
			updateTags: /* @__PURE__ */ new Set(["registerMutationListener"])
		});
	}
	registerNodeTransformToKlass(e, t) {
		let n = this.getRegisteredNode(e);
		return n.transforms.add(t), n;
	}
	registerNodeTransform(e, t) {
		let n = this.registerNodeTransformToKlass(e, t), r = [n], i = n.replaceWithKlass;
		if (i != null) {
			let e = this.registerNodeTransformToKlass(i, t);
			r.push(e);
		}
		return function(e, t) {
			let n = Ju(e.getEditorState()), r = [];
			for (let e of t) {
				let t = n.get(e);
				t && r.push(t);
			}
			r.length !== 0 && e.update(() => {
				for (let e of r) for (let t of e.keys()) {
					let e = L(t);
					e && e.markDirty();
				}
			}, e._pendingEditorState === null ? { tag: La } : void 0);
		}(this, r.map((e) => e.klass.getType())), () => {
			r.forEach((e) => e.transforms.delete(t));
		};
	}
	hasNode(e) {
		return this._nodes.has(e.getType());
	}
	hasNodes(e) {
		return e.every(this.hasNode.bind(this));
	}
	dispatchCommand(e, ...t) {
		return z(this, e, ...t);
	}
	getDecorators() {
		return this._decorators;
	}
	getRootElement() {
		return this._rootElement;
	}
	getKey() {
		return this._key;
	}
	setRootElement(e) {
		let t = this._rootElement;
		if (e !== t) {
			let n = Hl(this._config.theme, "root"), r = this._pendingEditorState || this._editorState;
			if (this._rootElement = e, Ic(this, t, e, r, { preserveUpdateQueue: !0 }), t !== null && (this._config.disableEvents || Da(t), n != null && t.classList.remove(...n)), e !== null) {
				let t = tu(e), r = e.style;
				r.userSelect = "text", r.whiteSpace = "pre-wrap", r.wordBreak = "break-word", e.setAttribute("data-lexical-editor", "true"), this._window = t, this._dirtyType = 2, Tn(this), this._updateTags.add(La), Vs(this), this._config.disableEvents || function(e, t) {
					let n = e.ownerDocument;
					Zi.set(e, n);
					let r = Qi.get(n);
					r === void 0 && (r = {
						editors: /* @__PURE__ */ new Set(),
						hasShadowEditor: void 0
					}, Qi.set(n, r)), r.editors.add(t), r.hasShadowEditor = void 0, e.__lexicalEditor = t;
					let i = Sa(e);
					i.push($i.register(n));
					for (let n = 0; n < Xi.length; n++) {
						let [r, a] = Xi[n], o = typeof a == "function" ? (e) => {
							Ea(e) || (Ta(e), (t.isEditable() || r === "click") && a(e, t));
						} : (e) => {
							if (Ea(e)) return;
							Ta(e);
							let n = t.isEditable();
							switch (r) {
								case "cut": return n && z(t, Mi, e);
								case "copy": return z(t, ji, e);
								case "paste": return n && z(t, ni, e);
								case "dragstart": return n && z(t, Oi, e);
								case "dragover": return n && z(t, ki, e);
								case "dragend": return n && z(t, Ai, e);
								case "focus": return n && z(t, Ri, e);
								case "blur": return n && z(t, zi, e);
								case "drop": return n && z(t, Ei, e);
							}
						};
						i.push(Ji(e, r, o));
					}
				}(e, this), n != null && e.classList.add(...n);
			} else this._window = null, this._updateTags.add(La), Vs(this);
			Hs("root", this, !1, e, t);
		}
	}
	getElementByKey(e) {
		return this._keyToDOMMap.get(e) || null;
	}
	getEditorState() {
		return this._editorState;
	}
	setEditorState(e, t) {
		e.isEmpty() && C(38);
		let n = e;
		n._readOnly && (n = tc(e), n._selection = e._selection ? e._selection.clone() : null), wn(this);
		let r = this._pendingEditorState, i = t === void 0 ? null : t.tag;
		r === null || r.isEmpty() || (i != null && this._updateTags.add(i), Vs(this)), this._pendingEditorState = n, this._dirtyType = 2, this._dirtyElements.set("root", !1), this._compositionKey = null, this._slotsUsed = this._slotsUsed || e._slotsUsed, Js(this, () => {
			if (i && this._updateTags.add(i), e._parsed) for (let [e, t] of n._nodeMap.entries()) N(t) ? this._dirtyElements.set(e, !0) : this._dirtyLeaves.add(e);
		}, { discrete: !this._updating || void 0 });
	}
	parseEditorState(e, t) {
		return function(e, t, n) {
			let r = nc(), i = ys, a = xs, o = bs, s = t._dirtyElements, c = t._dirtyLeaves, l = t._cloneNotNeeded, u = t._dirtyType;
			t._dirtyElements = /* @__PURE__ */ new Map(), t._dirtyLeaves = /* @__PURE__ */ new Set(), t._cloneNotNeeded = /* @__PURE__ */ new Set(), t._dirtyType = 0, ys = r, xs = !1, bs = t, Wc(null);
			try {
				let i = t._nodes;
				zs(e.root, i), n && n(), r._readOnly = !0, r._parsed = !0;
			} catch (e) {
				e instanceof Error && t._onError(e);
			} finally {
				t._dirtyElements = s, t._dirtyLeaves = c, t._cloneNotNeeded = l, t._dirtyType = u, ys = i, xs = a, bs = o;
			}
			return r;
		}(typeof e == "string" ? JSON.parse(e) : e, this, t);
	}
	read(...e) {
		let [t, n] = e.length === 1 ? ["force-commit", e[0]] : e;
		return t === "force-commit" && Vs(this), (t === "pending" ? this._pendingEditorState || this._editorState : this.getEditorState()).read(n, { editor: this });
	}
	update(e, t) {
		(function(e, t, n) {
			e._updating ? e._updates.push([t, n]) : qs(e, t, n);
		})(this, e, t);
	}
	focus(e, t = {}) {
		let n = this._rootElement;
		n !== null && (n.setAttribute("autocapitalize", "off"), Js(this, () => {
			let r = j(), i = Cl();
			r === null ? i.getChildrenSize() !== 0 && (t.defaultSelection === "rootStart" ? i.selectStart() : i.selectEnd()) : r.dirty || R(r.clone()), Ql("focus"), $l(() => {
				n.removeAttribute("autocapitalize"), e && e();
			});
		}), this._pendingEditorState === null && n.removeAttribute("autocapitalize"));
	}
	blur() {
		let e = this._rootElement;
		e !== null && e.blur();
		let t = fu(this._window);
		t !== null && t.removeAllRanges();
	}
	isEditable() {
		return this._editable;
	}
	setEditable(e) {
		this._editable !== e && (this._editable = e, Hs("editable", this, !0, e), this._slotsUsed && this.update(() => Ms()));
	}
	toJSON() {
		return { editorState: this._editorState.toJSON() };
	}
};
Hc.version = un;
var Uc = null;
function Wc(e) {
	Uc = e;
}
var Gc = Symbol("INTERNAL_SKIP_AFTER_CLONE_FROM"), Kc = 1;
function qc() {
	Kc = 1;
}
function Jc(e, t) {
	let n = Yc(e, t);
	return n === void 0 && C(30, t), n;
}
function Yc(e, t) {
	return e._nodes.get(t);
}
var Xc = typeof queueMicrotask == "function" ? queueMicrotask : (e) => {
	Promise.resolve().then(e);
};
function Zc(e, t) {
	let n = t === void 0 ? (() => {
		let t = e.getRootNode();
		return sl(t) || mu(t) ? Du(t) : null;
	})() : t;
	if (!H(n) || n.hasAttribute("data-lexical-slot")) return !1;
	let r = bl(n), i = n.nodeName;
	return Pa(r) && (i === "INPUT" || i === "TEXTAREA" || n.contentEditable === "true" && nl(n) == null);
}
var Qc = Zc;
function $c(e, t, n) {
	let r = e.getRootElement();
	if (!r) return !1;
	try {
		if (!t || !r.contains(t) || !r.contains(n)) return !1;
	} catch {
		return !1;
	}
	return tl(t) === e && e.read("latest", () => !Zc(t));
}
function el(e) {
	return e instanceof Hc;
}
function tl(e) {
	let t = e;
	for (; t != null;) {
		let e = nl(t);
		if (el(e)) return e;
		t = Yl(t);
	}
	return null;
}
function nl(e) {
	return e ? e.__lexicalEditor : null;
}
function rl(e) {
	return Wt.test(e) ? "rtl" : Gt.test(e) ? "ltr" : null;
}
function il(e) {
	return vo(e) || e.isToken();
}
function al(e) {
	return il(e) || e.isSegmented();
}
function ol(e) {
	return Nu(e) && e.nodeType === 3;
}
function sl(e) {
	return Nu(e) && e.nodeType === 9;
}
function cl(e) {
	let t = e;
	for (; t != null;) {
		if (ol(t)) return t;
		t = t.firstChild;
	}
	return null;
}
function ll(e, t, n) {
	let r = w[t];
	if (n !== null && (e & r) === (n & r)) return e;
	let i = e ^ r;
	return t === "subscript" ? i &= ~w.superscript : t === "superscript" ? i &= ~w.subscript : t === "lowercase" ? (i &= ~w.uppercase, i &= ~w.capitalize) : t === "uppercase" ? (i &= ~w.lowercase, i &= ~w.capitalize) : t === "capitalize" && (i &= ~w.lowercase, i &= ~w.uppercase), i;
}
function ul(e) {
	return O(e) || F(e) || P(e);
}
function dl(e, t) {
	let n = function() {
		let e = Uc;
		return Uc = null, e;
	}();
	if ((t ||= n && n.__key) != null) return void (e.__key = t);
	Os(), ks();
	let r = M(), i = As(), a = "" + Kc++;
	i._nodeMap.set(a, e), N(e) ? r._dirtyElements.set(a, !0) : r._dirtyLeaves.add(a), r._cloneNotNeeded.add(a), r._dirtyType === 0 && (r._dirtyType = 1), e.__key = a;
}
function fl(e) {
	gd(e) !== null && C(380, e.__key, String(gd(e)));
	let t = e.getParent();
	if (t !== null) {
		let n = e.getWritable(), r = t.getWritable(), i = e.getPreviousSibling(), a = e.getNextSibling(), o = a === null ? null : a.__key, s = i === null ? null : i.__key, c = i === null ? null : i.getWritable(), l = a === null ? null : a.getWritable();
		i === null && (r.__first = o), a === null && (r.__last = s), c !== null && (c.__next = o), l !== null && (l.__prev = s), n.__prev = null, n.__next = null, n.__parent = null, r.__size--;
	}
}
var pl = fl;
function ml(e) {
	ks(), ja(e) && C(323, e.__key, e.__type);
	let t = e.getLatest(), n = t.__parent === null ? hd(t) ? t.__slotHost : null : t.__parent, r = As(), i = M(), a = r._nodeMap, o = i._dirtyElements;
	n !== null && function(e, t, n) {
		let r = e;
		for (; r !== null;) {
			if (n.has(r)) return;
			let e = t.get(r);
			if (e === void 0) break;
			n.set(r, !1), r = e.__parent === null ? hd(e) ? e.__slotHost : null : e.__parent;
		}
	}(n, a, o);
	let s = t.__key;
	i._dirtyType === 0 && (i._dirtyType = 1), N(e) ? o.set(s, !0) : i._dirtyLeaves.add(s);
}
function hl(e) {
	Os();
	let t = M(), n = t._compositionKey;
	if (e !== n) {
		if (t._compositionKey = e, n !== null) {
			let e = L(n);
			e !== null && e.getWritable();
		}
		if (e !== null) {
			let t = L(e);
			t !== null && t.getWritable();
		}
	}
}
function gl() {
	return Ds() ? null : M()._compositionKey;
}
function L(e, t) {
	let n = (t || As())._nodeMap.get(e);
	return n === void 0 ? null : n;
}
function _l(e, t) {
	let n = yl(e, M());
	return n === void 0 ? null : L(n, t);
}
function vl(e, t, n) {
	e[`__lexicalKey_${t._key}`] = n;
}
function yl(e, t) {
	return e[`__lexicalKey_${t._key}`];
}
function bl(e, t) {
	let n = e;
	for (; n != null;) {
		let e = _l(n, t);
		if (e !== null) return e;
		n = Yl(n);
	}
	return null;
}
function xl(e) {
	let t = e._decorators, n = Object.assign({}, t);
	return e._pendingDecorators = n, n;
}
function Sl(e) {
	return e.read(() => Cl().getTextContent());
}
function Cl() {
	return As()._nodeMap.get("root");
}
function wl(e, t) {
	if (!(B(e) && e.isAttached() && e.isEmpty() && (ec(e) || t !== null && zu(t)))) return null;
	let n = I();
	return e.append(n), n;
}
function R(e) {
	Os();
	let t = As();
	e !== null && (e.dirty = !0, e.setCachedNodes(null), k(e) && M()._slotsUsed && Ko(e)), t._selection = e;
}
function Tl() {
	Os(), wn(M());
}
function El(e) {
	let t = function(e, t) {
		let n = e;
		for (; n != null;) {
			let e = yl(n, t);
			if (e !== void 0) return e;
			n = Yl(n);
		}
		return null;
	}(e, M());
	return t === null ? null : L(t);
}
function Dl(e) {
	return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(e);
}
function Ol(e) {
	let t = [];
	for (let n = e; n !== null; n = n._parentEditor) t.push(n);
	return t;
}
function kl() {
	return Math.random().toString(36).replace(/[^a-z]+/g, "").substring(0, 5);
}
function Al(e) {
	return ol(e) ? e.nodeValue : null;
}
function jl(e, t, n) {
	let r = fu(nu(t));
	if (r === null) return;
	let i = xu(r, t._rootElement), a = i.anchorNode, { anchorOffset: o, focusOffset: s } = i;
	if (a !== null) {
		let t = Al(a), r = bl(a);
		if (t !== null && O(r)) {
			if ((t === zt || t === Vt) && n) {
				let e = n.length;
				t = n, o = e, s = e;
			}
			t !== null && Ml(r, t, o, s, e);
		}
	}
}
function Ml(e, t, n, r, i) {
	let a = e;
	if (a.isAttached() && (i || !a.isDirty())) {
		let o = a.isComposing();
		if (a.isToken() && o) return;
		let s = t;
		if ((o || i) && (t.endsWith(zt) && (s = t.slice(0, -zt.length)), i)) {
			let e = Vt, t;
			for (; (t = s.indexOf(e)) !== -1;) s = s.slice(0, t) + s.slice(t + e.length), n !== null && n > t && (n = Math.max(t, n - e.length)), r !== null && r > t && (r = Math.max(t, r - e.length));
		}
		let c = a.getTextContent();
		if (i || s !== c) {
			let t = j();
			if (s === "") {
				if (hl(null), Tt || Ct || Ot) a.remove();
				else {
					let e = M();
					Nl(a, "", t), setTimeout(() => {
						e.update(() => {
							a.isAttached() && a.getTextContent() === "" && a.remove();
						});
					}, 20);
				}
				return;
			}
			let i = a.getParent(), c = es(), l = a.getTextContentSize(), u = gl(), d = a.getKey();
			if (a.isToken() && !o || u !== null && d === u && !o || k(c) && (i !== null && !i.canInsertTextBefore() && c.anchor.offset === 0 || c.anchor.key === e.__key && c.anchor.offset === 0 && !a.canInsertTextBefore() && !o || c.focus.key === e.__key && c.focus.offset === l && !a.canInsertTextAfter() && !o)) return void a.markDirty();
			if (!k(t) || n === null || r === null) return void Nl(a, s, t);
			if (t.setTextNodeRange(a, n, a, r), a.isSegmented()) {
				let e = mo(a.getTextContent());
				a.replace(e), a = e;
			}
			Nl(a, s, t);
		}
	}
}
function Nl(e, t, n) {
	if (e.setTextContent(t), k(n)) {
		let t = e.getKey(), r = !1;
		for (let i of ["anchor", "focus"]) {
			let a = n[i];
			a.type === "text" && a.key === t && (a.offset = Qd(e, a.offset, "clamp"), r = !0);
		}
		r && (n._cachedNodes = null, n._cachedIsBackward = null);
	}
}
function Pl(e, t) {
	let n = e[Zt];
	return n && t !== bt ? {
		...e,
		ctrlKey: e[n],
		[n]: e.ctrlKey
	} : e;
}
function Fl(e, t, n) {
	let r = t[n] || !1;
	return r === "any" || r === e[n];
}
function Il(e, t) {
	return Fl(e, t, "altKey") && Fl(e, t, "ctrlKey") && Fl(e, t, "shiftKey") && Fl(e, t, "metaKey");
}
function Ll(e, t, n) {
	if (!Il(e, n)) return !1;
	if (e.key.toLowerCase() === t.toLowerCase()) return !0;
	if (t.length > 1 || e.key.length === 1 && e.key.charCodeAt(0) <= 127) return !1;
	if (e.code.startsWith("Digit") && /^\d$/.test(t)) return e.code === `Digit${t}`;
	let r = "Key" + t.toUpperCase();
	return e.code === r;
}
function Rl(e) {
	let t = e;
	for (; t !== null;) {
		let e = t.getParent();
		if (e === null) return null;
		if (ec(e)) return t;
		t = e;
	}
	return null;
}
function zl(e, t) {
	let { anchor: n, focus: r } = e, i = n.key, a = n.offset, o = n.type, s = r.key, c = r.offset, l = r.type;
	if (Kn(e), !ec(t)) return e;
	let u = Rl(n.getNode());
	return N(u) && u.isShadowRoot() && u.is(Rl(r.getNode())) && (n.set(i, a, o), r.set(s, c, l)), e;
}
function Bl(e) {
	let t = Cl();
	if (k(e)) {
		let t = e.anchor, n = e.focus, r = t.getNode();
		if (ec(r)) return t.set(r.getKey(), 0, "element"), n.set(r.getKey(), r.getChildrenSize(), "element"), zl(e, r), e;
		let i = r.getTopLevelElementOrThrow(), a = i.getParent();
		return a === null ? (N(i) && (t.set(i.getKey(), 0, "element"), n.set(i.getKey(), i.getChildrenSize(), "element"), zl(e, i)), e) : (t.set(a.getKey(), 0, "element"), n.set(a.getKey(), a.getChildrenSize(), "element"), zl(e, a), e);
	}
	{
		let e = t.select(0, t.getChildrenSize());
		return R(zl(e, t)), e;
	}
}
function Vl(e, t) {
	e.getAttribute(t) === "" && e.removeAttribute(t);
}
function Hl(e, t) {
	e.__lexicalClassNameCache === void 0 && (e.__lexicalClassNameCache = {});
	let n = e.__lexicalClassNameCache, r = n[t];
	if (r !== void 0) return r;
	let i = e[t];
	if (typeof i == "string") {
		let e = Sf(i);
		return n[t] = e, e;
	}
	return i;
}
function Ul(e, t, n, r, i) {
	if (n.size === 0) return;
	let a = r.__type, o = r.__key, s = t.get(a);
	s === void 0 && C(33, a);
	let c = s.klass, l = e.get(c);
	l === void 0 && (l = /* @__PURE__ */ new Map(), e.set(c, l));
	let u = l.get(o), d = u === "destroyed" && i === "created";
	(u === void 0 || d) && l.set(o, d ? "updated" : i);
}
function Wl(e) {
	let t = e.getType(), n = As();
	if (n._readOnly) {
		let e = Ju(n).get(t);
		return e ? Array.from(e.values()) : [];
	}
	let r = n._nodeMap, i = [];
	for (let [, n] of r) n instanceof e && n.__type === t && n.isAttached() && i.push(n);
	return i;
}
function Gl(e, t, n) {
	let r = e.getParent(), i = n, a = e;
	return r !== null && (t && n === 0 ? (i = a.getIndexWithinParent(), a = r) : t || n !== a.getChildrenSize() || (i = a.getIndexWithinParent() + 1, a = r)), a.getChildAtIndex(t ? i - 1 : i);
}
function Kl(e, t) {
	let n = e.offset;
	if (e.type === "element") return Gl(e.getNode(), t, n);
	{
		let r = e.getNode();
		if (t && n === 0 || !t && n === r.getTextContentSize()) {
			let e = t ? r.getPreviousSibling() : r.getNextSibling();
			return e === null ? Gl(r.getParentOrThrow(), t, r.getIndexWithinParent() + +!t) : e;
		}
	}
	return null;
}
function ql(e) {
	let t = nu(e).event, n = t && t.inputType;
	return n === "insertFromPaste" || n === "insertFromPasteAsQuotation";
}
function z(e, t, ...n) {
	return Us(e, t, n[0], e);
}
function Jl(e, t) {
	let n = e._keyToDOMMap.get(t);
	return n === void 0 && C(75, t), n;
}
function Yl(e) {
	let t = e.assignedSlot || e.parentElement;
	if (t !== null) return t;
	let n = e.parentNode;
	return mu(n) ? n.host : null;
}
function Xl(e) {
	return sl(e) ? e : H(e) ? e.ownerDocument : null;
}
function Zl(e) {
	return M()._updateTags.has(e);
}
function Ql(e) {
	Os(), M()._updateTags.add(e);
}
function $l(e) {
	Os(), M()._deferred.push(e);
}
function eu(e, t) {
	let n = e.getParent();
	for (; n !== null;) {
		if (n.is(t)) return !0;
		n = n.getParent();
	}
	return !1;
}
function tu(e) {
	let t = Xl(e);
	return t ? t.defaultView : null;
}
function nu(e) {
	let t = e._window;
	return t === null && C(78), t;
}
function ru(e) {
	return N(e) && e.isInline() || P(e) && e.isInline();
}
function iu(e) {
	let t = e.getLatest();
	for (; t !== null;) {
		if (gd(t) !== null && N(t)) return t;
		let e = t.getParentOrThrow();
		if (B(e)) return e;
		t = e;
	}
	return t;
}
function au(e) {
	return N(e) && e.isShadowRoot();
}
function B(e) {
	return ec(e) || au(e);
}
function ou(e, t = !1) {
	let n = e.constructor.clone(e, Gc);
	return dl(n, null), n.afterCloneFrom(e), t || n.resetOnCopyNodeFrom(e), n;
}
function su(e) {
	let t = M(), n = e.getType(), r = Yc(t, n);
	r === void 0 && C(200, e.constructor.name, n);
	let { replace: i, replaceWithKlass: a } = r;
	if (i !== null) {
		let t = i(e), r = t.constructor;
		return a === null ? t instanceof e.constructor && r !== e.constructor || C(202, r.name, r.getType(), e.constructor.name, n) : t instanceof a || C(201, a.name, a.getType(), r.name, r.getType(), e.constructor.name, n), t.__key === e.__key && C(203, e.constructor.name, n, r.name, r.getType()), t;
	}
	return e;
}
function cu(e, t) {
	!ec(e.getParent()) || N(t) || P(t) || C(99);
}
function lu(e) {
	let t = L(e);
	return t === null && C(63, e), t;
}
function uu(e) {
	if (!e || e.isInline()) return !1;
	if (P(e)) return !0;
	if (N(e)) {
		if (e.isShadowRoot()) {
			let t = e.getParent();
			return !(N(t) && t.isShadowRoot());
		}
		return !e.canBeEmpty();
	}
	return !1;
}
function du(e, t, n) {
	n.style.removeProperty("caret-color"), t._blockCursorElement = null;
	let r = e.parentElement;
	r !== null && r.removeChild(e);
}
function fu(e) {
	return vt ? (e || window).getSelection() : null;
}
function pu(e) {
	let t = tu(e);
	return t ? t.getSelection() : null;
}
function mu(e) {
	return Pu(e) && "host" in e;
}
var hu = [];
function gu(e) {
	let t = e.getRootNode();
	if (t === e || !mu(t)) return hu;
	let n = [t], r = t.host;
	for (;;) {
		let e = r.getRootNode();
		if (e === r || !mu(e)) break;
		n.push(e), r = e.host;
	}
	return n;
}
function* _u(e) {
	let t = [e], n;
	for (; n = t.pop();) {
		yield* n.querySelectorAll("[data-lexical-editor=\"true\"]");
		let e = (sl(n) ? n : n.ownerDocument).createTreeWalker(n, NodeFilter.SHOW_ELEMENT), r;
		for (; r = e.nextNode();) r.shadowRoot && t.push(r.shadowRoot);
	}
}
function vu(e) {
	return e === null ? document : e.ownerDocument;
}
function V() {
	let e = Ps();
	return vu(e === null ? null : e._rootElement);
}
function yu(e, t) {
	if (t === null || typeof e.getComposedRanges != "function") return null;
	let n = gu(t);
	if (n.length === 0) return null;
	let r = e.getComposedRanges;
	try {
		let t = r.call(e, { shadowRoots: n })[0];
		if (t !== void 0) return t;
	} catch {}
	try {
		let t = r.apply(e, n)[0];
		if (t !== void 0) return t;
	} catch {}
	return null;
}
function bu(e, t) {
	let n = yu(e, t);
	if (n !== null) {
		let e = Cu(n);
		if (e !== null) return e;
	}
	return e.rangeCount > 0 ? e.getRangeAt(0) : null;
}
function xu(e, t) {
	let n = yu(e, t);
	return n === null ? e : wu(n, Tu(e));
}
function Su(e, t) {
	let n = yu(e, t);
	if (n === null) return {
		points: e,
		range: e.rangeCount > 0 ? e.getRangeAt(0) : null
	};
	let r = Cu(n) ?? (e.rangeCount > 0 ? e.getRangeAt(0) : null);
	return {
		points: wu(n, Tu(e)),
		range: r
	};
}
function Cu(e) {
	let t = e.startContainer.ownerDocument;
	if (t === null) return null;
	let n = t.createRange();
	try {
		return n.setStart(e.startContainer, e.startOffset), n.setEnd(e.endContainer, e.endOffset), n;
	} catch {
		return null;
	}
}
function wu(e, t) {
	let { startContainer: n, startOffset: r, endContainer: i, endOffset: a } = e;
	return t === "backward" ? {
		anchorNode: i,
		anchorOffset: a,
		direction: t,
		focusNode: n,
		focusOffset: r
	} : {
		anchorNode: n,
		anchorOffset: r,
		direction: t,
		focusNode: i,
		focusOffset: a
	};
}
function Tu(e) {
	return e.direction;
}
function Eu(e) {
	let t = e.getRootNode();
	return sl(t) || mu(t) ? t.activeElement : null;
}
function Du(e) {
	let t = e.activeElement;
	for (; t !== null && t.shadowRoot !== null;) {
		let e = t.shadowRoot.activeElement;
		if (e === null) break;
		t = e;
	}
	return t;
}
function Ou(e) {
	let t = e.target;
	if (t !== null && H(t) && t.shadowRoot !== null && typeof e.composedPath == "function") {
		let t = e.composedPath();
		if (t.length > 0) return t[0];
	}
	return t;
}
function ku(e, t) {
	let n = e.getChildAtIndex(t);
	n ??= e, B(e) && C(102);
	let r = (e) => {
		let t = e.getParentOrThrow(), i = B(t), a = e !== n || i ? ou(e) : e;
		if (i) return N(e) && N(a) || C(133), e.insertAfter(a), [
			e,
			a,
			a
		];
		{
			let [n, i, o] = r(t), s = e.getNextSiblings();
			return o.append(a, ...s), [
				n,
				i,
				a
			];
		}
	}, [i, a] = r(n);
	return [i, a];
}
function Au(e) {
	return H(e) && e.tagName === "A";
}
function ju(e) {
	return H(e) && e.tagName === "TR";
}
function Mu(e) {
	return H(e) && (e.tagName === "TD" || e.tagName === "TH");
}
function H(e) {
	return Nu(e) && e.nodeType === 1;
}
function Nu(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function Pu(e) {
	return Nu(e) && e.nodeType === 11;
}
var Fu = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|mark|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var|#text)$/i;
function Iu(e) {
	return !(!H(e) || !e.style.display.startsWith("inline")) || Fu.test(e.nodeName);
}
var Lu = /^(address|article|aside|blockquote|canvas|dd|div|dl|dt|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|header|hr|li|main|nav|noscript|ol|p|pre|section|table|td|tfoot|ul|video)$/i;
function Ru(e) {
	return (!H(e) || !e.style.display.startsWith("inline")) && Lu.test(e.nodeName);
}
function zu(e) {
	if (P(e) && !e.isInline()) return !0;
	if (!N(e) || B(e)) return !1;
	let t = e.getFirstChild(), n = t === null || F(t) || O(t) || t.isInline();
	return !e.isInline() && !1 !== e.canBeEmpty() && n;
}
function U() {
	return M();
}
function Bu(e = U()) {
	return e._config.dom || Rc;
}
function Vu(e, t, n = U()) {
	let r = Bu(n).$getDOMSlot(e, t, n);
	return N(e) && (Wu(r) || C(344, e.getKey(), e.getType())), r;
}
function Hu(e, t, n, r) {
	let i = e.read("latest", () => {
		let r = L(t);
		return r === null ? null : function(e, t, n = U()) {
			let r = Cd(e, t);
			if (r === null) return null;
			let i = n.getElementByKey(r.getKey());
			return i === null ? null : i.parentElement;
		}(r, n, e);
	});
	return i !== null && (i.parentElement !== r && r.appendChild(i), i.style.display = ""), i;
}
function Uu(e, t, n) {
	n.style.display = "none";
	let r = e.getElementByKey(t);
	r !== null && n.parentElement !== r && r.insertBefore(n, r.firstChild);
}
function Wu(e) {
	return e instanceof sn;
}
function Gu(e, t, n = U()) {
	return cl(Vu(e, t, n).element);
}
var Ku = /* @__PURE__ */ new WeakMap(), qu = /* @__PURE__ */ new Map();
function Ju(e) {
	if (!e._readOnly && e.isEmpty()) return qu;
	e._readOnly || C(192);
	let t = Ku.get(e);
	return t || (t = function(e) {
		let t = /* @__PURE__ */ new Map();
		for (let [n, r] of e._nodeMap) {
			let e = r.__type, i = t.get(e);
			i || (i = /* @__PURE__ */ new Map(), t.set(e, i)), i.set(n, r);
		}
		return t;
	}(e), Ku.set(e, t)), t;
}
function Yu(e) {
	let t = e.constructor.clone(e, Gc);
	return t.afterCloneFrom(e), t;
}
function Xu(e) {
	return (t = Yu(e))[Aa] = !0, t;
	var t;
}
function Zu(e, t) {
	let n = e.getAttribute("data-lexical-indent");
	if (n !== null) {
		let e = parseInt(n, 10);
		if (Number.isFinite(e) && e >= 0) return void t.setIndent(e);
	}
	let r = parseInt(e.style.paddingInlineStart, 10) || 0, i = Math.round(r / 40);
	t.setIndent(i);
}
function Qu(e, t) {
	let n = t.getAttribute("dir");
	return n === "ltr" || n === "rtl" ? e.setDirection(n) : e;
}
function $u(e, t) {
	let n = t.style.textAlign;
	return n && n in qt ? e.setFormat(n) : e;
}
function ed(e, t) {
	e.__lexicalUnmanaged = !0, t && t.captureSelection !== void 0 && (e.__lexicalCapturedSelection = t.captureSelection);
}
function td(e) {
	return !0 === e.__lexicalUnmanaged;
}
function nd(e, t = U()) {
	let n = t.isEditable();
	e.contentEditable = n ? "true" : "false", n ? e.__lexicalEditor = t : delete e.__lexicalEditor;
}
function rd(e, t) {
	let n = e;
	for (; n != null;) {
		if (!0 === n.__lexicalCapturedSelection) return !0;
		if (H(n) && n.hasAttribute("data-lexical-slot") || yl(n, t) !== void 0) return !1;
		n = Yl(n);
	}
	return !1;
}
function id(e, t) {
	return function(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}(e, t) && e[t] !== Na[t];
}
var ad = /* @__PURE__ */ new WeakMap(), od = Symbol("lexical.synthesizedGetType");
function sd(e) {
	let t = ad.get(e);
	if (t) return t;
	let n = e.prototype != null && Qt in e.prototype ? e.prototype[Qt]() : void 0, r = function(e) {
		if (!(e === Na || e.prototype instanceof Na)) {
			let t = "<unknown>", n = "<unknown>";
			try {
				t = e.getType();
			} catch {}
			try {
				Hc.version && (n = JSON.parse(Hc.version));
			} catch {}
			C(290, e.name, t, n);
		}
		return e === Qs || e === Xs || e === Na;
	}(e), i = !r && id(e, "getType") ? e.getType : void 0, a = i && !(od in i) ? i.call(e) : void 0, o, s = a;
	if (n) {
		if (a) o = n[a];
		else {
			for (let [e, t] of Object.entries(n)) s = e, o = t;
			if (!o) for (let e of Object.getOwnPropertySymbols(n)) {
				let t = n[e];
				if (t) {
					o = t;
					break;
				}
			}
		}
	}
	if (!r && s) {
		if (!id(e, "getType")) {
			let t = e, n = function() {
				return this === t ? s : Na.getType.call(this);
			};
			n[od] = !0, e.getType = n;
		}
		if (id(e, "clone") || (e.clone = (t, n) => {
			Wc(t);
			let r = new e();
			return n !== Gc && r.afterCloneFrom(t), r;
		}), id(e, "importJSON") || (e.importJSON = o && o.$importJSON || ((t) => ud(e).updateFromJSON(t))), !id(e, "importDOM") && o) {
			let { importDOM: t } = o;
			t && (e.importDOM = () => t);
		}
	}
	let c = {
		klass: e,
		ownNodeConfig: o,
		ownNodeType: s
	};
	return ad.set(e, c), c;
}
function* cd(e) {
	for (let t = e; t && (t === Na || Pa(t.prototype));) {
		let e = sd(t);
		yield e, t = e.ownNodeConfig && e.ownNodeConfig.extends || fd(t);
	}
}
function ld(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let { ownNodeType: e } = sd(r);
		e && (n.set(e, r), t.set(e, /* @__PURE__ */ new Set()));
	}
	for (let [e, r] of n) for (let { ownNodeType: n } of cd(r)) {
		let r = n && t.get(n);
		r && r.add(e);
	}
	return t;
}
function ud(e) {
	let t = U();
	Os();
	let n = t.resolveRegisteredNodeAfterReplacements(t.getRegisteredNode(e)), r = new n.klass();
	return n.replace === null ? r : su(r);
}
var W = (e, t) => {
	let n = e;
	for (; n != null && !ec(n);) {
		if (t(n)) return n;
		n = n.getParent();
	}
	return null;
};
function dd(e, t) {
	let n = [], r = e.__first;
	for (; r !== null;) {
		let e = t === null ? L(r) : t.get(r);
		e ?? C(174), n.push(r), r = e.__next;
	}
	return n;
}
function fd(e) {
	let t = Object.getPrototypeOf(e);
	if (typeof t == "function" && t !== Function.prototype) return t;
	let n = e.prototype && Object.getPrototypeOf(e.prototype);
	return n ? n.constructor : null;
}
var pd = /* @__PURE__ */ new Map();
function md(e) {
	return N(e) || P(e);
}
function hd(e) {
	return N(e) || P(e);
}
function gd(e) {
	let t = e.getLatest();
	return hd(t) ? t.__slotHost : null;
}
function _d(e) {
	let t = gd(e);
	if (t === null) return null;
	let n = L(t);
	return N(n) || P(n) || C(370), n;
}
function vd(e) {
	let t = _d(e);
	if (t === null) return null;
	let n = e.getLatest().__key;
	for (let [e, r] of xd(t)) if (r === n) return e;
	return null;
}
function yd(e) {
	let t = e.getLatest();
	for (; t !== null;) {
		if (gd(t) !== null) return t;
		t = t.getParent();
	}
	return null;
}
function bd(e) {
	if (e === null) return null;
	let t = k(e) ? e.anchor.getNode() : e.getNodes()[0] ?? null;
	return t === null ? null : yd(t);
}
function xd(e) {
	let t = e.getLatest();
	return md(t) && t.__slots !== null ? t.__slots : pd;
}
function Sd(e) {
	return Array.from(xd(e).keys());
}
function Cd(e, t) {
	let n = xd(e).get(t);
	return n === void 0 ? null : L(n);
}
var wd = [
	"__proto__",
	"constructor",
	"prototype"
], Td = Symbol("slotMapOwner");
function Ed(e) {
	let t = e.__slots;
	return t !== null && t[Td] === e || (t = new Map(t), t[Td] = e, e.__slots = t), t;
}
var Dd = /* @__PURE__ */ new WeakMap(), Od = [];
function kd(e) {
	for (let { ownNodeConfig: t } of cd(e)) {
		let e = t && t.slots;
		if (e) return e;
	}
	return Od;
}
function Ad(e) {
	let t = "";
	for (let n of Sd(e)) {
		let r = Cd(e, n);
		r !== null && (t += r.getTextContent());
	}
	return t;
}
function jd(e, t, n) {
	let r = n.get(e), i = n.get(t);
	return r === void 0 ? i === void 0 ? e < t ? -1 : +(e > t) : 1 : i === void 0 ? -1 : r - i;
}
function Md(e) {
	let t = e.__slots;
	if (t === null || t.size < 2) return;
	let n = function(e) {
		let t = Dd.get(e);
		if (t === void 0) {
			let n = kd(e), r = /* @__PURE__ */ new Map();
			for (let t of n) wd.includes(t) && C(371, e.name, t), r.has(t) && C(372, e.name, t), r.set(t, r.size);
			t = r, Dd.set(e, t);
		}
		return t;
	}(e.constructor), r = null, i = !0;
	for (let e of t.keys()) {
		if (r !== null && jd(r, e, n) > 0) {
			i = !1;
			break;
		}
		r = e;
	}
	if (i) return;
	let a = Array.from(t).sort(([e], [t]) => jd(e, t, n));
	t.clear();
	for (let [e, n] of a) t.set(e, n);
}
function Nd(e, t, n) {
	t !== "__proto__" && t !== "constructor" && t !== "prototype" || C(373, t);
	let r = e.getLatest();
	if (r.__slots !== null && r.__slots.get(t) === n.getLatest().__key) return r;
	(!N(n) && !P(n) || n.isInline()) && C(374, n.__key);
	let i = e.getWritable(), a = Ed(i), o = a.get(t);
	o !== void 0 && Fd(o);
	let s = n.getWritable(), c = _d(s);
	if (c !== null) {
		let e = vd(s);
		e !== null && Ed(c.getWritable()).delete(e), s.__slotHost = null;
	}
	return fl(s), s.__slotHost = i.__key, a.set(t, s.__key), Md(i), M()._slotsUsed = !0, As()._slotsUsed = !0, i;
}
function Pd(e, t) {
	let n = e.getWritable();
	if (n.__slots === null) return n;
	let r = n.__slots.get(t);
	return r !== void 0 && (Fd(r), Ed(n).delete(t)), n;
}
function Fd(e) {
	let t = L(e);
	if (t === null) return;
	let n = t.getWritable();
	hd(n) || C(377, e), n.__slotHost = null, n.remove();
}
var Id = {
	next: "previous",
	previous: "next"
}, Ld = class {
	origin;
	constructor(e) {
		this.origin = e;
	}
	[Symbol.iterator]() {
		return df({
			hasNext: Kd,
			initial: this.getAdjacentCaret(),
			map: (e) => e,
			step: (e) => e.getAdjacentCaret()
		});
	}
	getAdjacentCaret() {
		return G(this.getNodeAtCaret(), this.direction);
	}
	getSiblingCaret() {
		return G(this.origin, this.direction);
	}
	remove() {
		let e = this.getNodeAtCaret();
		return e && e.remove(), this;
	}
	replaceOrInsert(e, t) {
		let n = this.getNodeAtCaret();
		return e.is(this.origin) || e.is(n) || (n === null ? this.insert(e) : n.replace(e, t)), this;
	}
	splice(e, t, n = "next") {
		let r = n === this.direction ? t : Array.from(t).reverse(), i = this, a = this.getParentAtCaret(), o = /* @__PURE__ */ new Map();
		for (let t = i.getAdjacentCaret(); t !== null && o.size < e; t = t.getAdjacentCaret()) {
			let e = t.origin.getWritable();
			o.set(e.getKey(), e);
		}
		for (let e of r) {
			if (o.size > 0) {
				let t = i.getNodeAtCaret();
				if (t) {
					if (o.delete(t.getKey()), o.delete(e.getKey()), !(t.is(e) || i.origin.is(e))) {
						let n = e.getParent();
						n && n.is(a) && e.remove(), t.replace(e);
					}
				} else t === null && C(263, Array.from(o).join(" "));
			} else i.insert(e);
			i = G(e, this.direction);
		}
		for (let e of o.values()) e.remove();
		return this;
	}
}, Rd = class e extends Ld {
	type = "child";
	getLatest() {
		let e = this.origin.getLatest();
		return e === this.origin ? this : ef(e, this.direction);
	}
	getParentCaret(e = "root") {
		return G(Vd(this.getParentAtCaret(), e), this.direction);
	}
	getFlipped() {
		let e = Bd(this.direction);
		return G(this.getNodeAtCaret(), e) || ef(this.origin, e);
	}
	getParentAtCaret() {
		return this.origin;
	}
	getChildCaret() {
		return this;
	}
	isSameNodeCaret(t) {
		return t instanceof e && this.direction === t.direction && this.origin.is(t.origin);
	}
	isSamePointCaret(e) {
		return this.isSameNodeCaret(e);
	}
}, zd = {
	root: ec,
	shadowRoot: B
};
function Bd(e) {
	return Id[e];
}
function Vd(e, t = "root") {
	return e === null || zd[t](e) ? null : gd(e) === null ? e : null;
}
var Hd = class e extends Ld {
	type = "sibling";
	getLatest() {
		let e = this.origin.getLatest();
		return e === this.origin ? this : G(e, this.direction);
	}
	getSiblingCaret() {
		return this;
	}
	getParentAtCaret() {
		return this.origin.getParent();
	}
	getChildCaret() {
		return N(this.origin) ? ef(this.origin, this.direction) : null;
	}
	getParentCaret(e = "root") {
		return G(Vd(this.getParentAtCaret(), e), this.direction);
	}
	getFlipped() {
		let e = Bd(this.direction);
		return G(this.getNodeAtCaret(), e) || ef(this.origin.getParentOrThrow(), e);
	}
	isSamePointCaret(t) {
		return t instanceof e && this.direction === t.direction && this.origin.is(t.origin);
	}
	isSameNodeCaret(t) {
		return (t instanceof e || t instanceof Ud) && this.direction === t.direction && this.origin.is(t.origin);
	}
}, Ud = class e extends Ld {
	type = "text";
	offset;
	constructor(e, t) {
		super(e), this.offset = t;
	}
	getLatest() {
		let e = this.origin.getLatest();
		return e === this.origin ? this : Zd(e, this.direction, this.offset);
	}
	getParentAtCaret() {
		return this.origin.getParent();
	}
	getChildCaret() {
		return null;
	}
	getParentCaret(e = "root") {
		return G(Vd(this.getParentAtCaret(), e), this.direction);
	}
	getFlipped() {
		return Zd(this.origin, Bd(this.direction), this.offset);
	}
	isSamePointCaret(t) {
		return t instanceof e && this.direction === t.direction && this.origin.is(t.origin) && this.offset === t.offset;
	}
	isSameNodeCaret(t) {
		return (t instanceof Hd || t instanceof e) && this.direction === t.direction && this.origin.is(t.origin);
	}
	getSiblingCaret() {
		return G(this.origin, this.direction);
	}
};
function Wd(e) {
	return e instanceof Ud;
}
function Gd(e) {
	return e instanceof Ld;
}
function Kd(e) {
	return e instanceof Hd;
}
function qd(e) {
	return e instanceof Rd;
}
var Jd = {
	next: class extends Ud {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getNextSibling();
		}
		insert(e) {
			return this.origin.insertAfter(e), this;
		}
	},
	previous: class extends Ud {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getPreviousSibling();
		}
		insert(e) {
			return this.origin.insertBefore(e), this;
		}
	}
}, Yd = {
	next: class extends Hd {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getNextSibling();
		}
		insert(e) {
			return this.origin.insertAfter(e), this;
		}
	},
	previous: class extends Hd {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getPreviousSibling();
		}
		insert(e) {
			return this.origin.insertBefore(e), this;
		}
	}
}, Xd = {
	next: class extends Rd {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getFirstChild();
		}
		insert(e) {
			return this.origin.splice(0, 0, [e]), this;
		}
	},
	previous: class extends Rd {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getLastChild();
		}
		insert(e) {
			return this.origin.splice(this.origin.getChildrenSize(), 0, [e]), this;
		}
	}
};
function G(e, t) {
	return e ? new Yd[t](e) : null;
}
function Zd(e, t, n) {
	return e ? new Jd[t](e, Qd(e, n)) : null;
}
function Qd(e, t, n = "error") {
	let r = e.getTextContentSize(), i = t === "next" ? r : t === "previous" ? 0 : t;
	return (i < 0 || i > r) && (n !== "clamp" && _t(284, String(t), String(r), e.getKey()), i = i < 0 ? 0 : r), i;
}
function $d(e, t) {
	return new af(e, t);
}
function ef(e, t) {
	return N(e) ? new Xd[t](e) : null;
}
function tf(e) {
	return e && e.getChildCaret() || e;
}
function nf(e) {
	return e && tf(e.getAdjacentCaret());
}
var rf = class e {
	type = "node-caret-range";
	direction;
	anchor;
	focus;
	constructor(e, t, n) {
		this.anchor = e, this.focus = t, this.direction = n;
	}
	getLatest() {
		let t = this.anchor.getLatest(), n = this.focus.getLatest();
		return t === this.anchor && n === this.focus ? this : new e(t, n, this.direction);
	}
	isCollapsed() {
		return this.anchor.isSamePointCaret(this.focus);
	}
	getTextSlices() {
		let e = (e) => {
			let t = this[e].getLatest();
			return Wd(t) ? function(e, t) {
				let { direction: n, origin: r } = e;
				return $d(e, Qd(r, t === "focus" ? Bd(n) : n) - e.offset);
			}(t, e) : null;
		}, t = e("anchor"), n = e("focus");
		if (t && n) {
			let { caret: e } = t, { caret: r } = n;
			if (e.isSameNodeCaret(r)) return [$d(e, r.offset - e.offset), null];
		}
		return [t, n];
	}
	iterNodeCarets(e = "root") {
		let t = Wd(this.anchor) ? this.anchor.getSiblingCaret() : this.anchor.getLatest(), n = this.focus.getLatest(), r = Wd(n), i = (t) => t.isSameNodeCaret(n) ? null : nf(t) || t.getParentCaret(e);
		return df({
			hasNext: (e) => e !== null && !(r && n.isSameNodeCaret(e)),
			initial: t.isSameNodeCaret(n) ? null : i(t),
			map: (e) => e,
			step: i
		});
	}
	[Symbol.iterator]() {
		return this.iterNodeCarets("root");
	}
}, af = class {
	type = "slice";
	caret;
	distance;
	constructor(e, t) {
		this.caret = e, this.distance = t;
	}
	getSliceIndices() {
		let { distance: e, caret: { offset: t } } = this, n = t + e;
		return n < t ? [n, t] : [t, n];
	}
	getTextContent() {
		let [e, t] = this.getSliceIndices();
		return this.caret.origin.getTextContent().slice(e, t);
	}
	getTextContentSize() {
		return Math.abs(this.distance);
	}
	removeTextSlice() {
		let { caret: { origin: e, direction: t } } = this, [n, r] = this.getSliceIndices(), i = e.getTextContent();
		return Zd(e.setTextContent(i.slice(0, n) + i.slice(r)), t, n);
	}
};
function of(e) {
	return e instanceof af;
}
function sf(e, t) {
	return e.direction === t ? e : e.getFlipped();
}
function cf(e) {
	return uf(e, sf(ef(Cl(), Bd(e.direction)), e.direction));
}
function lf(e) {
	return uf(e, e);
}
function uf(e, t) {
	return e.direction !== t.direction && C(265), new rf(e, t, e.direction);
}
function df(e) {
	let { initial: t, hasNext: n, step: r, map: i } = e, a = t;
	return {
		[Symbol.iterator]() {
			return this;
		},
		next() {
			if (!n(a)) return {
				done: !0,
				value: void 0
			};
			let e = {
				done: !1,
				value: i(a)
			};
			return a = r(a), e;
		}
	};
}
function ff(e, t) {
	let n = gf(e.origin, t.origin);
	switch (n === null && C(275, e.origin.getKey(), t.origin.getKey()), n.type) {
		case "same": {
			let n = e.type === "text", r = t.type === "text";
			return n && r ? function(e, t) {
				return Math.sign(e - t);
			}(e.offset, t.offset) : e.type === t.type ? 0 : n ? -1 : r ? 1 : e.type === "child" ? -1 : 1;
		}
		case "ancestor": return e.type === "child" ? -1 : 1;
		case "descendant": return t.type === "child" ? 1 : -1;
		case "branch": return pf(n);
	}
}
function pf(e) {
	let { a: t, b: n } = e, r = t.__key, i = n.__key, a = t, o = n;
	for (; a && o; a = a.getNextSibling(), o = o.getNextSibling()) {
		if (a.__key === i) return -1;
		if (o.__key === r) return 1;
	}
	return a === null ? 1 : -1;
}
function mf(e, t) {
	return t.is(e);
}
function hf(e) {
	return N(e) ? [e.getLatest(), null] : [e.getParent(), e.getLatest()];
}
function gf(e, t) {
	if (e.is(t)) return {
		commonAncestor: e,
		type: "same"
	};
	let n = /* @__PURE__ */ new Map();
	for (let [t, r] = hf(e); t; r = t, t = t.getParent()) n.set(t, r);
	for (let [r, i] = hf(t); r; i = r, r = r.getParent()) {
		let a = n.get(r);
		if (a !== void 0) return a === null ? (mf(e, r) || C(276), {
			commonAncestor: r,
			type: "ancestor"
		}) : i === null ? (mf(t, r) || C(277), {
			commonAncestor: r,
			type: "descendant"
		}) : ((N(a) || mf(e, a)) && (N(i) || mf(t, i)) && r.is(a.getParent()) && r.is(i.getParent()) || C(278), {
			a,
			b: i,
			commonAncestor: r,
			type: "branch"
		});
	}
	return null;
}
function _f(e) {
	return e;
}
function vf(...e) {
	return e;
}
function yf(...e) {
	return e;
}
function bf(e) {
	return e;
}
function xf(e, t) {
	if (!t || e === t) return e;
	for (let n in t) if (e[n] !== t[n]) return {
		...e,
		...t
	};
	return e;
}
function Sf(...e) {
	let t = [];
	for (let n of e) if (n && typeof n == "string") for (let [e] of n.matchAll(/\S+/g)) t.push(e);
	return t;
}
function Cf(e, ...t) {
	let n = Sf(...t);
	n.length > 0 && e.classList.add(...n);
}
function wf(e, ...t) {
	let n = Sf(...t);
	n.length > 0 && e.classList.remove(...n);
}
function Tf(...e) {
	return () => {
		for (let t = e.length - 1; t >= 0; t--) e[t]();
		e.length = 0;
	};
}
function Ef(e, t, n) {
	return Tf(...Object.entries(t).map(([t, r]) => Ji(e, t, r, n)));
}
function Df(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function Of(e) {
	let t = "";
	for (let n in e) n && (t += `${n}: ${e[n]};`);
	return t;
}
function kf(e) {
	let t = U().getElementByKey(e.getKey());
	if (t === null) return null;
	let n = t.ownerDocument.defaultView;
	return n === null ? null : n.getComputedStyle(t);
}
function Af(e) {
	let t = ec(e) ? e : e.getParent();
	return t && kf(t);
}
function jf(e) {
	let t = Af(e);
	return t !== null && t.direction === "rtl";
}
function Mf(e, t, n = "self") {
	let r = e.getStartEndPoints();
	if (t.isSelected(e) && !al(t) && r !== null) {
		let [i, a] = r, o = e.isBackward(), s = i.getNode(), c = a.getNode(), l = t.is(s), u = t.is(c);
		if (l || u) {
			let [r, i] = No(e), a = s.is(c), l = t.is(o ? c : s), u = t.is(o ? s : c), d, f = 0;
			a ? (f = r > i ? i : r, d = r > i ? r : i) : l ? (f = o ? i : r, d = void 0) : u && (f = 0, d = o ? r : i);
			let p = t.__text.slice(f, d);
			p !== t.__text && (n === "clone" && (t = Xu(t)), t.__text = p);
		}
	}
	return t;
}
function Nf(e) {
	if (e.type === "text") return e.offset === e.getNode().getTextContentSize();
	let t = e.getNode();
	return N(t) || Df(177), e.offset === t.getChildrenSize();
}
function Pf(e, t) {
	(k(e) ? e.isCollapsed() : O(e) || N(e)) || Df(280);
	let n = qa(k(e) ? e.style : O(e) ? e.getStyle() : e.getTextStyle()), r = Of(Object.entries(t).reduce((t, [r, i]) => (typeof i == "function" ? t[r] = i(n[r], e) : i === null ? delete t[r] : t[r] = i, t), { ...n }));
	k(e) || O(e) ? e.setStyle(r) : e.setTextStyle(r);
}
function Ff(e, t) {
	let n = /* @__PURE__ */ new Set();
	if (k(e) && e.isCollapsed()) {
		Pf(e, t);
		let r = e.anchor.getNode();
		N(r) && r.isEmpty() && (n.add(r.getKey()), Pf(r, t));
	}
	If((e) => {
		Pf(e, t);
	});
	let r = e.getNodes();
	if (r.length > 0) for (let e of r) {
		if (!N(e) || !e.canBeEmpty() || e.getChildrenSize() !== 0) continue;
		let r = e.getKey();
		n.has(r) || (n.add(r), Pf(e, t));
	}
}
function If(e) {
	let t = j();
	if (!t) return;
	let n = /* @__PURE__ */ new Map(), r = (e) => n.get(e.getKey()) || [0, e.getTextContentSize()];
	if (k(t)) for (let e of _c(t).getTextSlices()) e && n.set(e.caret.origin.getKey(), e.getSliceIndices());
	let i = t.getNodes();
	for (let t of i) {
		if (!O(t) || !t.canHaveFormat()) continue;
		let [n, i] = r(t);
		i !== n && (al(t) || n === 0 && i === t.getTextContentSize() ? e(t) : e(t.splitText(n, i)[n === 0 ? 0 : 1]));
	}
	k(t) && t.anchor.type === "text" && t.focus.type === "text" && t.anchor.key === t.focus.key && Lf(t);
}
function Lf(e) {
	if (e.isBackward()) {
		let { anchor: t, focus: n } = e, { key: r, offset: i, type: a } = t;
		t.set(n.key, n.offset, n.type), n.set(r, i, a);
	}
}
function Rf(e, t) {
	let n = e.getFormatType(), r = e.getIndent();
	n !== t.getFormatType() && t.setFormat(n), r !== t.getIndent() && t.setIndent(r);
}
function zf(e, t, n) {
	let r = pc(e, n);
	if (Cc(r)) return !1;
	for (; r; r = r.getParentCaret()) {
		let e = r.getParentAtCaret();
		if (!e || r.getNodeAtCaret()) return !1;
		if (t.is(e)) return !0;
	}
	return !1;
}
function Bf(e, t, n = Rf) {
	if (!e) return;
	let r = e.getStartEndPoints(), i = !1, a = null, o = /* @__PURE__ */ new Map();
	if (r) {
		let [t, n] = r, s = W(t.getNode(), zu);
		a = W(n.getNode(), zu);
		let c = e.isBackward() ? "previous" : "next";
		i = N(a) && !a.is(s) && function(e, t, n) {
			let r = e.getNode();
			return (!N(r) || !r.isEmpty()) && zf(e, t, n);
		}(n, a, Bd(c)), N(s) && o.set(s.getKey(), s), N(a) && !i && o.set(a.getKey(), a);
	}
	for (let t of e.getNodes()) if (N(t) && zu(t)) {
		if (i && t.is(a)) continue;
		o.set(t.getKey(), t);
	} else if (!r) {
		let e = W(t, zu);
		N(e) && o.set(e.getKey(), e);
	}
	for (let e of o.values()) {
		if (_d(e) !== null) continue;
		let r = t();
		n(e, r), e.replace(r, !0);
	}
}
function Vf(e) {
	let t = Hf(e);
	return t !== null && t.writingMode === "vertical-rl";
}
function Hf(e) {
	let t = e.anchor.getNode();
	return N(t) ? kf(t) : Af(t);
}
function Uf(e, t) {
	let n = Vf(e) ? !t : t;
	Gf(e) && (n = !n);
	let r = pc(e.focus, n ? "previous" : "next");
	if (Cc(r)) return !1;
	if (Wd(r) && !vo(r.origin) && r.origin.isUnmergeable()) {
		let e = r.getNodeAtCaret();
		if (O(e) && !vo(e)) return !0;
	}
	for (let e of cf(r)) {
		if (qd(e)) return !e.origin.isInline();
		if (!N(e.origin)) {
			if (P(e.origin)) return !0;
			break;
		}
	}
	return !1;
}
function Wf(e, t, n, r) {
	e.modify(t ? "extend" : "move", n, r);
}
function Gf(e) {
	let t = Hf(e);
	return t !== null && t.direction === "rtl";
}
function Kf(e, t, n) {
	let r = Gf(e), i;
	i = Vf(e) || r ? !n : n, Wf(e, t, i, "character");
}
function qf(e, t, n) {
	let r = qa(e.getStyle());
	return r !== null && r[t] || n;
}
function Jf(e, t, n = "") {
	let r = null, i = e.getNodes(), a, o;
	if (k(e)) {
		if (e.isCollapsed() && e.style !== "") {
			let n = qa(e.style);
			if (n !== null && t in n) return n[t];
		}
		let { anchor: n, focus: r } = e, i = e.isBackward(), s = i ? r.getNode() : n.getNode(), c = i ? n.getNode() : r.getNode(), l = i ? r.offset : n.offset, u = i ? n.offset : r.offset;
		O(s) && l === s.getTextContentSize() && (a = s), u === 0 && (o = c);
	}
	for (let e = 0; e < i.length; e++) {
		let s = i[e];
		if (O(s) && !s.is(e === 0 ? a : o)) {
			let e = qf(s, t, n);
			if (r === null) r = e;
			else if (r !== e) {
				r = "";
				break;
			}
		}
	}
	return r === null ? n : r;
}
var Yf = qa;
function Xf(e, t) {
	let n = {
		...e,
		...t
	};
	for (let [r, i] of Object.entries(t)) Zf(e[r], i) && (n[r] = Xf(e[r], i));
	return n;
}
function Zf(...e) {
	return e.every((e) => e && e.constructor == Object);
}
var Qf = class {
	#e = {};
	constructor(...e) {
		this.merge(...e);
	}
	merge(...e) {
		return this.#e = e.reduce(Xf, this.#e);
	}
	get(e) {
		return e.split(".").reduce((e, t) => e[t], this.#e);
	}
}, $f = new Qf({
	attachmentTagName: "action-text-attachment",
	attachmentContentTypeNamespace: "actiontext",
	authenticatedUploads: !1,
	extensions: []
}), ep = new Qf({ default: {
	attachments: !0,
	markdown: !0,
	multiLine: !0,
	permittedAttachmentTypes: null,
	richText: !0,
	toolbar: { upload: "both" },
	headings: [
		"h2",
		"h3",
		"h4"
	],
	highlight: {
		buttons: {
			color: [
				{
					value: "var(--highlight-1)",
					label: "Yellow"
				},
				{
					value: "var(--highlight-2)",
					label: "Orange"
				},
				{
					value: "var(--highlight-3)",
					label: "Red"
				},
				{
					value: "var(--highlight-4)",
					label: "Magenta"
				},
				{
					value: "var(--highlight-5)",
					label: "Purple"
				},
				{
					value: "var(--highlight-6)",
					label: "Blue"
				},
				{
					value: "var(--highlight-7)",
					label: "Green"
				},
				{
					value: "var(--highlight-8)",
					label: "Sand"
				},
				{
					value: "var(--highlight-9)",
					label: "Gray"
				}
			],
			"background-color": [
				{
					value: "var(--highlight-bg-1)",
					label: "Yellow"
				},
				{
					value: "var(--highlight-bg-2)",
					label: "Orange"
				},
				{
					value: "var(--highlight-bg-3)",
					label: "Red"
				},
				{
					value: "var(--highlight-bg-4)",
					label: "Magenta"
				},
				{
					value: "var(--highlight-bg-5)",
					label: "Purple"
				},
				{
					value: "var(--highlight-bg-6)",
					label: "Blue"
				},
				{
					value: "var(--highlight-bg-7)",
					label: "Green"
				},
				{
					value: "var(--highlight-bg-8)",
					label: "Sand"
				},
				{
					value: "var(--highlight-bg-9)",
					label: "Gray"
				}
			]
		},
		permit: {
			color: [],
			"background-color": []
		}
	}
} }), tp = {
	global: $f,
	presets: ep,
	configure({ global: e, ...t }) {
		e && $f.merge(e), ep.merge(t);
	}
}, np = ["url"], rp = "(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix", ip = /^[a-z][a-z0-9+.-]*$/, ap = /^(?:\w+script|data)$/i;
function op(e = []) {
	let t = [rp, ...e.map((e) => String(e).toLowerCase()).filter((e) => ip.test(e) && !ap.test(e)).map((e) => e.replace(/[.+-]/g, "\\$&"))].join("|");
	return RegExp(`^(?:(?:${t}):|[^a-z]|[a-z+.-]+(?:[^a-z+.:-]|$))`, "i");
}
var sp = op(), cp = /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g, lp = /^data:/i;
function up(e) {
	return e === tp.global.get("attachmentTagName");
}
function dp(e, t) {
	if (!np.includes(t.attrName) || !t.attrValue) return;
	let n = String(t.attrValue);
	sp.test(n.replace(cp, "")) || up(e?.nodeName?.toLowerCase()) && lp.test(n) || (t.keepAttr = !1);
}
var fp = !1, pp = null;
function mp() {
	return fp ||= (pp = hp(), !0), pp;
}
function hp() {
	let e = window.trustedTypes;
	if (typeof e?.createPolicy != "function") return null;
	try {
		return e.createPolicy("lexxy", {
			createHTML: (e) => e,
			createScriptURL: (e) => e
		});
	} catch {
		return console.warn("TrustedTypes policy lexxy could not be created."), null;
	}
}
var gp = ht(window), _p = [
	"alt",
	"class",
	"contenteditable",
	"href",
	"src",
	"style",
	"title"
], vp = { img: ["width", "height"] }, yp = ["color", "background-color"];
function bp(e, t) {
	if (t.attrName === "style" && t.attrValue) {
		let e = { ...Yf(t.attrValue) }, n = {};
		for (let t in e) if (yp.includes(t)) n[t] = e[t];
		else {
			let r = h(t, e[t]);
			r !== null && (n[t] = r);
		}
		Object.keys(n).length ? t.attrValue = Of(n) : t.keepAttr = !1;
	}
}
gp.addHook("uponSanitizeAttribute", bp), gp.addHook("uponSanitizeAttribute", dp);
var xp = ["data-controller", "data-action"];
function Sp(e, t) {
	xp.includes(t.attrName) && (t.keepAttr = !1);
}
gp.addHook("uponSanitizeAttribute", Sp), gp.addHook("uponSanitizeElement", (e, t) => {
	(t.tagName === "strong" || t.tagName === "em") && e.removeAttribute("class");
});
function Cp(e = null) {
	let t = {
		ADD_URI_SAFE_ATTR: [
			"caption",
			"filename",
			...np
		],
		SAFE_FOR_XML: !1,
		FORBID_ATTR: ["data-controller", "data-action"]
	};
	if (e) {
		let { uriSafeSchemes: n, ...r } = wp(e);
		n.length && (t.ALLOWED_URI_REGEXP = op(n)), Object.assign(t, r);
	}
	return t.TRUSTED_TYPES_POLICY = mp(), t;
}
function wp(e) {
	let t = Object.create(null), n = [];
	for (let r of e) {
		let e = String(r.tag ?? r).toLowerCase(), i = (r.attributes ?? []).map((e) => e.toLowerCase());
		t[e] ||= [], t[e].push(...i), n.push(...r.uriSafeSchemes ?? []);
	}
	for (let [e, n] of Object.entries(vp)) t[e] && t[e].push(...n);
	return {
		ALLOWED_TAGS: Object.keys(t),
		ALLOWED_ATTR: _p,
		ADD_ATTR: (e, n) => t[n]?.includes(e),
		uriSafeSchemes: n
	};
}
function Tp() {
	return document.head.querySelector("meta[name=csp-nonce]")?.content;
}
function K(e, t, n, r) {
	e.addEventListener(t, n, r);
	let i = new WeakRef(e), a = new WeakRef(n);
	return function() {
		let e = a.deref();
		e && i.deref()?.removeEventListener(t, e, r);
	};
}
var Ep = class {
	#e = [];
	track(...e) {
		this.#e.push(...e);
	}
	dispose() {
		for (; this.#e.length;) this.#e.pop()();
	}
};
function Dp(e) {
	return (t) => {
		let n = e(t);
		return n && t.preventDefault(), n;
	};
}
function q(e, t, n = "") {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t || {})) e === "dataset" ? Object.entries(n).forEach(([e, t]) => r.dataset[e] = t) : e in r ? r[e] = n : n != null && r.setAttribute(e, n);
	return n && (r.innerHTML = n), r;
}
function Op(e) {
	return new DOMParser().parseFromString(e, "text/html");
}
function kp(e, t, n) {
	let r = n ? n.split(".").pop().toLowerCase() : "unknown";
	return q("figure", {
		className: `attachment attachment--${t ? "preview" : "file"} attachment--${r}`,
		"data-content-type": e
	});
}
function Ap(e) {
	return e.startsWith("image/") && !e.includes("svg");
}
function jp(e, t, n = null, r = !1) {
	return e.dispatchEvent(new CustomEvent(t, {
		bubbles: !0,
		detail: n,
		cancelable: r
	}));
}
function Mp(e) {
	for (let t of e.querySelectorAll("body > :not(h1, h2, h3, h4, h5, h6) + *, blockquote > :not(h1, h2, h3, h4, h5, h6) + *")) {
		let n = e.createElement("p");
		n.appendChild(e.createElement("br")), t.before(n);
	}
}
function Np(e) {
	return `${e}-${Math.random().toString(36).slice(2, 10)}`;
}
function Pp(e = "") {
	return Op(e).body.textContent.trim();
}
function Fp(e) {
	return e && !e.disabled && Ip(e);
}
function Ip(e, t) {
	if (e.checkVisibility) return e.checkVisibility(t);
	if (t) throw Error("Polyfilled checkVisibility does not support options");
	return !!e.offsetParent;
}
function Lp(e) {
	return e instanceof PointerEvent && e.pointerId === -1;
}
function Rp(e, t) {
	if (t.key !== "Tab") return;
	let n = Array.from(e.querySelectorAll("a[href], area[href], button, input:not([type='hidden']), select, textarea, iframe, object, embed, [contenteditable]:not([contenteditable='false']), [tabindex], summary, audio[controls], video[controls]")).filter((e) => e.tabIndex >= 0 && !e.matches(":disabled") && !e.closest("[inert]") && Fp(e)).sort((e, t) => e.tabIndex > 0 && t.tabIndex > 0 ? e.tabIndex - t.tabIndex : e.tabIndex > 0 ? -1 : +(t.tabIndex > 0)), r = n[0], i = n.at(-1);
	t.shiftKey && document.activeElement === r ? (t.preventDefault(), i.focus()) : !t.shiftKey && document.activeElement === i && (t.preventDefault(), r.focus());
}
function zp(e, t, { orientation: n = "horizontal", wrap: r = !1 } = {}) {
	let i = document.activeElement;
	e.includes(i) && new Bp(e, t.key, {
		orientation: n,
		wrap: r
	}).selectNext(i) && t.preventDefault();
}
var Bp = class {
	constructor(e, t, { orientation: n, wrap: r }) {
		this.elements = e, this.key = t, this.orientation = n, this.wrap = r;
	}
	selectNext(e) {
		let t = this.#e(e);
		if (t) {
			let e = this.elements.filter((e) => e !== t);
			return this.#f(e), this.#d(t), !0;
		}
		return !1;
	}
	#e(e) {
		switch (this.#t(this.key)) {
			case "next": return this.#o(e);
			case "previous": return this.#s(e);
			case "first": return this.#i();
			case "last": return this.#a();
		}
	}
	#t(e) {
		if (e === "Home") return "first";
		if (e === "End") return "last";
		if (this.#n.includes(e)) return "next";
		if (this.#r.includes(e)) return "previous";
	}
	get #n() {
		return this.orientation === "both" ? ["ArrowRight", "ArrowDown"] : ["ArrowRight"];
	}
	get #r() {
		return this.orientation === "both" ? ["ArrowLeft", "ArrowUp"] : ["ArrowLeft"];
	}
	#i(e = this.elements) {
		return e.find(Fp);
	}
	#a(e = this.elements) {
		return e.findLast(Fp);
	}
	#o(e) {
		let t = this.elements.slice(this.#u(e) + 1);
		return this.#i(t) ?? this.#c();
	}
	#s(e) {
		let t = this.elements.slice(0, this.#u(e));
		return this.#a(t) ?? this.#l();
	}
	#c() {
		return this.wrap ? this.#i() : void 0;
	}
	#l() {
		return this.wrap ? this.#a() : void 0;
	}
	#u(e) {
		return this.elements.indexOf(e);
	}
	#d(e) {
		Fp(e) && (e.tabIndex = 0, e.focus());
	}
	#f(e) {
		e.forEach((e) => e.tabIndex = -1);
	}
}, Vp = {
	bold: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.05273 1.88232C10.6866 1.88237 12.0033 2.20353 12.9529 2.89673L13.1272 3.0293C13.974 3.70864 14.4008 4.63245 14.4009 5.76562C14.4008 6.49354 14.2316 7.15281 13.8845 7.73145C13.6683 8.09188 13.3997 8.40162 13.0818 8.66016C13.5902 8.92606 14.0196 9.28599 14.3635 9.74121C14.8586 10.3834 15.0945 11.1743 15.0945 12.0879C15.0944 13.3698 14.5922 14.3931 13.5879 15.1106L13.5857 15.1128C12.5967 15.805 11.196 16.125 9.43799 16.125H3.10547V1.88232L9.05273 1.88232ZM6.36108 13.4084H9.28418C10.224 13.4084 10.8634 13.2491 11.2581 12.9851C11.6259 12.7389 11.8198 12.3768 11.8198 11.8367C11.8197 11.2968 11.6259 10.9351 11.2581 10.689C10.8634 10.425 10.2241 10.2649 9.28418 10.2649H6.36108V13.4084ZM6.36108 7.56812H8.78247C9.5163 7.56809 10.0547 7.45371 10.429 7.25757L10.5791 7.16895C10.9438 6.92178 11.1255 6.57934 11.1255 6.09302C11.1254 5.59017 10.9414 5.25227 10.5835 5.02002L10.5784 5.01636L10.5732 5.01343C10.1994 4.75387 9.61878 4.59818 8.78247 4.59814H6.36108V7.56812Z\"/>\n  </svg>",
	italic: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M14.1379 3.91187L14.1086 4.06421H11.4668L9.49805 13.9431H12.0981L11.7473 15.7852L11.7188 15.9375H4.16675L4.51758 14.0955L4.54614 13.9431H7.18799L9.17505 4.06421H6.55664L6.90747 2.22217L6.93677 2.06982H14.4888L14.1379 3.91187Z\"/>\n  </svg>",
	strikethrough: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M14.3723 11.8015C14.3771 11.8858 14.3811 11.9756 14.3811 12.0681C14.3811 12.811 14.1777 13.4959 13.7725 14.1174L13.7717 14.1189C13.3624 14.7329 12.7463 15.2162 11.9377 15.5742L11.9348 15.5757C11.1214 15.9223 10.1306 16.092 8.96997 16.092C7.9356 16.092 6.93308 15.9348 5.96338 15.6204L5.96045 15.6189C5.00593 15.292 4.24112 14.8699 3.67676 14.3459L3.57568 14.2522L3.63501 14.1277L4.45605 12.397L4.64282 12.5654C5.13492 13.0083 5.76733 13.3759 6.54492 13.6648C7.33475 13.9406 8.14322 14.0786 8.96997 14.0786C10.0731 14.0786 10.8638 13.8932 11.3708 13.5513C11.8757 13.1982 12.1172 12.7464 12.1172 12.1838C12.1172 12.0662 12.1049 11.9556 12.0828 11.8513L12.0344 11.625H14.3621L14.3723 11.8015Z\"/>\n    <path d=\"M9.2981 1.91602C10.111 1.91604 10.9109 2.02122 11.6975 2.23096C12.4855 2.44111 13.1683 2.74431 13.7417 3.14429L13.8655 3.23071L13.8083 3.36987L13.1726 4.91235L13.0869 5.1189L12.8987 4.99878C12.3487 4.64881 11.761 4.38633 11.1365 4.21143L11.1328 4.20996C10.585 4.04564 10.0484 3.95419 9.52295 3.93384L9.2981 3.92944C8.22329 3.92944 7.44693 4.12611 6.94043 4.49121C6.44619 4.85665 6.20874 5.31616 6.20874 5.88135L6.21533 6.03296C6.24495 6.37662 6.37751 6.65526 6.61011 6.87964L6.72144 6.97632C6.98746 7.19529 7.30625 7.37584 7.68018 7.51538L8.05151 7.63184C8.45325 7.75061 8.94669 7.87679 9.53247 8.01123L9.53467 8.01196C10.1213 8.15305 10.6426 8.29569 11.0991 8.4375H15C15.5178 8.4375 15.9375 8.85723 15.9375 9.375C15.9375 9.89277 15.5178 10.3125 15 10.3125H3C2.48223 10.3125 2.0625 9.89277 2.0625 9.375C2.0625 8.85723 2.48223 8.4375 3 8.4375H4.93726C4.83783 8.34526 4.74036 8.24896 4.64795 8.146L4.64502 8.14233C4.1721 7.58596 3.94482 6.85113 3.94482 5.95825C3.94483 5.20441 4.14059 4.51965 4.53369 3.90967L4.53516 3.90747C4.94397 3.29427 5.55262 2.81114 6.34863 2.45288C7.15081 2.0919 8.13683 1.91602 9.2981 1.91602Z\"/>\n  </svg>",
	underline: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M14 14C14.5523 14 15 14.4477 15 15C15 15.5523 14.5523 16 14 16H4C3.44772 16 3 15.5523 3 15C3 14.4477 3.44772 14 4 14H14Z\"/>\n    <path d=\"M12.625 1.59375C13.25 1.59375 13.625 1.97656 13.625 2.64062V9.02344C13.625 11.4844 11.8516 13.1875 8.99219 13.1875C6.14062 13.1875 4.35938 11.4844 4.35938 9.02344V2.64062C4.35938 1.97656 4.74219 1.59375 5.36719 1.59375C6 1.59375 6.375 1.97656 6.375 2.64062V8.84375C6.375 10.3828 7.32031 11.4297 8.99219 11.4297C10.6641 11.4297 11.6172 10.3828 11.6172 8.84375V2.64062C11.6172 1.97656 11.9922 1.59375 12.625 1.59375Z\"/>\n  </svg>",
	heading: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M11.5 2C12.0523 2 12.5 2.44772 12.5 3V3.5C12.5 4.05228 12.0523 4.5 11.5 4.5H8V15C8 15.5523 7.55228 16 7 16H6.5C5.94772 16 5.5 15.5523 5.5 15V4.5H2C1.44772 4.5 1 4.05228 1 3.5V3C1 2.44772 1.44772 2 2 2H11.5ZM16 7C16.5523 7 17 7.44772 17 8V8.5C17 9.05228 16.5523 9.5 16 9.5H15V15C15 15.5523 14.5523 16 14 16H13.5C12.9477 16 12.5 15.5523 12.5 15V9.5H11.5C10.9477 9.5 10.5 9.05228 10.5 8.5V8C10.5 7.44772 10.9477 7 11.5 7H16Z\"/>\n  </svg>",
	h1: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M8.12207 4.30078C8.84668 4.30078 9.25684 4.74512 9.25684 5.51758V12.5518C9.25677 13.3241 8.84662 13.7686 8.12207 13.7686C7.39752 13.7686 6.9942 13.3309 6.99414 12.5518V9.87207H3.56934V12.5518C3.56927 13.3241 3.15912 13.7686 2.43457 13.7686C1.71002 13.7686 1.3067 13.3309 1.30664 12.5518V5.51758C1.30664 4.73828 1.70996 4.30078 2.43457 4.30078C3.15918 4.30078 3.56934 4.74512 3.56934 5.51758V8.07422H6.99414V5.51758C6.99414 4.73828 7.39746 4.30078 8.12207 4.30078ZM13.8418 4.125H14.8271C15.543 4.125 16.0449 4.56934 16.0449 5.23828V12.7207C16.0449 13.4111 15.6348 13.8486 14.9854 13.8486C14.336 13.8486 13.9395 13.418 13.9395 12.7207V6.11133H13.8887L12.9541 6.74219C12.7354 6.88574 12.5303 6.95312 12.3047 6.95312C11.7646 6.95312 11.3955 6.58398 11.3955 6.06445C11.3955 5.69531 11.5801 5.42578 11.9766 5.15625L13.4023 4.32031C13.5459 4.23633 13.6826 4.17578 13.8418 4.125Z\"/>\n  </svg>",
	h2: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M8.12207 4.30078C8.84668 4.30078 9.25684 4.74512 9.25684 5.51758V12.5518C9.25677 13.3241 8.84662 13.7686 8.12207 13.7686C7.39752 13.7686 6.9942 13.3309 6.99414 12.5518V9.87207H3.56934V12.5518C3.56927 13.3241 3.15912 13.7686 2.43457 13.7686C1.71002 13.7686 1.3067 13.3309 1.30664 12.5518V5.51758C1.30664 4.73828 1.70996 4.30078 2.43457 4.30078C3.15918 4.30078 3.56934 4.74512 3.56934 5.51758V8.07422H6.99414V5.51758C6.99414 4.73828 7.39746 4.30078 8.12207 4.30078ZM13.6445 4.19824C15.5244 4.19824 16.8984 5.34668 16.8984 6.91211C16.8984 7.8759 16.4335 8.7237 15.292 9.84473L13.3438 11.8135V11.9092H16.1875C16.8232 11.9092 17.2197 12.251 17.2197 12.8115C17.2196 13.3651 16.83 13.7002 16.1875 13.7002H11.5117C10.8487 13.7002 10.4112 13.3241 10.4111 12.75C10.4111 12.3399 10.6368 11.9843 11.3203 11.3145L13.6855 8.88086C14.4169 8.13583 14.7245 7.64349 14.7246 7.12402C14.7246 6.4541 14.2393 6.00293 13.5215 6.00293C12.9404 6.00293 12.5166 6.29688 12.2158 6.90527C11.9151 7.37002 11.6552 7.54785 11.2588 7.54785C10.7188 7.54785 10.3429 7.17861 10.3428 6.65918C10.3428 5.3877 11.7783 4.19824 13.6445 4.19824Z\"/>\n  </svg>",
	h3: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M13.5967 4.19824C15.5928 4.19824 16.9873 5.23047 16.9873 6.7002C16.9872 7.705 16.2421 8.60059 15.2988 8.7168V8.86719C16.4199 8.94923 17.2607 9.89942 17.2607 11.0889C17.2606 12.7362 15.7362 13.9053 13.583 13.9053C11.6827 13.9053 10.1925 12.873 10.1924 11.7041C10.1924 11.1846 10.5547 10.8154 11.0537 10.8154C11.3818 10.8154 11.6553 10.9727 11.9629 11.3555C12.3799 11.9159 12.92 12.2031 13.583 12.2031C14.4853 12.2031 15.0731 11.7313 15.0732 11C15.0732 10.2754 14.4785 9.7832 13.5898 9.7832H13.0361C12.5645 9.7832 12.2159 9.4208 12.2158 8.92188C12.2158 8.44336 12.5576 8.07422 13.0361 8.07422H13.5693C14.3075 8.07422 14.8544 7.60928 14.8545 6.97363C14.8545 6.33789 14.3213 5.90039 13.5557 5.90039C12.9678 5.90039 12.5029 6.16016 12.0859 6.71387C11.8399 7.03508 11.5527 7.17871 11.1973 7.17871C10.671 7.17871 10.295 6.82314 10.2949 6.31738C10.2949 5.18945 11.751 4.19824 13.5967 4.19824ZM8.0332 4.30078C8.75781 4.30078 9.16797 4.74512 9.16797 5.51758V12.5518C9.1679 13.3241 8.75776 13.7686 8.0332 13.7686C7.30865 13.7686 6.90534 13.3309 6.90527 12.5518V9.87207H3.48047V12.5518C3.4804 13.3241 3.07026 13.7686 2.3457 13.7686C1.62115 13.7686 1.21784 13.3309 1.21777 12.5518V5.51758C1.21777 4.73828 1.62109 4.30078 2.3457 4.30078C3.07031 4.30078 3.48047 4.74512 3.48047 5.51758V8.07422H6.90527V5.51758C6.90527 4.73828 7.30859 4.30078 8.0332 4.30078Z\"/>\n  </svg>",
	h4: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M14.6357 4.22559C15.7432 4.22559 16.4336 4.80664 16.4336 5.73633V10.3164H16.7275C17.2881 10.3164 17.6436 10.6787 17.6436 11.2256C17.6435 11.7655 17.3017 12.1006 16.7275 12.1006H16.4336V12.6611C16.4335 13.3515 16.0234 13.7891 15.374 13.7891C14.7247 13.7891 14.3282 13.3583 14.3281 12.6611V12.1006H11.04C10.2335 12.1006 9.76863 11.6766 9.76855 10.918C9.76855 10.5762 9.85064 10.3026 10.1104 9.74219C10.7666 8.42289 11.5733 7.0146 12.5713 5.54492C13.2549 4.56738 13.7812 4.22559 14.6357 4.22559ZM7.88965 4.30078C8.61426 4.30078 9.02441 4.74512 9.02441 5.51758V12.5518C9.02435 13.3241 8.6142 13.7686 7.88965 13.7686C7.1651 13.7686 6.76178 13.3309 6.76172 12.5518V9.87207H3.33691V12.5518C3.33685 13.3241 2.9267 13.7686 2.20215 13.7686C1.4776 13.7686 1.07428 13.3309 1.07422 12.5518V5.51758C1.07422 4.73828 1.47754 4.30078 2.20215 4.30078C2.92676 4.30078 3.33691 4.74512 3.33691 5.51758V8.07422H6.76172V5.51758C6.76172 4.73828 7.16504 4.30078 7.88965 4.30078ZM14.2188 6.07812C13.6035 7.02841 12.2158 9.48929 11.7988 10.2686V10.3164H14.3281V6.07812H14.2188Z\"/>\n  </svg>",
	h5: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M8.12207 4.30078C8.84668 4.30078 9.25684 4.74512 9.25684 5.51758V12.5518C9.25677 13.3241 8.84662 13.7686 8.12207 13.7686C7.39752 13.7686 6.9942 13.3309 6.99414 12.5518V9.87207H3.56934V12.5518C3.56927 13.3241 3.15912 13.7686 2.43457 13.7686C1.71002 13.7686 1.3067 13.3309 1.30664 12.5518V5.51758C1.30664 4.73828 1.70996 4.30078 2.43457 4.30078C3.15918 4.30078 3.56934 4.74512 3.56934 5.51758V8.07422H6.99414V5.51758C6.99414 4.73828 7.39746 4.30078 8.12207 4.30078ZM16.1191 4.30078C16.6934 4.30078 17.0762 4.63672 17.0762 5.16602C17.0762 5.69531 16.6934 6.03125 16.1191 6.03125H13.3457L12.9219 8.25586H13.0176C13.248 8.03711 13.6855 7.84375 14.2871 7.84375C15.9277 7.84375 17.1445 9.07422 17.1445 10.7832C17.1445 12.5605 15.8184 13.9053 13.7695 13.9053C11.9512 13.9053 10.6934 12.9277 10.5566 11.7178C10.5566 11.2021 10.9121 10.8193 11.4277 10.8193C11.8379 10.8193 12.1328 11.0244 12.3516 11.4893C12.625 12.0361 13.1133 12.2549 13.7285 12.2549C14.5488 12.2549 15.1367 11.6533 15.1367 10.7695C15.1367 9.92188 14.5625 9.31348 13.7559 9.31348C13.1953 9.31348 12.7578 9.56055 12.4629 10.0254C12.2168 10.3887 11.9355 10.5527 11.5527 10.5527C10.9648 10.5527 10.5684 10.1699 10.5684 9.55469C10.5684 9.42773 10.582 9.30762 10.6094 9.17383L11.2383 5.55273C11.3516 4.88379 11.7207 4.30078 12.6797 4.30078H16.1191Z\"/>\n  </svg>",
	h6: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M8.12207 4.30078C8.84668 4.30078 9.25684 4.74512 9.25684 5.51758V12.5518C9.25677 13.3241 8.84662 13.7686 8.12207 13.7686C7.39752 13.7686 6.9942 13.3309 6.99414 12.5518V9.87207H3.56934V12.5518C3.56927 13.3241 3.15912 13.7686 2.43457 13.7686C1.71002 13.7686 1.3067 13.3309 1.30664 12.5518V5.51758C1.30664 4.73828 1.70996 4.30078 2.43457 4.30078C3.15918 4.30078 3.56934 4.74512 3.56934 5.51758V8.07422H6.99414V5.51758C6.99414 4.73828 7.39746 4.30078 8.12207 4.30078ZM13.6719 13.9258C15.5518 13.9258 17.1445 12.37306 17.1445 10.35451V10.05763C17.1445 8.10744 16.6016 6.59574 15.5928 5.58694C14.8613 4.85544 13.8975 4.42384 12.7285 4.25294C12.4199 4.21194 12.1592 4.19824 11.8643 4.19824C11.2627 4.19824 10.8389 4.59474 10.8389 5.14164C10.8389 5.65724 11.2354 6.02054 11.7783 6.04784C12.1758 6.06834 12.4844 6.10944 12.7656 6.19144C13.5176 6.42384 14.0742 6.95314 14.3965 7.75974L14.4922 8.00584H14.3828C14.0605 7.56834 13.4863 7.25974 12.6523 7.25974C11.1406 7.25974 10.0674 8.42384 10.0674 10.02345V10.27736C10.0674 12.2549 11.4668 13.9258 13.6719 13.9258ZM13.5215 12.24123C12.6797 12.24123 12.0918 11.48244 12.0918 10.4131V10.1592C12.0918 9.26174 12.6523 8.71291 13.5352 8.71291C14.3965 8.71291 14.9844 9.27638 14.9844 10.1592V10.4131C14.9844 11.48244 14.3828 12.24123 13.5215 12.24123Z\"/>\n  </svg>",
	paragraph: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M9 12C9.55228 12 10 12.4477 10 13C10 13.5523 9.55228 14 9 14H3C2.44772 14 2 13.5523 2 13C2 12.4477 2.44772 12 3 12H9ZM15 8C15.5523 8 16 8.44772 16 9C16 9.55228 15.5523 10 15 10H3C2.44772 10 2 9.55228 2 9C2 8.44772 2.44772 8 3 8H15ZM15 4C15.5523 4 16 4.44772 16 5C16 5.55228 15.5523 6 15 6H3C2.44772 6 2 5.55228 2 5C2 4.44772 2.44772 4 3 4H15Z\"/>\n  </svg>",
	clearFormatting: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M10.0607 2.07533C10.8417 1.29432 12.1078 1.2943 12.8888 2.07533L16.424 5.61049C17.205 6.39154 17.205 7.65854 16.424 8.43959L9.44937 15.4142C9.07435 15.7891 8.5656 16.0001 8.03531 16.0001H5.0148C4.55074 16.0001 4.10309 15.8385 3.74722 15.547L3.60074 15.4142L1.57534 13.3888C0.79431 12.6078 0.794336 11.3417 1.57534 10.5607L10.0607 2.07533ZM2.98941 11.9747L5.0148 14.0001H8.03531L9.71792 12.3165L6.18179 8.78139L2.98941 11.9747Z\"/>\n  </svg>",
	highlight: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M16.4564 14.4272C17.1356 15.5592 16.3204 17.0002 15.0003 17.0004C13.68 17.0004 12.864 15.5593 13.5433 14.4272L15.0003 12.0004L16.4564 14.4272ZM5.1214 1.70746C5.51192 1.31693 6.14494 1.31693 6.53546 1.70746L9.7171 4.8891L13.2532 8.42426C14.2295 9.40056 14.2295 10.9841 13.2532 11.9604L9.7171 15.4955C8.74078 16.4718 7.15822 16.4718 6.18195 15.4955L2.64679 11.9604C1.67048 10.9841 1.67048 9.40057 2.64679 8.42426L6.18195 4.8891C6.30299 4.76805 6.43323 4.66177 6.57062 4.57074L5.1214 3.12152C4.73091 2.73104 4.73099 2.09799 5.1214 1.70746ZM8.30304 6.30316C8.10776 6.10815 7.79119 6.10799 7.59601 6.30316L4.06085 9.83929L3.9964 9.91742C3.88661 10.0838 3.88645 10.3019 3.9964 10.4682L4.02277 10.5004H11.8763C12.0312 10.3043 12.02 10.0205 11.8392 9.83929L8.30304 6.30316Z\"/>\n  </svg>",
	link: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M12.8885 7.23091L13.9479 6.17155C14.5337 5.58576 14.5337 4.63602 13.9479 4.05023C13.3621 3.46444 12.4124 3.46444 11.8266 4.05023L8.29235 7.58446C7.9263 7.95051 7.90312 8.52994 8.2233 8.92271L8.36141 9.07463C8.68158 9.4674 8.65841 10.0468 8.29235 10.4129C7.90183 10.8034 7.26866 10.8034 6.87814 10.4129C5.70657 9.24131 5.70657 7.34182 6.87814 6.17025L10.4124 2.63602C11.7792 1.26918 13.9953 1.26918 15.3621 2.63602C16.729 4.00285 16.729 6.21893 15.3621 7.58576L14.3028 8.64512C13.9122 9.03564 13.2791 9.03564 12.8885 8.64512C12.498 8.2546 12.498 7.62143 12.8885 7.23091Z\"/>\n    <path d=\"M5.11038 10.7664L4.04843 11.8284C3.46264 12.4142 3.46264 13.3639 4.04842 13.9497C4.63421 14.5355 5.58396 14.5355 6.16975 13.9497L9.70657 10.4129C10.0726 10.0468 10.0958 9.46741 9.77563 9.07464L9.63752 8.92272C9.31734 8.52995 9.34052 7.95052 9.70657 7.58446C10.0971 7.19394 10.7303 7.19394 11.1208 7.58446C12.2924 8.75604 12.2924 10.6555 11.1208 11.8271L7.58396 15.3639C6.21712 16.7308 4.00105 16.7308 2.63421 15.3639C1.26738 13.9971 1.26738 11.781 2.63421 10.4142L3.69617 9.35223C4.08669 8.96171 4.71986 8.96171 5.11038 9.35223C5.5009 9.74275 5.5009 10.3759 5.11038 10.7664Z\"/>\n  </svg>",
	quote: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M4.96387 4.23438C6.8769 4.23438 8.42767 5.78522 8.42773 7.69824C8.42773 8.32925 8.25769 8.92015 7.96289 9.42969L7.96387 9.43066L5.11816 14.3584C4.77659 14.95 4.02038 15.153 3.42871 14.8115C2.83701 14.4699 2.63397 13.7128 2.97559 13.1211L4.16113 11.0674C2.63532 10.7052 1.5 9.33485 1.5 7.69824C1.50006 5.78524 3.05086 4.2344 4.96387 4.23438ZM13.0361 4.23438C14.9491 4.23449 16.4999 5.7853 16.5 7.69824C16.5 8.32921 16.3299 8.92017 16.0352 9.42969L16.0361 9.43066L13.1904 14.3584C12.8488 14.9501 12.0917 15.1531 11.5 14.8115C10.9085 14.4698 10.7063 13.7127 11.0479 13.1211L12.2324 11.0674C10.7069 10.7049 9.57227 9.33461 9.57227 7.69824C9.57233 5.78522 11.1231 4.23438 13.0361 4.23438Z\"/>\n  </svg>",
	code: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M6.29289 3.79295C6.68342 3.40243 7.31643 3.40243 7.70696 3.79295C8.09748 4.18348 8.09748 4.81649 7.70696 5.20702L3.91399 8.99999L7.70696 12.793C8.09748 13.1835 8.09748 13.8165 7.70696 14.207C7.31643 14.5975 6.68342 14.5975 6.29289 14.207L1.79289 9.70702C1.40237 9.31649 1.40237 8.68348 1.79289 8.29295L6.29289 3.79295Z\"/>\n    <path d=\"M11.707 3.79295C11.3164 3.40243 10.6834 3.40243 10.2929 3.79295C9.90237 4.18348 9.90237 4.81649 10.2929 5.20702L14.0859 8.99999L10.2929 12.793C9.90237 13.1835 9.90237 13.8165 10.2929 14.207C10.6834 14.5975 11.3164 14.5975 11.707 14.207L16.207 9.70702C16.5975 9.31649 16.5975 8.68348 16.207 8.29295L11.707 3.79295Z\"/>\n  </svg>",
	ul: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M3 12.5C3.82843 12.5 4.5 13.1716 4.5 14C4.5 14.8284 3.82843 15.5 3 15.5C2.17157 15.5 1.5 14.8284 1.5 14C1.5 13.1716 2.17157 12.5 3 12.5ZM15.5 13C16.0523 13 16.5 13.4477 16.5 14C16.5 14.5523 16.0523 15 15.5 15H7C6.44772 15 6 14.5523 6 14C6 13.4477 6.44772 13 7 13H15.5ZM3 7.5C3.82843 7.5 4.5 8.17157 4.5 9C4.5 9.82843 3.82843 10.5 3 10.5C2.17157 10.5 1.5 9.82843 1.5 9C1.5 8.17157 2.17157 7.5 3 7.5ZM15.5 8C16.0523 8 16.5 8.44772 16.5 9C16.5 9.55228 16.0523 10 15.5 10H7C6.44772 10 6 9.55228 6 9C6 8.44772 6.44772 8 7 8H15.5ZM3 2.5C3.82843 2.5 4.5 3.17157 4.5 4C4.5 4.82843 3.82843 5.5 3 5.5C2.17157 5.5 1.5 4.82843 1.5 4C1.5 3.17157 2.17157 2.5 3 2.5ZM15.5 3C16.0523 3 16.5 3.44772 16.5 4C16.5 4.55228 16.0523 5 15.5 5H7C6.44772 5 6 4.55228 6 4C6 3.44772 6.44772 3 7 3H15.5Z\"/>\n  </svg>",
	ol: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M15.5 13C16.0523 13 16.5 13.4477 16.5 14C16.5 14.5523 16.0523 15 15.5 15H7C6.44772 15 6 14.5523 6 14C6 13.4477 6.44772 13 7 13H15.5ZM15.5 8C16.0523 8 16.5 8.44772 16.5 9C16.5 9.55228 16.0523 10 15.5 10H7C6.44772 10 6 9.55228 6 9C6 8.44772 6.44772 8 7 8H15.5ZM15.5 3C16.0523 3 16.5 3.44772 16.5 4C16.5 4.55228 16.0523 5 15.5 5H7C6.44772 5 6 4.55228 6 4C6 3.44772 6.44772 3 7 3H15.5Z\"/>\n    <path d=\"M2.98657 16.0967C2.68042 16.0967 2.41187 16.0465 2.18091 15.9463C1.95174 15.846 1.77002 15.7046 1.63574 15.522C1.50146 15.3376 1.42448 15.1227 1.40479 14.8774L1.4021 14.8452H2.34204L2.34741 14.8748C2.35815 14.9589 2.39038 15.035 2.44409 15.103C2.49959 15.1711 2.5721 15.2248 2.66162 15.2642C2.75293 15.3035 2.86035 15.3232 2.98389 15.3232C3.10563 15.3232 3.21037 15.3027 3.2981 15.2615C3.38761 15.2185 3.45654 15.1603 3.50488 15.0869C3.55322 15.0135 3.57739 14.9294 3.57739 14.8345V14.8291C3.57739 14.6715 3.51921 14.5516 3.40283 14.4692C3.28646 14.3869 3.12085 14.3457 2.90601 14.3457H2.48706V13.677H2.90063C3.02775 13.677 3.13607 13.6582 3.22559 13.6206C3.31689 13.583 3.38672 13.5302 3.43506 13.4622C3.48519 13.3941 3.51025 13.3153 3.51025 13.2258V13.2205C3.51025 13.1256 3.48877 13.0441 3.4458 12.9761C3.40462 12.9062 3.34375 12.8534 3.26318 12.8176C3.18441 12.78 3.08952 12.7612 2.97852 12.7612C2.86572 12.7612 2.76636 12.7809 2.68042 12.8203C2.59627 12.8579 2.52913 12.9125 2.479 12.9841C2.43066 13.054 2.40112 13.1363 2.39038 13.2312L2.3877 13.2581H1.49341L1.49609 13.2205C1.514 12.977 1.58561 12.7666 1.71094 12.5894C1.83805 12.4103 2.00903 12.2725 2.22388 12.1758C2.44051 12.0773 2.69206 12.0281 2.97852 12.0281C3.27393 12.0281 3.52995 12.0728 3.74658 12.1624C3.96322 12.2501 4.13062 12.3727 4.24878 12.5303C4.36694 12.6878 4.42603 12.8722 4.42603 13.0835V13.0889C4.42603 13.2518 4.38932 13.3941 4.31592 13.5159C4.2443 13.6358 4.14762 13.7343 4.02588 13.8113C3.90592 13.8883 3.77254 13.942 3.62573 13.9724V13.9912C3.91756 14.0199 4.14941 14.1121 4.32129 14.2678C4.49316 14.4236 4.5791 14.6295 4.5791 14.8855V14.8909C4.5791 15.1344 4.51375 15.3474 4.38306 15.53C4.25236 15.7109 4.06795 15.8505 3.82983 15.949C3.59172 16.0474 3.31063 16.0967 2.98657 16.0967Z\"/>\n    <path d=\"M1.54443 11V10.342L2.76099 9.20874C2.95076 9.03507 3.09757 8.89274 3.20142 8.78174C3.30705 8.66895 3.37956 8.57316 3.41895 8.49438C3.46012 8.41382 3.48071 8.33415 3.48071 8.25537V8.24463C3.48071 8.14795 3.46012 8.0638 3.41895 7.99219C3.37777 7.92057 3.31779 7.86507 3.23901 7.82568C3.16024 7.7863 3.06714 7.7666 2.95972 7.7666C2.84692 7.7666 2.74756 7.78988 2.66162 7.83643C2.57747 7.88298 2.51123 7.94743 2.46289 8.02979C2.41455 8.11035 2.39038 8.20345 2.39038 8.30908V8.33057L1.48804 8.32788V8.31177C1.48804 8.05396 1.5507 7.82837 1.67603 7.63501C1.80314 7.44165 1.97949 7.29126 2.20508 7.18384C2.43245 7.07463 2.69653 7.02002 2.99731 7.02002C3.28556 7.02002 3.53711 7.06836 3.75195 7.16504C3.96859 7.25993 4.13688 7.39331 4.25684 7.56519C4.37858 7.73706 4.43945 7.93758 4.43945 8.16675V8.18018C4.43945 8.3252 4.40902 8.46932 4.34814 8.61255C4.28727 8.75578 4.18701 8.90885 4.04736 9.07178C3.90771 9.23291 3.71883 9.41642 3.48071 9.62231L2.58374 10.4092L2.85498 9.98486V10.4092L2.58374 10.2319H4.49048V11H1.54443Z\"/>\n    <path d=\"M2.84155 6V3.01367H2.79053L1.85596 3.64478V2.79614L2.84155 2.12476H3.82715V6H2.84155Z\"/>\n  </svg>",
	image: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M14 2C15.6569 2 17 3.34315 17 5V13C17 14.6569 15.6569 16 14 16H4C2.34315 16 1 14.6569 1 13V5C1 3.34315 2.34315 2 4 2H14ZM3.06348 13.3496C3.2053 13.7294 3.57078 14 4 14H13.5859L11 11.4141L9.70703 12.707C9.31651 13.0976 8.68349 13.0976 8.29297 12.707C7.90244 12.3165 7.90244 11.6835 8.29297 11.293L8.58594 11L7 9.41406L3.06348 13.3496ZM4 4C3.44772 4 3 4.44772 3 5V10.5859L6.29297 7.29297L6.36914 7.22461C6.76191 6.90427 7.34092 6.92686 7.70703 7.29297L10 9.58594L10.293 9.29297L10.3691 9.22461C10.7619 8.90427 11.3409 8.92686 11.707 9.29297L15 12.5859V5C15 4.44772 14.5523 4 14 4H4ZM12.5 5C13.3284 5 14 5.67157 14 6.5C14 7.32843 13.3284 8 12.5 8C11.6716 8 11 7.32843 11 6.5C11 5.67157 11.6716 5 12.5 5Z\"/>\n  </svg>",
	attachment: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M13 13.5V6C13 4.067 11.433 2.5 9.5 2.5C7.567 2.5 6 4.067 6 6V13.5C6 14.6046 6.89543 15.5 8 15.5H8.23047C9.20759 15.5 10 14.7076 10 13.7305V7C10 6.72386 9.77614 6.5 9.5 6.5C9.22386 6.5 9 6.72386 9 7V12.5C9 13.0523 8.55228 13.5 8 13.5C7.44772 13.5 7 13.0523 7 12.5V7C7 5.61929 8.11929 4.5 9.5 4.5C10.8807 4.5 12 5.61929 12 7V13.7305C12 15.8122 10.3122 17.5 8.23047 17.5H8C5.79086 17.5 4 15.7091 4 13.5V6C4 2.96243 6.46243 0.5 9.5 0.5C12.5376 0.5 15 2.96243 15 6V13.5C15 14.0523 14.5523 14.5 14 14.5C13.4477 14.5 13 14.0523 13 13.5Z\"/>\n  </svg>",
	table: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M15 1C16.1046 1 17 1.89543 17 3V15C17 16.1046 16.1046 17 15 17H3C1.89543 17 1 16.1046 1 15V3C1 1.89543 1.89543 1 3 1H15ZM3 15H8V10H3V15ZM10 10V15H15V10H10ZM10 8H15V3H10V8ZM3 8H8V3H3V8Z\"/>\n  </svg>",
	hr: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M12.75 12C13.1642 12 13.5 12.3358 13.5 12.75V14.25C13.5 14.6642 13.1642 15 12.75 15H5.25C4.83579 15 4.5 14.6642 4.5 14.25V12.75C4.5 12.3358 4.83579 12 5.25 12H12.75ZM15.4863 8C16.0461 8 16.5 8.44771 16.5 9C16.5 9.55229 16.0461 10 15.4863 10H2.51367C1.95392 10 1.5 9.55229 1.5 9C1.5 8.44771 1.95392 8 2.51367 8H15.4863ZM12.75 3C13.1642 3 13.5 3.33579 13.5 3.75V5.25C13.5 5.66421 13.1642 6 12.75 6H5.25C4.83579 6 4.5 5.66421 4.5 5.25V3.75C4.5 3.33579 4.83579 3 5.25 3H12.75Z\"/>\n  </svg>",
	undo: "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M8.36612 5.36612C8.85427 4.87796 9.64554 4.87796 10.1337 5.36612C10.6218 5.85428 10.6218 6.64557 10.1337 7.13369L7.26748 9.9999H15.2499C18.1494 9.99996 20.4999 12.3504 20.4999 15.2499V19.2499C20.4999 19.9402 19.9402 20.4999 19.2499 20.4999C18.5596 20.4999 18 19.9402 17.9999 19.2499V15.2499C17.9999 13.7312 16.7686 12.5 15.2499 12.4999H7.26748L10.1337 15.3661C10.6218 15.8543 10.6218 16.6456 10.1337 17.1337C9.64557 17.6218 8.85428 17.6218 8.36612 17.1337L3.36612 12.1337C2.87796 11.6455 2.87796 10.8543 3.36612 10.3661L8.36612 5.36612Z\"/>\n  </svg>",
	redo: "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M15.6338 5.1163C15.1456 4.62814 14.3543 4.62814 13.8662 5.1163C13.3781 5.60446 13.3781 6.39575 13.8662 6.88388L16.7324 9.75009H8.74997C5.85052 9.75014 3.49997 12.1006 3.49997 15.0001V19.0001C3.50002 19.6904 4.05969 20.25 4.74997 20.2501C5.4403 20.2501 5.99992 19.6904 5.99997 19.0001V15.0001C5.99997 13.4813 7.23123 12.2501 8.74997 12.2501H16.7324L13.8662 15.1163C13.3781 15.6045 13.3781 16.3958 13.8662 16.8839C14.3543 17.372 15.1456 17.3719 15.6338 16.8839L20.6338 11.8839C21.1219 11.3957 21.1219 10.6045 20.6338 10.1163L15.6338 5.1163Z\" />\n  </svg>",
	overflow: "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n    <path d=\"M3 6.75C4.24264 6.75 5.25 7.75736 5.25 9C5.25 10.2426 4.24264 11.25 3 11.25C1.75736 11.25 0.75 10.2426 0.75 9C0.75 7.75736 1.75736 6.75 3 6.75ZM9 6.75C10.2426 6.75 11.25 7.75736 11.25 9C11.25 10.2426 10.2426 11.25 9 11.25C7.75736 11.25 6.75 10.2426 6.75 9C6.75 7.75736 7.75736 6.75 9 6.75ZM15 6.75C16.2426 6.75 17.25 7.75736 17.25 9C17.25 10.2426 16.2426 11.25 15 11.25C13.7574 11.25 12.75 10.2426 12.75 9C12.75 7.75736 13.7574 6.75 15 6.75Z\"/>\n  </svg>"
}, Hp = class extends HTMLElement {
	static observedAttributes = ["connected"];
	#e = new Ep();
	#t = null;
	constructor() {
		super(), this.internals = this.attachInternals(), this.internals.role = "toolbar", this.#r();
	}
	connectedCallback() {
		this.requestOverflowRefresh(), this.setAttribute("role", "toolbar"), this.#i();
	}
	disconnectedCallback() {
		this.dispose();
	}
	dispose() {
		this.#e.dispose(), cancelAnimationFrame(this.#t), this.editorElement = null, this.editor = null, this.selection = null, this.#t = null, this.#r();
	}
	attributeChangedCallback(e, t, n) {
		e === "connected" && this.isConnected && t != null && t !== n && requestAnimationFrame(() => this.#n());
	}
	configure(e) {
		if (typeof e == "object" && e) for (let [t, n] of Object.entries(e)) this.setAttribute(`data-${t}`, n);
	}
	setEditor(e) {
		this.editorElement = e, this.editor = e.editor, this.selection = e.selection, this.#a(), this.#u(), this.#_(), this.#v(), this.#y(), this.requestOverflowRefresh(), this.#p(), this.resolveEditorPromise(e), this.toggleAttribute("connected", !0);
	}
	async getEditorElement() {
		return this.editorElement || await this.editorPromise;
	}
	requestOverflowRefresh() {
		this.#t ??= requestAnimationFrame(() => {
			this.#w(), this.#t = null;
		});
	}
	closeDropdowns({ except: e } = {}) {
		this.#F.forEach((t) => {
			t !== e && t.close({ focusEditor: !1 });
		});
	}
	#n() {
		this.disconnectedCallback(), this.connectedCallback();
	}
	async #r() {
		this.editorPromise = new Promise((e) => {
			this.resolveEditorPromise = e;
		}), this.editorElement = await this.editorPromise;
	}
	#i() {
		let e = new ResizeObserver(() => this.requestOverflowRefresh());
		e.observe(this), this.#e.track(() => e.disconnect());
	}
	#a() {
		this.#e.track(K(this, "click", this.#o));
	}
	#o = (e) => {
		this.#s(e, "[data-command]", this.#c.bind(this));
	};
	#s(e, t, n) {
		let r = e.target.closest(t);
		r && n(e, r);
	}
	#c(e, t) {
		if (t.ariaDisabled === "true") return;
		let { command: n, payload: r } = t.dataset, i = Lp(e) && !this.#l(t);
		this.editor.update(() => {
			this.editor.dispatchCommand(n, r);
		}, {
			tag: i ? Ha : void 0,
			onUpdate: i && (n === "undo" || n === "redo") ? () => requestAnimationFrame(() => {
				t.isConnected && document.activeElement === this.editor.getRootElement() && t.focus();
			}) : void 0
		}), i || this.editor.focus();
	}
	#l(e) {
		return e.closest("[data-dropdown-panel]") != null;
	}
	#u() {
		this.#e.track(K(this.editorElement, "keydown", this.#d));
	}
	#d = (e) => {
		this.querySelectorAll("[data-hotkey]").forEach((t) => {
			t.dataset.hotkey.toLowerCase().split(/\s+/).includes(this.#f(e)) && (e.preventDefault(), e.stopPropagation(), t.click());
		});
	};
	#f(e) {
		let t = e.key.toLowerCase();
		return [...[
			e.ctrlKey ? "ctrl" : null,
			e.metaKey ? "cmd" : null,
			e.altKey ? "alt" : null,
			e.shiftKey ? "shift" : null
		].filter(Boolean), t].join("+");
	}
	#p() {
		this.#e.track(K(this.editorElement, "lexxy:focus", this.#m), K(this.editorElement, "lexxy:blur", this.#h), K(this, "keydown", this.#g));
	}
	#m = () => {
		let e = this.#z.find(Fp);
		e && (e.tabIndex = 0);
	};
	#h = () => {
		this.#_();
	};
	#g = (e) => {
		zp(this.#z, e);
	};
	#_() {
		this.#z.forEach((e) => {
			e.tabIndex = -1;
		});
	}
	#v() {
		this.#e.track(this.editor.registerUpdateListener(({ editorState: e }) => {
			e.read(() => {
				this.#b(), this.closeDropdowns();
			});
		}));
	}
	#y() {
		this.#e.track(this.editor.registerCommand(Li, (e) => {
			this.#C("undo", !e);
		}, 1), this.editor.registerCommand(Ii, (e) => {
			this.#C("redo", !e);
		}, 1));
	}
	#b() {
		let e = j();
		if (!k(e) || !e.anchor.getNode().getParent()) return;
		let { isBold: t, isItalic: n, isStrikethrough: r, isUnderline: i, isHighlight: a, isInLink: o, isInQuote: s, isInHeading: c, headingTag: l, isInCode: u, isInList: d, listType: f, isInTable: p } = this.selection.getFormat();
		this.#x("bold", t), this.#x("italic", n), this.#x("strikethrough", r), this.#x("underline", i), this.#x("format", c), this.#S("paragraph", !c), this.querySelector("lexxy-heading-dropdown")?.updateActiveHeading(l), this.#x("lists", d), this.#x("unordered-list", d && f === "bullet"), this.#x("ordered-list", d && f === "number"), this.#x("highlight", a), this.#x("link", o), this.#x("quote", s), this.#x("code", u), this.#x("table", p);
	}
	#x(e, t) {
		let n = this.querySelector(`[name="${e}"]`);
		n && (n.ariaPressed = t);
	}
	#S(e, t) {
		let n = this.querySelector(`[name="${e}"]`);
		n && (n.ariaChecked = t);
	}
	#C(e, t) {
		let n = this.querySelector(`[name="${e}"]`);
		n && (n.ariaDisabled = t);
	}
	#w() {
		this.#D(), this.#T(), this.#k(), this.#A();
		let e = this.#L.children.length > 0;
		this.toggleAttribute("overflowing", e), this.#N(), this.#E(e);
	}
	#T() {
		let e = Array.from(this.#L.children);
		e.sort((e, t) => this.#O(t) - this.#O(e));
		for (let t of e) {
			let e = this.querySelector(`[data-position="${this.#O(t) + 1}"]`) ?? this.#I;
			t.removeAttribute("role"), this.insertBefore(t, e);
		}
	}
	#E(e = !0) {
		this.#L.toggleAttribute("disabled", !e), this.#I.style.display = e ? "block" : "none";
	}
	#D() {
		this.#E(!1);
	}
	#O(e) {
		return parseInt(e.dataset.position ?? "999");
	}
	#k() {
		this.#B.forEach((e, t) => {
			e.dataset.position = t;
		});
	}
	#A() {
		let e = this.#j();
		if (e > 0) {
			this.#E();
			let t = this.#P(), n = t + this.#I.offsetWidth;
			this.#M(e + n, { gap: t });
		}
	}
	#j() {
		return this.scrollWidth - this.clientWidth;
	}
	#M(e, { gap: t }) {
		let n = this.#R, r = [], i = 0;
		for (; i < e && n.length;) {
			let e = n.pop();
			r.push(e), e.role = "menuitem", i += e.offsetWidth + t;
		}
		this.#L.append(...r.reverse());
	}
	#N() {
		this.#I.setAttribute("nonce", Tp());
	}
	#P() {
		return parseFloat(window.getComputedStyle(this).columnGap) || 0;
	}
	get #F() {
		return this.querySelectorAll(":scope .lexxy-editor__toolbar-dropdown");
	}
	get #I() {
		return this.querySelector(".lexxy-editor__toolbar-overflow");
	}
	get #L() {
		return this.#I?.querySelector(":scope > [data-dropdown-panel]");
	}
	get #R() {
		return Array.from(this.querySelectorAll(":scope > button:not([data-prevent-overflow])"));
	}
	get #z() {
		return Array.from(this.querySelectorAll(":scope button")).filter((e) => !e.closest("[data-dropdown-panel]"));
	}
	get #B() {
		return Array.from(this.querySelectorAll(":scope > *:not(.lexxy-editor__toolbar-overflow)"));
	}
	static get defaultTemplate() {
		let e = Np("lexxy-link-url");
		return `
      <button class="lexxy-editor__toolbar-button" type="button" name="image" data-command="uploadImage" data-prevent-overflow="true" title="Add images and video">
        ${Vp.image}
      </button>

      <button class="lexxy-editor__toolbar-button lexxy-editor__toolbar-group-end" type="button" name="file" data-command="uploadFile" title="Upload files">
        ${Vp.attachment}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="bold" data-command="bold" title="Bold">
        ${Vp.bold}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="italic" data-command="italic" title="Italic">
      ${Vp.italic}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="strikethrough" data-command="strikethrough" title="Strikethrough">
        ${Vp.strikethrough}
      </button>

      <button class="lexxy-editor__toolbar-button lexxy-editor__toolbar-group-end" type="button" name="underline" data-command="underline" title="Underline">
        ${Vp.underline}
      </button>

      <lexxy-toolbar-dropdown class="lexxy-editor__toolbar-dropdown">
        <button data-dropdown-trigger class="lexxy-editor__toolbar-button lexxy-editor__toolbar-button--chevron" type="button" name="format" title="Text formatting" aria-haspopup="menu" aria-expanded="false">
          ${Vp.heading}
        </button>
        <div data-dropdown-panel role="menu" aria-label="Text formatting" class="lexxy-editor__toolbar-dropdown-list" hidden>
          <button type="button" name="paragraph" data-command="setFormatParagraph" title="Paragraph" role="menuitemradio">
            ${Vp.paragraph} <span>Normal</span>
          </button>
          <lexxy-heading-dropdown>
            <div class="lexxy-heading-options"></div>
          </lexxy-heading-dropdown>
          <div class="lexxy-editor__toolbar-separator" role="separator"></div>
          <button type="button" name="clear-formatting" data-command="clearFormatting" title="Clear formatting" role="menuitem">
            ${Vp.clearFormatting} <span>Clear formatting</span>
          </button>
        </div>
      </lexxy-toolbar-dropdown>

      <lexxy-highlight-dropdown class="lexxy-editor__toolbar-dropdown lexxy-editor__toolbar-dropdown--highlight">
        <button data-dropdown-trigger class="lexxy-editor__toolbar-button lexxy-editor__toolbar-button--chevron" type="button" name="highlight" title="Color highlight" aria-haspopup="menu" aria-expanded="false">
          ${Vp.highlight}
        </button>
        <div data-dropdown-panel role="menu" aria-label="Color highlight" hidden>
          <div class="lexxy-highlight-colors"></div>
          <button data-command="removeHighlight" type="button" class="lexxy-editor__toolbar-button lexxy-editor__toolbar-dropdown-reset" role="menuitem">Remove all coloring</button>
        </div>
      </lexxy-highlight-dropdown>

      <lexxy-link-dropdown class="lexxy-editor__toolbar-dropdown lexxy-editor__toolbar-dropdown--link">
        <button data-dropdown-trigger class="lexxy-editor__toolbar-button lexxy-editor__toolbar-group-end" type="button" name="link" title="Link" data-hotkey="cmd+k ctrl+k" aria-haspopup="dialog" aria-expanded="false">
          ${Vp.link}
        </button>
        <div data-dropdown-panel role="dialog" aria-label="Link" hidden>
          <input type="url" placeholder="Enter a URL…" class="input" id="${e}">
          <div class="lexxy-editor__toolbar-dropdown-actions">
            <button type="button" class="lexxy-editor__toolbar-button" value="link">Link</button>
            <button type="button" class="lexxy-editor__toolbar-button" value="unlink">Unlink</button>
          </div>
        </div>
      </lexxy-link-dropdown>

      <button class="lexxy-editor__toolbar-button" type="button" name="quote" data-command="insertQuoteBlock" title="Quote">
        ${Vp.quote}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="code" data-command="insertCodeBlock" title="Code">
        ${Vp.code}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="unordered-list" data-command="insertUnorderedList" title="Bullet list">
        ${Vp.ul}
      </button>
      <button class="lexxy-editor__toolbar-button lexxy-editor__toolbar-group-end" type="button" name="ordered-list" data-command="insertOrderedList" title="Numbered list">
        ${Vp.ol}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="table" data-command="insertTable" title="Insert a table">
        ${Vp.table}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="divider" data-command="insertHorizontalDivider" title="Insert a divider">
        ${Vp.hr}
      </button>

      <button class="lexxy-editor__toolbar-button lexxy-editor__toolbar-button--push-right" type="button" name="undo" data-command="undo" title="Undo" aria-disabled="true">
        ${Vp.undo}
      </button>

      <button class="lexxy-editor__toolbar-button" type="button" name="redo" data-command="redo" title="Redo" aria-disabled="true">
        ${Vp.redo}
      </button>

      <lexxy-toolbar-dropdown class="lexxy-editor__toolbar-dropdown lexxy-editor__toolbar-button--push-right lexxy-editor__toolbar-overflow">
        <button data-dropdown-trigger class="lexxy-editor__toolbar-button" type="button" title="More options" aria-haspopup="menu" aria-expanded="false">
          ${Vp.overflow}
        </button>
        <div data-dropdown-panel role="menu" class="lexxy-editor__toolbar-overflow-menu" aria-label="More options" hidden></div>
      </lexxy-toolbar-dropdown>
    `;
	}
};
function Up(e, t) {
	let n;
	return (...r) => {
		clearTimeout(n), n = setTimeout(() => e(...r), t);
	};
}
function Wp(e, t) {
	let n;
	return (...r) => (clearTimeout(n), new Promise((i, a) => {
		n = setTimeout(async () => {
			try {
				i(await e(...r));
			} catch (e) {
				a(e);
			}
		}, t);
	}));
}
function Gp(e) {
	return new Promise((t) => setTimeout(t, e));
}
function Kp() {
	return new Promise(requestAnimationFrame);
}
var qp = class extends HTMLElement {
	#e = new Ep();
	#t = !1;
	connectedCallback() {
		this.#a(() => {
			this.#n(), this.editorReady();
		});
	}
	disconnectedCallback() {
		this.#e.dispose();
	}
	editorReady() {}
	onOpen() {}
	onClose() {}
	get trigger() {
		return this.querySelector(":scope > [data-dropdown-trigger]");
	}
	get panel() {
		return this.querySelector(":scope > [data-dropdown-panel]");
	}
	get host() {
		return this.closest("lexxy-toolbar, lexxy-table-tools");
	}
	get editorElement() {
		return this.host?.editorElement;
	}
	get editor() {
		return this.host?.editor;
	}
	get isOpen() {
		return this.panel.hidden === !1;
	}
	get isClosed() {
		return !this.isOpen;
	}
	track(...e) {
		this.#e.track(...e);
	}
	open() {
		this.isOpen || (this.trigger.ariaExpanded = !0, this.panel.hidden = !1, this.onOpen(), this.#c());
	}
	close({ focusEditor: e = !0 } = {}) {
		e && this.editor?.focus(), this.isClosed || (this.trigger.ariaExpanded = !1, this.panel.hidden = !0, this.onClose());
	}
	#n() {
		this.#e.track(K(this, "keydown", this.#o), K(this.trigger, "click", this.#r));
	}
	#r = (e) => {
		this.isOpen ? this.close({ focusEditor: !1 }) : (this.#t = this.#i(e), this.host?.closeDropdowns({ except: this }), this.open());
	};
	#i(e) {
		return Lp(e) && this.host?.contains(document.activeElement);
	}
	async #a(e) {
		this.host && (await this.host.getEditorElement(), this.isConnected && this.host && e());
	}
	#o = (e) => {
		e.key === "Escape" && this.isOpen ? (e.stopPropagation(), this.close({ focusEditor: !this.#t }), this.#t && this.trigger?.focus()) : this.isOpen && this.panel.role === "dialog" ? Rp(this.panel, e) : this.#s(e) && (e.stopPropagation(), zp(this.#d, e, {
			orientation: "both",
			wrap: !0
		}));
	};
	#s(e) {
		return this.panel.role === "menu" && this.panel.contains(e.target);
	}
	async #c() {
		this.#u[0]?.focus({ focusVisible: !0 }), this.panel.role === "menu" && await this.#l();
	}
	async #l() {
		await Kp(), this.#d.forEach((e, t) => {
			e.setAttribute("tabindex", t === 0 ? 0 : "-1");
		});
	}
	get #u() {
		return Array.from(this.panel.querySelectorAll("button, input"));
	}
	get #d() {
		return Array.from(this.panel.querySelectorAll("button"));
	}
}, Jp = "button.lexxy-heading-button", Yp = [
	{
		label: "Large Heading",
		name: "heading-large",
		command: "setFormatHeadingLarge"
	},
	{
		label: "Medium Heading",
		name: "heading-medium",
		command: "setFormatHeadingMedium"
	},
	{
		label: "Small Heading",
		name: "heading-small",
		command: "setFormatHeadingSmall"
	}
], Xp = class e extends HTMLElement {
	static labelFor(e, t) {
		if (t < Yp.length) return Yp[t].label;
		{
			let t = e.match(/^h(\d+)$/)?.[1];
			return t ? `Heading ${t}` : e.toUpperCase();
		}
	}
	static nameFor(e, t) {
		if (t < Yp.length) return Yp[t].name;
		{
			let t = e.match(/^h(\d+)$/)?.[1];
			return t ? `heading-${t}` : `heading-${e}`;
		}
	}
	static commandFor(e) {
		return e < Yp.length ? Yp[e].command : "applyHeadingFormat";
	}
	#e = new Ep();
	connectedCallback() {
		this.style.display = "contents", this.#i(() => {
			this.#u.style.display = "contents", this.#a(), this.#s(), this.#c();
		});
	}
	disconnectedCallback() {
		this.#e.dispose();
	}
	updateActiveHeading(e) {
		this.#d.forEach((t) => {
			let n = (t.dataset.heading === e).toString();
			t.getAttribute("aria-checked") !== n && t.setAttribute("aria-checked", n);
		});
	}
	get #t() {
		return this.closest("lexxy-toolbar");
	}
	get #n() {
		return this.#t?.editorElement;
	}
	get #r() {
		return this.#t?.editor;
	}
	async #i(e) {
		let t = this.#t;
		t && (await t.getEditorElement(), this.isConnected && this.#t && e());
	}
	#a() {
		this.#u.innerHTML = "", this.#l.forEach((e, t) => {
			this.#u.appendChild(this.#o(e, t));
		});
	}
	#o(t, n) {
		let r = e.labelFor(t, n), i = e.nameFor(t, n), a = Vp[t] || "", o = document.createElement("button");
		return o.type = "button", o.dataset.heading = t, o.dataset.command = e.commandFor(n), o.classList.add("lexxy-heading-button"), o.name = i, o.title = r, o.setAttribute("role", "menuitemradio"), o.innerHTML = `${a} <span>${r}</span>`, o;
	}
	#s() {
		this.#d.forEach((e) => {
			this.#e.track(K(e, "click", (t) => {
				this.#r && (t.preventDefault(), this.#r.dispatchCommand(e.dataset.command, e.dataset.heading), this.#r.focus());
			}));
		});
	}
	#c() {
		let { headingTag: e } = this.#r.read(() => this.#n.selection.getFormat());
		this.updateActiveHeading(e ?? null);
	}
	get #l() {
		return this.#n.config.get("headings");
	}
	get #u() {
		return this.querySelector(".lexxy-heading-options");
	}
	get #d() {
		return Array.from(this.querySelectorAll(Jp));
	}
}, Zp = null;
function Qp() {
	return Zp && Zp.isConnected || (Zp = document.createElement("div"), Zp.setAttribute("aria-hidden", "true"), Zp.setAttribute("data-lexxy-style-resolver", ""), Zp.style.cssText = "contain: strict; position: fixed; top: 0; left: 0; visibility: hidden; pointer-events: none; width: 0; height: 0;", document.body.appendChild(Zp)), Zp;
}
function $p(e) {
	return k(e) ? e.isCollapsed() ? tm(e.style) : e.hasFormat("highlight") : !1;
}
function em(e) {
	if (!k(e)) return null;
	let t = Yf(e.style);
	if (!t.color && !t["background-color"]) {
		let n = e.anchor.getNode();
		O(n) && (t = Yf(n.getStyle()));
	}
	let n = t.color || null, r = t["background-color"] || null;
	return !n && !r ? null : {
		color: n,
		backgroundColor: r
	};
}
function tm(e) {
	let t = typeof e == "string" ? Yf(e) : e;
	return !!(t.color || t["background-color"]);
}
function nm(e) {
	return e.map((e) => typeof e == "string" ? {
		value: e,
		label: e
	} : e);
}
function rm(e, t = []) {
	return t.reduce((e, t) => t.applyCanonicalization(e), e);
}
var im = class {
	constructor(e, t = []) {
		this._property = e, this._allowedValues = t, this._canonicalValues = this.#e;
	}
	applyCanonicalization(e) {
		let t = { ...Yf(e) };
		return t[this._property] = this.getCanonicalAllowedValue(t[this._property]), t[this._property] || delete t[this._property], Of(t);
	}
	getCanonicalAllowedValue(e) {
		return this._canonicalValues[e] ||= this.#t(e);
	}
	get #e() {
		return this._allowedValues.reduce((e, t) => ({
			...e,
			[t]: t
		}), {});
	}
	#t(e) {
		let t = this.#n.indexOf(e);
		return t === -1 && (t = this.#n.indexOf(am(this._property, [e])[0])), t === -1 ? null : this._allowedValues[t];
	}
	get #n() {
		return this._computedAllowedValues ||= am(this._property, this._allowedValues);
	}
};
function am(e, t) {
	let n = document.createDocumentFragment(), r = t.map((t) => {
		let r = q("span", { style: `display: none; ${e}: ${t};` });
		return n.appendChild(r), r;
	});
	Qp().appendChild(n);
	let i = r.map((t) => window.getComputedStyle(t).getPropertyValue(e));
	return r.forEach((e) => e.remove()), i;
}
var om = "button.lexxy-highlight-button", sm = "[data-command='removeHighlight']", cm = Symbol("no_style"), lm = class extends qp {
	editorReady() {
		this.#t(), this.#e();
	}
	onOpen() {
		this.editor.getEditorState().read(() => {
			this.#a(j());
		});
	}
	#e() {
		this.#s.forEach((e) => {
			this.track(K(e, "click", this.#i));
		});
	}
	#t() {
		this.#o.innerHTML = "";
		let e = this.editorElement.config.get("highlight.buttons");
		this.#n("Text color", "color", e.color), this.#n("Background color", "background-color", e["background-color"]);
		let t = Math.max(e.color.length, e["background-color"].length);
		this.panel.style.setProperty("--max-colors", t);
	}
	#n(e, t, n) {
		let r = q("div", {
			role: "group",
			class: "lexxy-highlight-colors__group",
			"aria-label": e
		});
		nm(n).forEach((e, n) => {
			r.appendChild(this.#r(t, e, n));
		}), this.#o.append(r);
	}
	#r(e, t, n) {
		return q("button", {
			type: "button",
			dataset: {
				value: t.value,
				style: e
			},
			style: `${e}: ${t.value}`,
			class: "lexxy-editor__toolbar-button lexxy-highlight-button",
			name: `${e}-${n}`,
			role: "menuitemcheckbox",
			"aria-label": t.label
		});
	}
	#i = (e) => {
		e.preventDefault();
		let t = e.target.closest(om);
		if (!t) return;
		let { style: n, value: r } = t.dataset;
		this.editor.dispatchCommand("toggleHighlight", { [n]: r }), this.close();
	};
	#a(e) {
		if (!k(e)) return;
		let t = Jf(e, "color", cm), n = Jf(e, "background-color", cm);
		this.#s.forEach((e) => {
			e.ariaChecked = e.dataset.value === t || e.dataset.value === n;
		});
		let r = t !== cm || n !== cm;
		this.panel.querySelector(sm).disabled = !r;
	}
	get #o() {
		return this.panel.querySelector(".lexxy-highlight-colors");
	}
	get #s() {
		return Array.from(this.panel.querySelectorAll(om));
	}
};
function um(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function dm(e, t) {
	return Array.from(fm(e, t));
}
function fm(e, t) {
	return mm("next", e, t);
}
function pm(e, t) {
	let n = Ec(G(e, t));
	return n && n[0];
}
function mm(e, t, n) {
	let r = Cl(), i = t || r, a = N(i) ? ef(i, e) : G(i, e), o = hm(i), s = n ? nf(tf(G(n, e))) || pm(n, e) : pm(i, e), c = o;
	return df({
		hasNext: (e) => e !== null,
		initial: a,
		map: (e) => ({
			depth: c,
			node: e.origin
		}),
		step: (e) => {
			if (e.isSameNodeCaret(s)) return null;
			qd(e) && c++;
			let t = Ec(e);
			return !t || t[0].isSameNodeCaret(s) ? null : (c += t[1], t[0]);
		}
	});
}
function hm(e) {
	let t = -1;
	for (let n = e; n !== null; n = n.getParent() ?? _d(n)) t++;
	return t;
}
function gm(e, t) {
	let n = e;
	for (; n != null;) {
		if (n instanceof t) return n;
		n = n.getParent();
	}
	return null;
}
function _m(e) {
	let t = W(e, (e) => N(e) && !e.isInline());
	return N(t) || um(4, e.__key), t;
}
function vm(e) {
	let t = j() || es(), n;
	if (k(t)) n = pc(t.focus, "next");
	else {
		if (t != null) {
			let e = t.getNodes(), r = e[e.length - 1];
			r && (n = G(r, "next"));
		}
		n ||= ef(Cl(), "previous").getFlipped().insert(I());
	}
	let r = Ac(e, n, Cc(i = n) || Ec(Wd(i) ? i.getSiblingCaret() : i, "shadowRoot") !== null ? { $shouldSplit: (e, t) => t !== "last" } : void 0);
	var i;
	let a = nf(r);
	return hc(lf(qd(a) ? Sc(a) : r)), e.getLatest();
}
function ym(e, t) {
	let n = t();
	return e.replace(n), n.append(e), n;
}
function bm(e, t) {
	if (e == null) return !1;
	let n = Object.getPrototypeOf(e);
	return n != null && n.constructor != null && n.constructor.name === t.name;
}
function xm(e) {
	let t = null;
	if (bm(e, DragEvent) ? t = e.dataTransfer : bm(e, ClipboardEvent) && (t = e.clipboardData), t === null) return [
		!1,
		[],
		!1
	];
	let n = t.types, r = n.includes("Files"), i = n.includes("text/html") || n.includes("text/plain");
	return [
		r,
		Array.from(t.files),
		i
	];
}
function Sm(e) {
	let t = j();
	if (!k(t)) return !1;
	let n = /* @__PURE__ */ new Set(), r = t.getNodes();
	for (let t = 0; t < r.length; t++) {
		let i = r[t], a = i.getKey();
		if (n.has(a)) continue;
		let o = W(i, (e) => N(e) && !e.isInline());
		if (o === null) continue;
		let s = o.getKey();
		o.canIndent() && !n.has(s) && (n.add(s), e(o));
	}
	return n.size > 0;
}
function Cm(e, t) {
	ef(e, "next").insert(t);
}
function wm(e, t) {
	return Tm(e, t, null);
}
function Tm(e, t, n) {
	let r = !1;
	for (let i of Om(e)) t(i) ? n !== null && n(i) : (r = !0, N(i) && Tm(i, t, n || ((e) => i.insertAfter(e))), i.remove());
	return r;
}
function Em(e, t) {
	let n = [], r = Array.from(e).reverse();
	for (let e = r.pop(); e !== void 0; e = r.pop()) if (t(e)) n.push(e);
	else if (N(e)) for (let t of Om(e)) r.push(t);
	return n;
}
function Dm(e) {
	return km(ef(e, "next"));
}
function Om(e) {
	return km(ef(e, "previous"));
}
function km(e) {
	return df({
		hasNext: Kd,
		initial: e.getAdjacentCaret(),
		map: (e) => e.origin.getLatest(),
		step: (e) => e.getAdjacentCaret()
	});
}
function Am(e, t) {
	let n = j();
	if (k(n) && n.isCollapsed()) {
		let r = W(n.anchor.getNode(), e);
		if (r) {
			let e = r.getParent();
			if (e !== null && e.getFirstChild() === r && Mm(n.anchor, r)) return r.insertBefore(I()).selectEnd(), t && t.preventDefault(), !0;
		}
	}
	return !1;
}
function jm(e, t) {
	let n = j();
	if (k(n) && n.isCollapsed()) {
		let r = W(n.anchor.getNode(), e);
		if (r) {
			let e = r.getParent();
			if (e !== null && e.getLastChild() === r && Nm(n.anchor, r)) return r.insertAfter(I()).selectEnd(), t && t.preventDefault(), !0;
		}
	}
	return !1;
}
function Mm(e, t) {
	return zf(e, t, "previous");
}
function Nm(e, t) {
	return zf(e, t, "next");
}
var Pm = Symbol.for("preact-signals");
function Fm() {
	if (Vm > 1) return void Vm--;
	let e, t = !1;
	for (function() {
		let e = Bm;
		for (Bm = void 0; e !== void 0;) e.S.v === e.v && (e.S.i = e.i), e = e.o;
	}(); Rm !== void 0;) {
		let n = Rm;
		for (Rm = void 0, Hm++; n !== void 0;) {
			let r = n.u;
			if (n.u = void 0, n.f &= -3, !(8 & n.f) && Ym(n)) try {
				n.c();
			} catch (n) {
				t ||= (e = n, !0);
			}
			n = r;
		}
	}
	if (Hm = 0, Vm--, t) throw e;
}
function Im(e) {
	if (Vm > 0) return e();
	Wm = ++Um, Vm++;
	try {
		return e();
	} finally {
		Fm();
	}
}
var Lm, Rm;
function zm(e) {
	let t = Lm;
	Lm = void 0;
	try {
		return e();
	} finally {
		Lm = t;
	}
}
var Bm, Vm = 0, Hm = 0, Um = 0, Wm = 0, Gm = 0;
function Km(e) {
	if (Lm === void 0) return;
	let t = e.n;
	return t === void 0 || t.t !== Lm ? (t = {
		i: 0,
		S: e,
		p: Lm.s,
		n: void 0,
		t: Lm,
		e: void 0,
		x: void 0,
		r: t
	}, Lm.s !== void 0 && (Lm.s.n = t), Lm.s = t, e.n = t, 32 & Lm.f && e.S(t), t) : t.i === -1 ? (t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = Lm.s, t.n = void 0, Lm.s.n = t, Lm.s = t), t) : void 0;
}
function qm(e, t) {
	this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
function Jm(e, t) {
	return new qm(e, t);
}
function Ym(e) {
	for (let t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function Xm(e) {
	for (let t = e.s; t !== void 0; t = t.n) {
		let n = t.S.n;
		if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
			e.s = t;
			break;
		}
	}
}
function Zm(e) {
	let t, n = e.s;
	for (; n !== void 0;) {
		let e = n.p;
		n.i === -1 ? (n.S.U(n), e !== void 0 && (e.n = n.n), n.n !== void 0 && (n.n.p = e)) : t = n, n.S.n = n.r, n.r !== void 0 && (n.r = void 0), n = e;
	}
	e.s = t;
}
function Qm(e, t) {
	qm.call(this, void 0), this.x = e, this.s = void 0, this.g = Gm - 1, this.f = 4, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
function $m(e) {
	let t = e.m;
	if (e.m = void 0, typeof t == "function") {
		Vm++;
		let n = Lm;
		Lm = void 0;
		try {
			t();
		} catch (t) {
			throw e.f &= -2, e.f |= 8, eh(e), t;
		} finally {
			Lm = n, Fm();
		}
	}
}
function eh(e) {
	for (let t = e.s; t !== void 0; t = t.n) t.S.U(t);
	e.x = void 0, e.s = void 0, $m(e);
}
function th(e) {
	if (Lm !== this) throw Error("Out-of-order effect");
	Zm(this), Lm = e, this.f &= -2, 8 & this.f && eh(this), Fm();
}
function nh(e, t) {
	this.x = e, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t?.name;
}
function rh(e, t) {
	let n = new nh(e, t);
	try {
		n.c();
	} catch (e) {
		throw n.d(), e;
	}
	let r = n.d.bind(n);
	return r[Symbol.dispose] = r, r;
}
function ih(e, t = {}) {
	let n = {};
	for (let r in e) {
		let i = t[r];
		n[r] = Jm(i === void 0 ? e[r] : i);
	}
	return n;
}
qm.prototype.brand = Pm, qm.prototype.h = function() {
	return !0;
}, qm.prototype.S = function(e) {
	let t = this.t;
	t !== e && e.e === void 0 && (e.x = t, this.t = e, t === void 0 ? zm(() => {
		var e;
		(e = this.W) == null || e.call(this);
	}) : t.e = e);
}, qm.prototype.U = function(e) {
	if (this.t !== void 0) {
		let t = e.e, n = e.x;
		t !== void 0 && (t.x = n, e.e = void 0), n !== void 0 && (n.e = t, e.x = void 0), e === this.t && (this.t = n, n === void 0 && zm(() => {
			var e;
			(e = this.Z) == null || e.call(this);
		}));
	}
}, qm.prototype.subscribe = function(e) {
	return rh(() => {
		let t = this.value, n = Lm;
		Lm = void 0;
		try {
			e(t);
		} finally {
			Lm = n;
		}
	}, { name: "sub" });
}, qm.prototype.valueOf = function() {
	return this.value;
}, qm.prototype.toString = function() {
	return this.value + "";
}, qm.prototype.toJSON = function() {
	return this.value;
}, qm.prototype.peek = function() {
	let e = Lm;
	Lm = void 0;
	try {
		return this.value;
	} finally {
		Lm = e;
	}
}, Object.defineProperty(qm.prototype, "value", {
	get() {
		let e = Km(this);
		return e !== void 0 && (e.i = this.i), this.v;
	},
	set(e) {
		if (e !== this.v) {
			if (Hm > 100) throw Error("Cycle detected");
			(function(e) {
				Vm !== 0 && Hm === 0 && e.l !== Wm && (e.l = Wm, Bm = {
					S: e,
					v: e.v,
					i: e.i,
					o: Bm
				});
			})(this), this.v = e, this.i++, Gm++, Vm++;
			try {
				for (let e = this.t; e !== void 0; e = e.x) e.t.N();
			} finally {
				Fm();
			}
		}
	}
}), Qm.prototype = new qm(), Qm.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if ((36 & this.f) == 32 || (this.f &= -5, this.g === Gm)) return !0;
	if (this.g = Gm, this.f |= 1, this.i > 0 && !Ym(this)) return this.f &= -2, !0;
	let e = Lm;
	try {
		Xm(this), Lm = this;
		let e = this.x();
		(16 & this.f || this.v !== e || this.i === 0) && (this.v = e, this.f &= -17, this.i++);
	} catch (e) {
		this.v = e, this.f |= 16, this.i++;
	}
	return Lm = e, Zm(this), this.f &= -2, !0;
}, Qm.prototype.S = function(e) {
	if (this.t === void 0) {
		this.f |= 36;
		for (let e = this.s; e !== void 0; e = e.n) e.S.S(e);
	}
	qm.prototype.S.call(this, e);
}, Qm.prototype.U = function(e) {
	if (this.t !== void 0 && (qm.prototype.U.call(this, e), this.t === void 0)) {
		this.f &= -33;
		for (let e = this.s; e !== void 0; e = e.n) e.S.U(e);
	}
}, Qm.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (let e = this.t; e !== void 0; e = e.x) e.t.N();
	}
}, Object.defineProperty(Qm.prototype, "value", { get() {
	if (1 & this.f) throw Error("Cycle detected");
	let e = Km(this);
	if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} }), nh.prototype.c = function() {
	let e = this.S();
	try {
		if (8 & this.f || this.x === void 0) return;
		let e = this.x();
		typeof e == "function" && (this.m = e);
	} finally {
		e();
	}
}, nh.prototype.S = function() {
	if (1 & this.f) throw Error("Cycle detected");
	this.f |= 1, this.f &= -9, $m(this), Xm(this), Vm++;
	let e = Lm;
	return Lm = this, th.bind(this, e);
}, nh.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.u = Rm, Rm = this);
}, nh.prototype.d = function() {
	this.f |= 8, 1 & this.f || eh(this);
}, nh.prototype.dispose = function() {
	this.d();
};
function ah(e) {
	return (typeof e.nodes == "function" ? e.nodes() : e.nodes) || [];
}
function oh(e, t) {
	let n;
	return Jm(e(), {
		unwatched() {
			n &&= (n(), void 0);
		},
		watched() {
			this.value = e(), n = t(this);
		}
	});
}
function sh(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var ch;
try {
	ch = "0.50.0+prod.esm";
} catch {}
var lh = ch ?? "\"<unknown>+source\"", uh = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
function dh(e, t) {
	if (e && t && !Array.isArray(t) && typeof e == "object" && typeof t == "object") {
		let n = e, r = t;
		for (let e in r) !uh.has(e) && Object.prototype.hasOwnProperty.call(r, e) && (n[e] = dh(n[e], r[e]));
		return e;
	}
	return t;
}
var fh = 0, ph = 1, mh = 2, hh = 3, gh = 4, _h = 5, vh = 6, yh = 7;
function bh(e) {
	return e.id === fh;
}
function xh(e) {
	return e.id === mh;
}
function Sh(e) {
	return function(e) {
		return e.id === ph;
	}(e) || sh(305, String(e.id), String(ph)), Object.assign(e, { id: mh });
}
var Ch = /* @__PURE__ */ new Set(), wh = class {
	builder;
	configs;
	_dependency;
	_peerNameSet;
	extension;
	state;
	_signal;
	constructor(e, t) {
		this.builder = e, this.extension = t, this.configs = /* @__PURE__ */ new Set(), this.state = { id: fh };
	}
	mergeConfigs() {
		let e = this.extension.config || {}, t = this.extension.mergeConfig ? this.extension.mergeConfig.bind(this.extension) : xf;
		for (let n of this.configs) e = t(e, n);
		return e;
	}
	init(e) {
		let t = this.state;
		xh(t) || sh(306, String(t.id));
		let n = {
			getDependency: this.getInitDependency.bind(this),
			getDirectDependentNames: this.getDirectDependentNames.bind(this),
			getPeer: this.getInitPeer.bind(this),
			getPeerNameSet: this.getPeerNameSet.bind(this)
		}, r = {
			...n,
			getDependency: this.getDependency.bind(this),
			getInitResult: this.getInitResult.bind(this),
			getPeer: this.getPeer.bind(this)
		}, i = function(e, t, n) {
			return Object.assign(e, {
				config: t,
				id: hh,
				registerState: n
			});
		}(t, this.mergeConfigs(), n), a;
		this.state = i, this.extension.init && (a = this.extension.init(e, i.config, n)), this.state = function(e, t, n) {
			return Object.assign(e, {
				id: gh,
				initResult: t,
				registerState: n
			});
		}(i, a, r);
	}
	build(e) {
		let t = this.state, n;
		t.id !== gh && sh(307, String(t.id), String(_h)), this.extension.build && (n = this.extension.build(e, t.config, t.registerState));
		let r = {
			...t.registerState,
			getOutput: () => n,
			getSignal: this.getSignal.bind(this)
		};
		this.state = function(e, t, n) {
			return Object.assign(e, {
				id: _h,
				output: t,
				registerState: n
			});
		}(t, n, r);
	}
	register(e, t) {
		this._signal = t;
		let n = this.state;
		n.id !== _h && sh(308, String(n.id), String(_h));
		let r = this.extension.register && this.extension.register(e, n.config, n.registerState);
		return this.state = function(e) {
			return Object.assign(e, { id: vh });
		}(n), () => {
			let e = this.state;
			e.id !== yh && sh(309, String(n.id), String(yh)), this.state = function(e) {
				return Object.assign(e, { id: _h });
			}(e), r && r();
		};
	}
	afterRegistration(e) {
		let t = this.state, n;
		return t.id !== vh && sh(310, String(t.id), String(vh)), this.extension.afterRegistration && (n = this.extension.afterRegistration(e, t.config, t.registerState)), this.state = function(e) {
			return Object.assign(e, { id: yh });
		}(t), n;
	}
	getSignal() {
		return this._signal === void 0 && sh(311), this._signal;
	}
	getInitResult() {
		this.extension.init === void 0 && sh(312, this.extension.name);
		let e = this.state;
		return function(e) {
			return e.id >= gh;
		}(e) || sh(313, String(e.id), String(gh)), e.initResult;
	}
	getInitPeer(e) {
		let t = this.builder.extensionNameMap.get(e);
		return t ? t.getExtensionInitDependency() : void 0;
	}
	getExtensionInitDependency() {
		let e = this.state;
		return function(e) {
			return e.id >= hh;
		}(e) || sh(314, String(e.id), String(hh)), { config: e.config };
	}
	getPeer(e) {
		let t = this.builder.extensionNameMap.get(e);
		return t ? t.getExtensionDependency() : void 0;
	}
	getInitDependency(e) {
		let t = this.builder.getExtensionRep(e);
		return t === void 0 && sh(315, this.extension.name, e.name), t.getExtensionInitDependency();
	}
	getDependency(e) {
		let t = this.builder.getExtensionRep(e);
		return t === void 0 && sh(315, this.extension.name, e.name), t.getExtensionDependency();
	}
	getState() {
		let e = this.state;
		return function(e) {
			return e.id >= yh;
		}(e) || sh(316, String(e.id), String(yh)), e;
	}
	getDirectDependentNames() {
		return this.builder.incomingEdges.get(this.extension.name) || Ch;
	}
	getPeerNameSet() {
		let e = this._peerNameSet;
		return e || (e = new Set((this.extension.peerDependencies || []).map(([e]) => e)), this._peerNameSet = e), e;
	}
	getExtensionDependency() {
		if (!this._dependency) {
			let e = this.state;
			(function(e) {
				return e.id >= _h;
			})(e) || sh(317, this.extension.name), this._dependency = {
				config: e.config,
				init: e.initResult,
				output: e.output
			};
		}
		return this._dependency;
	}
}, Th = { tag: La };
function Eh() {
	let e = Cl();
	e.isEmpty() && e.append(I());
}
var Dh = {
	config: {
		setOptions: Th,
		updateOptions: Th
	},
	init: ({ $initialEditorState: e = Eh }) => ({
		$initialEditorState: e,
		initialized: !1
	}),
	afterRegistration(e, { updateOptions: t, setOptions: n }, r) {
		let i = r.getInitResult();
		if (!i.initialized) {
			i.initialized = !0;
			let { $initialEditorState: r } = i;
			if (ic(r)) e.setEditorState(r, n);
			else if (typeof r == "function") e.update(() => {
				r(e);
			}, t);
			else if (r && (typeof r == "string" || typeof r == "object")) {
				let t = e.parseEditorState(r);
				e.setEditorState(t, n);
			}
		}
		return () => {};
	},
	name: "@lexical/extension/InitialState",
	nodes: [
		$s,
		io,
		sc,
		go,
		Mc
	]
}, Oh = Symbol.for("@lexical/extension/LexicalBuilder");
function kh(...e) {
	return Ph.fromExtensions(e).buildEditor();
}
function Ah() {}
function jh(e) {
	throw e;
}
function Mh(e) {
	return Array.isArray(e) ? e : [e];
}
var Nh = lh, Ph = class e {
	roots;
	extensionNameMap;
	outgoingConfigEdges;
	incomingEdges;
	conflicts;
	_sortedExtensionReps;
	PACKAGE_VERSION;
	constructor(e) {
		this.outgoingConfigEdges = /* @__PURE__ */ new Map(), this.incomingEdges = /* @__PURE__ */ new Map(), this.extensionNameMap = /* @__PURE__ */ new Map(), this.conflicts = /* @__PURE__ */ new Map(), this.PACKAGE_VERSION = Nh, this.roots = e;
		for (let t of e) this.addExtension(t);
	}
	static fromExtensions(t) {
		let n = [Mh(Dh)];
		for (let e of t) n.push(Mh(e));
		return new e(n);
	}
	static maybeFromEditor(t) {
		let n = t[Oh];
		return n && (n.PACKAGE_VERSION !== Nh && sh(292, n.PACKAGE_VERSION, Nh), n instanceof e || sh(293)), n;
	}
	static fromEditor(t) {
		let n = e.maybeFromEditor(t);
		return n === void 0 && sh(294), n;
	}
	constructEditor() {
		let { $initialEditorState: e, onError: t, onWarn: n, ...r } = this.buildCreateEditorArgs(), i = Object.assign(zc({
			...r,
			...t ? { onError: (e) => {
				t(e, i);
			} } : {},
			...n ? { onWarn: (e) => {
				n(e, i);
			} } : {}
		}), { [Oh]: this });
		for (let e of this.sortedExtensionReps()) e.build(i);
		return i;
	}
	buildEditor() {
		let e = Ah;
		function t() {
			try {
				e();
			} finally {
				e = Ah;
			}
		}
		let n = Object.assign(this.constructEditor(), {
			dispose: t,
			[Symbol.dispose]: t
		});
		return e = Tf(this.registerEditor(n), () => n.setRootElement(null)), n;
	}
	hasExtensionByName(e) {
		return this.extensionNameMap.has(e);
	}
	getExtensionRep(e) {
		let t = this.extensionNameMap.get(e.name);
		if (t) return t.extension !== e && sh(295, e.name), t;
	}
	addEdge(e, t, n) {
		let r = this.outgoingConfigEdges.get(e);
		if (r) {
			let e = r.get(t);
			e ? e.push(...n) : r.set(t, n);
		} else this.outgoingConfigEdges.set(e, /* @__PURE__ */ new Map([[t, n]]));
		let i = this.incomingEdges.get(t);
		i ? i.add(e) : this.incomingEdges.set(t, /* @__PURE__ */ new Set([e]));
	}
	addExtension(e) {
		this._sortedExtensionReps !== void 0 && sh(296);
		let [t] = Mh(e);
		typeof t.name != "string" && sh(297, typeof t.name);
		let n = this.extensionNameMap.get(t.name);
		if (n !== void 0 && n.extension !== t && sh(298, t.name), !n) {
			n = new wh(this, t), this.extensionNameMap.set(t.name, n);
			let e = this.conflicts.get(t.name);
			typeof e == "string" && sh(299, t.name, e);
			for (let e of t.conflictsWith || []) this.extensionNameMap.has(e) && sh(299, t.name, e), this.conflicts.set(e, t.name);
			for (let e of t.dependencies || []) {
				let n = Mh(e);
				this.addEdge(t.name, n[0].name, n.slice(1)), this.addExtension(n);
			}
			for (let [e, n] of t.peerDependencies || []) this.addEdge(t.name, e, n ? [n] : []);
		}
	}
	sortedExtensionReps() {
		if (this._sortedExtensionReps) return this._sortedExtensionReps;
		let e = [], t = (n, r) => {
			let i = n.state;
			if (xh(i)) return;
			let a = n.extension.name;
			var o;
			bh(i) || sh(300, a, r || "[unknown]"), bh(o = i) || sh(304, String(o.id), String(fh)), i = Object.assign(o, { id: ph }), n.state = i;
			let s = this.outgoingConfigEdges.get(a);
			if (s) for (let e of s.keys()) {
				let n = this.extensionNameMap.get(e);
				n && t(n, a);
			}
			i = Sh(i), n.state = i, e.push(n);
		};
		for (let e of this.extensionNameMap.values()) bh(e.state) && t(e);
		for (let t of e) for (let [e, n] of this.outgoingConfigEdges.get(t.extension.name) || []) if (n.length > 0) {
			let t = this.extensionNameMap.get(e);
			if (t) for (let e of n) t.configs.add(e);
		}
		for (let [e, ...t] of this.roots) if (t.length > 0) {
			let n = this.extensionNameMap.get(e.name);
			n === void 0 && sh(301, e.name);
			for (let e of t) n.configs.add(e);
		}
		return this._sortedExtensionReps = e, this._sortedExtensionReps;
	}
	registerEditor(e) {
		let t = this.sortedExtensionReps(), n = new AbortController(), r = [() => n.abort()], i = n.signal;
		for (let n of t) {
			let t = n.register(e, i);
			t && r.push(t);
		}
		for (let n of t) {
			let t = n.afterRegistration(e);
			t && r.push(t);
		}
		return Tf(...r);
	}
	buildCreateEditorArgs() {
		let e = {}, t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = {}, a = {}, o = this.sortedExtensionReps();
		for (let s of o) {
			let { extension: o } = s;
			if (o.onError !== void 0 && (e.onError = o.onError), o.onWarn !== void 0 && (e.onWarn = o.onWarn), o.disableEvents !== void 0 && (e.disableEvents = o.disableEvents), o.parentEditor !== void 0 && (e.parentEditor = o.parentEditor), o.editable !== void 0 && (e.editable = o.editable), o.namespace !== void 0 && (e.namespace = o.namespace), o.$initialEditorState !== void 0 && (e.$initialEditorState = o.$initialEditorState), o.nodes) for (let e of ah(o)) {
				if (typeof e != "function") {
					let t = n.get(e.replace);
					t && sh(302, o.name, e.replace.name, t.extension.name), n.set(e.replace, s);
				}
				t.add(e);
			}
			if (o.html) {
				if (o.html.export) for (let [e, t] of o.html.export.entries()) r.set(e, t);
				o.html.import && Object.assign(i, o.html.import);
			}
			o.theme && dh(a, o.theme);
		}
		Object.keys(a).length > 0 && (e.theme = a), t.size && (e.nodes = [...t]);
		let s = Object.keys(i).length > 0, c = r.size > 0;
		(s || c) && (e.html = {}, s && (e.html.import = i), c && (e.html.export = r));
		for (let t of o) t.init(e);
		return e.onError ||= jh, e;
	}
};
function Fh(e, t) {
	let n = Ph.maybeFromEditor(e);
	if (!n) return;
	let r = n.extensionNameMap.get(t);
	return r ? r.getExtensionDependency() : void 0;
}
function Ih(e) {
	return Fh(U(), e);
}
var Lh = {
	build: (e) => oh(() => e.getRootElement(), (t) => e.registerRootListener((e) => {
		t.value = e;
	})),
	name: "@lexical/extension/RootElement"
}, Rh = class extends Qs {
	$config() {
		return this.config("horizontalrule", { importDOM: { hr: () => ({
			conversion: zh,
			priority: 0
		}) } });
	}
	exportDOM() {
		return { element: V().createElement("hr") };
	}
	createDOM(e) {
		let t = V().createElement("hr");
		return Cf(t, e.theme.hr), t;
	}
	getTextContent() {
		return "\n";
	}
	isInline() {
		return !1;
	}
	updateDOM() {
		return !1;
	}
};
function zh() {
	return { node: Bh() };
}
function Bh() {
	return ud(Rh);
}
function Vh(e) {
	N(e) && e.isInline() && e.isEmpty() && e.remove();
}
var Hh = {
	build: (e, t, n) => ih(t),
	config: { disabled: !1 },
	name: "@lexical/NormalizeInlineElements",
	register: (e, t, n) => {
		let r = n.getOutput();
		return rh(() => {
			if (!r.disabled.value) {
				let t = [];
				for (let { klass: n, transforms: r } of e._nodes.values()) n.prototype instanceof Xs && n.prototype.isInline !== Xs.prototype.isInline && (r.add(Vh), t.push(() => r.delete(Vh)));
				return () => t.forEach((e) => e());
			}
		});
	}
}, Uh = /* @__PURE__ */ new Set([Ua, Va]), Wh = {
	build: (e, t, n) => ih(t),
	config: {
		$fixFocusOverselection: function() {
			let e = j();
			if (k(e) && !e.isCollapsed()) {
				let t = wc(_c(e), "next"), n = t.focus;
				for (Wd(n) && t.anchor.origin !== n.origin && n.offset === 0 && (n = vc(n.getSiblingCaret())), Kd(n) && t.anchor.origin !== n.origin && F(n.origin) && (n = vc(n)); qd(n) && t.anchor.origin !== n.origin;) n = vc(G(n.origin, "next"));
				if (Kd(n) && N(n.origin) && (n = Sc(ef(n.origin, "previous")).getFlipped()), n = Sc(n), !n.isSamePointCaret(t.focus)) {
					let e = hc(uf(t.anchor, n)), r = U().getRootElement(), i = r && fu(r.ownerDocument.defaultView);
					i && cs(es(), e, U(), i, Uh, r);
				}
			}
		},
		dateNow: Date.now,
		disabled: !1,
		thresholdMsec: 100
	},
	name: "@lexical/NormalizeTripleClickSelection",
	register: (e, t, n) => rh(() => {
		let t = n.getOutput();
		if (!t.disabled.value) return e.registerRootListener((n) => {
			if (!n) return;
			let r = 0, i = (e) => {
				if (e ? e.detail > 2 : r > 0) {
					let n = t.dateNow.peek()();
					r = e && e.type === "mousedown" || n - r <= t.thresholdMsec.peek() ? n : 0;
				}
				return r;
			};
			return Tf(e.registerCommand(Gr, () => (i(null) && (r = 0, t.$fixFocusOverselection.peek()()), !1), -4), Ef(n, {
				mousedown: i,
				mouseup: i
			}, !0));
		});
	})
}, Gh = {
	build(e, t, n) {
		let r = n.getInitResult();
		return {
			...ih(t),
			announce(e) {
				r.value = e === r.peek() ? e + "​" : e;
			}
		};
	},
	config: {
		owner: null,
		politeness: "polite"
	},
	dependencies: [Lh],
	init: () => Jm(""),
	name: "@lexical/a11y/AriaLiveRegion",
	register(e, t, n) {
		let r = n.getInitResult(), { owner: i, politeness: a } = n.getOutput(), o = n.getDependency(Lh).output, s = Jm(null);
		return Tf(rh(() => {
			let e = i.value, t = e ? null : o.value, n = e ?? (t ? t.ownerDocument.body : null);
			if (!n) return;
			let r = function(e) {
				let t = e.ownerDocument.createElement("div");
				return t.setAttribute("aria-atomic", "true"), t.setAttribute("role", "status"), function(e) {
					let t = e.style;
					t.border = "0", t.clip = "rect(0 0 0 0)", t.height = "1px", t.margin = "-1px", t.overflow = "hidden", t.padding = "0", t.position = "absolute", t.whiteSpace = "nowrap", t.width = "1px";
				}(t), e.appendChild(t), t;
			}(n);
			return s.value = r, () => {
				r.remove(), s.value = null;
			};
		}), rh(() => {
			let e = s.value;
			e && e.setAttribute("aria-live", a.value);
		}), rh(() => {
			let e = r.value, t = s.peek();
			t && (t.textContent = e);
		}));
	}
};
function Kh(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var qh;
function Jh(e, t) {
	let { key: n } = t;
	return e && n in e ? e[n] : t.defaultValue;
}
function Yh(e) {
	return qh && qh.editor === e ? qh : void 0;
}
function Xh(e, t) {
	let n = Yh(t);
	return n && n[e];
}
function Zh(e, t) {
	if ("cfg" in t) {
		let { cfg: n, updater: r } = t;
		return [n, r(Jh(e, n))];
	}
	return t;
}
function Qh(e, t) {
	let n = t;
	for (let r of e) {
		let [e, i] = Zh(n, r), a = e.key;
		if (n === t && Jh(n, e) === i) continue;
		let o = n === t || n === void 0 ? $h(t) : n;
		o[a] = i, n = o;
	}
	return n;
}
function $h(e) {
	return Object.create(e || null);
}
function eg(e, t) {
	return [e, t];
}
function tg(e, t, n, r = U()) {
	let i = qh, a = Yh(r);
	try {
		return qh = {
			...a,
			editor: r,
			[e]: t
		}, n();
	} finally {
		qh = i;
	}
}
function ng(e, t = () => {}) {
	return (n, r = U()) => (i) => {
		let a = Yh(r), o = a && a[e], s = Qh(n, o || t(r));
		return s && s !== o ? tg(e, s, i, r) : i();
	};
}
function rg(e, t, n, r) {
	return Object.assign(kn(Symbol(t), {
		isEqual: r,
		parse: n
	}), { [e]: !0 });
}
var ig = (e, t, n) => {
	ag(e), n();
};
function ag(e) {
	if (!sl(e)) return;
	let t = e;
	if (t.querySelector("style") === null) return;
	let n = /* @__PURE__ */ new Map();
	function r(e) {
		let t = n.get(e);
		if (t === void 0) {
			t = /* @__PURE__ */ new Set();
			for (let n = 0; n < e.style.length; n++) t.add(e.style[n]);
			n.set(e, t);
		}
		return t;
	}
	try {
		for (let e of Array.from(t.styleSheets)) {
			let n;
			try {
				n = e.cssRules;
			} catch {
				continue;
			}
			for (let e of Array.from(n)) {
				if (!bm(e, CSSStyleRule)) continue;
				let n;
				try {
					n = t.querySelectorAll(e.selectorText);
				} catch {
					continue;
				}
				for (let t of Array.from(n)) {
					if (!H(t)) continue;
					let n = r(t);
					for (let r = 0; r < e.style.length; r++) {
						let i = e.style[r];
						n.has(i) || t.style.setProperty(i, e.style.getPropertyValue(i), e.style.getPropertyPriority(i));
					}
				}
			}
		}
	} catch {}
}
var og = "@lexical/html/DOM", sg = Symbol.for("@lexical/html/DOMExportContext"), cg = "@lexical/html/DOMImport", lg = Symbol.for("@lexical/html/DOMImportContext");
function ug(e, t, n) {
	return rg(sg, e, t, n);
}
var dg = /* @__PURE__ */ ug("isExport", Boolean);
function fg(e) {
	let t = Fh(e, og);
	return t ? t.output.defaults : void 0;
}
function pg(e) {
	let t = Fh(e, og);
	return t ? t.output.runtime : void 0;
}
function mg(e = U()) {
	let t = pg(e);
	return t ? t.getSessionConfig() : Bu(e);
}
var hg = /* @__PURE__ */ ng(sg, fg), gg = Symbol.for("@lexical/html/SelectorImpl");
function _g(e, t) {
	let n = {
		kind: "element",
		predicate: (r = t, r.length === 0 ? H : r.length === 1 ? r[0] : (e, t) => {
			for (let n of r) if (!n(e, t)) return !1;
			return !0;
		}),
		tags: e
	};
	var r;
	let i = (n) => _g(e, [...t, n]);
	return {
		[gg]: n,
		attr: (e, t, n) => i(bg(e, t, n)),
		classAll: (...e) => i(yg(e)),
		classAny: (...e) => i(function(e) {
			let t = vg(e);
			return t.length === 0 ? () => !1 : (e) => {
				if (!H(e)) return !1;
				let n = e.classList;
				for (let e of t) if (n.contains(e)) return !0;
				return !1;
			};
		}(e)),
		styleAny: (e, t, n) => i(function(e, t, n) {
			if (typeof t == "string") return (n) => H(n) && n.style.getPropertyValue(e) === t;
			if (t instanceof RegExp) {
				let r = n && n.capture, i = t;
				return (t, n) => {
					if (!H(t)) return !1;
					let a = t.style.getPropertyValue(e);
					if (!a) return !1;
					let o = a.match(i);
					return o !== null && (r !== void 0 && (n[r] = o), !0);
				};
			}
			Kh(362, JSON.stringify(e));
		}(e, t, n))
	};
}
function vg(e) {
	let t = [];
	for (let n of e) n && t.push(n);
	return t;
}
function yg(e) {
	let t = vg(e);
	return t.length === 0 ? () => !0 : (e) => {
		if (!H(e)) return !1;
		let n = e.classList;
		for (let e of t) if (!n.contains(e)) return !1;
		return !0;
	};
}
function bg(e, t, n) {
	if (!0 === t) return (t) => H(t) && t.hasAttribute(e);
	if (typeof t == "string") return (n) => H(n) && n.getAttribute(e) === t;
	if (t instanceof RegExp) {
		let r = n && n.capture, i = t;
		return (t, n) => {
			if (!H(t)) return !1;
			let a = t.getAttribute(e);
			if (a == null) return !1;
			let o = a.match(i);
			return o !== null && (r !== void 0 && (n[r] = o), !0);
		};
	}
	Kh(361, JSON.stringify(e));
}
var xg = {
	kind: "text",
	predicate: ol,
	tags: /* @__PURE__ */ new Set()
}, Sg = { [gg]: xg }, Cg = {
	kind: "comment",
	predicate: (e) => e.nodeType === 8,
	tags: /* @__PURE__ */ new Set()
}, wg = { [gg]: Cg }, Tg = {
	any: () => _g(/* @__PURE__ */ new Set(), []),
	comment: () => wg,
	tag(...e) {
		e.length > 0 || Kh(363);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) t.add(n.toUpperCase());
		return _g(t, []);
	},
	text: () => Sg
}, Eg = /[A-Za-z0-9_-]/, Dg = class {
	constructor(e, t) {
		this.source = e, this.pos = t;
	}
	peek(e = 0) {
		return this.source[this.pos + e] || "";
	}
	consume() {
		return this.source[this.pos++] || "";
	}
	eof() {
		return this.pos >= this.source.length;
	}
	skipWhitespace() {
		for (; !this.eof() && /\s/.test(this.peek());) this.pos++;
	}
	readIdent() {
		let e = this.pos;
		for (; !this.eof() && Eg.test(this.peek());) this.pos++;
		return this.source.slice(e, this.pos);
	}
	readQuoted() {
		let e = this.consume();
		this.assert(e === "\"" || e === "'", "expected quote");
		let t = this.pos;
		for (; !this.eof() && this.peek() !== e;) this.peek() === "\\" ? this.pos += 2 : this.pos++;
		this.assert(!this.eof(), "unterminated string");
		let n = this.source.slice(t, this.pos);
		return this.pos++, n.replace(/\\(.)/g, "$1");
	}
	assert(e, t) {
		e || Kh(364, String(this.pos + 1), t, this.source);
	}
};
function Og(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [], i = !1;
	if (e.skipWhitespace(), e.peek() === "*") e.consume(), i = !0;
	else if (Eg.test(e.peek())) {
		let n = e.readIdent();
		n && t.add(n.toUpperCase());
	}
	for (; !e.eof();) {
		let t = e.peek();
		if (t === ".") {
			e.consume();
			let t = e.readIdent();
			e.assert(t !== "", "expected class name after \".\""), r.push(t);
		} else if (t === "#") {
			e.consume();
			let t = e.readIdent();
			e.assert(t !== "", "expected id after \"#\""), n.push(bg("id", t));
		} else {
			if (t !== "[") break;
			{
				e.consume(), e.skipWhitespace();
				let t = e.readIdent();
				e.assert(t !== "", "expected attribute name after \"[\""), e.skipWhitespace();
				let r = !0;
				if (e.peek() === "=") {
					e.consume(), e.skipWhitespace();
					let t = e.peek();
					t === "\"" || t === "'" ? r = e.readQuoted() : (r = e.readIdent(), e.assert(r !== "", "expected attribute value")), e.skipWhitespace();
				}
				e.assert(e.peek() === "]", "expected \"]\""), e.consume(), n.push(bg(t, r));
			}
		}
	}
	return r.length > 0 && n.push(yg(r)), e.assert(i || t.size > 0 || n.length > 0, "expected a selector"), {
		predicates: n,
		tags: t
	};
}
function kg(e) {
	let t = new Dg(e, 0), n = [];
	for (; n.push(Og(t)), t.skipWhitespace(), !t.eof();) t.assert(t.peek() === ",", "expected \",\" (selector lists are the only supported combinator)"), t.consume(), t.skipWhitespace();
	if (n.length === 1) return _g(n[0].tags, n[0].predicates);
	let r = /* @__PURE__ */ new Set();
	if (n.every((e) => e.tags.size > 0)) for (let e of n) for (let t of e.tags) r.add(t);
	return _g(r, [(e, t) => {
		for (let r of n) {
			let n = e.nodeName;
			if (r.tags.size > 0 && !r.tags.has(n)) continue;
			let i = !0;
			for (let n of r.predicates) if (!n(e, t)) {
				i = !1;
				break;
			}
			if (i) return !0;
		}
		return !1;
	}]);
}
function Ag(e, t, n) {
	return rg(lg, e, t, n);
}
var jg = /* @__PURE__ */ Ag("textFormat", () => 0), Mg = /* @__PURE__ */ Ag("textStyle", () => ({}));
function Ng(e) {
	if (!H(e)) return !1;
	if (e.nodeName === "PRE") return !0;
	let t = e.style.whiteSpace;
	return typeof t == "string" && t.startsWith("pre");
}
function Pg(e) {
	if (ol(e)) return !0;
	if (!H(e)) return !1;
	let t = e.style.display;
	return t ? t.startsWith("inline") : !Ru(e) && Iu(e);
}
var Fg = /* @__PURE__ */ Ag("whitespaceConfig", () => ({
	isInline: Pg,
	preservesWhitespace: Ng
})), Ig = /* @__PURE__ */ Ag("importOverlays", () => []), Lg = class {
	constructor(e) {
		this.record = e;
	}
	get(e) {
		return Jh(this.record, e);
	}
	set(e, t) {
		this.record[e.key] = t;
	}
	update(e, t) {
		this.record[e.key] = t(Jh(this.record, e));
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.record, e.key);
	}
};
function Rg(e) {
	let t = Fh(e, cg);
	return t ? t.output.defaults : void 0;
}
function zg(e, t = U()) {
	return Jh(function(e) {
		return Xh(lg, e) || Rg(e);
	}(t), e);
}
var Bg = /* @__PURE__ */ ng(lg, Rg);
function Vg(e) {
	return Jo(e) || P(e) && !e.isInline();
}
function Hg(e, t) {
	if (!H(t)) return e;
	let n = t.style.textAlign;
	if (!Jg(n)) return e;
	for (let t of e) Jo(t) && t.getFormatType() === "" && t.setFormat(n);
	return e;
}
function Ug(e, t, n) {
	e.length === 1 && F(e[0]) && (e = []);
	let r = I();
	if (H(n)) {
		let e = n.style.textAlign;
		Jg(e) && r.setFormat(e);
	}
	return [r.splice(0, 0, e)];
}
var Wg = {
	$accepts: Vg,
	$packageRun: Ug,
	name: "BlockSchema"
}, Gg = {
	$accepts: Vg,
	$packageRun: Ug,
	name: "RootSchema"
}, Kg = Tg, qg = /* @__PURE__ */ new Set([
	"center",
	"end",
	"justify",
	"left",
	"right",
	"start"
]);
function Jg(e) {
	return qg.has(e);
}
var Yg = {
	B: { fontWeight: "bold" },
	EM: { fontStyle: "italic" },
	I: { fontStyle: "italic" },
	S: { textDecoration: "line-through" },
	STRONG: { fontWeight: "bold" },
	SUB: { verticalAlign: "sub" },
	SUP: { verticalAlign: "super" },
	U: { textDecoration: "underline" }
}, Xg = {
	CODE: 16,
	MARK: 128
}, Zg = /* @__PURE__ */ new Set([
	"font-weight",
	"font-style",
	"text-decoration",
	"text-transform",
	"vertical-align"
]), Qg = {
	$import: (e, t) => {
		let n = e.get(jg), r = Yg[t.nodeName], i = function(e) {
			return {
				fontStyle: e.style.fontStyle,
				fontWeight: e.style.fontWeight,
				textDecoration: e.style.textDecoration,
				textTransform: e.style.textTransform,
				verticalAlign: e.style.verticalAlign
			};
		}(t), a = r ? (o = r, {
			fontStyle: (s = i).fontStyle || o.fontStyle,
			fontWeight: s.fontWeight || o.fontWeight,
			textDecoration: s.textDecoration || o.textDecoration,
			textTransform: s.textTransform || o.textTransform,
			verticalAlign: s.verticalAlign || o.verticalAlign
		}) : i;
		var o, s;
		let c = (l = n, u = function(e) {
			let t = 0, n = 0, { fontWeight: r, fontStyle: i, textDecoration: a, textTransform: o, verticalAlign: s } = e;
			if (r === "700" || r === "bold" ? t |= 1 : r !== "normal" && r !== "400" || (n |= 1), i === "italic" ? t |= 2 : i === "normal" && (n |= 2), a) {
				let e = a.split(" ");
				e.includes("underline") && (t |= 8), e.includes("line-through") && (t |= 4), e.includes("none") && (n |= 12);
			}
			return o === "lowercase" ? (t |= w.lowercase, n |= w.uppercase | w.capitalize) : o === "uppercase" ? (t |= w.uppercase, n |= w.lowercase | w.capitalize) : o === "capitalize" ? (t |= w.capitalize, n |= w.lowercase | w.uppercase) : o === "none" && (n |= w.lowercase | w.uppercase | w.capitalize), s === "sub" ? (t |= 32, n |= 64) : s === "super" ? (t |= 64, n |= 32) : s === "baseline" && (n |= 96), {
				clear: n,
				set: t
			};
		}(a), l & ~u.clear | u.set);
		var l, u;
		let d = Xg[t.nodeName];
		return d && (c |= d), c === n ? e.$importChildren(t) : e.$importChildren(t, { context: [eg(jg, c)] });
	},
	match: /* @__PURE__ */ Kg.tag("b", "strong", "em", "i", "code", "mark", "s", "sub", "sup", "u", "span"),
	name: "@lexical/html/inline-format"
};
function $g(e, t, n) {
	let r = e;
	for (;;) {
		let e = null;
		for (; (e = t ? r.nextSibling : r.previousSibling) === null;) {
			let e = r.parentNode;
			if (e === null) return null;
			r = e;
		}
		if (r = e, !n.isInline(r)) return null;
		let i = r;
		for (; (i = t ? r.firstChild : r.lastChild) !== null;) r = i;
		if (ol(r)) return r;
		if (r.nodeName === "BR") return null;
	}
}
function e_(e, t) {
	return t !== 0 && O(e) ? e.setFormat(t) : e;
}
function t_(e, t) {
	if (O(e)) {
		let n = function(e) {
			let t = "";
			for (let n in e) Zg.has(n) || (t += `${n}: ${e[n]}; `);
			return t.trimEnd();
		}(t);
		n !== "" && e.setStyle(n);
	}
	return e;
}
var n_ = {
	$import: (e, t) => {
		let n = e.get(jg), r = e.get(Mg), i = e.get(Fg);
		if (function(e, t) {
			let n = e.parentNode;
			for (; n !== null;) {
				if (t.preservesWhitespace(n)) return !0;
				n = n.parentNode;
			}
			return !1;
		}(t, i)) {
			let e = ds(t.textContent || "");
			for (let t of e) e_(t, n), t_(t, r);
			return e;
		}
		let a = function(e, t) {
			let n = (e.textContent || "").replace(/\r/g, "").replace(/[ \t\n]+/g, " ");
			if (n.length === 0) return "";
			if (n[0] === " ") {
				let r = e, i = !0;
				for (; r !== null && (r = $g(r, !1, t)) !== null;) {
					let e = r.textContent || "";
					if (e.length > 0) {
						/[ \t\n]$/.test(e) && (n = n.slice(1)), i = !1;
						break;
					}
				}
				i && (n = n.slice(1));
			}
			if (n.length > 0 && n[n.length - 1] === " ") {
				let r = e, i = !0;
				for (; r !== null && (r = $g(r, !0, t)) !== null;) if ((r.textContent || "").replace(/^( |\t|\r?\n)+/, "").length > 0) {
					i = !1;
					break;
				}
				i && (n = n.slice(0, -1));
			}
			return n;
		}(t, i);
		if (a === "") return [];
		let o = mo(a);
		return e_(o, n), t_(o, r), [o];
	},
	match: /* @__PURE__ */ Kg.text(),
	name: "@lexical/html/#text"
}, r_ = {
	$import: () => [],
	match: /* @__PURE__ */ Kg.tag("script", "style"),
	name: "@lexical/html/script-style-ignore"
}, i_ = {
	$import: (e, t) => uc(t) || dc(t) ? [] : [lc()],
	match: /* @__PURE__ */ Kg.tag("br"),
	name: "@lexical/html/br"
}, a_ = [
	r_,
	{
		$import: (e, t) => {
			let n = I();
			if ($u(n, t), Zu(t, n), n.getFormatType() === "") {
				let e = t.getAttribute("align");
				e && Jg(e) && n.setFormat(e);
			}
			return Qu(n, t), [n.splice(0, 0, e.$importChildren(t))];
		},
		match: /* @__PURE__ */ Kg.tag("p"),
		name: "@lexical/html/p"
	},
	{
		$import: (e, t, n) => U().hasNode(Rh) ? [Bh()] : n(),
		match: /* @__PURE__ */ Kg.tag("hr"),
		name: "@lexical/html/hr"
	},
	{
		$import: (e, t, n) => Ru(t) ? Hg(e.$importChildren(t, { schema: Wg }), t) : n(),
		match: /* @__PURE__ */ Kg.any(),
		name: "@lexical/html/transparent-block"
	},
	n_,
	i_,
	Qg
];
function o_(e, t) {
	let n = [], r = 0, i = 0;
	for (; r < e.length && i < t.length;) e[r] <= t[i] ? n.push(e[r++]) : n.push(t[i++]);
	for (; r < e.length;) n.push(e[r++]);
	for (; i < t.length;) n.push(t[i++]);
	return n;
}
function s_(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], a = [], o = /* @__PURE__ */ new Set();
	e.forEach((e, s) => {
		let c = function(e) {
			let t = e[gg];
			return t === void 0 && Kh(360), t;
		}(e.match), l = e.name || function(e, t) {
			return e.kind === "text" ? `#text@${t}` : e.kind === "comment" ? `#comment@${t}` : e.tags.size === 0 ? `*@${t}` : `${Array.from(e.tags).join(",").toLowerCase()}@${t}`;
		}(c, s);
		if (e.name && o.add(e.name), t.push({
			$import: e.$import,
			name: l,
			predicate: c.predicate
		}), c.kind === "text") i.push(s);
		else if (c.kind === "comment") a.push(s);
		else if (c.tags.size === 0) r.push(s);
		else for (let e of c.tags) {
			let t = n.get(e);
			t || (t = [], n.set(e, t)), t.push(s);
		}
	});
	let s = /* @__PURE__ */ new Map();
	if (r.length === 0) for (let [e, t] of n) s.set(e, t);
	else for (let [e, t] of n) s.set(e, o_(t, r));
	return {
		byTag: s,
		commentIndices: a,
		rules: t,
		textIndices: i,
		wildcardIndices: r
	};
}
function c_(e, t) {
	return ol(t) ? e.textIndices : t.nodeType === 8 ? e.commentIndices : H(t) ? e.byTag.get(t.nodeName) || e.wildcardIndices : l_;
}
var l_ = Object.freeze([]);
function u_(e) {
	let t = [];
	for (let n of e) if (d_(n)) for (let e of n.rules) t.push(e);
	else t.push(n);
	return t;
}
function d_(e) {
	return typeof e == "object" && !!e && "__type" in e && e.__type === "CompiledOverlayRules";
}
var f_ = Object.freeze({});
function p_(e, t) {
	return {
		$importChildren: (t, n) => function(e, t, n) {
			let r = n && n.rules ? n.rules.dispatch : void 0;
			r && e.overlays.push(r);
			try {
				let r = () => m_(e, t, n);
				return n && n.context ? Bg(n.context, e.editor)(r) : r();
			} finally {
				r && e.overlays.pop();
			}
		}(e, t, n),
		$importOne: (t, n) => h_(e, t, n),
		captures: t,
		get: (t) => zg(t, e.editor),
		session: e.session
	};
}
function m_(e, t, n) {
	let r = n && n.$onChild, i = [];
	for (let n of Array.from(t.childNodes)) {
		let t = h_(e, n, void 0);
		for (let e of t) {
			let t = r ? r(e) : e;
			t != null && i.push(t);
		}
	}
	let a = n && n.$after ? n.$after(i) : i, o = n && n.schema;
	return o ? function(e, t, n, r) {
		let i = [], a = null, o = () => {
			if (a === null) return;
			let t = a;
			if (a = null, e.$packageRun) {
				let a = e.$packageRun(t, n, r);
				if (a.length > 0) {
					for (let e of a) i.push(e);
					return;
				}
			}
			if (e.onReject === "hoist") for (let e of t) i.push(e);
		};
		for (let r of t) e.$accepts(r, n) ? (o(), i.push(r)) : (a === null && (a = []), a.push(r));
		return o(), e.$finalize ? e.$finalize(i, n) : i;
	}(o, a, null, t) : a;
}
function h_(e, t, n) {
	let r = () => function(e, t) {
		let n = function(e, t) {
			let n = [];
			for (let r = e.overlays.length - 1; r >= 0; r--) {
				let i = e.overlays[r], a = c_(i, t);
				a.length > 0 && n.push({
					dispatch: i,
					indices: a
				});
			}
			let r = c_(e.dispatch, t);
			return r.length > 0 && n.push({
				dispatch: e.dispatch,
				indices: r
			}), n;
		}(e, t);
		if (n.length === 0) return g_(e, t);
		let r = 0, i = 0, a = () => {
			for (; r < n.length;) {
				let { dispatch: o, indices: s } = n[r];
				for (; i < s.length;) {
					let n = s[i++], r = o.rules[n], c = {};
					if (r.predicate(t, c)) {
						let n = p_(e, Object.keys(c).length === 0 ? f_ : c);
						try {
							return r.$import(n, t, a);
						} catch (e) {
							throw e;
						}
					}
				}
				r++, i = 0;
			}
			return g_(e, t);
		};
		return a();
	}(e, t);
	return n && n.context ? Bg(n.context, e.editor)(r) : r();
}
function g_(e, t) {
	if (t.childNodes.length === 0) return [];
	let n = [];
	for (let r of Array.from(t.childNodes)) {
		let t = h_(e, r, void 0);
		for (let e of t) n.push(e);
	}
	return n;
}
var __ = {
	build(e, t) {
		let n = s_(u_(t.rules)), r = Qh(t.contextDefaults, void 0), i = t.preprocess;
		return {
			$generateNodesFromDOM: (t, a) => {
				let o = Xh(lg, e) || r, s = a && a.context ? Qh(a.context, o) : o, c = s !== void 0 && s !== o ? s : Object.create(o || null), l = new Lg(c), u = { session: l };
				return function(e, t, n) {
					let r = e.length - 1, i = () => {
						for (; r >= 0;) return void (0, e[r--])(t, n, i);
					};
					i();
				}(a && a.preprocess ? [...i, ...a.preprocess] : i, t, u), tg(lg, c, () => function(e, t, n, r) {
					return m_({
						dispatch: e,
						editor: t,
						overlays: r.get(Ig).map((e) => e.dispatch),
						session: r
					}, sl(n) ? n.body : n, { schema: Gg });
				}(n, e, t, l), e);
			},
			defaults: r
		};
	},
	config: {
		contextDefaults: [],
		preprocess: [ig],
		rules: [{
			$import: (e, t) => e.$importChildren(t),
			match: /* @__PURE__ */ Tg.any(),
			name: "@lexical/html/default-hoist"
		}]
	},
	mergeConfig: (e, t) => xf(e, {
		...t,
		...t.contextDefaults && { contextDefaults: [...e.contextDefaults, ...t.contextDefaults] },
		...t.preprocess && { preprocess: [...e.preprocess, ...t.preprocess] },
		...t.rules && { rules: [...t.rules, ...e.rules] }
	}),
	name: cg
}, v_ = {
	dependencies: [[__, { rules: a_ }]],
	name: "@lexical/html/CoreImport"
}, y_ = {
	any: Tg.any,
	comment: Tg.comment,
	css: kg,
	tag: Tg.tag,
	text: Tg.text
}, b_ = /* @__PURE__ */ new Set(["STYLE", "SCRIPT"]);
function x_(e, t) {
	ag(t);
	let n = sl(t) ? t.body.childNodes : t.childNodes, r = [], i = [];
	for (let t of n) if (!b_.has(t.nodeName)) {
		let n = T_(t, e, i, !1);
		if (n !== null) for (let e of n) r.push(e);
	}
	return function(e) {
		for (let t of e) t.getParent() && t.getNextSibling() instanceof oc && t.insertAfter(lc());
		for (let t of e) {
			let e = t.getParent();
			e && e.splice(t.getIndexWithinParent(), 1, t.getChildren());
		}
	}(i), r;
}
function S_(e, t = null, n = U()) {
	return hg([eg(dg, !0)], n)(() => {
		let r = Cl(), i = mg(n), a = bd(t), o = e.append.bind(e);
		for (let e of (N(a) ? a : r).getChildren()) w_(n, e, o, t, i);
		return e;
	});
}
function C_(e, t = null) {
	return (typeof document > "u" || typeof window > "u" && global.window === void 0) && Kh(338), js(e), S_(V().createElement("div"), t, e).innerHTML;
}
function w_(e, t, n, r = null, i = Bu(e)) {
	let a = i.$shouldInclude(t, r, e), o = i.$shouldExclude(t, r, e), s = t;
	r !== null && O(t) && (s = Mf(r, t, "clone"));
	let { element: c, after: l, append: u, $getChildNodes: d } = i.$exportDOM(s, e);
	if (!c) return !1;
	let f = V().createDocumentFragment(), p = d ? d() : N(s) ? s.getChildren() : [], m = a && A(r) && N(t) ? null : r, h = f.append.bind(f), g = null;
	for (let n of p) {
		let o = w_(e, n, h, m, i);
		o && (g = n), !a && o && i.$extractWithChild(t, n, r, "html", e) && (a = !0);
	}
	if (a && !o) {
		if ((H(c) || Pu(c)) && (u ? u(f) : c.append(f), function(e, t) {
			let n = e.lastChild;
			if (F(t) && H(e) && Ru(e) && n !== null && n.nodeName === "BR") {
				let t = V().createElement("br");
				t.setAttribute("data-lexical-managed-linebreak", "true"), e.append(t);
			}
		}(c, g)), Pu(c)) {
			if (l) {
				let e = l.call(s, c);
				e && c.replaceChildren(e);
			}
			n(c);
		} else if (n(c), l) {
			let e = l.call(s, c);
			e && c.replaceWith(e);
		}
	} else n(f);
	return a;
}
function T_(e, t, n, r, i = /* @__PURE__ */ new Map(), a) {
	let o = [];
	if (b_.has(e.nodeName)) return o;
	let s = null, c = function(e, t) {
		let { nodeName: n } = e, r = t._htmlConversions.get(n.toLowerCase()), i = null;
		if (r !== void 0) for (let t of r) {
			let n = t(e);
			n !== null && (i === null || (i.priority || 0) <= (n.priority || 0)) && (i = n);
		}
		return i === null ? null : i.conversion;
	}(e, t), l = c ? c(e) : null, u = null;
	if (l !== null) {
		u = l.after;
		let t = l.node;
		if (s = Array.isArray(t) ? t[t.length - 1] : t, s !== null) {
			for (let [, e] of i) if (s = e(s, a), !s) break;
			s && o.push(...Array.isArray(t) ? t : [s]);
		}
		l.forChild != null && i.set(e.nodeName, l.forChild);
	}
	let d = e.childNodes, f = [], p = (s == null || !B(s)) && (s != null && Jo(s) || r);
	for (let e = 0; e < d.length; e++) f.push(...T_(d[e], t, n, p, new Map(i), s));
	if (u != null && (f = u(f)), Ru(e) && (f = E_(e, f, p ? () => {
		let e = new oc();
		return n.push(e), e;
	} : I)), s == null) {
		if (f.length > 0) for (let e of f) o.push(e);
		else Ru(e) && function(e) {
			return e.nextSibling == null || e.previousSibling == null ? !1 : Iu(e.nextSibling) && Iu(e.previousSibling);
		}(e) && o.push(lc());
	} else N(s) && s.append(...f);
	return o;
}
function E_(e, t, n) {
	let r = e.style.textAlign, i = [], a = [];
	for (let e = 0; e < t.length; e++) {
		let o = t[e];
		if (Jo(o)) r && !o.getFormat() && o.setFormat(r), i.push(o);
		else if (a.push(o), e === t.length - 1 || e < t.length - 1 && Jo(t[e + 1])) {
			let e = n();
			e.setFormat(r), e.append(...a), i.push(e), a = [];
		}
	}
	return i;
}
var D_ = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"sms:",
	"tel:"
]), O_ = class extends Xs {
	__url;
	__target;
	__rel;
	__title;
	$config() {
		return this.config("link", {
			extends: Xs,
			importDOM: { a: () => ({
				conversion: k_,
				priority: 1
			}) }
		});
	}
	constructor(e = "", t = {}, n) {
		super(n);
		let { target: r = null, rel: i = null, title: a = null } = t;
		this.__url = e, this.__target = r, this.__rel = i, this.__title = a;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__url = e.__url, this.__rel = e.__rel, this.__target = e.__target, this.__title = e.__title;
	}
	createDOM(e) {
		let t = V().createElement("a");
		return this.updateLinkDOM(null, t, e), Cf(t, e.theme.link), t;
	}
	updateLinkDOM(e, t, n) {
		if (Au(t)) {
			e && e.__url === this.__url || (t.href = this.sanitizeUrl(this.__url));
			for (let n of [
				"target",
				"rel",
				"title"
			]) {
				let r = `__${n}`, i = this[r];
				e && e[r] === i || (i ? t[n] = i : t.removeAttribute(n));
			}
		}
	}
	updateDOM(e, t, n) {
		return this.updateLinkDOM(e, t, n), !1;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setURL(e.url).setRel(e.rel || null).setTarget(e.target || null).setTitle(e.title || null);
	}
	sanitizeUrl(e) {
		let t = e;
		e = R_(e);
		try {
			let t = new URL(R_(e));
			if (!D_.has(t.protocol)) return "about:blank";
		} catch {
			let e = t.replace(/[\u0000-\u001F\u007F\s]/g, "").match(/^([a-z][a-z0-9+.-]*):/i);
			if (e != null && !D_.has(`${e[1].toLowerCase()}:`)) return "about:blank";
		}
		return e;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			rel: this.getRel(),
			target: this.getTarget(),
			title: this.getTitle(),
			url: this.getURL()
		};
	}
	getURL() {
		return this.getLatest().__url;
	}
	setURL(e) {
		let t = this.getWritable();
		return t.__url = e, t;
	}
	getTarget() {
		return this.getLatest().__target;
	}
	setTarget(e) {
		let t = this.getWritable();
		return t.__target = e, t;
	}
	getRel() {
		return this.getLatest().__rel;
	}
	setRel(e) {
		let t = this.getWritable();
		return t.__rel = e, t;
	}
	getTitle() {
		return this.getLatest().__title;
	}
	setTitle(e) {
		let t = this.getWritable();
		return t.__title = e, t;
	}
	insertNewAfter(e, t = !0) {
		let n = ou(this);
		return this.insertAfter(n, t), n;
	}
	canInsertTextBefore() {
		return !1;
	}
	canInsertTextAfter() {
		return !1;
	}
	canBeEmpty() {
		return !1;
	}
	isInline() {
		return !0;
	}
	extractWithChild(e, t, n) {
		if (!k(t)) return !1;
		let r = t.anchor.getNode(), i = t.focus.getNode();
		return (this.is(r) || this.isParentOf(r)) && (this.is(i) || this.isParentOf(i)) && t.getTextContent().length > 0;
	}
	isEmailURI() {
		return this.getURL().startsWith("mailto:");
	}
	isWebSiteURI() {
		let e = this.getURL();
		return e.startsWith("https://") || e.startsWith("http://");
	}
	shouldMergeAdjacentLink(e) {
		return this.getType() === e.getType() && this.getURL() === e.getURL() && this.getTarget() === e.getTarget() && this.getRel() === e.getRel() && this.getTitle() === e.getTitle();
	}
};
function k_(e) {
	let t = null;
	if (Au(e)) {
		let n = e.textContent;
		(n !== null && n !== "" || e.children.length > 0) && (t = A_(e.getAttribute("href") || "", {
			rel: e.getAttribute("rel"),
			target: e.getAttribute("target"),
			title: e.getAttribute("title")
		}));
	}
	return { node: t };
}
function A_(e = "", t) {
	return su(new O_(e, t));
}
function j_(e) {
	return e instanceof O_;
}
var M_ = class extends O_ {
	__isUnlinked;
	constructor(e = "", t = {}, n) {
		super(e, t, n), this.__isUnlinked = t.isUnlinked !== void 0 && t.isUnlinked !== null && t.isUnlinked;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__isUnlinked = e.__isUnlinked;
	}
	$config() {
		return this.config("autolink", { extends: O_ });
	}
	shouldMergeAdjacentLink(e) {
		return !1;
	}
	getIsUnlinked() {
		return this.getLatest().__isUnlinked;
	}
	setIsUnlinked(e) {
		let t = this.getWritable();
		return t.__isUnlinked = e, t;
	}
	createDOM(e) {
		return this.__isUnlinked ? V().createElement("span") : super.createDOM(e);
	}
	updateDOM(e, t, n) {
		return super.updateDOM(e, t, n) || e.__isUnlinked !== this.__isUnlinked;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setIsUnlinked(e.isUnlinked || !1);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			isUnlinked: this.__isUnlinked
		};
	}
};
function N_(e = "", t) {
	return su(new M_(e, t));
}
function P_(e) {
	return e instanceof M_;
}
function F_(e, t) {
	if (e.type === "element") {
		let n = e.getNode();
		return N(n) || function(e, ...t) {
			let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
			r.append("code", e);
			for (let e of t) r.append("v", e);
			throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
		}(252), n.getChildren()[e.offset + t] || null;
	}
	return null;
}
function I_(e, t = {}) {
	let n;
	if (e && typeof e == "object") {
		let { url: r, ...i } = e;
		n = r, t = {
			...i,
			...t
		};
	} else n = e;
	let { target: r, title: i } = t, a = t.rel === void 0 ? "noreferrer" : t.rel, o = j();
	if (o === null || !k(o) && !A(o)) return;
	if (A(o)) {
		let e = o.getNodes();
		if (e.length === 0) return;
		e.forEach((e) => {
			if (n === null) {
				let t = W(e, (e) => !P_(e) && j_(e));
				t && (t.insertBefore(e), t.getChildren().length === 0 && t.remove());
			} else {
				let t = W(e, (e) => !P_(e) && j_(e));
				if (t) t.setURL(n), r !== void 0 && t.setTarget(r), a !== void 0 && t.setRel(a), i !== void 0 && t.setTitle(i);
				else {
					let t = A_(n, {
						rel: a,
						target: r,
						title: i
					});
					e.insertBefore(t), t.append(e);
				}
			}
		});
		return;
	}
	if (o.isCollapsed() && n === null) for (let e of o.getNodes()) {
		let t = W(e, (e) => !P_(e) && j_(e));
		t !== null && (t.getParentOrThrow().splice(t.getIndexWithinParent(), 0, t.getChildren()), t.remove());
		return;
	}
	let s = o.extract();
	if (n === null) {
		let e = /* @__PURE__ */ new Set();
		s.forEach((t) => {
			let n = W(t, (e) => !P_(e) && j_(e));
			if (n !== null) {
				let t = n.getKey();
				if (e.has(t)) return;
				(function(e, t) {
					let n = new Set(t.filter((t) => e.isParentOf(t)).map((e) => e.getKey())), r = e.getChildren(), i = (r) => n.has(r.getKey()) || N(r) && t.some((t) => e.isParentOf(t) && r.isParentOf(t)), a = r.filter(i);
					if (a.length === r.length) return r.forEach((t) => e.insertBefore(t)), void e.remove();
					let o = r.findIndex(i), s = r.findLastIndex(i), c = o === 0, l = s === r.length - 1;
					if (c) a.forEach((t) => e.insertBefore(t));
					else if (l) for (let t = a.length - 1; t >= 0; t--) e.insertAfter(a[t]);
					else {
						for (let t = a.length - 1; t >= 0; t--) e.insertAfter(a[t]);
						let t = r.slice(s + 1);
						if (t.length > 0) {
							let n = ou(e);
							a[a.length - 1].insertAfter(n), t.forEach((e) => n.append(e));
						}
					}
				})(n, s), e.add(t);
			}
		});
		return;
	}
	let c = /* @__PURE__ */ new Set(), l = (e) => {
		c.has(e.getKey()) || (c.add(e.getKey()), e.setURL(n), r !== void 0 && e.setTarget(r), a !== void 0 && e.setRel(a), i !== void 0 && e.setTitle(i));
	};
	if (s.length === 1) {
		let e = s[0], t = W(e, j_);
		if (t !== null) return l(t);
	}
	(function(e) {
		let t = j();
		if (!k(t)) return e();
		let n = Kn(t), r = n.isBackward(), i = F_(n.anchor, r ? -1 : 0), a = F_(n.focus, r ? 0 : -1);
		if (e(), i || a) {
			let e = j();
			if (k(e)) {
				let t = e.clone();
				if (i) {
					let e = i.getParent();
					e && t.anchor.set(e.getKey(), i.getIndexWithinParent() + +!!r, "element");
				}
				if (a) {
					let e = a.getParent();
					e && t.focus.set(e.getKey(), a.getIndexWithinParent() + +!r, "element");
				}
				R(Kn(t));
			}
		}
	})(() => {
		let e = null;
		for (let t of s) {
			if (!t.isAttached()) continue;
			let o = W(t, j_);
			if (o) {
				l(o);
				continue;
			}
			if (N(t)) {
				if (!t.isInline()) continue;
				if (j_(t)) {
					if (!(P_(t) || e !== null && e.getParentOrThrow().isParentOf(t))) {
						l(t), e = t;
						continue;
					}
					for (let e of t.getChildren()) t.insertBefore(e);
					t.remove();
					continue;
				}
			}
			let s = t.getPreviousSibling();
			j_(s) && s.is(e) ? s.append(t) : (e = A_(n, {
				rel: a,
				target: r,
				title: i
			}), t.insertAfter(e), e.append(t));
		}
	});
}
var L_ = /^\+?[0-9\s()-]{5,}$/;
function R_(e) {
	return e.match(/^[a-z][a-z0-9+.-]*:/i) || e.match(/^[/#.]/) ? e : e.includes("@") ? `mailto:${e}` : L_.test(e) ? `tel:${e}` : `https://${e}`;
}
var z_ = class extends qp {
	editorReady() {
		this.input = this.panel.querySelector("input"), this.track(K(this.input, "keydown", this.#e), K(this.linkButton, "click", this.#t), K(this.unlinkButton, "click", this.#n));
	}
	onOpen() {
		this.input.value = this.#r, this.input.required = !0;
	}
	onClose() {
		this.input.required = !1;
	}
	get linkButton() {
		return this.panel.querySelector("[value='link']");
	}
	get unlinkButton() {
		return this.panel.querySelector("[value='unlink']");
	}
	#e = (e) => {
		e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), this.#t(e));
	};
	#t = () => {
		this.input.checkValidity() ? (this.editor.dispatchCommand("link", this.input.value), this.close()) : this.input.reportValidity();
	};
	#n = () => {
		this.editor.dispatchCommand("unlink"), this.close();
	};
	get #r() {
		return this.editor.getEditorState().read(() => this.editorElement.selection.nearestNodeOfType(O_)?.getURL() ?? "");
	}
};
function B_(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function V_(e) {
	let t = 1, n = e.getParent();
	for (; n != null;) {
		if (J(n)) {
			let e = n.getParent();
			if (Y(e)) {
				t++, n = e.getParent();
				continue;
			}
			B_(40);
		}
		return t;
	}
	return t;
}
function H_(e) {
	let t = e.getParent();
	Y(t) || B_(40);
	let n = t, r = t;
	for (; r !== null;) r = r.getParent(), Y(r) && (n = r);
	return n;
}
function U_(e) {
	let t = [], n = e.getChildren().filter(J);
	for (let e = 0; e < n.length; e++) {
		let r = n[e], i = r.getFirstChild();
		Y(i) ? t = t.concat(U_(i)) : t.push(r);
	}
	return t;
}
function W_(e) {
	return J(e) && Y(e.getFirstChild());
}
function G_(e, t) {
	return t.getValue();
}
function K_(e, t) {
	return J(e) && (t.length === 0 || t.length === 1 && e.is(t[0]) && e.getChildrenSize() === 0);
}
function q_(e, t) {
	return Y(e) ? ou(e).setListType(t) : fv(t);
}
function J_(e) {
	let t = j();
	if (t !== null) {
		let n = t.getNodes();
		if (k(t)) {
			let [r] = t.getStartEndPoints(), i = r.getNode(), a = i.getParent();
			if (B(i)) {
				let e = i.getFirstChild();
				if (e) n = e.selectStart().getNodes();
				else {
					let e = I();
					i.append(e), n = e.select().getNodes();
				}
			} else if (K_(i, n)) {
				if (B(a)) {
					let t = fv(e);
					i.replace(t);
					let n = sv();
					N(i) && (n.setFormat(i.getFormatType()), n.setIndent(i.getIndent())), t.append(n);
				} else if (J(i)) {
					let t = i.getParentOrThrow();
					if (_d(t) === null) {
						let n = q_(t, e);
						Y_(n, t.getChildren()), t.replace(n);
					}
				}
				return;
			}
		}
		let r = /* @__PURE__ */ new Set();
		for (let t = 0; t < n.length; t++) {
			let i = n[t];
			if (N(i) && i.isEmpty() && !J(i) && _d(i) === null && !r.has(i.getKey())) {
				X_(i, e);
				continue;
			}
			let a = ul(i) ? i.getParent() : J(i) && i.isEmpty() ? i : null;
			for (; a != null;) {
				let t = a.getKey();
				if (Y(a)) {
					if (!r.has(t) && _d(a) === null) {
						let n = q_(a, e);
						Y_(n, a.getChildren()), a.replace(n), r.add(t);
					}
					break;
				}
				{
					let n = a.getParent();
					if (B(n) && !r.has(t)) {
						r.add(t), X_(a, e);
						break;
					}
					a = n;
				}
			}
		}
	}
}
function Y_(e, t) {
	e.splice(e.getChildrenSize(), 0, t);
}
function X_(e, t) {
	if (Y(e)) return e;
	let n = e.getPreviousSibling(), r = e.getNextSibling(), i = sv(), a;
	if (Y_(i, e.getChildren()), Y(n) && t === n.getListType()) n.append(i), Y(r) && t === r.getListType() && (Y_(n, r.getChildren()), r.remove()), a = n;
	else if (Y(r) && t === r.getListType()) r.getFirstChildOrThrow().insertBefore(i), a = r;
	else {
		let n = fv(t);
		n.append(i), e.replace(n), a = n;
	}
	i.setFormat(e.getFormatType()), i.setIndent(e.getIndent());
	let o = j();
	return k(o) && (a.getKey() === o.anchor.key && o.anchor.set(i.getKey(), o.anchor.offset, "element"), a.getKey() === o.focus.key && o.focus.set(i.getKey(), o.focus.offset, "element")), e.remove(), a;
}
function Z_(e, t) {
	let n = e.getLastChild(), r = t.getFirstChild();
	n && r && W_(n) && W_(r) && n.getFirstChild().getListType() === r.getFirstChild().getListType() && (Z_(n.getFirstChild(), r.getFirstChild()), r.remove());
	let i = t.getChildren();
	i.length > 0 && e.append(...i), t.remove();
}
function Q_() {
	let e = j();
	if (k(e)) {
		let t = /* @__PURE__ */ new Set(), n = e.getNodes(), r = e.anchor.getNode();
		if (K_(r, n)) t.add(H_(r));
		else for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (ul(r)) {
				let e = gm(r, rv);
				e != null && t.add(H_(e));
			}
		}
		for (let n of t) {
			if (_d(n) !== null) continue;
			let t = n, r = U_(n);
			for (let n of r) {
				let r = I().setTextStyle(e.style).setTextFormat(e.format);
				r.setFormat(n.getFormatType()).setIndent(n.getIndent()).setDirection(n.getDirection()).setStyle(n.getStyle()), Y_(r, n.getChildren()), t.insertAfter(r), t = r, n.__key === e.anchor.key && mc(e.anchor, Sc(ef(r, "next"))), n.__key === e.focus.key && mc(e.focus, Sc(ef(r, "next"))), n.remove();
			}
			n.remove();
		}
	}
}
function $_(e) {
	let t = e.getListType() !== "check", n = e.getStart();
	for (let r of e.getChildren()) J(r) && (r.getValue() !== n && r.setValue(n), t && r.getLatest().__checked != null && r.setChecked(void 0), Y(r.getFirstChild()) || n++);
}
function ev(e) {
	let t = /* @__PURE__ */ new Set();
	if (W_(e) || t.has(e.getKey())) return;
	let n = e.getParent(), r = e.getNextSibling(), i = e.getPreviousSibling();
	if (W_(r) && W_(i)) {
		let n = i.getFirstChild();
		if (Y(n)) {
			n.append(e);
			let i = r.getFirstChild();
			Y(i) && (Y_(n, i.getChildren()), r.remove(), t.add(r.getKey()));
		}
	} else if (W_(r)) {
		let t = r.getFirstChild();
		if (Y(t)) {
			let n = t.getFirstChild();
			n !== null && n.insertBefore(e);
		}
	} else if (W_(i)) {
		let t = i.getFirstChild();
		Y(t) && t.append(e);
	} else if (Y(n)) {
		let t = ou(e), a = ou(n);
		t.append(a), a.append(e), i ? i.insertAfter(t) : r ? r.insertBefore(t) : n.append(t);
	}
}
function tv(e) {
	if (W_(e)) return;
	let t = e.getParent(), n = t ? t.getParent() : void 0;
	if (Y(n ? n.getParent() : void 0) && J(n) && Y(t)) {
		let r = t ? t.getFirstChild() : void 0, i = t ? t.getLastChild() : void 0;
		if (e.is(r)) n.insertBefore(e), t.isEmpty() && n.remove();
		else if (e.is(i)) n.insertAfter(e), t.isEmpty() && n.remove();
		else {
			let r = ou(e), i = ou(t);
			r.append(i), e.getPreviousSiblings().forEach((e) => i.append(e));
			let a = ou(e), o = ou(t);
			a.append(o), Y_(o, e.getNextSiblings()), n.insertBefore(r), n.insertAfter(a), n.replace(e);
		}
	}
}
function nv(e = !1) {
	let t = j();
	if (!k(t) || !t.isCollapsed()) return !1;
	let n = t.anchor.getNode(), r = null;
	if (J(n) && n.getChildrenSize() === 0) r = n;
	else if (O(n)) {
		let e = n.getParent();
		J(e) && e.getChildren().every((e) => O(e) && e.getTextContent().trim() === "") && (r = e);
	}
	if (r === null) return !1;
	let i = H_(r), a = r.getParent();
	Y(a) || B_(40);
	let o = a.getParent(), s;
	if (B(o)) s = I(), i.insertAfter(s);
	else {
		if (!J(o)) return !1;
		s = ou(o), o.insertAfter(s);
	}
	s.setTextStyle(t.style).setTextFormat(t.format).select();
	let c = r.getNextSiblings();
	if (c.length > 0) {
		let t = e ? G_(0, r) : 1, n = ou(a).setStart(t);
		if (J(s)) {
			let e = ou(s);
			e.append(n), s.insertAfter(e);
		} else s.insertAfter(n);
		n.append(...c);
	}
	return function(e) {
		let t = e;
		for (; t.getNextSibling() == null && t.getPreviousSibling() == null;) {
			let e = t.getParent();
			if (e == null || !J(e) && !Y(e)) break;
			t = e;
		}
		t.remove();
	}(r), !0;
}
var rv = class extends Xs {
	__value;
	__checked;
	$config() {
		return this.config("listitem", {
			$transform: (e) => {
				let t = e.getParent();
				if (Y(t)) t.getListType() !== "check" && e.getChecked() != null && e.setChecked(void 0);
				else if (t) {
					let n = e.createParentElementNode();
					Y(n) || B_(340);
					let r = [e];
					for (let t of ["previous", "next"]) {
						r.reverse();
						for (let { origin: n } of G(e, t)) {
							if (!J(n)) break;
							r.push(n);
						}
					}
					e.insertBefore(n), n.splice(0, 0, r), B(t) || (Ac(n, vc(G(n, "next")), {
						$shouldSplit: () => !1,
						removeEmptyDestination: !0
					}), t.isEmpty() && t.isAttached() && t.remove());
				}
			},
			extends: Xs,
			importDOM: ka({ li: () => ({
				conversion: iv,
				priority: 0
			}) })
		});
	}
	constructor(e = 1, t = void 0, n) {
		super(n), this.__value = e === void 0 ? 1 : e, this.__checked = t;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__value = e.__value, this.__checked = e.__checked;
	}
	createDOM(e) {
		let t = V().createElement("li");
		return this.updateListItemDOM(null, t, e), t;
	}
	updateListItemDOM(e, t, n) {
		(function(e, t) {
			let n = t.getParent();
			!Y(n) || n.getListType() !== "check" || Y(t.getFirstChild()) ? (e.removeAttribute("role"), e.removeAttribute("tabIndex"), e.removeAttribute("aria-checked")) : (e.setAttribute("role", "checkbox"), e.setAttribute("tabIndex", "-1"), e.setAttribute("aria-checked", t.getChecked() ? "true" : "false"));
		})(t, this), t.value = this.__value, function(e, t, n) {
			let r = t.list;
			if (!r) return;
			let i = r.listitem, a = r.nested && r.nested.listitem, o = n.getParent(), s = Y(o) && o.getListType() === "check", c = n.getChecked(), l = n.getChildren().some((e) => Y(e)), u = [];
			r.listitemChecked !== void 0 && u.push(r.listitemChecked), r.listitemUnchecked !== void 0 && u.push(r.listitemUnchecked), a !== void 0 && u.push(...Sf(a)), u.length > 0 && wf(e, ...u);
			let d = [];
			if (i !== void 0 && d.push(...Sf(i)), s) {
				let e = c ? r.listitemChecked : r.listitemUnchecked;
				e !== void 0 && d.push(e);
			}
			a !== void 0 && l && d.push(...Sf(a)), d.length > 0 && Cf(e, ...d);
		}(t, n.theme, this);
		let r = e ? e.__style : "", i = this.__style;
		r !== i && Xa(t.style, i, r), function(e, t, n) {
			let r = t.__textStyle, i = n ? n.__textStyle : "";
			if (n !== null && i === r) return;
			let a = qa(r);
			for (let t in a) e.style.setProperty(`--listitem-marker-${t}`, a[t]);
			if (i !== "") for (let t in qa(i)) t in a || e.style.removeProperty(`--listitem-marker-${t}`);
		}(t, this, e);
	}
	updateDOM(e, t, n) {
		let r = t;
		return this.updateListItemDOM(e, r, n), !1;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setValue(e.value).setChecked(e.checked);
	}
	exportDOM(e) {
		let t = this.createDOM(e._config), n = this.getFormatType();
		n && (t.style.textAlign = n);
		let r = this.getDirection();
		return r && (t.dir = r), W_(this) ? {
			after(e) {
				if (H(e)) {
					let t = e.previousElementSibling;
					if (H(t) && t.nodeName === "LI") {
						for (; e.firstChild;) t.append(e.firstChild);
						e.remove();
					}
				}
				return e;
			},
			element: t
		} : { element: t };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			checked: this.getChecked(),
			value: this.getValue()
		};
	}
	append(...e) {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (N(n) && this.canMergeWith(n)) {
				let e = n.getChildren();
				this.append(...e), n.remove();
			} else super.append(n);
		}
		return this;
	}
	replace(e, t) {
		if (J(e)) return super.replace(e);
		this.setIndent(0);
		let n = this.getParentOrThrow();
		if (!Y(n)) return e;
		if (n.__first === this.getKey()) n.insertBefore(e);
		else if (n.__last === this.getKey()) n.insertAfter(e);
		else {
			let t = ou(n), r = this.getNextSibling();
			for (; r;) {
				let e = r;
				r = r.getNextSibling(), t.append(e);
			}
			n.insertAfter(e), e.insertAfter(t);
		}
		let r = this.__key, i = 0;
		if (t && (N(e) || B_(139), i = e.getChildrenSize(), e.splice(i, 0, this.getChildren())), t && N(e)) {
			let t = j();
			if (k(t)) for (let n of t.getStartEndPoints()) n.key === r && n.type === "element" && n.set(e.getKey(), i + n.offset, "element");
		}
		return this.remove(), n.getChildrenSize() === 0 && n.remove(), e;
	}
	insertAfter(e, t = !0) {
		let n = this.getParentOrThrow();
		if (Y(n) || B_(39), J(e)) return super.insertAfter(e, t);
		let r = this.getNextSiblings();
		if (n.insertAfter(e, t), r.length !== 0) {
			let i = ou(n), a = r[0];
			i.getListType() === "number" && J(a) && i.setStart(G_(0, a)), r.forEach((e) => i.append(e)), e.insertAfter(i, t);
		}
		return e;
	}
	remove(e) {
		let t = this.getPreviousSibling(), n = this.getNextSibling();
		super.remove(e), t && n && W_(t) && W_(n) && t.getFirstChild().getListType() === n.getFirstChild().getListType() && (Z_(t.getFirstChild(), n.getFirstChild()), n.remove());
	}
	resetOnCopyNodeFrom(e) {
		super.resetOnCopyNodeFrom(e), e.getChecked() && this.setChecked(!1);
	}
	insertNewAfter(e, t = !0) {
		let n = ou(this);
		return this.insertAfter(n, t), n;
	}
	collapseAtStart(e) {
		if (W_(this)) return !1;
		let t = this.getParentOrThrow();
		if (J(t.getParentOrThrow())) return tv(this), !0;
		let n = I().append(...this.getChildren()), r = this.getNextSiblings();
		if (r.length > 0) {
			let e = ou(t);
			e.append(...r), t.insertAfter(e);
		}
		return t.insertAfter(n), this.remove(), t.getChildrenSize() === 0 && t.remove(), n.selectStart(), !0;
	}
	getValue() {
		return this.getLatest().__value;
	}
	setValue(e) {
		let t = this.getWritable();
		return t.__value = e, t;
	}
	getChecked() {
		let e = this.getLatest(), t, n = this.getParent();
		return Y(n) && (t = n.getListType()), t === "check" ? !!e.__checked : void 0;
	}
	setChecked(e) {
		let t = this.getWritable();
		return t.__checked = e, t;
	}
	toggleChecked() {
		let e = this.getWritable();
		return e.setChecked(!e.__checked);
	}
	getIndent() {
		let e = this.getParent();
		if (e === null || !this.isAttached()) return this.getLatest().__indent;
		let t = e.getParentOrThrow(), n = 0;
		for (; J(t);) t = t.getParentOrThrow().getParentOrThrow(), n++;
		return n;
	}
	setIndent(e) {
		typeof e != "number" && B_(117), (e = Math.floor(e)) >= 0 || B_(199);
		let t = this.getIndent();
		for (; t !== e;) t < e ? (ev(this), t++) : (tv(this), t--);
		return this;
	}
	canInsertAfter(e) {
		return J(e);
	}
	canReplaceWith(e) {
		return J(e);
	}
	canMergeWith(e) {
		return J(e) || Pc(e);
	}
	extractWithChild(e, t) {
		if (!k(t)) return !1;
		let n = t.anchor.getNode(), r = t.focus.getNode();
		return this.isParentOf(n) && this.isParentOf(r) && this.getTextContent().length === t.getTextContent().length;
	}
	isParentRequired() {
		return !0;
	}
	createParentElementNode() {
		return fv("bullet");
	}
	canMergeWhenEmpty() {
		return !0;
	}
};
function iv(e) {
	if (e.classList.contains("task-list-item")) {
		for (let t of e.children) if (t.tagName === "INPUT") return av(t);
	}
	if (e.classList.contains("joplin-checkbox")) {
		for (let t of e.children) if (t.classList.contains("checkbox-wrapper") && t.children.length > 0 && t.children[0].tagName === "INPUT") return av(t.children[0]);
	}
	let t = e.getAttribute("aria-checked"), n = sv(t === "true" || t !== "false" && void 0);
	return $u(n, e), {
		after: ov.bind(null, n),
		node: Qu(n, e)
	};
}
function av(e) {
	if (e.getAttribute("type") !== "checkbox") return { node: null };
	let t = sv(e.hasAttribute("checked"));
	return {
		after: ov.bind(null, t),
		node: t
	};
}
function ov(e, t) {
	let n = t[0];
	return t.length === 1 && Pc(n) && !e.getFormatType() && n.getFormatType() ? (e.setFormat(n.getFormatType()), n.getChildren()) : t;
}
function sv(e) {
	return su(new rv(void 0, e));
}
function J(e) {
	return e instanceof rv;
}
var cv = class extends Xs {
	__tag;
	__start;
	__listType;
	$config() {
		return this.config("list", {
			$transform: (e) => {
				(function(e) {
					let t = e.getNextSibling();
					Y(t) && e.getListType() === t.getListType() && Z_(e, t);
				})(e), $_(e);
			},
			extends: Xs,
			importDOM: ka({
				ol: () => ({
					conversion: uv,
					priority: 0
				}),
				ul: () => ({
					conversion: uv,
					priority: 0
				})
			})
		});
	}
	constructor(e = "number", t = 1, n) {
		super(n);
		let r = dv[e] || e;
		this.__listType = r, this.__tag = r === "number" ? "ol" : "ul", this.__start = t;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__listType = e.__listType, this.__tag = e.__tag, this.__start = e.__start;
	}
	getTag() {
		return this.getLatest().__tag;
	}
	setListType(e) {
		let t = this.getWritable();
		return t.__listType = e, t.__tag = e === "number" ? "ol" : "ul", t;
	}
	getListType() {
		return this.getLatest().__listType;
	}
	getStart() {
		return this.getLatest().__start;
	}
	setStart(e) {
		let t = this.getWritable();
		return t.__start = e, t;
	}
	createDOM(e, t) {
		let n = this.__tag, r = V().createElement(n);
		return this.__start !== 1 && r.setAttribute("start", String(this.__start)), r.__lexicalListType = this.__listType, lv(r, e.theme, this), r;
	}
	updateDOM(e, t, n) {
		return e.__tag !== this.__tag || e.__listType !== this.__listType || (lv(t, n.theme, this), e.__start !== this.__start && t.setAttribute("start", String(this.__start)), !1);
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setListType(e.listType).setStart(e.start);
	}
	exportDOM(e) {
		let t = this.createDOM(e._config, e);
		if (H(t)) {
			this.__start !== 1 && t.setAttribute("start", String(this.__start)), this.__listType === "check" && t.setAttribute("__lexicalListType", "check");
			let e = this.getDirection();
			e && (t.dir = e);
		}
		return { element: t };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			listType: this.getListType(),
			start: this.getStart(),
			tag: this.getTag()
		};
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
	splice(e, t, n) {
		let r = n;
		for (let e = 0; e < n.length; e++) {
			let t = n[e];
			if (!J(t)) {
				r === n && (r = [...n]);
				let i = this.createListItemNode();
				!N(t) || Y(t) || t.isInline() ? i.append(t) : i.append(...t.getChildren()), r[e] = i;
			}
		}
		return super.splice(e, t, r);
	}
	extractWithChild(e) {
		return J(e);
	}
	createListItemNode() {
		return sv();
	}
};
function lv(e, t, n) {
	let r = [], i = [], a = t.list;
	if (a !== void 0) {
		let e = a[`${n.__tag}Depth`] || [], t = V_(n) - 1, o = t % e.length, s = e[o], c = a[n.__tag], l, u = a.nested, d = a.checklist;
		if (u !== void 0 && u.list && (l = u.list), c !== void 0 && r.push(c), d !== void 0 && n.__listType === "check" && r.push(d), s !== void 0) {
			r.push(...Sf(s));
			for (let t = 0; t < e.length; t++) t !== o && i.push(...Sf(e[t]));
		}
		if (l !== void 0) {
			let e = Sf(l);
			t > 1 ? r.push(...e) : i.push(...e);
		}
	}
	i.length > 0 && wf(e, ...i), r.length > 0 && Cf(e, ...r);
}
function uv(e) {
	let t;
	if (function(e) {
		return H(e) && e.nodeName.toLowerCase() === "ol";
	}(e)) {
		let n = e.start;
		t = fv("number", n);
	} else t = function(e) {
		if (e.getAttribute("__lexicallisttype") === "check" || e.classList.contains("contains-task-list") || e.getAttribute("data-is-checklist") === "1") return !0;
		for (let t of e.childNodes) if (H(t) && t.hasAttribute("aria-checked")) return !0;
		return !1;
	}(e) ? fv("check") : fv("bullet");
	return Qu(t, e), {
		after: (e) => function(e, t) {
			let n = t.createListItemNode.bind(t), r = [];
			for (let t = 0; t < e.length; t++) {
				let i = e[t];
				if (J(i)) {
					r.push(i);
					let e = i.getChildren();
					e.length > 1 && e.forEach((e) => {
						Y(e) && r.push(n().append(e));
					});
				} else r.push(n().append(i));
			}
			return r;
		}(e, t),
		node: t
	};
}
var dv = {
	ol: "number",
	ul: "bullet"
};
function fv(e = "number", t = 1) {
	return su(new cv(e, t));
}
function Y(e) {
	return e instanceof cv;
}
var pv = /* @__PURE__ */ D("UPDATE_LIST_START_COMMAND"), mv = /* @__PURE__ */ D("INSERT_UNORDERED_LIST_COMMAND"), hv = /* @__PURE__ */ D("INSERT_ORDERED_LIST_COMMAND"), gv = /* @__PURE__ */ D("REMOVE_LIST_COMMAND");
function _v(e, t) {
	return Tf(e.registerCommand(hv, () => (J_("number"), !0), 1), e.registerCommand(pv, (e) => {
		let { listNodeKey: t, newStart: n } = e, r = L(t);
		return !!Y(r) && (r.getListType() === "number" && (r.setStart(n), $_(r)), !0);
	}, 1), e.registerCommand(mv, () => (J_("bullet"), !0), 1), e.registerCommand(gv, () => (Q_(), !0), 1), e.registerCommand(ei, () => nv(!!(t && t.restoreNumbering)), 1), e.registerCommand(yi, (e) => {
		let t = j();
		if (!k(t) || !t.isCollapsed()) return !1;
		let { anchor: n } = t;
		if (n.offset !== 0) return !1;
		let r = n.getNode();
		for (; !J(r);) {
			if (r.getPreviousSibling() !== null) return !1;
			let e = r.getParent();
			if (e === null) return !1;
			r = e;
		}
		return !(!J(r) || !r.collapseAtStart(t)) && (e.preventDefault(), !0);
	}, -8), e.registerNodeTransform(rv, (e) => {
		let t = e.getFirstChild();
		if (t) {
			if (O(t)) {
				let n = t.getStyle(), r = t.getFormat();
				e.getTextStyle() !== n && e.setTextStyle(n), e.getTextFormat() !== r && e.setTextFormat(r);
			}
		} else {
			let t = j();
			k(t) && (t.style !== e.getTextStyle() || t.format !== e.getTextFormat()) && t.isCollapsed() && e.is(t.anchor.getNode()) && e.setTextStyle(t.style).setTextFormat(t.format);
		}
	}), e.registerNodeTransform(io, (e) => {
		let t = e.getParent();
		if (J(t) && e.is(t.getFirstChild())) {
			let n = e.getStyle(), r = e.getFormat();
			n === t.getTextStyle() && r === t.getTextFormat() || t.setTextStyle(n).setTextFormat(r);
		}
	}));
}
function vv(e, t, n = null) {
	let r = vu(n), i = n ? gu(n) : [], a = n !== null && i.length > 0;
	if (a && typeof r.caretPositionFromPoint == "function") {
		let a = r.caretPositionFromPoint(e, t, { shadowRoots: i });
		if (a !== null && function(e, t) {
			for (let n = e; n !== null;) {
				if (n === t) return !0;
				n = Yl(n);
			}
			return !1;
		}(a.offsetNode, n)) return {
			node: a.offsetNode,
			offset: a.offset
		};
	}
	if (a) {
		let i = n.getRootNode();
		if (mu(i)) {
			let a = i.elementFromPoint(e, t);
			if (a !== null && n.contains(a)) {
				let n = function(e, t, n, r) {
					let i = r.createRange(), a = (e) => t < e.top ? e.top - t : t > e.bottom ? t - e.bottom : 0, o = (t) => e < t.left ? t.left - e : e > t.right ? e - t.right : 0, s = r.createTreeWalker(n, NodeFilter.SHOW_TEXT), c = null, l = 1 / 0, u = 1 / 0;
					for (let e = s.nextNode(); e; e = s.nextNode()) {
						i.selectNodeContents(e);
						for (let t of i.getClientRects()) {
							let n = a(t), r = o(t);
							(n < l || n === l && r < u) && (l = n, u = r, c = e);
						}
					}
					if (c === null) return null;
					let d = 0, f = 1 / 0, p = 1 / 0;
					for (let t = 0; t <= c.length; t++) {
						i.setStart(c, t), i.collapse(!0);
						let n = i.getBoundingClientRect(), r = a(n), o = Math.abs(e - n.left);
						(r < f || r === f && o < p) && (f = r, p = o, d = t);
					}
					return {
						node: c,
						offset: d
					};
				}(e, t, a, r);
				if (n !== null) return n;
			}
		}
	}
	if (typeof r.caretRangeFromPoint == "function") {
		let n = r.caretRangeFromPoint(e, t);
		return n === null ? null : {
			node: n.startContainer,
			offset: n.startOffset
		};
	}
	if (typeof r.caretPositionFromPoint == "function") {
		let n = r.caretPositionFromPoint(e, t);
		return n === null ? null : {
			node: n.offsetNode,
			offset: n.offset
		};
	}
	return null;
}
function yv(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var bv = {
	"application/x-lexical-editor": 0,
	"text/html": 10,
	"text/plain": 20,
	"text/uri-list": 30
};
function xv(e) {
	return window.trustedTypes && window.trustedTypes.createPolicy ? window.trustedTypes.createPolicy("lexical", { createHTML: (e) => e }).createHTML(e) : e;
}
var Sv = (e, t) => {
	if (!k(t)) return t.insertRawText(e), !0;
	t !== j() && R(t);
	let n = (e) => {
		let t = j();
		k(t) && e(t);
	};
	return us(e, {
		linebreak: () => n((e) => e.insertParagraph()),
		tab: () => n((e) => e.insertNodes([_o()])),
		text: (e) => n((t) => t.insertText(e))
	}), !0;
}, Cv = {
	"application/x-lexical-editor": [(e, t, n) => {
		try {
			let n = U(), r = JSON.parse(e);
			if (r && r.namespace === n._config.namespace && Array.isArray(r.nodes)) return Lv(n, Bv(r.nodes), t), !0;
		} catch (e) {
			console.error(e);
		}
		return n();
	}],
	"text/html": [(e, t, n) => {
		try {
			let n = U();
			return Lv(n, x_(n, new DOMParser().parseFromString(xv(e), "text/html")), t), !0;
		} catch (e) {
			return console.error(e), n();
		}
	}],
	"text/plain": [Sv],
	"text/uri-list": [Sv]
};
function wv(e, t, n, r) {
	if (!e) return !1;
	let i = (a) => !!e[a] && e[a](t, n, i.bind(null, a - 1), r);
	return i(e.length - 1);
}
function Tv(e, t, n) {
	let r = t.getData("text/plain");
	for (let i of function(e) {
		return Object.keys(e.$importMimeType).filter((t) => e.$importMimeType[t] !== void 0).sort((t, n) => {
			let r = e.priority[t], i = e.priority[n];
			return r === void 0 && i === void 0 ? t < n ? -1 : +(t > n) : r === void 0 ? 1 : i === void 0 ? -1 : r - i;
		});
	}(e)) {
		let a = t.getData(i);
		if (a && (i !== "text/html" || a !== r) && wv(e.$importMimeType[i], a, n, t)) return !0;
	}
	return !1;
}
var Ev = {
	$importMimeType: Cv,
	$insertDataTransfer: (e, t) => Tv({
		$importMimeType: Cv,
		priority: bv
	}, e, t),
	priority: bv
}, Dv = {
	build: (e, t) => ({
		$importMimeType: t.$importMimeType,
		$insertDataTransfer: (e, n) => Tv(t, e, n),
		priority: t.priority
	}),
	config: {
		$importMimeType: Cv,
		priority: bv
	},
	mergeConfig(e, t) {
		let n = xf(e, t);
		if (t.$importMimeType) {
			let r = { ...e.$importMimeType };
			for (let [e, n] of Object.entries(t.$importMimeType)) if (n) {
				let t = r[e];
				r[e] = t ? [...t, ...n] : n;
			}
			n.$importMimeType = r;
		}
		return t.priority && (n.priority = {
			...e.priority,
			...t.priority
		}), n;
	},
	name: "@lexical/clipboard/Import"
};
function Ov(e, t = j()) {
	return t ?? yv(166), k(t) && t.isCollapsed() || t.getNodes().length === 0 ? "" : C_(e, t);
}
function kv(e, t = j()) {
	return t ?? yv(166), k(t) && t.isCollapsed() || t.getNodes().length === 0 ? null : JSON.stringify(zv(e, t));
}
function Av(e, t) {
	let n = e.getData("text/plain") || e.getData("text/uri-list");
	n != null && t.insertRawText(n);
}
function jv(e, t, n) {
	(function() {
		let e = Ih(Dv.name);
		return e ? e.output : Ev;
	})().$insertDataTransfer(e, t);
}
var Mv = "application/x-lexical-drag";
function Nv(e, t) {
	let n = { editorKey: t.getKey() };
	e.setData(Mv, JSON.stringify(n));
}
function Pv(e, t, n) {
	let r = e.dataTransfer;
	if (r === null) return !1;
	let i = function(e) {
		let t = e.getData(Mv);
		if (!t) return null;
		let n;
		try {
			n = JSON.parse(t);
		} catch {
			return null;
		}
		return (r = n) !== null && typeof r == "object" && "editorKey" in r && typeof r.editorKey == "string" ? n : null;
		var r;
	}(r);
	if (i === null) return !1;
	let a = function(e, t) {
		let n = vv(e.clientX, e.clientY, t.getRootElement());
		if (n === null) return null;
		let r = bl(n.node);
		if (r === null) return null;
		if (O(r)) return Zd(r, "next", n.offset);
		if (N(r)) return Tc(r, n.offset, "next");
		let i = r.getParent();
		return i === null ? null : Tc(i, r.getIndexWithinParent() + 1, "next");
	}(e, t);
	if (a === null) return !1;
	let o = kc(a);
	if (o === null) return !1;
	let s = i.editorKey === t.getKey(), c = j();
	if (s) {
		if (!k(c) || c.isCollapsed()) return !1;
		if (function(e, t) {
			let { anchor: n, focus: r } = wc(_c(t), "next");
			return ff(n, e) < 0 && ff(e, r) < 0;
		}(a, c)) return e.preventDefault(), !0;
		c.removeText();
	}
	if (!o.origin.isAttached()) return e.preventDefault(), !0;
	if (n(r, hc(lf(o)), t), !s) {
		let e = t.getRootElement(), n = e ? e.ownerDocument : null, r = n ? function(e, t) {
			for (let n of _u(t)) {
				let t = nl(n);
				if (el(t) && t.getKey() === e && H(n)) return n;
			}
			return null;
		}(i.editorKey, n) : null;
		r !== null && r.dispatchEvent(new InputEvent("beforeinput", {
			bubbles: !0,
			cancelable: !0,
			inputType: "deleteByDrag"
		}));
	}
	return e.preventDefault(), !0;
}
function Fv(e, t) {
	return Pv(e, t, jv);
}
function Iv(e, t) {
	return Pv(e, t, (e, t) => Av(e, t));
}
function Lv(e, t, n) {
	e.dispatchCommand(Kr, {
		nodes: t,
		selection: n
	}) || (n.insertNodes(t), function(e) {
		if (k(e) && e.isCollapsed()) {
			let t = e.anchor, n = null, r = pc(t, "previous");
			if (r) {
				if (Wd(r)) n = r.origin;
				else {
					let e = uf(r, ef(Cl(), "next").getFlipped());
					for (let t of e) {
						if (O(t.origin)) {
							n = t.origin;
							break;
						}
						if (N(t.origin) && !t.origin.isInline()) break;
					}
				}
			}
			if (n && O(n)) {
				let t = n.getFormat(), r = n.getStyle();
				e.format === t && e.style === r || (e.format = t, e.style = r, e.dirty = !0);
			}
		}
	}(n));
}
function Rv(e, t, n, r = []) {
	let i = t === null || n.isSelected(t), a = N(n) && n.excludeFromCopy("clone"), o = n;
	t !== null && O(o) && (o = Mf(t, o, "clone"));
	let s = N(o) ? o.getChildren() : [], c = function(e) {
		let t = e.exportJSON(), n = e.constructor;
		if (t.type !== n.getType() && yv(58, n.name), N(e)) {
			let e = t.children;
			Array.isArray(e) || yv(59, n.name);
		}
		return t;
	}(o);
	O(o) && o.getTextContentSize() === 0 && (i = !1);
	let l = i && A(t) && N(n) ? null : t;
	for (let r = 0; r < s.length; r++) {
		let a = s[r], o = Rv(e, l, a, c.children);
		!i && N(n) && o && n.extractWithChild(a, t, "clone") && (i = !0);
	}
	if (i && !a) {
		let t = Sd(o);
		if (t.length > 0) {
			let n = {};
			for (let r of t) {
				let t = Cd(o, r);
				t === null && yv(366, o.constructor.name, r);
				let i = [];
				Rv(e, null, t, i), i.length === 1 && i[0].type === t.getType() || yv(385, r, o.constructor.name, String(i.length), String(i.length > 0 ? i[0].type : "none")), n[r] = i[0];
			}
			c.$slots = n;
		}
	}
	if (i && !a) r.push(c);
	else if (Array.isArray(c.children)) for (let e = 0; e < c.children.length; e++) {
		let t = c.children[e];
		r.push(t);
	}
	return i;
}
function zv(e, t) {
	let n = [], r = Cl(), i = bd(t), a = (N(i) ? i : r).getChildren();
	for (let r = 0; r < a.length; r++) Rv(e, t, a[r], n);
	return {
		namespace: e._config.namespace,
		nodes: n
	};
}
function Bv(e) {
	let t = [];
	for (let n of e) t.push(Rs(n));
	return t;
}
var Vv = null;
async function Hv(e, t, n) {
	if (Vv !== null) return !1;
	if (t !== null) return new Promise((r, i) => {
		e.update(() => {
			r(Uv(e, t, n));
		});
	});
	let r = e.getRootElement(), i = e._window || window, a = i.document, o = fu(i);
	if (r === null || o === null) return !1;
	let s = a.createElement("span");
	s.style.position = "fixed", s.style.top = "-1000px", s.append(a.createTextNode("#")), r.append(s);
	let c = a.createRange();
	return c.setStart(s, 0), c.setEnd(s, 1), o.removeAllRanges(), o.addRange(c), new Promise((t, r) => {
		let o = e.registerCommand(ji, (r) => (bm(r, ClipboardEvent) && (o(), Vv !== null && (i.clearTimeout(Vv), Vv = null), t(Uv(e, r, n))), !0), 4);
		Vv = i.setTimeout(() => {
			o(), Vv = null, t(!1);
		}, 50), a.execCommand("copy"), s.remove();
	});
}
function Uv(e, t, n) {
	if (n === void 0) {
		let t = fu(e._window), r = j();
		if (!r || r.isCollapsed() || !t) return !1;
		let i = xu(t, e.getRootElement()), a = i.anchorNode, o = i.focusNode;
		if (a !== null && o !== null && !$c(e, a, o)) return !1;
		n = Gv(r);
	}
	t.preventDefault();
	let r = t.clipboardData;
	return r !== null && (Kv(r, n), !0);
}
var Wv = [["text/html", Ov], ["application/x-lexical-editor", kv]];
function Gv(e = j()) {
	return function(e, t) {
		let n = { "text/plain": "" };
		for (let [r, i] of Object.entries(e)) if (i) {
			let e = Yv(i, t);
			e !== null && (n[r] = e);
		}
		return n;
	}(qv(), e);
}
function Kv(e, t) {
	for (let [n] of Wv) t[n] === void 0 && e.setData(n, "");
	for (let n in t) {
		let r = t[n];
		r !== void 0 && e.setData(n, r);
	}
}
function qv(e = U()) {
	let t = Fh(e, Xv.name);
	return t ? t.output : Jv;
}
var Jv = {
	"application/x-lexical-editor": [(e, t) => e ? kv(U(), e) : t()],
	"text/html": [(e, t) => e ? Ov(U(), e) : t()],
	"text/plain": [(e, t) => e ? e.getTextContent() : t()]
};
function Yv(e, t) {
	let n = (r) => e[r] ? e[r](t, n.bind(null, r - 1)) : null;
	return n(e.length - 1);
}
var Xv = {
	build: (e, t, n) => t.$exportMimeType,
	config: { $exportMimeType: Jv },
	mergeConfig(e, t) {
		let n = xf(e, t);
		if (t.$exportMimeType) {
			let r = { ...e.$exportMimeType };
			for (let [e, n] of Object.entries(t.$exportMimeType)) if (n) {
				let t = r[e];
				r[e] = t ? [...t, ...n] : n;
			}
			n.$exportMimeType = r;
		}
		return n;
	},
	name: "@lexical/clipboard/GetClipboardData"
}, Zv = {
	bold: "bold",
	italic: "italic",
	strikeThrough: "strikethrough",
	subscript: "subscript",
	superscript: "superscript",
	underline: "underline"
}, Qv = Symbol.for("@lexical/dragon/WindowState");
function $v(e, t, n) {
	let r = function(e) {
		let t = e[Qv];
		return t === void 0 && (t = {
			dispose: () => {},
			editors: /* @__PURE__ */ new Map(),
			installs: /* @__PURE__ */ new Set()
		}, e[Qv] = t), t;
	}(e);
	if (r.installs.size === 0) {
		let t = ry.bind(e);
		e.addEventListener("message", t, !0), r.dispose = () => {
			e.removeEventListener("message", t, !0);
		};
	}
	if (r.installs.add(t), n) {
		let e = r.editors.get(n) || /* @__PURE__ */ new Set();
		e.add(t), r.editors.set(n, e);
	}
	return ey.bind(null, e, r, t, n);
}
function ey(e, t, n, r) {
	if (r) {
		let e = t.editors.get(r);
		e && e.delete(n) && e.size === 0 && t.editors.delete(r);
	}
	t.installs.delete(n) && t.installs.size === 0 && (t.dispose(), delete e[Qv]);
}
function ty(e) {
	return e && e.ownerDocument.defaultView;
}
function ny(e) {
	let t = oh(() => ty(e.getRootElement()), (t) => e.registerRootListener((e) => {
		t.value = ty(e);
	}));
	return rh(() => {
		let n = t.value;
		if (n) return $v(n, Symbol("@lexical/dragon/editorInstall"), e);
	});
}
function ry(e) {
	if (e.origin !== this.location.origin) return;
	let t = function(e) {
		let t = e[Qv];
		if (t === void 0) return null;
		let n = nl(Du(e.document));
		return el(n) && t.editors.has(n) ? n : null;
	}(this);
	if (t === null) return;
	let n = e.data;
	if (typeof n == "string") {
		let r;
		try {
			r = JSON.parse(n);
		} catch {
			return;
		}
		if (r && r.protocol === "nuanria_messaging" && r.type === "request") {
			let n = r.payload;
			if (n && n.functionId === "makeChanges") {
				let r = n.args;
				if (Array.isArray(r)) {
					let [n, i, a, o, s, c] = r;
					if (![
						n,
						i,
						o,
						s
					].every(Number.isFinite) || typeof a != "string" && a !== -1) return;
					t.update(() => {
						let t = j();
						if (k(t)) {
							let r = t.anchor, l = r.getNode(), u = 0, d = 0;
							if (O(l) && n >= 0 && i >= 0 && (u = n, d = n + i, t.setTextNodeRange(l, u, l, d)), typeof a != "string" || u === d && a === "" || (t.insertRawText(a), l = r.getNode()), O(l)) {
								let e = l.getTextContentSize();
								u = Math.min(Math.max(o, 0), e), d = o < 0 || s < 0 ? u : Math.min(o + s, e), t.setTextNodeRange(l, u, l, d);
							}
							if (typeof c == "string" && s > 0 && !t.isCollapsed()) {
								let e = Zv[c];
								e !== void 0 && t.formatText(e);
							}
							e.stopImmediatePropagation();
						}
					});
				}
			}
		}
	}
}
var iy = {
	build: (e, t, n) => ih(t),
	config: { disabled: typeof window > "u" },
	name: "@lexical/dragon",
	register: (e, t, n) => rh(() => n.getOutput().disabled.value ? void 0 : ny(e))
};
function ay(e) {
	let t = L(e);
	return by(t) ? t.getTag() : null;
}
var oy = {
	build: (e, t) => ih(t),
	config: {
		created: "Heading level %s",
		destroyed: "Heading level %s removed",
		disabled: !1
	},
	dependencies: [Gh],
	name: "@lexical/rich-text/HeadingAnnounce",
	register(e, t, n) {
		let { created: r, destroyed: i, disabled: a } = n.getOutput(), { announce: o } = n.getDependency(Gh).output;
		return rh(() => a.value ? void 0 : e.registerMutationListener(hy, (t, { prevEditorState: n }) => {
			let a = null, s = null;
			for (let [r, i] of t) i === "created" && a === null ? a = e.read("latest", () => ay(r)) : i === "destroyed" && s === null && (s = n.read(() => ay(r)));
			a === null ? s !== null && o(i.peek().replace("%s", s.slice(1))) : o(r.peek().replace("%s", a.slice(1)));
		}, { skipInitialization: !0 }));
	}
}, sy = [
	{
		$import: (e, t) => {
			let n = yy(t.nodeName.toLowerCase());
			return Zu(t, n), $u(n, t), Qu(n, t), [n.splice(0, 0, e.$importChildren(t))];
		},
		match: /* @__PURE__ */ y_.tag("h1", "h2", "h3", "h4", "h5", "h6"),
		name: "@lexical/rich-text/heading"
	},
	{
		$import: (e, t) => {
			let n = py();
			return $u(n, t), Zu(t, n), Qu(n, t), [n.splice(0, 0, e.$importChildren(t))];
		},
		match: /* @__PURE__ */ y_.tag("blockquote"),
		name: "@lexical/rich-text/blockquote"
	},
	{
		$import: (e, t, n) => {
			let r = t.firstChild;
			return r && H(i = r) && i.nodeName === "SPAN" && i.style.fontSize === "26pt" ? e.$importChildren(t) : n();
			var i;
		},
		match: /* @__PURE__ */ y_.tag("p"),
		name: "@lexical/rich-text/google-docs-title-p"
	},
	{
		$import: (e, t, n) => t.style.fontSize === "26pt" ? [yy("h1").splice(0, 0, e.$importChildren(t))] : n(),
		match: /* @__PURE__ */ y_.tag("span"),
		name: "@lexical/rich-text/google-docs-title-span"
	}
];
function cy(e, t) {
	return e && t !== null ? xf(e, t) : t;
}
var ly = {
	build: (e, t) => ih(t),
	config: {
		escapeFormatTriggers: {
			capitalize: {
				enter: !0,
				space: !0,
				tab: !0
			},
			lowercase: {
				enter: !0,
				space: !0,
				tab: !0
			},
			uppercase: {
				enter: !0,
				space: !0,
				tab: !0
			}
		},
		shouldHandlePasteAsFiles: Iy
	},
	conflictsWith: ["@lexical/plain-text"],
	dependencies: [
		oy,
		iy,
		Hh,
		Wh,
		v_,
		[__, { rules: sy }]
	],
	mergeConfig: function(e, t) {
		let n = xf(e, t);
		return t.escapeFormatTriggers && (n.escapeFormatTriggers = function(e, t) {
			let n = xf(e, t);
			for (let r of Object.keys(t)) n[r] = cy(e[r], t[r]);
			return n;
		}(e.escapeFormatTriggers, t.escapeFormatTriggers)), n;
	},
	name: "@lexical/rich-text",
	nodes: () => [hy, fy],
	register: (e, t, n) => rh(() => {
		let { escapeFormatTriggers: t, shouldHandlePasteAsFiles: r } = n.getOutput();
		return Ly(e, t, r);
	})
}, uy = /* @__PURE__ */ D("DRAG_DROP_PASTE_FILE"), dy = /* @__PURE__ */ kn("shadowRoot", { parse: Boolean }), fy = class extends Xs {
	$config() {
		return this.config("quote", {
			extends: Xs,
			importDOM: { blockquote: () => ({
				conversion: vy,
				priority: 0
			}) },
			stateConfigs: [{
				flat: !0,
				stateConfig: dy
			}]
		});
	}
	isShadowRoot() {
		return An(this, dy);
	}
	setIsShadowRoot(e) {
		return Mn(this, dy, e);
	}
	createDOM(e) {
		let t = V().createElement("blockquote");
		return Cf(t, e.theme.quote), t;
	}
	updateDOM(e, t, n) {
		return !1;
	}
	exportDOM(e) {
		let { element: t } = super.exportDOM(e);
		if (H(t)) {
			this.isEmpty() && t.append(V().createElement("br"));
			let e = this.getFormatType();
			e && (t.style.textAlign = e);
			let n = this.getDirection();
			n && (t.dir = n);
		}
		return { element: t };
	}
	exportJSON() {
		return super.exportJSON();
	}
	static importJSON(e) {
		return py().updateFromJSON(e);
	}
	insertNewAfter(e, t) {
		let n = I();
		n.setTextFormat(e.format), n.setTextStyle(e.style);
		let r = this.getDirection();
		return n.setDirection(r), n.setFormat(this.getFormatType()), n.setStyle(this.getStyle()), this.insertAfter(n, t), n;
	}
	collapseAtStart() {
		if (this.isShadowRoot()) {
			for (let e of this.getChildren()) this.insertBefore(e);
			return this.remove(), !0;
		}
		let e = I();
		return this.getChildren().forEach((t) => e.append(t)), this.replace(e), !0;
	}
	canMergeWhenEmpty() {
		return !0;
	}
};
function py(e) {
	let t = su(new fy());
	return e && e.shadowRoot ? t.setIsShadowRoot(!0) : t;
}
function my(e) {
	return e instanceof fy;
}
var hy = class extends Xs {
	__tag;
	$config() {
		return this.config("heading", {
			extends: Xs,
			importDOM: {
				h1: () => ({
					conversion: _y,
					priority: 0
				}),
				h2: () => ({
					conversion: _y,
					priority: 0
				}),
				h3: () => ({
					conversion: _y,
					priority: 0
				}),
				h4: () => ({
					conversion: _y,
					priority: 0
				}),
				h5: () => ({
					conversion: _y,
					priority: 0
				}),
				h6: () => ({
					conversion: _y,
					priority: 0
				}),
				p: (e) => {
					let t = e.firstChild;
					return t !== null && gy(t) ? {
						conversion: () => ({ node: null }),
						priority: 3
					} : null;
				},
				span: (e) => gy(e) ? {
					conversion: () => ({ node: yy("h1") }),
					priority: 3
				} : null
			}
		});
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__tag = e.__tag;
	}
	constructor(e = "h1", t) {
		super(t), this.__tag = e;
	}
	getTag() {
		return this.getLatest().__tag;
	}
	setTag(e) {
		let t = this.getWritable();
		return t.__tag = e, t;
	}
	createDOM(e) {
		let t = this.__tag, n = V().createElement(t), r = e.theme.heading;
		if (r !== void 0) {
			let e = r[t];
			Cf(n, e);
		}
		return n;
	}
	updateDOM(e, t, n) {
		return e.__tag !== this.__tag;
	}
	exportDOM(e) {
		let { element: t } = super.exportDOM(e);
		if (H(t)) {
			this.isEmpty() && t.append(V().createElement("br"));
			let e = this.getFormatType();
			e && (t.style.textAlign = e);
			let n = this.getDirection();
			n && (t.dir = n);
		}
		return { element: t };
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setTag(e.tag);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			tag: this.getTag()
		};
	}
	insertNewAfter(e, t = !0) {
		let n = e ? e.anchor.offset : 0, r = this.getLastDescendant(), i = !r || e && e.anchor.key === r.getKey() && n === r.getTextContentSize() || !e ? I() : yy(this.getTag()).setFormat(this.getFormatType()).setStyle(this.getStyle()), a = this.getDirection();
		if (i.setDirection(a), this.insertAfter(i, t), n === 0 && !this.isEmpty() && e) {
			let e = I();
			e.select(), this.replace(e, !0);
		}
		return i;
	}
	collapseAtStart() {
		if (this.isEmpty()) {
			let e = I();
			this.getChildren().forEach((t) => e.append(t)), this.replace(e);
		}
		return !0;
	}
	extractWithChild() {
		return !0;
	}
};
function gy(e) {
	return e.nodeName.toLowerCase() === "span" && e.style.fontSize === "26pt";
}
function _y(e) {
	let t = e.nodeName.toLowerCase(), n = null;
	return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6" || (n = yy(t), Zu(e, n), $u(n, e), Qu(n, e)), { node: n };
}
function vy(e) {
	let t = py();
	return $u(t, e), Zu(e, t), Qu(t, e), { node: t };
}
function yy(e = "h1") {
	return su(new hy(e));
}
function by(e) {
	return e instanceof hy;
}
function xy(e) {
	return P(bl(e));
}
function Sy(e) {
	let t = e.focus;
	return t.key === "root" && t.offset === Cl().getChildrenSize();
}
function Cy(e) {
	let t = e.focus;
	return t.key === "root" && t.offset === 0;
}
function wy(e, t) {
	if (!e.isCollapsed()) return !1;
	let n = t === "next";
	if (!(n ? Sy(e) : Cy(e))) return !1;
	let r = e.focus.offset;
	return uu(Cl().getChildAtIndex(n ? r - 1 : r));
}
function Ty(e, t, n, r) {
	let i = !1, a = null;
	if (e.isCollapsed() && e.anchor.type === "text") {
		let t = e.anchor.getNode();
		if (O(t)) {
			a = t;
			let r = e.anchor.offset, o = r === t.getTextContentSize() && t.getNextSibling() === null, s = r === 0 && t.getPreviousSibling() === null;
			i = n === "end" && o || n === "start" && s || n === "both" && (o || s);
		}
	}
	let o = !1;
	for (let [n, s] of Object.entries(r)) {
		if (s == null || !s[t]) continue;
		let r = n;
		if (s.onlyAtBoundary) {
			if (!(i && a && O(a) && a.hasFormat(r))) continue;
			o = !0;
		}
		e.hasFormat(r) && e.toggleFormat(r);
	}
	o && e.setStyle("");
}
var Ey = {
	capitalize: {
		enter: !0,
		space: !0,
		tab: !0
	},
	lowercase: {
		enter: !0,
		space: !0,
		tab: !0
	},
	uppercase: {
		enter: !0,
		space: !0,
		tab: !0
	}
};
function Dy(e, t) {
	return function(e, t) {
		if (!e.isCollapsed()) return !1;
		let n = pc(e.focus, t), r = W(n.origin, au);
		if (!r) return !1;
		let i = e.focus.getNode();
		if (!r.is(i) && !eu(i, r)) return !1;
		let a = uf(n, G(r, t));
		if (a.getTextSlices().some((e) => e && e.getTextContentSize() > 0)) return !1;
		let o = uf(a.anchor.getSiblingCaret(), a.focus), s = o.anchor.origin;
		for (let e of o) {
			if (!Kd(e) || !e.origin.is(s.getParent())) return !1;
			s = e.origin;
		}
		let c = r;
		for (let e of cf(G(r, t))) {
			if (!e.origin.is(c.getParent())) {
				if (uu(e.origin)) {
					let e = G(c, t);
					return hc(uf(e, e)), !0;
				}
				break;
			}
			if (!au(e.origin)) break;
			c = e.origin;
		}
		return !1;
	}(e, t) || function(e, t) {
		if (!e.isCollapsed() || e.anchor.type !== "element") return !1;
		let n = pc(e.anchor, t).getNodeAtCaret();
		return !(!au(n) || n.isInline() || (hc(lf(Sc(ef(n, t)))), 0));
	}(e, t);
}
function Oy(e) {
	return P(e) && !e.isInline() && !e.isIsolated() && e.isKeyboardSelectable();
}
function ky(e) {
	let t = Zo();
	t.add(e), R(t);
}
function Ay(e, t) {
	if (!e.isCollapsed()) return !1;
	let n = e.focus, r = n.getNode(), i = t ? "previous" : "next", a = pc(n, i);
	if (n.type === "element" && N(r) && B(r)) {
		let e = a.getNodeAtCaret();
		return !(e === null || !Oy(e)) && (ky(e.__key), !0);
	}
	let o = W(N(r) ? r : r.getParentOrThrow(), (e) => N(e) && !e.isInline() && B(e.getParent()));
	if (o === null) return !1;
	let s = G(o, i).getNodeAtCaret();
	if (s === null || !Oy(s)) return !1;
	if (o.getTextContentSize() === 0) return ky(s.__key), !0;
	let c = U().getRootElement();
	if (c === null) return !1;
	let l = fu(c.ownerDocument.defaultView);
	if (l === null || l.rangeCount === 0) return !1;
	let u = l.anchorNode, d = l.anchorOffset, f = l.focusNode, p = l.focusOffset;
	l.modify("move", t ? "backward" : "forward", "line");
	let m = l.anchorNode, h = l.anchorOffset;
	if (m === null) return jy(l, u, d, f, p), !1;
	let g = bl(m);
	return jy(l, u, d, f, p), g !== null && (m === u && h === d || !g.is(o) && !eu(g, o)) && (ky(s.__key), !0);
}
function jy(e, t, n, r, i) {
	t !== null && r !== null && e.setBaseAndExtent(t, n, r, i);
}
function My(e, t) {
	if (!e.isCollapsed()) return !1;
	let n = e.focus.getNode(), r = W(N(n) ? n : n.getParentOrThrow(), (e) => N(e) && !e.isInline());
	if (r === null) return !1;
	let i = U(), a = i.getRootElement();
	if (a === null) return !1;
	let o = a.ownerDocument.defaultView;
	if (o === null) return !1;
	let s = !1;
	for (let e of r.getChildren()) if (N(e) && e.isInline()) {
		let t = i.getElementByKey(e.getKey());
		if (t !== null) {
			let e = o.getComputedStyle(t).display;
			if (e === "inline-grid" || e === "inline-flex") {
				s = !0;
				break;
			}
		}
	}
	if (!s) return !1;
	let c = G(r, t ? "previous" : "next").getNodeAtCaret();
	if (c === null || !N(c)) {
		if (t) {
			let e = r.getFirstDescendant();
			O(e) ? e.select(0, 0) : r.select(0, 0);
		} else {
			let e = r.getLastDescendant();
			if (O(e)) {
				let t = e.getTextContentSize();
				e.select(t, t);
			} else {
				let e = r.getChildrenSize();
				r.select(e, e);
			}
		}
		return !0;
	}
	let l = i.getElementByKey(c.getKey());
	if (l === null) return !1;
	let u = fu(o);
	if (u === null || u.rangeCount === 0) return !1;
	let d = u.getRangeAt(0).cloneRange();
	d.collapse(!0);
	let f = d.getBoundingClientRect(), p = l.getBoundingClientRect(), m = p.top + p.height / 2;
	if (f.height > 0) {
		let t = vv(f.left, m, a);
		if (t !== null && l.contains(t.node)) {
			let n = a.ownerDocument.createRange();
			return n.setStart(t.node, t.offset), n.collapse(!0), e.applyDOMRange(n), e.dirty = !0, !0;
		}
	}
	let h = t ? c.getLastDescendant() : c.getFirstDescendant();
	if (O(h)) {
		let e = t ? h.getTextContentSize() : 0;
		h.select(e, e);
	} else {
		let e = c.getChildrenSize();
		c.select(t ? e : 0, t ? e : 0);
	}
	return !0;
}
function Ny(e, t) {
	let n = G(e, t), r = n.getAdjacentCaret();
	r !== null && N(r.origin) && !r.origin.isInline() && r.origin.isShadowRoot() ? hc(lf(n)) : t === "next" ? e.selectNext(0, 0) : e.selectPrevious();
}
function Py(e, t) {
	let n = e.getNodes().map((e) => G(e, "next")).sort(ff), r = n[0], i = n[n.length - 1];
	if (!r || !i) return !1;
	for (let e = 0; e < n.length - 1; e++) if (!n[e + 1].origin.is(n[e].getNodeAtCaret())) return !1;
	return hc(wc(uf(vc(r), i), t)), Ks(), !0;
}
function Fy(e, t, n) {
	n.preventDefault(), n.stopPropagation();
	let r = e.getNodes();
	if (r.length === 0) return !0;
	let i = r.map((e) => G(e, "next")).sort(ff), a = (t ? i[0] : i[i.length - 1]).origin, o = W(a, (e) => e !== a && N(e) && !e.isInline()) ?? Cl(), s = t ? 0 : o.getChildrenSize();
	return o.select(s, s), !0;
}
function Iy(e, t) {
	return e.length > 0 && !t;
}
function Ly(e, t = Jm(Ey), n = Jm(Iy)) {
	return Tf(e.registerCommand(qr, (n) => {
		let r = j();
		if (A(r)) {
			let t = n.target;
			if (H(t)) for (let n of r.getNodes()) {
				let r = e.getElementByKey(n.getKey());
				if (r !== null && r.contains(t)) return !1;
			}
			return r.clear(), !0;
		}
		return k(r) && Ty(r, "click", "both", t.peek()), !1;
	}, 0), e.registerCommand(Qr, (e) => {
		let t = j();
		return k(t) ? (t.deleteCharacter(e), !0) : !!A(t) && (t.deleteNodes(), !0);
	}, 0), e.registerCommand(ii, (e) => {
		let t = j();
		return !!k(t) && (t.deleteWord(e), !0);
	}, 0), e.registerCommand(ai, (e) => {
		let t = j();
		return !!k(t) && (t.deleteLine(e), !0);
	}, 0), e.registerCommand(ti, (t) => {
		let n = j();
		if (typeof t == "string") n !== null && n.insertText(t);
		else {
			if (n === null) return !1;
			let r = t.dataTransfer;
			if (r != null) jv(r, n, e);
			else if (k(n)) {
				let e = t.data;
				return e && n.insertText(e), !0;
			}
		}
		return !0;
	}, 0), e.registerCommand(ri, () => {
		let e = j();
		return !!k(e) && (e.removeText(), !0);
	}, 0), e.registerCommand(oi, (e) => {
		let t = j();
		return !(!k(t) && !A(t)) && (jo(t, e), !0);
	}, 0), e.registerCommand(si, (e) => {
		let t = j();
		return !(!k(t) && !A(t)) && (Ao(t, e), !0);
	}, 0), e.registerCommand(Di, (e) => {
		let t = j();
		if (!k(t) && !A(t)) return !1;
		let n = t.getNodes();
		for (let t of n) {
			let n = W(t, (e) => N(e) && !e.isInline());
			n !== null && n.setFormat(e);
		}
		return !0;
	}, 0), e.registerCommand($r, (e) => {
		let t = j();
		return !!k(t) && (t.insertLineBreak(e), !0);
	}, 0), e.registerCommand(ei, () => {
		let e = j();
		return !!k(e) && (e.insertParagraph(), !0);
	}, 0), e.registerCommand(Ci, () => {
		let e = _o(), t = j();
		return k(t) && (e.setFormat(t.format), e.setStyle(t.style)), ls([e]), !0;
	}, 0), e.registerCommand(wi, () => Sm((e) => {
		let t = e.getIndent();
		e.setIndent(t + 1);
	}), 0), e.registerCommand(Ti, () => Sm((e) => {
		let t = e.getIndent();
		t > 0 && e.setIndent(Math.max(0, t - 1));
	}), 0), e.registerCommand(hi, (e) => {
		let t = j();
		if (A(t)) {
			let n = t.getNodes();
			if (n.length > 0) {
				if (!e.shiftKey || !Py(t, "previous")) return e.preventDefault(), Ny(n[0], "previous"), !0;
				t = j();
			}
		}
		return k(t) && (Cy(t) || !e.shiftKey && Dy(t, "previous") || !e.shiftKey && Ay(t, !0) || !e.shiftKey && My(t, !0)) ? (e.preventDefault(), !0) : !1;
	}, 0), e.registerCommand(gi, (e) => {
		let t = j();
		if (A(t)) {
			let n = t.getNodes();
			if (n.length > 0) {
				if (!e.shiftKey || !Py(t, "next")) return e.preventDefault(), Ny(n[0], "next"), !0;
				t = j();
			}
		}
		return k(t) && (Sy(t) || !e.shiftKey && Dy(t, "next") || !e.shiftKey && Ay(t, !1) || !e.shiftKey && My(t, !1)) ? (e.preventDefault(), !0) : !1;
	}, 0), e.registerCommand(pi, (e) => {
		let n = j();
		if (A(n)) {
			let t = n.getNodes();
			if (t.length > 0) {
				let r = jf(t[0]) ? "next" : "previous";
				if (!e.shiftKey || !Py(n, r)) return e.preventDefault(), Ny(t[0], r), !0;
				n = j();
			}
		}
		if (!k(n)) return !1;
		let r = jf(n.anchor.getNode()) ? "next" : "previous";
		if (wy(n, r) || !e.shiftKey && Dy(n, r)) return e.preventDefault(), !0;
		if (e.shiftKey || Ty(n, "arrow", "start", t.peek()), Uf(n, !0)) {
			let t = e.shiftKey;
			return e.preventDefault(), Kf(n, t, !0), !0;
		}
		return !1;
	}, 0), e.registerCommand(di, (e) => {
		let n = j();
		if (A(n)) {
			let t = n.getNodes();
			if (t.length > 0) {
				let r = jf(t[0]) ? "previous" : "next";
				if (!e.shiftKey || !Py(n, r)) return e.preventDefault(), Ny(t[0], r), !0;
				n = j();
			}
		}
		if (!k(n)) return !1;
		let r = jf(n.anchor.getNode()) ? "previous" : "next";
		if (wy(n, r) || !e.shiftKey && Dy(n, r)) return e.preventDefault(), !0;
		if (e.shiftKey || Ty(n, "arrow", "end", t.peek()), Uf(n, !1)) {
			let t = e.shiftKey;
			return e.preventDefault(), Kf(n, t, !1), !0;
		}
		return !1;
	}, 0), e.registerCommand(yi, (t) => {
		let n = j();
		if (!A(n) && xy(t.target)) return !1;
		if (k(n)) {
			if (function(e) {
				if (!e.isCollapsed()) return !1;
				let { anchor: t } = e;
				if (t.offset !== 0) return !1;
				let n = t.getNode();
				if (ec(n)) return !1;
				let r = _m(n);
				return r.getIndent() > 0 && (r.is(n) || n.is(r.getFirstDescendant()));
			}(n)) return t.preventDefault(), e.dispatchCommand(Ti);
			if (Ct && St) return !1;
		} else if (!A(n)) return !1;
		return t.preventDefault(), e.dispatchCommand(Qr, !0);
	}, 0), e.registerCommand(xi, (t) => {
		let n = j();
		return !(!A(n) && xy(t.target)) && !(!k(n) && !A(n)) && (t.preventDefault(), e.dispatchCommand(Qr, !1));
	}, 0), e.registerCommand(_i, (n) => {
		let r = j();
		if (A(r)) {
			let e = r.getNodes();
			e.length === 1 && P(e[0]) && !e[0].isInline() && (r = e[0].selectNext());
		}
		if (!k(r)) return !1;
		if (Ty(r, "enter", "both", t.peek()), n !== null) {
			if ((Ct || Tt || Ot) && St) return !1;
			if (n.preventDefault(), n.shiftKey) return e.dispatchCommand($r, !1);
		}
		return e.dispatchCommand(ei);
	}, 0), e.registerCommand(bi, () => !!k(j()) && (e.blur(), !0), 0), e.registerCommand(Ei, (t) => {
		let [, n] = xm(t);
		if (n.length > 0) {
			let r = t.clientX, i = t.clientY, a = vv(r, i, e.getRootElement());
			if (a !== null) {
				let { offset: e, node: t } = a, n = bl(t);
				if (n !== null) {
					let t = Xo();
					if (O(n)) t.anchor.set(n.getKey(), e, "text"), t.focus.set(n.getKey(), e, "text");
					else {
						let e = n.getParentOrThrow().getKey(), r = n.getIndexWithinParent() + 1;
						t.anchor.set(e, r, "element"), t.focus.set(e, r, "element");
					}
					R(Kn(t));
				}
			}
			return e.dispatchCommand(uy, n), t.preventDefault(), !0;
		}
		return Fv(t, e);
	}, 0), e.registerCommand(Oi, (t) => {
		let [n] = xm(t), r = j();
		return !(n && !k(r)) && (k(r) && !r.isCollapsed() && t.dataTransfer !== null && (Kv(t.dataTransfer, Gv(r)), Nv(t.dataTransfer, e)), !0);
	}, 0), e.registerCommand(ki, (t) => {
		let [n] = xm(t), r = j();
		if (n && !k(r)) return !1;
		let i = t.clientX, a = t.clientY, o = vv(i, a, e.getRootElement());
		return o !== null && P(bl(o.node)) && t.preventDefault(), !0;
	}, 0), e.registerCommand(Ni, () => {
		let e = j();
		return Bl(k(e) && yd(e.anchor.getNode()) !== null ? e : null), !0;
	}, 0), e.registerCommand(ji, (t) => (Hv(e, bm(t, ClipboardEvent) ? t : null), !0), 0), e.registerCommand(Mi, (t) => (async function(e, t) {
		t.update(() => {
			let e = j();
			k(e) && !e.isCollapsed() && Fo(e);
		}, {
			discrete: !0,
			tag: "cut"
		}), await Hv(t, bm(e, ClipboardEvent) ? e : null), t.update(() => {
			let e = j();
			k(e) ? e.removeText() : A(e) && e.getNodes().forEach((e) => e.remove());
		}, { tag: "cut" });
	}(t, e), !0), 0), e.registerCommand(ni, (t) => {
		let [, r, i] = xm(t);
		return n.peek()(r, i) && e.dispatchCommand(uy, r) ? !0 : Nu(t.target) && Zc(t.target) ? !1 : j() !== null && (function(e, t) {
			e.preventDefault(), t.update(() => {
				let n = j(), r = bm(e, InputEvent) || bm(e, KeyboardEvent) ? null : e.clipboardData;
				r != null && n !== null && jv(r, n, t);
			}, { tag: "paste" });
		}(t, e), !0);
	}, 0), e.registerCommand(vi, () => {
		let e = j();
		return k(e) && Ty(e, "space", "both", t.peek()), !1;
	}, 0), e.registerCommand(Si, () => {
		let e = j();
		return k(e) && Ty(e, "tab", "both", t.peek()), !1;
	}, 0), e.registerCommand(fi, (e) => {
		let t = j();
		if (A(t)) return Fy(t, !1, e);
		if (!k(t)) return !1;
		let { anchor: n } = t;
		if (n.type !== "element" || n.offset !== 0) return !1;
		let r = n.getNode();
		if (!N(r)) return !1;
		let i = r.getFirstChild();
		if (!P(i) || !i.isInline()) return !1;
		let a = r.getKey(), o = r.selectEnd();
		return e.shiftKey && o.anchor.set(a, 0, "element"), e.preventDefault(), e.stopPropagation(), !0;
	}, 0), e.registerCommand(mi, (e) => {
		let t = j();
		if (A(t)) return Fy(t, !0, e);
		if (!k(t)) return !1;
		let { anchor: n, focus: r } = t, i = W(r.getNode(), (e) => N(e) && !e.isInline());
		if (i === null) return !1;
		let a = i.getFirstChild();
		if (!P(a) || !a.isInline() || W(n.getNode(), (e) => N(e) && !e.isInline()) !== i) return !1;
		let o = i.getKey();
		return (r.type !== "element" || r.key !== o || r.offset !== 0) && (t.focus.set(o, 0, "element"), e.shiftKey || t.anchor.set(o, 0, "element"), e.preventDefault(), e.stopPropagation(), !0);
	}, 0));
}
function Ry(e, t) {
	let n = ou(e);
	return n.append(...e.getChildren().slice(t)), e.insertAfter(n), [e, n];
}
var zy = class e {
	static #e = /* @__PURE__ */ new WeakMap();
	static #t;
	static #n() {
		return this.#t ||= new e();
	}
	static register(t, n = []) {
		let r = new e(this.#r(t, n));
		return this.#e.set(t, r), r;
	}
	static for(e) {
		return this.#e.get(e) ?? this.#n();
	}
	static #r(e, t) {
		return this.#i(e).concat(t);
	}
	static #i(e) {
		return Array.from(e._htmlConversions.keys()).filter((e) => !e.startsWith("#"));
	}
	#a;
	constructor(e = null) {
		this.#a = Cp(e);
	}
	sanitize(e, { safeForXml: t = !1 } = {}) {
		return t ? gp.sanitize(e, {
			...this.#a,
			SAFE_FOR_XML: !0
		}) : gp.sanitize(e, this.#a);
	}
};
function By(e) {
	if (e === 0) return "0 B";
	let t = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB",
		"PB"
	], n = Math.floor(Math.log(e) / Math.log(1024));
	return `${(e / 1024 ** n).toFixed(2)} ${t[n]}`;
}
function Vy(e) {
	return e.split("/").pop();
}
function Hy(e) {
	try {
		return JSON.parse(e);
	} catch {
		return e;
	}
}
function Uy(e) {
	return e ? e.split("/")[1] : null;
}
var Wy = class e extends Qs {
	static getType() {
		return "custom_action_text_attachment";
	}
	static clone(t) {
		return new e({ ...t }, t.__key);
	}
	static importJSON(t) {
		return new e({ ...t });
	}
	static importDOM() {
		return { [this.TAG_NAME]: (t) => t.getAttribute("content") ? {
			conversion: (t) => {
				let n = [], r = t.previousSibling;
				r && r.nodeType === Node.TEXT_NODE && /\s$/.test(r.textContent) && n.push(mo(" "));
				let i = Hy(t.getAttribute("content"));
				n.push(new e({
					sgid: t.getAttribute("sgid"),
					innerHtml: i,
					plainText: t.textContent.trim() || Pp(i),
					contentType: t.getAttribute("content-type")
				}));
				let a = t.nextSibling;
				return a && a.nodeType === Node.TEXT_NODE && /^\s/.test(a.textContent) && n.push(mo(" ")), { node: n };
			},
			priority: 2
		} : null };
	}
	static get TAG_NAME() {
		return tp.global.get("attachmentTagName");
	}
	constructor({ sgid: e, contentType: t, innerHtml: n, plainText: r } = {}, i) {
		super(i);
		let a = tp.global.get("attachmentContentTypeNamespace");
		this.sgid = e, this.contentType = t || `application/vnd.${a}.unknown`, this.innerHtml = n, this.plainText = r ?? Pp(n);
	}
	createDOM(t, n) {
		let r = q(e.TAG_NAME, {
			"content-type": this.contentType,
			"data-lexxy-decorator": !0,
			draggable: !0
		});
		return r.dataset.lexicalNodeKey = this.__key, r.insertAdjacentHTML("beforeend", zy.for(n).sanitize(this.innerHtml, { safeForXml: !0 })), this.#e(r), this.#t(r), this.#n(r), r;
	}
	exposeLabel(e) {
		let t = e.querySelector("[data-lexxy-label-image]");
		t && (t.alt = this.label);
		for (let t of e.querySelectorAll("[data-lexxy-label-mirror]")) t.setAttribute("aria-hidden", "true");
	}
	get label() {
		return this.getReadableTextContent();
	}
	restoreLabel(e) {
		let t = e.querySelector("[data-lexxy-label-image]");
		t && (t.alt = t.dataset.lexxyOriginalAlt);
		for (let t of e.querySelectorAll("[data-lexxy-label-mirror]")) t.removeAttribute("aria-hidden");
	}
	updateDOM() {
		return !1;
	}
	getTextContent() {
		return "﻿";
	}
	getReadableTextContent() {
		return this.plainText || `[${this.contentType}]`;
	}
	isInline() {
		return !0;
	}
	exportDOM() {
		return { element: q(e.TAG_NAME, {
			sgid: this.sgid,
			content: this.innerHtml,
			"content-type": this.contentType
		}) };
	}
	exportJSON() {
		return {
			type: "custom_action_text_attachment",
			version: 1,
			sgid: this.sgid,
			contentType: this.contentType,
			innerHtml: this.innerHtml,
			plainText: this.plainText
		};
	}
	decorate() {
		return null;
	}
	#e(e) {
		for (let t of e.querySelectorAll("img:not([alt])")) t.alt = "";
	}
	#t(e) {
		let t = e.querySelector("img");
		t && (t.setAttribute("data-lexxy-label-image", ""), t.dataset.lexxyOriginalAlt = t.alt);
	}
	#n(e) {
		let t = this.label.trim(), n = [...e.querySelectorAll("span")].filter((e) => e.textContent.trim() === t), r = n.filter((e) => !n.some((t) => t !== e && e.contains(t))), i = e.querySelector("[data-lexxy-label-image]");
		for (let e of r) e.getAttribute("aria-hidden") !== "true" && (e.contains(i) ? this.#r(e) : e.setAttribute("data-lexxy-label-mirror", ""));
	}
	#r(e) {
		let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = [];
		for (; t.nextNode();) t.currentNode.textContent.trim() && n.push(t.currentNode);
		for (let e of n) {
			let t = q("span", { "data-lexxy-label-mirror": "" });
			e.replaceWith(t), t.append(e);
		}
	}
};
function Gy(e) {
	return e instanceof Wy;
}
function Ky(e, t = j()) {
	if (k(t)) {
		let { commonAncestor: n } = gf(t.focus.getNode(), t.anchor.getNode());
		return W(n, (t) => t.is(e));
	}
	return !1;
}
function qy(...e) {
	let t = Zo();
	return e.forEach((e) => t.add(e.getKey())), t;
}
function Jy() {
	let e = j();
	if (A(e)) {
		let t = e.getNodes();
		return t.length === 1 ? t[0] : null;
	}
	return null;
}
function Yy() {
	let e = Jy();
	return typeof e?.label == "string" ? {
		key: e.getKey(),
		label: e.label
	} : null;
}
function Xy(e, t) {
	return e.registerUpdateListener(({ editorState: e }) => {
		t(e.read(Yy));
	});
}
function Zy(e) {
	return N(e) && B(e) && !ec(e);
}
function Qy(e) {
	return (N(e) || P(e)) && !e.isParentRequired();
}
function $y(e) {
	return Qy(e) ? e : e.getParent() ? ym(e, () => e.createParentElementNode()) : e.createParentElementNode().append(e);
}
function eb(e) {
	return gm(e, cv)?.getListType() ?? null;
}
function tb(e, t) {
	e.getRootElement()?.closest("lexxy-editor")?.announce(t);
}
function nb(e) {
	let t = e.getRootElement();
	return t !== null && t.contains(document.activeElement);
}
function rb(e, t = null) {
	return t === null ? rb(e, !0) || rb(e, !1) : t ? ib(e) : Nf(e);
}
function ib(e) {
	return e.offset === 0;
}
function ab(e, ...t) {
	return ob(io, e, (e, n) => ({
		...e,
		forChild: (r, i) => {
			let a = (e?.forChild ?? ((e) => e))(r, i);
			if (O(a)) return a = t.reduce((e, t) => t(e, n) ?? e, a), a;
		}
	}));
}
function ob(e, t, n = ((e) => e)) {
	return (r) => {
		let i = e.importDOM()?.[t]?.(r);
		if (!i) return null;
		let a = i.conversion(r);
		return a && (n(a, r) ?? a);
	};
}
function sb(e) {
	let t = e.anchor.getNode(), n = N(t) ? t : t.getParentOrThrow(), r = n.getChildren();
	if (r.length === 0) return !0;
	let i = r[r.length - 1];
	if (t === n.getLatest() && e.anchor.offset === r.length || t === i) return !0;
	let a = r.findLastIndex((e) => F(e));
	return a === -1 || r.indexOf(t) > a;
}
function cb(e) {
	if (e.getTextContent().trim() !== "") return !1;
	let t = e.getChildren?.();
	return !t || t.length === 0 || t.every((e) => F(e) ? !0 : cb(e));
}
function lb(e) {
	for (let t of Om(e)) if (cb(t)) t.remove();
	else break;
}
function ub(e) {
	let t = e.getChildren();
	for (let e of t) {
		if (P(e)) return !1;
		if (!F(e)) {
			if (O(e)) {
				if (e.getTextContent().trim() !== "") return !1;
			} else if (N(e) && e.getTextContent().trim() !== "") return !1;
		}
	}
	return !0;
}
function db(e, t) {
	let n = [], r = !1;
	function i(a) {
		if (!r) {
			if (a === e) n.push(a.getTextContent().slice(0, t)), r = !0;
			else if (N(a)) {
				let e = a.getChildren();
				for (let t = 0; t < e.length; t++) {
					if (i(e[t]), r) return;
					let a = e[t];
					N(a) && !a.isInline() && t < e.length - 1 && n.push("\n\n");
				}
			} else n.push(a.getTextContent());
		}
	}
	return i(Cl()), n.join("");
}
function fb(e, t, n, r) {
	return O(e) && e.getTextContent() === " " && n === r - 1 && t instanceof Wy;
}
function pb(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.getNodes()) {
		let e = n.getTopLevelElement();
		e && t.add(e);
	}
	for (let e of t) {
		if (!Pc(e)) continue;
		let t = e.getChildren();
		if (!t.some(F)) continue;
		let n = [[]];
		for (let e of t) F(e) ? (n.push([]), e.remove()) : n[n.length - 1].push(e);
		for (let t of n) {
			if (t.length === 0) continue;
			let n = I();
			t.forEach((e) => n.append(e)), e.insertBefore(n);
		}
		n.some((e) => e.length > 0) && e.remove();
	}
}
function mb(e, t = (e) => e.getTopLevelElement()) {
	Lf(e), hb(e);
	let n = pc(e.focus, "next"), r = pc(e.anchor, "previous"), i = e.isCollapsed(), a = bb(n, i), o = bb(r, i);
	a?.origin.is(o?.origin) && (o = null);
	let s = a && Db(a), c = (o && Db(o))?.getNextSibling() ?? t(e.anchor.getNode()), l = s?.getPreviousSibling() ?? t(e.focus.getNode());
	c && l && hc(uf(Sc(ef(c, "next")), sf(Sc(ef(l, "previous")), "next")));
}
function hb(e) {
	if (e.isCollapsed()) return;
	let t = e.anchor.getNode().getTopLevelElement(), n = e.focus.getNode().getTopLevelElement();
	if (t && n && !t.is(n)) {
		if (_b(e.anchor, t)) {
			let n = gb(t, "next");
			n && e.anchor.set(n.getKey(), 0, "element");
		}
		if (vb(e.focus, n)) {
			let t = gb(n, "previous");
			t && e.focus.set(t.getKey(), t.getChildrenSize(), "element");
		}
		Lf(e);
	}
}
function gb(e, t) {
	let n = e;
	do
		n = t === "next" ? n.getNextSibling() : n.getPreviousSibling();
	while (n && !N(n));
	return n;
}
function _b(e, t) {
	return yb(pc(e, "next"), t);
}
function vb(e, t) {
	return yb(pc(e, "previous"), t);
}
function yb(e, t) {
	if (Wd(e) && Cc(e)) return !1;
	let n = Sc(e);
	for (; n && t.isParentOf(n.origin);) {
		if (n.getNodeAtCaret()) return !1;
		n = n.getParentCaret();
	}
	return !0;
}
function bb(e, t = !1) {
	let n = e.origin.getTopLevelElement();
	if (!n || !Pc(n)) return null;
	let r = (t ? null : xb(e, n)) ?? Cb(e, n);
	return r ? G(r, e.direction) : null;
}
function xb(e, t) {
	let n;
	if (qd(e) && e.origin.is(t) || Wd(e) && Cc(e.getFlipped())) n = null;
	else if (Kd(e) && e.getParentAtCaret().is(t)) n = e;
	else {
		let r = Eb(e, t);
		n = r ? vc(r) : null;
	}
	return n && F(n.origin) ? Sb(n) : null;
}
function Sb(e) {
	return F(e.getNodeAtCaret()) ? null : e.origin;
}
function Cb(e, t) {
	let n = wb(e, t);
	if (!n) return null;
	for (let { origin: e } of n) {
		if (!e.getParent().is(t)) break;
		if (F(e)) return e;
	}
	return null;
}
function wb(e, t) {
	return e.getParentAtCaret().is(t) ? e : Tb(e, t);
}
function Tb(e, t) {
	let n = e.getSiblingCaret();
	for (; n && !n.origin.getParent()?.is(t);) n = n.getParentCaret();
	return n?.origin.getParent()?.is(t) ? n : null;
}
function Eb(e, t) {
	let n = e.getSiblingCaret();
	for (; n && !n.origin.getParent()?.is(t);) {
		if (n.getNodeAtCaret()) return null;
		n = n.getParentCaret();
	}
	return n?.origin.getParent()?.is(t) ? n : null;
}
function Db(e) {
	let t = null;
	if (e.getNodeAtCaret() === null) e.origin.remove();
	else {
		let n = e.origin;
		kc(sf(vc(e), "next")), t = n.getTopLevelElement(), n.remove();
	}
	return t;
}
function Ob(e) {
	if (e.type !== "element") return !1;
	let t = e.getNode().getFirstChild();
	return (N(t) || P(t)) && !t.isInline();
}
function kb(e) {
	return k(e) && [e.anchor, e.focus].some(Ob);
}
function Ab(e = j()) {
	return kb(e) ? (Kn(e), !0) : !1;
}
function jb(e) {
	let t = [...e].sort((e, t) => e.getIndexWithinParent() - t.getIndexWithinParent()), n = [];
	for (let e of t) {
		let t = n.at(-1), r = t?.at(-1);
		r && r.getParent().is(e.getParent()) && r.getNextSibling()?.is(e) ? t.push(e) : n.push([e]);
	}
	return n;
}
var Mb = class extends rv {
	$config() {
		return this.config("early_escape_listitem", { extends: rv });
	}
	insertNewAfter(e, t) {
		return this.escapeFromList(e) ?? super.insertNewAfter(e, t);
	}
	escapeFromList(e) {
		return this.#t(e) ? this.#r() : null;
	}
	collapseAtStart(e) {
		let t = this.getParentOrThrow(), n = this.getPreviousSibling(), r = this.getNextSibling();
		return this.getChildren().every((e) => F(e) || O(e) && e.getTextContent() === "") && !J(t.getParent()) && (J(n) || this.#e && J(r)) ? (n ? n.selectEnd() : r.selectStart(), this.remove(), !0) : super.collapseAtStart(e);
	}
	get #e() {
		return !!gm(this, fy);
	}
	#t(e) {
		if (this.#n() || !this.#e) return !1;
		if (cb(this)) return !0;
		{
			let t = gm(e.anchor.getNode(), Mc);
			return t && cb(t) && J(t.getParent());
		}
	}
	#n() {
		return Zl(Ra);
	}
	#r() {
		let e = this.getParent();
		if (!e || !Y(e)) return;
		let t = e.getParent();
		if (t && my(t) && this.getNextSiblings().some((e) => J(e) && !cb(e))) return this.#i();
		let n = I();
		return e.insertAfter(n), this.remove(), n;
	}
	#i() {
		let e = this.getParent(), t = e.getParent(), [, n] = ku(e, this.getIndexWithinParent()), r = Ry(t, n.getIndexWithinParent());
		this.remove();
		let i = I();
		return r[0].insertAfter(i), r.forEach(lb), i;
	}
};
function Nb(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function Pb(e, t) {
	let n = e;
	for (let r = G(e, t); r && (ox(r.origin) || vo(r.origin)); r = r.getAdjacentCaret()) n = r.origin;
	return n;
}
function Fb(e) {
	return Pb(e, "previous");
}
function Ib(e) {
	return Pb(e, "next");
}
function Lb(e) {
	let t = Fb(e), n = Ib(e), r = t;
	for (; r !== null;) {
		if (ox(r)) {
			let e = rl(r.getTextContent());
			if (e !== null) return e;
		}
		if (r === n) break;
		r = r.getNextSibling();
	}
	let i = t.getParent();
	if (N(i)) {
		let e = i.getDirection();
		if (e === "ltr" || e === "rtl") return e;
	}
	return null;
}
function Rb(e, t) {
	let n = null, r = null, i = e, a = t, o = e.getTextContent();
	for (;;) {
		if (a === 0) {
			let e = i.getPreviousSibling();
			if (e === null) {
				i = null;
				break;
			}
			if (ox(e) || vo(e) || F(e) || Nb(167), i = e, F(i)) {
				n = {
					node: i,
					offset: 1
				};
				break;
			}
			a = Math.max(0, i.getTextContentSize() - 1), o = i.getTextContent();
		} else a--;
		let e = o[a];
		ox(i) && e !== " " && (r = {
			node: i,
			offset: a
		});
	}
	if (r !== null) return r;
	let s = null;
	if (t < e.getTextContentSize()) ox(e) && (s = e.getTextContent()[t]);
	else {
		let t = e.getNextSibling();
		ox(t) && (s = t.getTextContent()[0]);
	}
	if (s !== null && s !== " ") return n;
	{
		let r = function(e, t) {
			let n = e, r = t, i = e.getTextContent(), a = e.getTextContentSize();
			for (;;) {
				if (!ox(n) || r === a) {
					if (n = n.getNextSibling(), n === null || F(n)) return null;
					ox(n) && (r = 0, i = n.getTextContent(), a = n.getTextContentSize());
				}
				if (ox(n)) {
					if (i[r] !== " ") return {
						node: n,
						offset: r
					};
					r++;
				}
			}
		}(e, t);
		return r === null ? n : r;
	}
}
function zb(e) {
	let t = Ib(e);
	return F(t) && Nb(168), t;
}
function Bb(e) {
	let t = [];
	return us(e, {
		linebreak: () => t.push(lc()),
		tab: () => t.push(_o()),
		text: (e) => t.push(ax(e))
	}), t;
}
function Vb(e, t, n) {
	if (!Number.isInteger(t) || t <= 0) return !1;
	let r = e.getTextContent(), i = /^ +/.exec(r);
	if (!i) return !1;
	let a = Math.min(t, i[0].length), o = e.getKey(), s = n.anchor.key === o && n.anchor.type === "text" ? n.anchor.offset : null, c = n.focus.key === o && n.focus.type === "text" ? n.focus.offset : null;
	return e.spliceText(0, a, ""), s !== null && n.anchor.set(o, Math.max(0, s - a), "text"), c !== null && n.focus.set(o, Math.max(0, c - a), "text"), !0;
}
var Hb = "javascript";
function Ub(e, t) {
	for (let n of e.childNodes) if (H(n) && n.tagName === t || Ub(n, t)) return !0;
	return !1;
}
var Wb = "data-language", Gb = "data-highlight-language", Kb = "data-theme", qb = class extends Xs {
	__language;
	__theme;
	__isSyntaxHighlightSupported;
	$config() {
		return this.config("code", {
			extends: Xs,
			importDOM: {
				code: (e) => e.textContent != null && (/\r?\n/.test(e.textContent) || Ub(e, "BR")) ? {
					conversion: Xb,
					priority: 1
				} : null,
				div: () => ({
					conversion: Zb,
					priority: 1
				}),
				pre: () => ({
					conversion: Xb,
					priority: 0
				}),
				table: (e) => tx(e) ? {
					conversion: Qb,
					priority: 3
				} : null,
				td: (e) => {
					let t = e, n = t.closest("table");
					return t.classList.contains("js-file-line") || n && tx(n) ? {
						conversion: $b,
						priority: 3
					} : null;
				},
				tr: (e) => {
					let t = e.closest("table");
					return t && tx(t) ? {
						conversion: $b,
						priority: 3
					} : null;
				}
			}
		});
	}
	constructor(e = void 0, t) {
		super(t), this.__language = e || void 0, this.__isSyntaxHighlightSupported = !1, this.__theme = void 0;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__language = e.__language, this.__theme = e.__theme, this.__isSyntaxHighlightSupported = e.__isSyntaxHighlightSupported;
	}
	createDOM(e) {
		let t = V().createElement("code");
		Cf(t, e.theme.code), t.setAttribute("spellcheck", "false");
		let n = this.getLanguage();
		n && (t.setAttribute(Wb, n), this.getIsSyntaxHighlightSupported() && t.setAttribute(Gb, n));
		let r = this.getTheme();
		r && t.setAttribute(Kb, r);
		let i = this.getStyle();
		return i && Xa(t.style, i), t;
	}
	updateDOM(e, t, n) {
		let r = this.__language, i = e.__language;
		r ? r !== i && t.setAttribute(Wb, r) : i && t.removeAttribute(Wb);
		let a = this.__isSyntaxHighlightSupported;
		e.__isSyntaxHighlightSupported && i ? a && r ? r !== i && t.setAttribute(Gb, r) : t.removeAttribute(Gb) : a && r && t.setAttribute(Gb, r);
		let o = this.__theme, s = e.__theme;
		o ? o !== s && t.setAttribute(Kb, o) : s && t.removeAttribute(Kb);
		let c = this.__style, l = e.__style;
		return c !== l && Xa(t.style, c, l), !1;
	}
	exportDOM(e) {
		let t = V().createElement("pre");
		Cf(t, e._config.theme.code), t.setAttribute("spellcheck", "false");
		let n = this.getLanguage();
		n && (t.setAttribute(Wb, n), this.getIsSyntaxHighlightSupported() && t.setAttribute(Gb, n));
		let r = this.getTheme();
		r && t.setAttribute(Kb, r);
		let i = this.getStyle();
		return i && Xa(t.style, i), { element: t };
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setLanguage(e.language).setTheme(e.theme);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			language: this.getLanguage(),
			theme: this.getTheme()
		};
	}
	insertNewAfter(e, t = !0) {
		if (!Fh(U(), "@lexical/code")) {
			let t = nx(e);
			if (t) return t;
		}
		let { anchor: n, focus: r } = e, i = (n.isBefore(r) ? n : r).getNode();
		if (O(i)) {
			let e = Fb(i), t = [];
			for (;;) if (vo(e)) t.push(_o()), e = e.getNextSibling();
			else {
				if (!ox(e)) break;
				{
					let n = 0, r = e.getTextContent(), i = e.getTextContentSize();
					for (; n < i && r[n] === " ";) n++;
					if (n !== 0 && t.push(ax(" ".repeat(n))), n !== i) break;
					e = e.getNextSibling();
				}
			}
			let r = i.splitText(n.offset)[0], a = n.offset === 0 ? 0 : 1, o = r.getIndexWithinParent() + a, s = i.getParentOrThrow(), c = [lc(), ...t];
			s.splice(o, 0, c);
			let l = t[t.length - 1];
			l ? l.select() : n.offset === 0 ? r.selectPrevious() : r.getNextSibling().selectNext(0, 0);
		}
		if (Yb(i)) {
			let { offset: t } = e.anchor;
			i.splice(t, 0, [lc()]), i.select(t + 1, t + 1);
		}
		return null;
	}
	canIndent() {
		return !1;
	}
	collapseAtStart() {
		let e = I();
		return this.getChildren().forEach((t) => e.append(t)), this.replace(e), !0;
	}
	setLanguage(e) {
		let t = this.getWritable();
		return t.__language = e || void 0, t;
	}
	getLanguage() {
		return this.getLatest().__language;
	}
	setIsSyntaxHighlightSupported(e) {
		let t = this.getWritable();
		return t.__isSyntaxHighlightSupported = e, t;
	}
	getIsSyntaxHighlightSupported() {
		return this.getLatest().__isSyntaxHighlightSupported;
	}
	setTheme(e) {
		let t = this.getWritable();
		return t.__theme = e || void 0, t;
	}
	getTheme() {
		return this.getLatest().__theme;
	}
};
function Jb(e, t) {
	return ud(qb).setLanguage(e).setTheme(t);
}
function Yb(e) {
	return e instanceof qb;
}
function Xb(e) {
	return { node: Jb(e.getAttribute(Wb), e.getAttribute(Kb)) };
}
function Zb(e) {
	let t = e, n = ex(t);
	return n || function(e) {
		let t = e.parentElement;
		for (; t !== null;) {
			if (ex(t)) return !0;
			t = t.parentElement;
		}
		return !1;
	}(t) ? { node: n ? Jb() : null } : { node: null };
}
function Qb() {
	return { node: Jb() };
}
function $b() {
	return { node: null };
}
function ex(e) {
	return e.style.fontFamily.match("monospace") !== null;
}
function tx(e) {
	return e.classList.contains("js-file-line-container");
}
function nx(e) {
	let { anchor: t } = e;
	if (e.isCollapsed() && t.type === "element") {
		let e = t.getNode();
		if (Yb(e)) {
			let n = e.getChildrenSize();
			if (n >= 2 && t.offset === n) {
				let t = e.getLastChild();
				if (F(t) && F(t.getPreviousSibling())) {
					let t = I();
					return e.splice(n - 2, 2, []).insertAfter(t, !1), t.select(), t;
				}
			}
		}
	}
	return null;
}
var rx = class extends io {
	__highlightType;
	constructor(e = "", t, n) {
		super(e, n), this.__highlightType = t;
	}
	$config() {
		return this.config("code-highlight", { extends: io });
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__highlightType = e.__highlightType;
	}
	getHighlightType() {
		return this.getLatest().__highlightType;
	}
	setHighlightType(e) {
		let t = this.getWritable();
		return t.__highlightType = e || void 0, t;
	}
	canHaveFormat() {
		return !1;
	}
	createDOM(e) {
		let t = super.createDOM(e);
		return Cf(t, ix(e.theme, this.__highlightType)), t;
	}
	updateDOM(e, t, n) {
		let r = super.updateDOM(e, t, n), i = ix(n.theme, e.__highlightType), a = ix(n.theme, this.__highlightType);
		return i !== a && (i && wf(t, i), a && Cf(t, a)), r;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setHighlightType(e.highlightType);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			highlightType: this.getHighlightType()
		};
	}
	setFormat(e) {
		return this;
	}
	isParentRequired() {
		return !0;
	}
	createParentElementNode() {
		return Jb();
	}
};
function ix(e, t) {
	return t && e && e.codeHighlight && e.codeHighlight[t];
}
function ax(e = "", t) {
	return su(new rx(e, t));
}
function ox(e) {
	return e instanceof rx;
}
function sx(e) {
	if (!k(e)) return !1;
	let t = e.anchor.getNode(), n = Yb(t) ? t : t.getParent(), r = e.focus.getNode(), i = Yb(r) ? r : r.getParent();
	return Yb(n) && n.is(i);
}
function cx(e) {
	let t = e.getNodes(), n = [];
	if (t.length === 1 && Yb(t[0])) return n;
	let r = [];
	for (let e = 0; e < t.length; e++) {
		let i = t[e];
		ox(i) || vo(i) || F(i) || Nb(169), F(i) ? r.length > 0 && (n.push(r), r = []) : r.push(i);
	}
	if (r.length > 0) {
		let t = e.isBackward() ? e.anchor : e.focus, i = bo(r[0].getKey(), 0, "text");
		t.is(i) || n.push(r);
	}
	return n;
}
function lx(e, t) {
	let n = j();
	if (!k(n) || !sx(n)) return !1;
	let r = cx(n), i = r.length;
	if (i === 0 && n.isCollapsed()) return e === wi ? n.insertNodes([_o()]) : function(e, t) {
		let n = e.anchor.getNode();
		if (!ox(n) && !vo(n)) return;
		let r = Fb(n);
		vo(r) ? r.remove() : t !== void 0 && ox(r) && Vb(r, t, e);
	}(n, t), !0;
	if (i === 0 && e === wi && n.getTextContent() === "\n") {
		let e = _o(), t = lc(), r = n.isBackward() ? "previous" : "next";
		return n.insertNodes([e, t]), hc(wc(uf(Zd(e, "next", 0), Sc(G(t, "next"))), r)), !0;
	}
	for (let a = 0; a < i; a++) {
		let i = r[a];
		if (i.length > 0) {
			let r = i[0];
			if (a === 0 && (r = Fb(r)), e === wi) {
				let e = _o();
				if (r.insertBefore(e), a === 0) {
					let t = n.isBackward() ? "focus" : "anchor", i = bo(r.getKey(), 0, "text");
					n[t].is(i) && n[t].set(e.getKey(), 0, "text");
				}
			} else vo(r) ? r.remove() : t !== void 0 && ox(r) && Vb(r, t, n);
		}
	}
	return !0;
}
function ux(e, t) {
	let n = j();
	if (!k(n)) return !1;
	let { anchor: r, focus: i } = n, a = r.offset, o = i.offset, s = r.getNode(), c = i.getNode(), l = e === hi;
	if (!sx(n) || !ox(s) && !vo(s) || !ox(c) && !vo(c)) return !1;
	if (!t.altKey) {
		if (n.isCollapsed()) {
			let e = s.getParentOrThrow();
			if (l && a === 0 && s.getPreviousSibling() === null) {
				if (e.getPreviousSibling() === null) return e.selectPrevious(), t.preventDefault(), !1;
			} else if (!l && a === s.getTextContentSize() && s.getNextSibling() === null && e.getNextSibling() === null) return e.selectNext(), t.preventDefault(), !1;
		}
		return !1;
	}
	let u, d;
	if (s.isBefore(c) ? (u = Fb(s), d = Ib(c)) : (u = Fb(c), d = Ib(s)), u == null || d == null) return !1;
	let f = u.getNodesBetween(d);
	for (let e = 0; e < f.length; e++) {
		let t = f[e];
		if (!ox(t) && !vo(t) && !F(t)) return !1;
	}
	t.preventDefault(), t.stopPropagation();
	let p = l ? u.getPreviousSibling() : d.getNextSibling();
	if (!F(p)) return !0;
	let m = l ? p.getPreviousSibling() : p.getNextSibling();
	if (m == null) return !0;
	let h = F(m), g = (h || !ox(m) && !vo(m) ? null : l ? Fb(m) : Ib(m)) ?? m;
	return p.remove(), f.forEach((e) => e.remove()), h ? (f.forEach((e) => {
		g.insertAfter(e), g = e;
	}), g.insertAfter(p)) : e === hi ? (f.forEach((e) => g.insertBefore(e)), g.insertBefore(p)) : (g.insertAfter(p), g = p, f.forEach((e) => {
		g.insertAfter(e), g = e;
	})), n.setTextNodeRange(s, a, c, o), !0;
}
function dx(e, t) {
	let n = j();
	if (!k(n)) return !1;
	let { anchor: r, focus: i } = n, a = r.getNode(), o = i.getNode(), s = e === mi;
	if (!sx(n) || !ox(a) && !vo(a) || !ox(o) && !vo(o)) return !1;
	let c = o, l = Lb(c) === "rtl" ? !s : s, u = r.key, d = r.offset, f = r.type;
	if (l) {
		let e = Rb(c, i.offset);
		if (e !== null) {
			let { node: t, offset: r } = e;
			F(t) ? t.selectNext(0, 0) : n.setTextNodeRange(t, r, t, r);
		} else c.getParentOrThrow().selectStart();
	} else zb(c).select();
	return t.shiftKey && n.anchor.set(u, d, f), t.preventDefault(), t.stopPropagation(), !0;
}
function fx(e, t, n) {
	return Tf(...n ? [
		e.registerCommand(gi, (e) => !e.altKey && jm(Yb, e), 1),
		e.registerCommand(di, (e) => jm(Yb, e), 1),
		e.registerCommand(hi, (e) => !e.altKey && Am(Yb, e), 1),
		e.registerCommand(pi, (e) => Am(Yb, e), 1)
	] : [], e.registerCommand(Si, (t) => {
		let n = function(e) {
			let t = j();
			if (!k(t) || !sx(t)) return null;
			let n = e ? Ti : wi, r = e ? Ti : Ci, i = t.anchor, a = t.focus;
			if (i.is(a)) return r;
			let o = cx(t);
			if (o.length !== 1) return n;
			let s = o[0], c, l;
			s.length === 0 && Nb(285), t.isBackward() ? (c = a, l = i) : (c = i, l = a);
			let u = Fb(s[0]), d = Ib(s[0]), f = bo(u.getKey(), 0, "text"), p = bo(d.getKey(), d.getTextContentSize(), "text");
			return c.isBefore(f) || p.isBefore(l) ? n : f.isBefore(c) || l.isBefore(p) ? r : n;
		}(t.shiftKey);
		return n !== null && (t.preventDefault(), e.dispatchCommand(n), !0);
	}, 1), e.registerCommand(Ci, () => !!sx(j()) && (ls([_o()]), !0), 1), e.registerCommand(wi, () => lx(wi), 1), e.registerCommand(Ti, () => lx(Ti, t), 1), e.registerCommand(hi, (e) => {
		let t = j();
		if (!k(t)) return !1;
		let { anchor: n } = t, r = n.getNode();
		if (!sx(t)) return !1;
		let i = r.getParent();
		return t.isCollapsed() && n.offset === 0 && r.getPreviousSibling() === null && Yb(i) && i.getPreviousSibling() === null ? (e.preventDefault(), !0) : ux(hi, e);
	}, 1), e.registerCommand(gi, (e) => {
		let t = j();
		if (!k(t)) return !1;
		let { anchor: n } = t, r = n.getNode();
		return !!sx(t) && (t.isCollapsed() && n.offset === r.getTextContentSize() && r.getNextSibling() === null && Yb(r.getParentOrThrow()) && r.getParentOrThrow().getNextSibling() === null ? (e.preventDefault(), !0) : ux(gi, e));
	}, 1), e.registerCommand(mi, (e) => dx(mi, e), 1), e.registerCommand(fi, (e) => dx(fi, e), 1));
}
(function(e) {
	e.languages.diff = { coord: [
		/^(?:\*{3}|-{3}|\+{3}).*$/m,
		/^@@.*@@$/m,
		/^\d.*$/m
	] };
	var t = {
		"deleted-sign": "-",
		"deleted-arrow": "<",
		"inserted-sign": "+",
		"inserted-arrow": ">",
		unchanged: " ",
		diff: "!"
	};
	Object.keys(t).forEach(function(n) {
		var r = t[n], i = [];
		/^\w+$/.test(n) || i.push(/\w+/.exec(n)[0]), n === "diff" && i.push("bold"), e.languages.diff[n] = {
			pattern: RegExp("^(?:[" + r + "].*(?:\r\n?|\n|(?![\\s\\S])))+", "m"),
			alias: i,
			inside: {
				line: {
					pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/,
					lookbehind: !0
				},
				prefix: {
					pattern: /[\s\S]/,
					alias: /\w+/.exec(n)[0]
				}
			}
		};
	}), Object.defineProperty(e.languages.diff, "PREFIXES", { value: t });
})(Prism), Prism.languages.go = Prism.languages.extend("clike", {
	string: {
		pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/,
		lookbehind: !0,
		greedy: !0
	},
	keyword: /\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/,
	boolean: /\b(?:_|false|iota|nil|true)\b/,
	number: [
		/\b0(?:b[01_]+|o[0-7_]+)i?\b/i,
		/\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i,
		/(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i
	],
	operator: /[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./,
	builtin: /\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/
}), Prism.languages.insertBefore("go", "string", { char: {
	pattern: /'(?:\\.|[^'\\\r\n]){0,10}'/,
	greedy: !0
} }), delete Prism.languages.go["class-name"];
var px = globalThis.Prism || window.Prism, mx = {
	c: "C",
	clike: "C-like",
	cpp: "C++",
	css: "CSS",
	go: "Go",
	html: "HTML",
	java: "Java",
	js: "JavaScript",
	markdown: "Markdown",
	objc: "Objective-C",
	plain: "Plain Text",
	powershell: "PowerShell",
	py: "Python",
	rust: "Rust",
	sql: "SQL",
	swift: "Swift",
	typescript: "TypeScript",
	xml: "XML"
}, hx = {
	cpp: "cpp",
	golang: "go",
	java: "java",
	javascript: "js",
	md: "markdown",
	plaintext: "plain",
	python: "py",
	text: "plain",
	ts: "typescript"
};
function gx(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
function _x(e) {
	return gx(hx, e) || e;
}
function vx(e) {
	let t = function(e) {
		let t = /^diff-([\w-]+)/i.exec(e);
		return t ? t[1] : null;
	}(e) || e;
	try {
		return !!t && px.languages.hasOwnProperty(t);
	} catch {
		return !1;
	}
}
async function yx(e, t, n) {}
function bx(e) {
	return typeof e == "string" ? e : Array.isArray(e) ? e.map(bx).join("") : bx(e.content);
}
function xx(e, t) {
	let n = /^diff-([\w-]+)/i.exec(t), r = e.getTextContent(), i = px.tokenize(r, px.languages[n ? "diff" : t]);
	return n && (i = function(e, t) {
		let n = t, r = px.languages[n], i = { tokens: e }, a = px.languages.diff.PREFIXES;
		for (let e of i.tokens) {
			if (typeof e == "string" || !(e.type in a) || !Array.isArray(e.content)) continue;
			let t = e.type, n = 0, i = () => (n++, new px.Token("prefix", a[t], t.replace(/^(\w+).*/, "$1"))), o = e.content.filter((e) => typeof e == "string" || e.type !== "prefix"), s = e.content.length - o.length, c = px.tokenize(bx(o), r);
			c.unshift(i());
			let l = /\r\n|\n/g, u = (e) => {
				let t = [];
				l.lastIndex = 0;
				let r, a = 0;
				for (; n < s && (r = l.exec(e));) {
					let n = r.index + r[0].length;
					t.push(e.slice(a, n)), a = n, t.push(i());
				}
				if (t.length !== 0) return a < e.length && t.push(e.slice(a)), t;
			}, d = (e) => {
				for (let t = 0; t < e.length && n < s; t++) {
					let n = e[t];
					if (typeof n == "string") {
						let r = u(n);
						r && (e.splice(t, 1, ...r), t += r.length - 1);
					} else if (typeof n.content == "string") {
						let e = u(n.content);
						e && (n.content = e);
					} else Array.isArray(n.content) ? d(n.content) : d([n.content]);
				}
			};
			d(c), n < s && c.push(i()), e.content = c;
		}
		return i.tokens;
	}(i, n[1])), Sx(i);
}
function Sx(e, t) {
	let n = [];
	for (let r of e) if (typeof r == "string") us(r, {
		linebreak: () => n.push(lc()),
		tab: () => n.push(_o()),
		text: (e) => n.push(ax(e, t))
	});
	else {
		let { content: e, alias: t } = r;
		typeof e == "string" ? n.push(...Sx([e], r.type === "prefix" && typeof t == "string" ? t : r.type)) : Array.isArray(e) && n.push(...Sx(e, r.type === "unchanged" ? void 0 : r.type));
	}
	return n;
}
var Cx = {
	$tokenize(e, t) {
		let n = t || this.defaultLanguage;
		return n === null ? Bb(e.getTextContent()) : xx(e, n);
	},
	defaultLanguage: Hb,
	tokenize(e, t) {
		let n = this.defaultLanguage;
		return px.tokenize(e, px.languages[t || ""] || (n === null ? void 0 : px.languages[n]));
	}
};
function wx(e, t, n, r) {
	let i = r.getParent();
	Yb(i) ? Ex(e, t, n, i) : ox(r) && r.replace(mo(r.__text));
}
function Tx(e, t) {
	let n = t.getElementByKey(e.getKey());
	if (n === null) return;
	let r = e.getChildren(), i = r.length;
	if (i === n.__cachedChildrenLength) return;
	n.__cachedChildrenLength = i;
	let a = "1", o = 1;
	for (let e = 0; e < i; e++) F(r[e]) && (a += "\n" + ++o);
	n.setAttribute("data-gutter", a);
}
function Ex(e, t, n, r) {
	let { nodesCurrentlyHighlighting: i } = n, a = r.getKey();
	r.getLanguage() === void 0 && t.defaultLanguage !== null && r.setLanguage(t.defaultLanguage);
	let o = r.getLanguage() || t.defaultLanguage;
	if (o) {
		if (!vx(o)) return r.getIsSyntaxHighlightSupported() && r.setIsSyntaxHighlightSupported(!1), void yx();
		r.getIsSyntaxHighlightSupported() || r.setIsSyntaxHighlightSupported(!0);
	} else r.getIsSyntaxHighlightSupported() && r.setIsSyntaxHighlightSupported(!1);
	i.has(a) || (i.add(a), n.didTransform || (n.didTransform = !0, $l(() => {
		n.didTransform = !1, i.clear();
	})), function(e, t) {
		let n = L(e);
		if (!Yb(n) || !n.isAttached()) return;
		let r = j();
		if (!k(r)) return void t();
		let i = r.anchor, a = i.getNode();
		if (a !== n && !n.isParentOf(a)) return void t();
		let o = i.offset, s = i.type === "element" && F(n.getChildAtIndex(i.offset - 1)), c = 0;
		if (s || (c = o + a.getPreviousSiblings().reduce((e, t) => e + t.getTextContentSize(), 0)), !t()) return;
		if (s) return void i.getNode().select(o, o);
		let l = n.getChildren();
		for (let e = 0; e < l.length; e++) {
			let t = l[e];
			if (O(t)) {
				let e = t.getTextContentSize();
				if (e >= c) return void t.select(c, c);
				c -= e;
			} else if (F(t)) {
				if (c === 0) return void n.select(e, e);
				--c;
			}
		}
		n.select(l.length, l.length);
	}(a, () => {
		let e = L(a);
		if (!Yb(e) || !e.isAttached()) return !1;
		let n = e.getLanguage() || t.defaultLanguage, i = t.$tokenize(e, n ?? void 0), { from: o, to: s, nodesForReplacement: c } = function(e, t) {
			let n = 0;
			for (; n < e.length && Dx(e[n], t[n]);) n++;
			let r = e.length, i = t.length, a = Math.min(r, i) - n, o = 0;
			for (; o < a;) if (o++, !Dx(e[r - o], t[i - o])) {
				o--;
				break;
			}
			let s = n, c = r - o;
			return {
				from: s,
				nodesForReplacement: t.slice(n, i - o),
				to: c
			};
		}(e.getChildren(), i);
		return !(o === s && !c.length) && (r.splice(o, s - o, c), !0);
	}));
}
function Dx(e, t) {
	return ox(e) && ox(t) && e.__text === t.__text && e.__highlightType === t.__highlightType || vo(e) && vo(t) || F(e) && F(t);
}
function Ox(e, t) {
	let n = [];
	!0 !== e._headless && n.push(e.registerMutationListener(qb, (t) => {
		e.read("latest", () => {
			for (let [n, r] of t) if (r !== "destroyed") {
				let t = L(n);
				t !== null && Tx(t, e);
			}
		});
	}, { skipInitialization: !1 }));
	let r = {
		didTransform: !1,
		nodesCurrentlyHighlighting: /* @__PURE__ */ new Set()
	};
	return n.push(e.registerNodeTransform(qb, Ex.bind(null, e, t, r)), e.registerNodeTransform(io, wx.bind(null, e, t, r)), e.registerNodeTransform(rx, wx.bind(null, e, t, r))), Tf(...n);
}
function kx(e, t = Cx) {
	if (!e.hasNodes([qb, rx])) throw Error("CodeHighlightPlugin: CodeNode or CodeHighlightNode not registered on editor");
	return Tf(Ox(e, t), fx(e));
}
var Ax = mx, jx = _x, Mx = Cx, Nx = kx;
function Px(e, t, n) {
	let r = [], i = 0;
	for (let a of n) {
		let n = Math.max(a.start - t, i), o = Math.min(a.end - t, e.length);
		n < o && (n > i && r.push({
			start: i,
			end: n,
			range: null
		}), r.push({
			start: n,
			end: o,
			range: a
		}), i = o);
	}
	return i < e.length && r.push({
		start: i,
		end: e.length,
		range: null
	}), r;
}
var Fx = class {
	#e;
	constructor(e) {
		this.#e = e;
	}
	get editorElement() {
		return this.#e;
	}
	get editorConfig() {
		return this.#e.config;
	}
	get enabled() {
		return !0;
	}
	get lexicalExtension() {
		return null;
	}
	get allowedElements() {
		return [];
	}
	defineExtension(...e) {
		return _f(...e);
	}
	initializeToolbar(e) {}
	setEditorValidity(e, t) {
		this.editorElement.setElementValidity(this, e, t);
	}
	dispose() {}
}, Ix = D(), Lx = D(), Rx = {
	color: null,
	"background-color": null
}, zx = kn("hasPastedStyles", { parse: (e) => e || !1 }), Bx = /* @__PURE__ */ new WeakMap(), Vx = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		return [_f({
			dependencies: [ly],
			name: "lexxy/highlight",
			config: {
				color: {
					buttons: [],
					permit: []
				},
				"background-color": {
					buttons: [],
					permit: []
				}
			},
			html: { import: { mark: Ux } },
			register(e, t) {
				let n = tS(t);
				return Wx(e), Tf(e.registerCommand(Ix, (t) => rS(e, t), 2), e.registerCommand(Lx, () => rS(e, Rx), 2), e.registerNodeTransform(io, uS), e.registerNodeTransform(rx, dS), e.registerNodeTransform(io, (e) => fS(e, n)));
			}
		}), this.editorConfig.get("highlight")];
	}
};
function Hx(e, t) {
	let n = {
		color: t.style?.color,
		"background-color": t.style?.backgroundColor
	};
	Zl("paste") && pS(e);
	let r = Of(n);
	if (r.length) return e.setStyle(e.getStyle() + r);
}
function Ux() {
	return {
		conversion: ab("mark", Hx),
		priority: 1
	};
}
function Wx(e) {
	if (!e._htmlConversions) return;
	let t = e._htmlConversions.get("pre");
	t || (t = [], e._htmlConversions.set("pre", t)), t.push(Gx(e));
}
function Gx(e) {
	return function(t) {
		let n = Kx(t);
		return n.length === 0 ? null : {
			conversion: (t) => {
				let r = Jb(t.getAttribute("data-language"));
				return qx(e).set(r.getKey(), n), { node: r };
			},
			priority: 2
		};
	};
}
function Kx(e) {
	let t = [], n = e.querySelector("code") || e, r = 0;
	function i(e) {
		if (e.nodeType === Node.TEXT_NODE) r += e.textContent.length;
		else if (e.nodeType === Node.ELEMENT_NODE) {
			if (e.tagName === "BR") {
				r += 1;
				return;
			}
			let n = e.tagName === "MARK", a = r;
			for (let t of e.childNodes) i(t);
			if (n) {
				let n = Jx(e);
				n && t.push({
					start: a,
					end: r,
					style: n
				});
			}
		}
	}
	for (let e of n.childNodes) i(e);
	return t;
}
function qx(e) {
	let t = Bx.get(e);
	return t || (t = /* @__PURE__ */ new Map(), Bx.set(e, t)), t;
}
function Jx(e) {
	let t = {};
	e.style?.color && (t.color = e.style.color), e.style?.backgroundColor && (t["background-color"] = e.style.backgroundColor);
	let n = Of(t);
	return n.length > 0 ? n : null;
}
function Yx(e, t) {
	let n = qx(e), r = t.getKey();
	if (n.has(r)) {
		let e = n.get(r);
		return n.delete(r), e;
	}
	return t.getChildren().some(ox) ? eS(t) : [];
}
function Xx(e, t) {
	if (t.length === 0) return e;
	let n = [], r = 0;
	for (let i of e) ox(i) ? n.push(...Zx(i, r, t)) : n.push(i), r += i.getTextContentSize();
	return n;
}
function Zx(e, t, n) {
	let r = e.getTextContent(), i = Px(r, t, n);
	if (i.length === 1) {
		let [t] = i;
		return t.range && Qx(e, t.range.style), [e];
	}
	return i.map((t) => {
		let n = ax(r.slice(t.start, t.end), e.getHighlightType());
		return t.range && Qx(n, t.range.style), n;
	});
}
function Qx(e, t) {
	e.setStyle(t), cS(e, !0);
}
function $x(e) {
	let t = [], n = 0;
	function r(e) {
		for (let i of e.getChildren()) if (N(i)) r(i);
		else if (ox(i) || O(i)) {
			let e = i.getTextContent();
			t.push({
				node: i,
				start: n,
				end: n + e.length
			}), n += e.length;
		} else n += 1;
	}
	return r(e), t;
}
function eS(e) {
	let t = [], n = $x(e);
	for (let { node: e, start: r, end: i } of n) {
		let n = e.getStyle();
		n && tm(n) && t.push({
			start: r,
			end: i,
			style: n
		});
	}
	return t;
}
function tS(e) {
	return [new im("color", [...nS(e.buttons.color), ...e.permit.color]), new im("background-color", [...nS(e.buttons["background-color"]), ...e.permit["background-color"]])];
}
function nS(e) {
	return nm(e).map((e) => e.value);
}
function rS(e, t) {
	let n = j();
	if (!k(n)) return;
	let r = {};
	for (let e in t) r[e] = lS(Jf(n, e), t[e]);
	iS(n) ? aS(e, n, r) : Ff(n, r);
}
function iS(e) {
	return e.getNodes().some((e) => ox(e) || O(e) ? Yb(e.getParent()) : Yb(e));
}
function aS(e, t, n) {
	let r = t.getNodes().filter((e) => (ox(e) || O(e)) && Yb(e.getParent())).map((e) => ({
		key: e.getKey(),
		startOffset: oS(e, t)[0],
		endOffset: oS(e, t)[1],
		textSize: e.getTextContentSize()
	}));
	e.update(() => {
		for (let { key: e, startOffset: t, endOffset: i, textSize: a } of r) {
			let r = L(e);
			if (r && Yb(r.getParent()) && t !== i) {
				if (t === 0 && i === a) sS(r, n);
				else {
					let e = r.splitText(t, i)[t === 0 ? 0 : 1];
					sS(e, n);
				}
			}
		}
	}, {
		skipTransforms: !0,
		discrete: !0
	});
}
function oS(e, t) {
	let n = e.getKey(), r = t.anchor.key, i = t.focus.key, a = e.getTextContentSize(), o = n === r, s = n === i, c = t.isBackward() === !1, l = 0, u = a;
	return c ? (o && (l = t.anchor.offset), s && (u = t.focus.offset)) : (s && (l = t.focus.offset), o && (u = t.anchor.offset)), [l, u];
}
function sS(e, t) {
	let n = { ...Yf(e.getStyle()) };
	for (let [e, r] of Object.entries(t)) r === null ? delete n[e] : n[e] = r;
	let r = Of(n);
	e.setStyle(r);
	let i = tm(r);
	i !== e.hasFormat("highlight") && cS(e, i);
}
function cS(e, t) {
	let n = e.getWritable();
	t ? n.__format |= 128 : n.__format &= -129;
}
function lS(e, t) {
	return e === t ? null : t;
}
function uS(e) {
	tm(e.getStyle()) !== e.hasFormat("highlight") && e.toggleFormat("highlight");
}
function dS(e) {
	if (!Yb(e.getParent())) return;
	let t = tm(e.getStyle());
	t !== e.hasFormat("highlight") && cS(e, t);
}
function fS(e, t = []) {
	if (mS(e)) {
		pS(e, !1);
		let n = rm(e.getStyle(), t);
		e.setStyle(n);
		let r = j();
		e.isSelected(r) && (r.setStyle(e.getStyle()), r.setFormat(e.getFormat()));
	}
}
function pS(e, t = !0) {
	Mn(e, zx, t);
}
function mS(e) {
	return An(e, zx);
}
var hS = D("LEXXY_SET_TEXT_STYLE"), gS = D("LEXXY_SET_LINE_HEIGHT"), _S = D("LEXXY_CHANGE_INDENT"), vS = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		let e = {};
		for (let t of [
			"span",
			"b",
			"strong",
			"i",
			"em",
			"u",
			"s",
			"sub",
			"sup",
			"mark"
		]) e[t] = () => ({
			conversion: ab(t, Hx, bS),
			priority: 2
		});
		let t = [
			["p", Mc],
			["blockquote", fy],
			["li", rv],
			...[
				"h1",
				"h2",
				"h3",
				"h4",
				"h5",
				"h6"
			].map((e) => [e, hy])
		];
		for (let [n, r] of t) e[n] = () => ({
			conversion: ob(r, n, xS),
			priority: 2
		});
		return _f({
			name: "lexxy/document-formatting",
			html: {
				import: e,
				export: new Map([
					Mc,
					hy,
					fy,
					rv,
					Mb
				].map((e) => [e, SS]))
			},
			register(e) {
				return Tf(e.registerCommand(hS, wS, 2), e.registerCommand(gS, TS, 2), e.registerCommand(_S, (t) => ES(e, t), 2), ...[
					Mc,
					hy,
					fy,
					rv,
					Mb
				].map((t) => e.registerMutationListener(t, (t) => yS(e, t), { skipInitialization: !1 })));
			}
		});
	}
};
function yS(e, t) {
	e.getEditorState().read(() => {
		for (let [n, r] of t) {
			if (r === "destroyed") continue;
			let t = L(n), i = e.getElementByKey(n);
			N(t) && i && (i.style.lineHeight = h("line-height", Yf(t.getStyle())["line-height"]) || "");
		}
	});
}
function bS(e, t) {
	let n = { ...Yf(e.getStyle()) };
	for (let e of ["font-size", "font-family"]) {
		let r = h(e, t.style.getPropertyValue(e));
		r && !n[e] && (n[e] = r);
	}
	e.setStyle(Of(n));
}
function xS(e, t) {
	let n = e.node;
	if (!N(n)) return e;
	let r = h("line-height", t.style.lineHeight);
	r && n.setStyle(`line-height: ${r};`);
	let i = h("padding-inline-start", t.style.paddingInlineStart);
	return i && !J(n) && n.setIndent(parseInt(i) / 3), {
		...e,
		forChild(n, r) {
			let i = e.forChild ? e.forChild(n, r) : n;
			return O(i) && bS(i, t), i;
		}
	};
}
function SS(e, t) {
	let n = t.exportDOM(e), r = n.element;
	if (r?.nodeType !== 1) return n;
	let i = t.getParent();
	i?.getType() === "tablecell" && !t.getFormatType() && (r.style.textAlign = i.getFormatType() || "start");
	let a = h("line-height", Yf(t.getStyle())["line-height"]);
	return a && (r.style.lineHeight = a), J(t) || (r.style.removeProperty("padding-left"), r.style.removeProperty("padding-inline-start"), r.removeAttribute("data-lexical-indent"), t.getIndent() && (r.style.paddingInlineStart = `${Math.min(t.getIndent(), 8) * 3}em`)), n;
}
function CS(e) {
	if (!k(e)) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e.getNodes()) if (!(N(n) && !n.isInline() && n.getChildren().some((e) => N(e) && !e.isInline()))) {
		for (; n && (!N(n) || n.isInline());) n = n.getParent();
		n && (J(n) || [
			"paragraph",
			"heading",
			"quote"
		].includes(n.getType())) && t.set(n.getKey(), n);
	}
	return Array.from(t.values());
}
function wS({ property: e, value: t }) {
	let n = j();
	if (!k(n) || !["font-size", "font-family"].includes(e)) return !1;
	let r = t === "" ? null : h(e, t);
	return t !== "" && r === null ? !1 : (OS(n, !0), Ff(n, { [e]: r }), !0);
}
function TS(e) {
	let t = e === "" ? null : h("line-height", e);
	if (e !== "" && t === null) return !1;
	let n = CS(j());
	for (let e of n) {
		let n = { ...Yf(e.getStyle()) };
		t ? n["line-height"] = t : delete n["line-height"], e.setStyle(Of(n));
	}
	return n.length > 0;
}
function ES(e, t) {
	if (t !== 1 && t !== -1) return !1;
	let n = CS(j());
	if (!n.length) return !1;
	if (n.some(J)) return e.dispatchCommand(t === 1 ? wi : Ti);
	for (let e of n) e.setIndent(Math.min(8, Math.max(0, e.getIndent() + t)));
	return !0;
}
function DS(e) {
	return e.length && e.every((t) => t === e[0]) ? e[0] : "mixed";
}
function OS(e, t = !1) {
	let n = t ? e : null;
	for (let t of ["anchor", "focus"]) {
		let r = e[t];
		if (r.type !== "text") continue;
		let i = r.getNode();
		if (!O(i)) continue;
		let a = Math.max(0, Math.min(r.offset, i.getTextContentSize()));
		a !== r.offset && (n ??= e.clone(), n[t].set(r.key, a, "text"));
	}
	return n ?? e;
}
function kS() {
	let e = j();
	return k(e) ? OS(e) : null;
}
function AS() {
	let e = kS();
	if (!e) return { available: !1 };
	let t = CS(e);
	return {
		available: !0,
		alignment: DS(t.map((e) => e.getFormatType() || "left")),
		fontSize: Jf(e, "font-size", ""),
		fontFamily: Jf(e, "font-family", ""),
		lineHeight: DS(t.map((e) => Yf(e.getStyle())["line-height"] || "")),
		subscript: e.hasFormat("subscript"),
		superscript: e.hasFormat("superscript"),
		canIndent: t.some((e) => J(e) ? !!e.getPreviousSibling() : e.getIndent() < 8),
		canOutdent: t.some((e) => e.getIndent() > 0)
	};
}
var jS = {
	SET_TEXT_STYLE: hS,
	SET_LINE_HEIGHT: gS,
	CHANGE_INDENT: _S,
	readState: AS
};
function MS(e, t) {
	t.update(() => {
		if (e !== null) {
			let n = bm(e, KeyboardEvent) ? null : e.clipboardData, r = j();
			if (r !== null && !r.isCollapsed() && n != null) {
				e.preventDefault();
				let i = Ov(t);
				i !== null && n.setData("text/html", i), n.setData("text/plain", r.getTextContent());
			}
		}
	});
}
function NS(e) {
	return Tf(e.registerCommand(Qr, (e) => {
		let t = j();
		return !!k(t) && (t.deleteCharacter(e), !0);
	}, 0), e.registerCommand(ii, (e) => {
		let t = j();
		return !!k(t) && (t.deleteWord(e), !0);
	}, 0), e.registerCommand(ai, (e) => {
		let t = j();
		return !!k(t) && (t.deleteLine(e), !0);
	}, 0), e.registerCommand(ti, (e) => {
		let t = j();
		if (!k(t)) return !1;
		if (typeof e == "string") t.insertText(e);
		else {
			let n = e.dataTransfer;
			if (n != null) Av(n, t);
			else {
				let n = e.data;
				n && t.insertText(n);
			}
		}
		return !0;
	}, 0), e.registerCommand(ri, () => {
		let e = j();
		return !!k(e) && (e.removeText(), !0);
	}, 0), e.registerCommand($r, (e) => {
		let t = j();
		return !!k(t) && (t.insertLineBreak(e), !0);
	}, 0), e.registerCommand(ei, () => {
		let e = j();
		return !!k(e) && (e.insertLineBreak(), !0);
	}, 0), e.registerCommand(pi, (e) => {
		let t = j();
		if (!k(t)) return !1;
		let n = e, r = n.shiftKey;
		return !!Uf(t, !0) && (n.preventDefault(), Kf(t, r, !0), !0);
	}, 0), e.registerCommand(di, (e) => {
		let t = j();
		if (!k(t)) return !1;
		let n = e, r = n.shiftKey;
		return !!Uf(t, !1) && (n.preventDefault(), Kf(t, r, !1), !0);
	}, 0), e.registerCommand(yi, (t) => !!k(j()) && (!Ct || !St) && (t.preventDefault(), e.dispatchCommand(Qr, !0)), 0), e.registerCommand(xi, (t) => !!k(j()) && (t.preventDefault(), e.dispatchCommand(Qr, !1)), 0), e.registerCommand(_i, (t) => {
		if (!k(j())) return !1;
		if (t !== null) {
			if ((Ct || Tt || Ot) && St) return !1;
			t.preventDefault();
		}
		return e.dispatchCommand($r, !1);
	}, 0), e.registerCommand(Ni, () => {
		let e = j();
		return Bl(k(e) && yd(e.anchor.getNode()) !== null ? e : null), !0;
	}, 0), e.registerCommand(ji, (t) => !!k(j()) && (MS(t, e), !0), 0), e.registerCommand(Mi, (t) => !!k(j()) && (function(e, t) {
		MS(e, t), t.update(() => {
			let e = j();
			k(e) && e.removeText();
		}, { tag: "cut" });
	}(t, e), !0), 0), e.registerCommand(ni, (t) => !!k(j()) && (function(e, t) {
		e.preventDefault(), t.update(() => {
			let t = j(), n = bm(e, ClipboardEvent) ? e.clipboardData : null;
			n != null && k(t) && Av(n, t);
		}, { tag: "paste" });
	}(t, e), !0), 0), e.registerCommand(Ei, (t) => Iv(t, e), 0), e.registerCommand(Oi, (t) => {
		let n = j();
		return !!k(n) && (n.isCollapsed() || t.dataTransfer === null || Nv(t.dataTransfer, e), !0);
	}, 0));
}
function PS(e) {
	return e.replace(/([A-Z])/g, (e, t) => `-${t.toLowerCase()}`);
}
function FS(e) {
	return /^(?:[a-z0-9]+:\/\/|www\.)[^\s]+$/i.test(e);
}
function IS(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function LS(e, t) {
	let n = IS(e), r = IS(t);
	if (!r) return 0;
	let i = n.match(RegExp(`(?<![\\p{L}\\p{N}])${zS(r)}`, "u"));
	return i ? i.index : -1;
}
function RS(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function zS(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function BS(e) {
	return typeof e == "string" ? e === "true" : !!e;
}
function VS(e, t, n, r, i) {
	if (e === null || n.size === 0 && r.size === 0 && !i) return 0;
	let a = t._selection, o = e._selection;
	if (i) return 1;
	if (!(k(a) && k(o) && o.isCollapsed() && a.isCollapsed())) return 0;
	let s = function(e, t, n) {
		let r = e._nodeMap, i = [];
		for (let e of t) {
			let t = r.get(e);
			t !== void 0 && i.push(t);
		}
		for (let [e, t] of n) {
			if (!t) continue;
			let n = r.get(e);
			n === void 0 || ec(n) || i.push(n);
		}
		return i;
	}(t, n, r);
	if (s.length === 0) return 0;
	if (s.length > 1) {
		let n = t._nodeMap, r = n.get(a.anchor.key), i = n.get(o.anchor.key);
		return r && i && !e._nodeMap.has(r.__key) && O(r) && r.__text.length === 1 && a.anchor.offset === 1 ? 2 : 0;
	}
	let c = s[0], l = e._nodeMap.get(c.__key);
	if (!O(l) || !O(c) || l.__mode !== c.__mode) return 0;
	let u = l.__text, d = c.__text;
	if (u === d) return 0;
	let f = a.anchor, p = o.anchor;
	if (f.key !== p.key || f.type !== "text") return 0;
	let m = f.offset, h = p.offset, g = d.length - u.length;
	return g === 1 && h === m - 1 ? 2 : g === -1 && h === m + 1 ? 3 : g === -1 && h === m ? 4 : 0;
}
function HS(e, t, n) {
	let r = n(), i = 0, a = r, o = 0, s = null;
	return (c, l, u, d, f, p) => {
		let m = n();
		if (p.has("composition-start") && (a = r, o = i, s = c), p.has("historic")) return i = 0, r = m, 2;
		p.has("composition-end") && s && (r = a, i = o, c = s);
		let h = p.has("paste") || p.has("cut") ? 0 : VS(c, l, d, f, e.isComposing()), g = (() => {
			let n = u === null || u.editor === e, a = p.has(Ia);
			if (!a && n && p.has("history-merge")) return 0;
			if (h === 1) return 2;
			if (c === null) return 1;
			let o = l._selection;
			if (!(d.size > 0 || f.size > 0)) return o === null ? 2 : 0;
			let s = typeof t == "number" ? t : t.peek();
			return !1 === a && h !== 0 && h === i && m < r + s && n || d.size === 1 && function(e, t, n) {
				let r = t._nodeMap.get(e), i = n._nodeMap.get(e), a = t._selection, o = n._selection;
				return !(k(a) && k(o) && a.anchor.type === "element" && a.focus.type === "element" && o.anchor.type === "text" && o.focus.type === "text" || !O(r) || !O(i) || r.__parent !== i.__parent) && JSON.stringify(t.read(() => r.exportJSON())) === JSON.stringify(n.read(() => i.exportJSON()));
			}(Array.from(d)[0], c, l) ? 0 : 1;
		})();
		return r = m, i = h, g;
	};
}
function US(e, t) {
	if (t !== null && t.editor === e.editor) return t;
	let { editor: n } = e, r = n.getEditorState();
	return r.isEmpty() ? null : {
		editor: n,
		editorState: r
	};
}
function WS(e, t) {
	e.undoStack = [], e.redoStack = [], e.current = null, t && t(e);
}
function GS(e, t, n, r = Date.now, i, a = null) {
	let o = HS(e, n, r), s = () => {
		i && i(t);
	};
	return s(), Tf(e.registerCommand(ci, () => (function(e, t, n) {
		let r = t.redoStack, i = t.undoStack;
		if (i.length !== 0) {
			let a = t.current, o = i.pop();
			if (o) {
				let t = US(o, a);
				t !== null && (r.push(t), e.dispatchCommand(Ii, !0));
			}
			i.length === 0 && e.dispatchCommand(Li, !1), t.current = o || null, n && n(t), o && o.editor.setEditorState(o.editorState, { tag: "historic" });
		}
	}(e, t, i), !0), 0), e.registerCommand(li, () => (function(e, t, n) {
		let r = t.redoStack, i = t.undoStack;
		if (r.length !== 0) {
			let a = t.current, o = r.pop();
			if (o) {
				let t = US(o, a);
				t !== null && (i.push(t), e.dispatchCommand(Li, !0));
			}
			r.length === 0 && e.dispatchCommand(Ii, !1), t.current = o || null, n && n(t), o && o.editor.setEditorState(o.editorState, { tag: "historic" });
		}
	}(e, t, i), !0), 0), e.registerCommand(Pi, () => (WS(t, i), !1), 0), e.registerCommand(Fi, () => (WS(t, i), e.dispatchCommand(Ii, !1), e.dispatchCommand(Li, !1), !0), 0), e.registerUpdateListener(({ editorState: n, prevEditorState: r, dirtyLeaves: i, dirtyElements: c, tags: l }) => {
		let u = t.current, d = t.redoStack, f = t.undoStack, p = u === null ? null : u.editorState;
		if (u !== null && n === p) return;
		let m = o(r, n, u, i, c, l);
		if (m === 1) {
			d.length !== 0 && (t.redoStack = [], e.dispatchCommand(Ii, !1));
			let n = function(e, t, n) {
				return n === null ? null : n.editor === e ? { ...n } : t.isEmpty() ? null : {
					editor: e,
					editorState: t
				};
			}(e, r, u);
			if (n !== null) {
				f.push(n);
				let t = typeof a == "number" || a === null ? a : a.peek();
				t !== null && f.length > t && f.splice(0, f.length - t), e.dispatchCommand(Li, !0);
			}
		} else if (m === 2) return;
		t.current = {
			editor: e,
			editorState: n
		}, s();
	}));
}
function KS() {
	return {
		current: null,
		redoStack: [],
		undoStack: []
	};
}
var qS = {
	build: (e, { delay: t, createInitialHistoryState: n, disabled: r, maxDepth: i, now: a }, o) => ({
		...ih({
			delay: t,
			disabled: r,
			historyState: n(e),
			maxDepth: i,
			now: a
		}),
		...o.getInitResult()
	}),
	config: {
		createInitialHistoryState: KS,
		delay: 300,
		disabled: typeof window > "u",
		maxDepth: null,
		now: Date.now
	},
	init: () => ({
		canRedo: Jm(!1),
		canUndo: Jm(!1)
	}),
	name: "@lexical/history/History",
	register: (e, t, n) => {
		let { canUndo: r, canRedo: i } = n.getInitResult(), a = n.getOutput(), o = (e) => Im(() => {
			r.value = e != null && e.undoStack.length > 0, i.value = e != null && e.redoStack.length > 0;
		});
		return rh(() => {
			if (!a.disabled.value) return GS(e, a.historyState.value, a.delay, () => a.now.peek()(), o, a.maxDepth);
			o(null);
		});
	}
}, JS = D("REWRITE_HISTORY_COMMAND"), YS = "lexxy-background-rewrite", XS = class extends Fx {
	#e = null;
	get lexicalExtension() {
		return _f({
			name: "lexxy/rewritable-history",
			dependencies: [qS],
			register: (e, t, n) => {
				let r = n.getDependency(qS).output;
				return this.#e = r.historyState.value, e.registerCommand(JS, (e) => this.#n(e), 0);
			}
		});
	}
	get historyState() {
		return this.#e;
	}
	get #t() {
		let e = Array.from(this.#e.undoStack);
		return this.#e.current && e.push(this.#e.current), e.concat(this.#e.redoStack);
	}
	#n(e) {
		return this.#r(e), this.#i(e), !0;
	}
	#r(e) {
		U().update(() => {
			for (let [t, { patch: n, replace: r }] of Object.entries(e)) {
				let e = L(t);
				e && (n && Object.assign(e.getWritable(), n), r && e.replace(r));
			}
		}, {
			discrete: !0,
			tag: this.#o(e)
		});
	}
	#i(e) {
		let t = Object.keys(e);
		for (let n of this.#t) {
			if (!this.#a(n, t)) continue;
			let r = n.editorState = QS(n.editorState);
			for (let [t, { patch: n, replace: i }] of Object.entries(e)) {
				let e = r._nodeMap.get(t);
				e && (n ? this.#s(r, e, n) : i && this.#c(r, e, i));
			}
		}
	}
	#a(e, t) {
		return t.some((t) => e.editorState._nodeMap.has(t));
	}
	#o(e) {
		let t = [La, Va];
		return Object.values(e).every(({ suppressChange: e }) => e) && t.push(YS), nb(this.editorElement.editor) || t.push(Ha), t;
	}
	#s(e, t, n) {
		e._nodeMap.set(t.__key, ZS(t, n));
	}
	#c(e, t, n) {
		let r = t.getKey(), i = n.getKey(), a = Yu(n);
		a.__parent = t.__parent, a.__prev = t.__prev, a.__next = t.__next, e._nodeMap.delete(r), e._nodeMap.set(i, a);
		for (let n of [
			t.__parent,
			t.__prev,
			t.__next
		]) {
			let t = e._nodeMap.get(n);
			if (!t) continue;
			let a = {};
			for (let e of [
				"__first",
				"__last",
				"__prev",
				"__next"
			]) t[e] === r && (a[e] = i);
			Object.keys(a).length > 0 && this.#s(e, t, a);
		}
		let o = e._selection?.clone();
		if (k(o)) for (let e of [o.anchor, o.focus]) e.key === r && (e.key = i);
		else A(o) && o.has(r) && (o.delete(r), o.add(i));
		e._selection = o ?? null;
	}
};
function ZS(e, t) {
	let n = Yu(e);
	return Object.assign(n, t), n;
}
function QS(e) {
	let t = e.clone();
	return t._nodeMap = new Map(e._nodeMap), t;
}
var $S = 3e3, eC = 12e4, tC = 20;
function nC(e) {
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && !t.username && !t.password && ["http:", "https:"].includes(t.protocol) ? t : null;
	} catch {
		return null;
	}
}
var rC = class e extends Qs {
	static getType() {
		return "action_text_attachment";
	}
	static clone(t) {
		return new e({ ...t }, t.__key);
	}
	static importJSON(t) {
		return new e({ ...t });
	}
	static importDOM() {
		return {
			[this.TAG_NAME]: () => ({
				conversion: (t) => ({ node: new e({
					sgid: t.getAttribute("sgid"),
					src: t.getAttribute("url"),
					previewable: t.getAttribute("previewable"),
					previewStatusUrl: t.getAttribute("preview-status-url"),
					pendingPreview: BS(t.getAttribute("pending-preview")),
					altText: t.getAttribute("alt"),
					caption: t.getAttribute("caption"),
					contentType: t.getAttribute("content-type"),
					fileName: t.getAttribute("filename"),
					fileSize: t.getAttribute("filesize"),
					width: t.getAttribute("width"),
					height: t.getAttribute("height")
				}) }),
				priority: 1
			}),
			img: () => ({
				conversion: (t) => {
					let n = Vy(t.getAttribute("src") ?? "");
					return { node: new e({
						src: t.getAttribute("src"),
						fileName: n,
						altText: t.getAttribute("alt"),
						contentType: "image/*",
						width: t.getAttribute("width"),
						height: t.getAttribute("height")
					}) };
				},
				priority: 1
			}),
			video: () => ({
				conversion: (t) => {
					let n = t.getAttribute("src") || t.querySelector("source")?.src, r = n?.split("/")?.pop(), i = t.querySelector("source")?.getAttribute("content-type") || "video/*";
					return { node: new e({
						src: n,
						fileName: r,
						contentType: i
					}) };
				},
				priority: 1
			})
		};
	}
	static get TAG_NAME() {
		return tp.global.get("attachmentTagName");
	}
	constructor({ sgid: e, src: t, previewSrc: n, previewable: r, previewStatusUrl: i, pendingPreview: a, altText: o, caption: s, contentType: c, fileName: l, fileSize: u, width: d, height: f, uploadError: p } = {}, m) {
		super(m), this.sgid = e, this.src = t, this.previewSrc = n, this.previewable = BS(r), this.previewStatusUrl = i, this.pendingPreview = a, this.altText = o || "", this.caption = s || "", this.contentType = c || "", this.fileName = l || "", this.fileSize = u, this.width = d, this.height = f, this.uploadError = p, this.editor = U();
	}
	createDOM() {
		if (this.uploadError) return this.createDOMForError();
		if (this.pendingPreview) return this.#e();
		let e = this.createAttachmentFigure();
		return this.isPreviewableAttachment ? (e.appendChild(this.#t()), e.appendChild(this.#h())) : this.isVideo ? (e.appendChild(this.#p()), e.appendChild(this.#h())) : (e.appendChild(this.#p()), e.appendChild(this.#m())), e;
	}
	updateDOM(e, t) {
		if (this.uploadError !== e.uploadError) return !0;
		let n = t.querySelector("img");
		n && e.altText !== this.altText && (n.alt = this.altText), e.caption !== this.caption && t.querySelector("figcaption")?.toggleAttribute("data-placeholder", !this.caption);
		let r = t.querySelector("figcaption .attachment__caption-text");
		return r && e.captionLabel !== this.captionLabel && (r.textContent = this.captionLabel), !1;
	}
	get captionLabel() {
		return this.caption || this.fileName || "";
	}
	getTextContent() {
		return `[${this.caption || this.fileName}]\n\n`;
	}
	isInline() {
		return this.isAttached() && !this.getParent().is(iu(this));
	}
	exportDOM() {
		return { element: q(e.TAG_NAME, {
			sgid: this.sgid,
			previewable: this.previewable || null,
			url: this.src,
			alt: this.altText,
			caption: this.caption,
			"content-type": this.contentType,
			filename: this.fileName,
			filesize: this.fileSize,
			width: this.width,
			height: this.height,
			"pending-preview": this.pendingPreview || null,
			"preview-status-url": this.previewStatusUrl,
			presentation: "gallery"
		}) };
	}
	exportJSON() {
		return {
			type: "action_text_attachment",
			version: 1,
			sgid: this.sgid,
			src: this.src,
			previewable: this.previewable,
			previewStatusUrl: this.previewStatusUrl,
			pendingPreview: this.pendingPreview,
			altText: this.altText,
			caption: this.caption,
			contentType: this.contentType,
			fileName: this.fileName,
			fileSize: this.fileSize,
			width: this.width,
			height: this.height
		};
	}
	decorate() {
		return null;
	}
	createDOMForError() {
		let e = this.createAttachmentFigure();
		return e.classList.add("attachment--error"), e.appendChild(q("div", { innerText: `Error uploading ${this.fileName || "file"}` })), e;
	}
	createAttachmentFigure(e = this.isPreviewableAttachment) {
		let t = kp(this.contentType, e, this.fileName);
		return t.draggable = !0, t.dataset.lexicalNodeKey = this.__key, t;
	}
	get isPreviewableAttachment() {
		return this.isPreviewableImage || this.previewable;
	}
	get isPreviewableImage() {
		return Ap(this.contentType);
	}
	get isVideo() {
		return this.contentType.startsWith("video/");
	}
	get label() {
		return this.caption && this.altText && this.altText !== this.caption && this.altText !== this.fileName ? `${this.caption}. ${this.altText}` : this.caption || this.altText || this.fileName || "";
	}
	focusCaption() {
		return this.editor.getRootElement()?.closest("lexxy-editor")?.captionEditor.open(this.getKey()) ?? !1;
	}
	#e() {
		let e = this.createAttachmentFigure(!1);
		return e.appendChild(this.#p()), e.appendChild(this.#m()), this.#s(e), e;
	}
	patchAndRewriteHistory(e, { suppressChange: t = !1 } = {}) {
		this.editor.dispatchCommand(JS, { [this.getKey()]: {
			patch: e,
			suppressChange: t
		} });
	}
	replaceAndRewriteHistory(e) {
		this.editor.dispatchCommand(JS, { [this.getKey()]: { replace: e } });
	}
	#t(e = {}) {
		let t = q("img", {
			src: this.previewSrc || this.src,
			draggable: !1,
			alt: this.altText,
			...this.#f,
			...e
		});
		this.previewable && !this.isPreviewableImage && (t.onerror = () => this.#o(t)), this.previewSrc && this.#n(t);
		let n = q("div", { className: "attachment__container" });
		return n.appendChild(t), n;
	}
	#n(e) {
		let t = this.previewSrc, n = new Image();
		n.onload = () => this.#r(e, t), n.onerror = () => this.#i(t), n.src = this.src;
	}
	#r(e, t) {
		e.src = this.src, this.patchAndRewriteHistory({ previewSrc: null }), this.#a(t);
	}
	#i(e) {
		this.patchAndRewriteHistory({
			previewSrc: null,
			uploadError: !0
		}), this.#a(e);
	}
	#a(e) {
		e?.startsWith("blob:") && URL.revokeObjectURL(e);
	}
	#o(e) {
		let t = e.closest("figure.attachment");
		t && this.#d(t, "attachment--preview", "attachment--file", () => {
			t.appendChild(this.#p()), t.appendChild(this.#m());
		});
	}
	#s(e) {
		this.previewStatusUrl ? this.#c(e) : this.#l(e);
	}
	#c(e) {
		let t = 0, n = null, r = new AbortController(), i = this.getKey(), a = this.editor, o = a.getRootElement()?.closest("lexxy-editor"), s = () => {}, c = () => a.getEditorState().read(() => {
			let e = L(i);
			return e?.isAttached() && e.pendingPreview;
		}), l = () => {
			clearTimeout(n), n = null, r.abort(), s(), o?.removeEventListener("lexxy:dispose-previews", l);
		}, u = () => {
			c() && this.patchAndRewriteHistory({
				pendingPreview: !1,
				previewStatusUrl: null
			}, { suppressChange: !0 }), l();
		};
		s = a.registerUpdateListener(() => {
			c() || l();
		}), o?.addEventListener("lexxy:dispose-previews", l, { once: !0 });
		let d = async () => {
			if (!c()) return l();
			let t = nC(this.previewStatusUrl);
			if (!t) return u();
			try {
				let n = await fetch(t.href, {
					credentials: "same-origin",
					redirect: "error",
					signal: r.signal
				});
				if (!c()) return l();
				if (n.status === 202) f(n.headers.get("Retry-After"));
				else if (n.ok) {
					let t = await n.json();
					if (!c()) return l();
					if (t?.state !== "ready" || typeof t.previewUrl != "string") return u();
					let r = nC(t.previewUrl);
					if (!r) return u();
					this.patchAndRewriteHistory({
						src: r.href,
						pendingPreview: !1,
						previewStatusUrl: null,
						width: t.width || this.width,
						height: t.height || this.height
					}, { suppressChange: !0 }), this.#u(e, r.href, { suppressChange: !0 }), l();
				} else n.status >= 400 && n.status < 500 && ![408, 429].includes(n.status) ? u() : f();
			} catch (e) {
				if (e?.name === "AbortError") return;
				f();
			}
		}, f = (e) => {
			if (t++, t >= tC || !c()) return u();
			let r = Number.parseInt(e, 10) * 1e3, i = Math.min(Number.isFinite(r) && r >= 0 ? r : 2e3 * 1.5 ** t, eC);
			n = setTimeout(d, i);
		};
		n = setTimeout(d, $S);
	}
	#l(e) {
		let t = new Image();
		t.onload = () => {
			this.editor.read(() => this.isAttached()) && this.#u(e, this.src);
		}, t.onerror = () => {
			this.editor.read(() => this.isAttached()) && this.patchAndRewriteHistory({ pendingPreview: !1 });
		}, t.src = this.src;
	}
	#u(e, t, { suppressChange: n = !1 } = {}) {
		let r = this.editor.read(() => this.getLatest().altText);
		this.#d(e, "attachment--file", "attachment--preview", () => {
			let n = q("img", {
				src: t,
				draggable: !1,
				alt: r
			});
			n.onerror = () => this.#o(n);
			let i = q("div", { className: "attachment__container" });
			i.appendChild(n), e.appendChild(i), e.appendChild(this.#h());
		}), this.patchAndRewriteHistory({ pendingPreview: !1 }, { suppressChange: n });
	}
	#d(e, t, n, r) {
		e.className = e.className.replace(t, n);
		for (let t of [...e.querySelectorAll(".attachment__container, .attachment__icon, figcaption")]) t.remove();
		r();
	}
	get #f() {
		return this.width && this.height ? {
			width: this.width,
			height: this.height
		} : {};
	}
	#p() {
		return q("span", {
			className: "attachment__icon",
			textContent: `${this.fileName ? this.fileName.split(".").pop().toLowerCase() : "unknown"}`
		});
	}
	#m() {
		let e = q("figcaption", { className: "attachment__caption" }), t = q("strong", {
			className: "attachment__name",
			textContent: this.caption || this.fileName
		});
		if (e.appendChild(t), this.fileSize) {
			let t = q("span", {
				className: "attachment__size",
				textContent: By(this.fileSize)
			});
			e.appendChild(t);
		}
		return e;
	}
	#h() {
		let e = q("figcaption", { className: "attachment__caption attachment__caption--editable" }), t = q("span", {
			className: "attachment__caption-text",
			textContent: this.captionLabel
		});
		return e.appendChild(t), e.toggleAttribute("data-placeholder", !this.caption), e.addEventListener("mousedown", (e) => e.preventDefault()), e.addEventListener("click", (e) => {
			e.stopPropagation(), this.focusCaption();
		}), e;
	}
};
function iC(...e) {
	return new rC(...e);
}
function aC(e) {
	return e instanceof rC;
}
function oC(e, t) {
	return e.filter((e) => !sC(e, t)).map((e) => (Em([e], (e) => sC(e, t)).forEach((e) => e.remove()), e));
}
function sC(e, t) {
	return (e instanceof Wy || e instanceof rC) && !t.permitsAttachmentContentType(e.contentType);
}
function cC(e, t) {
	let n = e.map((e) => lC(e) ? uC(e, t) : e).filter((e) => e !== null);
	for (let e of n) for (let n of Em([e], lC)) {
		let e = uC(n, t);
		e ? n.replace(e) : n.remove();
	}
	return n;
}
function lC(e) {
	return e instanceof rC && /^data:image\/[^,]*;base64,/i.test(e.src ?? "");
}
function uC(e, t) {
	let n = dC(e.src);
	return n && t.acceptsFile(n) ? t.contents.$createUploadNode(n) : null;
}
function dC(e) {
	try {
		let [t, n] = e.split(","), r = t.match(/^data:(image\/[A-Za-z0-9][A-Za-z0-9!#$&\-^_.+]*)/)?.[1];
		if (r) {
			let e = Uint8Array.from(atob(n), (e) => e.charCodeAt(0)), t = Uy(r) ?? "png";
			return new File([e], `pasted-image-${Date.now()}.${t}`, { type: r });
		}
		return null;
	} catch {
		return null;
	}
}
function fC(e, t) {
	let n = {};
	for (let r of e) {
		let e = t(r);
		e && (n[e] ? n[e].push(r) : n[e] = [r]);
	}
	return n;
}
function pC(e) {
	let t = fC(e, (e) => e.type);
	return {
		element: t.element || [],
		multilineElement: t["multiline-element"] || [],
		textFormat: t["text-format"] || [],
		textMatch: t["text-match"] || []
	};
}
var mC = /[!-/:-@[-`{-~\s]/;
function hC(e) {
	return e.replace(/\\([!-/:-@[-`{-~])/g, "$1").replace(/&#(\d+);/g, (e, t) => String.fromCodePoint(Number(t)));
}
var gC = /^(\s*)(\d{1,})\.\s/, _C = /^(\s*)[-*+]\s/, vC = /^(#{1,6})\s/, yC = /^>\s/, bC = /^([ \t]*`{3,})([\w-]+)?[ \t]?/, xC = /^[ \t]*`{3,}$/, SC = /* @__PURE__ */ kn("mdListMarker", {
	parse: (e) => typeof e == "string" && /^[-*+]$/.test(e) ? e : "-",
	resetOnCopyNode: !0
}), CC = /* @__PURE__ */ kn("mdCodeFence", {
	parse: (e) => typeof e == "string" && /^`{3,}$/.test(e) ? e : "```",
	resetOnCopyNode: !0
}), wC = /* @__PURE__ */ kn("mdCodeMeta", {
	parse: (e) => typeof e == "string" ? e : "",
	resetOnCopyNode: !0
}), TC = /* @__PURE__ */ kn("mdHardLineBreak", {
	parse: (e) => typeof e == "string" && /^(\\| {2,})$/.test(e) ? e : "",
	resetOnCopyNode: !0
});
function EC(e) {
	if (e.endsWith("\\")) {
		let t = 0;
		for (let n = e.length - 1; n >= 0 && e[n] === "\\"; n--) t++;
		return t % 2 == 1 ? [e.slice(0, -1), "\\"] : null;
	}
	let t = e.match(/^(.*?\S)( {2,})$/);
	return t ? [t[1], t[2]] : null;
}
function DC(e) {
	let t = e.getChildren(), n = t.length - 1, r = t[n];
	if (!O(r)) return null;
	let i = r.getTextContent(), a = EC(i);
	if (a !== null) {
		let [e, t] = a;
		return r.setTextContent(e), t;
	}
	return /^ {2,}$/.test(i) && function(e, t) {
		for (let n = t - 1; n >= 0; n--) {
			if (F(e[n])) return !1;
			if (/\S/.test(e[n].getTextContent())) return !0;
		}
		return !1;
	}(t, n) ? (r.setTextContent(""), i) : null;
}
function OC(e) {
	let t = lc(), n = DC(e);
	return n !== null && Mn(t, TC, n), t;
}
function kC(e) {
	return my(e);
}
function AC(e, t) {
	let n = 0;
	for (; n < t && (e[n] === " " || e[n] === "	");) n++;
	return e.slice(n);
}
function jC(e, t) {
	let n = e.getLastChild();
	t && Yb(n) && Mn(n, wC, t);
}
var MC = (e) => (t, n, r, i) => {
	let a = e(r);
	a.append(...n), t.replace(a), i || a.select(0, 0);
};
function NC(e) {
	let t = 0;
	for (let n of e) t += n === "	" ? 4 - t % 4 : 1;
	return t;
}
var PC = null;
function FC(e, t, n, r) {
	for (let n = e.length; n < t; n++) e[n] = 4 * (n + 1);
	e.length = t, e[t] = function(e, t) {
		let n = e[0];
		if (t === "check") {
			let t = n.slice(e[1].length).match(/^[-*+]\s/);
			t && (n = e[1] + t[0]);
		}
		return Math.min(NC(n), NC(e[1]) + 4);
	}(n, r);
}
var IC = (e) => (t, n, r, i) => {
	if (by(t) || !i && kC(t)) return !1;
	let a = t.getPreviousSibling(), o = t.getNextSibling(), s = sv(e === "check" ? /^x$/i.test(r[3] || "") : void 0), c = r[0].trim()[0], l = e !== "bullet" && e !== "check" || c !== SC.parse(c) ? void 0 : c, u = PC, d = a;
	u !== null && (Y(d) || (u.length = 0));
	let f = u === null || u.length === 0 ? function(e) {
		let t = e.match(/\t/g), n = e.match(/ /g), r = 0;
		return t && (r += t.length), n && (r += Math.floor(n.length / 4)), r;
	}(r[1]) : function(e, t) {
		let n = NC(t);
		for (let t = e.length - 1; t >= 0; t--) if (n >= e[t]) return t + 1;
		return 0;
	}(u, r[1]);
	if (Y(o) && o.getListType() === e) {
		let n = o.getFirstChild();
		n === null ? o.append(s) : n.insertBefore(s), e === "number" && f === 0 && o.setStart(Number(r[2])), t.remove();
	} else if (Y(d) && (d.getListType() === e || f > 0)) d.append(s), t.remove();
	else {
		let n = fv(e, e === "number" ? Number(r[2]) : void 0);
		n.append(s), t.replace(n);
	}
	s.append(...n), i || s.select(0, 0), f && (s.setIndent(f), function(e, t, n) {
		let r = e.getParent();
		if (!Y(r) || r.getListType() === t) return;
		let i = r.getParent();
		if (!J(i)) return;
		let a = fv(t, t === "number" ? Number(n[2]) : void 0), o = e.getPreviousSibling() === null;
		a.append(e);
		let s = sv();
		s.append(a), o ? i.insertBefore(s) : i.insertAfter(s), r.getChildrenSize() === 0 && i.remove();
	}(s, e, r));
	let p = s.getParent();
	l && Y(p) && Mn(p, SC, l), u !== null && FC(u, f, r, e);
}, LC = (e, t, n, r) => {
	let i = [], a = e.getChildren(), o = 0;
	for (let s of a) if (J(s)) {
		if (s.getChildrenSize() === 1) {
			let e = s.getFirstChild();
			if (Y(e)) {
				let a = LC(e, t, n + 1, r);
				a && i.push(a);
				continue;
			}
		}
		if (r && !s.getChildren().some((e) => e.isSelected(r))) continue;
		let a = " ".repeat(4 * n), c = e.getListType(), l = An(e, SC), u = c === "number" ? `${e.getStart() + o}. ` : c === "check" ? `${l} [${s.getChecked() ? "x" : " "}] ` : l + " ", d = t(s);
		c !== "number" && (d = d.replace(/^(\s{0,3}\d+)(\.\s)/, "$1\\$2")), i.push(a + u + d), o++;
	}
	return i.join("\n");
}, RC = MC((e) => yy("h" + e[1].length)), zC = {
	dependencies: [hy],
	export: (e, t) => {
		if (!by(e)) return null;
		let n = Number(e.getTag().slice(1));
		return "#".repeat(n) + " " + t(e);
	},
	regExp: vC,
	replace: (e, t, n, r) => !(!r && kC(e)) && RC(e, t, n, r),
	triggerOnEnter: !0,
	type: "element"
}, BC = {
	dependencies: [fy],
	export: (e, t) => {
		if (!my(e)) return null;
		let n = t(e).split("\n"), r = [];
		for (let e of n) r.push("> " + e);
		return r.join("\n");
	},
	regExp: yC,
	replace: (e, t, n, r) => {
		if (r) {
			let n = e.getPreviousSibling();
			if (my(n)) return n.splice(n.getChildrenSize(), 0, [OC(n), ...t]), void e.remove();
		}
		let i = py();
		i.append(...t), e.replace(i), r || i.select(0, 0);
	},
	triggerOnEnter: !0,
	type: "element"
}, VC = {
	dependencies: [qb],
	export: (e) => {
		if (!Yb(e)) return null;
		let t = e.getTextContent(), n = An(e, CC);
		if (t.indexOf(n) > -1) {
			let e = t.match(/`{3,}/g);
			if (e) {
				let t = Math.max(...e.map((e) => e.length));
				n = "`".repeat(t + 1);
			}
		}
		let r = e.getLanguage() || "", i = r ? An(e, wC) : "";
		return n + r + (i ? " " + i : "") + (t ? "\n" + t : "") + "\n" + n;
	},
	handleImportAfterStartMatch: ({ lines: e, rootNode: t, startLineIndex: n, startMatch: r }) => {
		let i = r[1], a = i.trim().length, o = e[n], s = r.index + i.length, c = o.slice(s), l = RegExp(`\`{${a},}$`);
		if (l.test(c)) {
			let e = c.match(l), i = c.slice(0, c.lastIndexOf(e[0])), a = [...r];
			return a[2] = "", VC.replace(t, null, a, e, [i], !0), [!0, n];
		}
		let u = RegExp(`^[ \\t]*\`{${a},}$`);
		for (let i = n + 1; i < e.length; i++) {
			let a = e[i];
			if (u.test(a)) {
				let s = a.match(u), c = e.slice(n + 1, i), l = r[2] ? o.slice(r[0].length).trim() : "";
				return c.unshift(l ? "" : o.slice(r[0].length)), VC.replace(t, null, r, s, c, !0), jC(t, l), [!0, i];
			}
		}
		let d = e.slice(n + 1);
		return d.unshift(o.slice(r[0].length)), VC.replace(t, null, r, null, d, !0), [!0, e.length - 1];
	},
	regExpEnd: {
		optional: !0,
		regExp: xC
	},
	regExpStart: bC,
	replace: (e, t, n, r, i, a) => {
		let o, s, c = n[1] ? n[1].trim() : "```", l = n[2] || void 0, u = n[1] ? n[1].length - n[1].trimStart().length : 0;
		if (!t && i) {
			if (i.length === 1) r ? (o = Jb(l), s = AC(i[0], u)) : (o = Jb(l), s = i[0].startsWith(" ") ? i[0].slice(1) : i[0]);
			else {
				for (o = Jb(l), i.length > 0 && (i[0].trim().length === 0 ? i.shift() : i[0].startsWith(" ") && (i[0] = i[0].slice(1))); i.length > 0 && !i[i.length - 1].length;) i.pop();
				s = i.map((e) => AC(e, u)).join("\n");
			}
			Mn(o, CC, c);
			let t = mo(s);
			o.append(t), e.append(o);
		} else if (t) {
			if (!a && kC(e)) return !1;
			MC((e) => Jb(e ? e[2] : void 0))(e, t, n, a);
		}
	},
	type: "multiline-element"
}, HC = {
	dependencies: [cv, rv],
	export: (e, t, n) => Y(e) ? LC(e, t, 0, n) : null,
	regExp: _C,
	replace: IC("bullet"),
	triggerOnEnter: !0,
	type: "element"
}, UC = {
	dependencies: [cv, rv],
	export: (e, t, n) => Y(e) ? LC(e, t, 0, n) : null,
	regExp: gC,
	replace: IC("number"),
	triggerOnEnter: !0,
	type: "element"
}, WC = {
	format: ["code"],
	tag: "`",
	type: "text-format"
}, GC = {
	format: ["highlight"],
	tag: "==",
	type: "text-format"
}, KC = {
	format: ["bold", "italic"],
	tag: "***",
	type: "text-format"
}, qC = {
	format: ["bold", "italic"],
	intraword: !1,
	tag: "___",
	type: "text-format"
}, JC = {
	format: ["bold"],
	tag: "**",
	type: "text-format"
}, YC = {
	format: ["bold"],
	intraword: !1,
	tag: "__",
	type: "text-format"
}, XC = {
	format: ["strikethrough"],
	tag: "~~",
	type: "text-format"
}, ZC = {
	format: ["italic"],
	tag: "*",
	type: "text-format"
}, QC = {
	format: ["italic"],
	intraword: !1,
	tag: "_",
	type: "text-format"
};
function $C(e) {
	return e.replace(/&(?=#\d+;|#[Xx][\dA-Fa-f]+;|[A-Za-z][\dA-Za-z]*;)/g, "&#38;");
}
var ew = {
	dependencies: [O_],
	export: (e, t, n) => {
		if (!j_(e) || P_(e)) return null;
		let r = t(e), i = e.getTitle();
		i != null && (i = $C(i).replace(/([\\"])/g, "\\$1"));
		let a = e.getURL(), o = $C(a), s = a === "" || /\s/.test(a) ? `<${o.replace(/([\\<>])/g, "\\$1").replace(/\r/g, "&#13;").replace(/\n/g, "&#10;")}>` : o.replace(/([\\()])/g, "\\$1").replace(/^</, "\\<");
		return i ? `[${r}](${s} "${i}")` : `[${r}](${s})`;
	},
	importRegExp: /(?:\[(.+?)\])(?:\(\s*(?:(?:<((?:\\.|[^<>\n\\])*)>|((?!<)(?:\\[^\s]|\\(?=\s)|\((?:\\[^\s]|[^\s()\\]|\((?:\\[^\s]|[^\s()\\]|\((?:\\[^\s]|[^\s()\\])*\))*\))*\)|[^\s()\\])+))(?:\s+(?:"((?:[^"]*\\")*[^"]*)"|'((?:[^']*\\')*[^']*)'|\(((?:\\.|[^()\\])*)\)))?\s*)?\))/,
	regExp: /(?:\[([^[\]]*(?:\[[^[\]]*\][^[\]]*)*)\])(?:\(\s*(?:(?:<((?:\\.|[^<>\n\\])*)>|((?!<)(?:\\[^\s]|\\(?=\s)|\((?:\\[^\s]|[^\s()\\]|\((?:\\[^\s]|[^\s()\\]|\((?:\\[^\s]|[^\s()\\])*\))*\))*\)|[^\s()\\])+))(?:\s+(?:"((?:[^"]*\\")*[^"]*)"|'((?:[^']*\\')*[^']*)'|\(((?:\\.|[^()\\])*)\)))?\s*)?\))$/,
	replace: (e, t) => {
		if (W(e, j_)) return;
		let [, n, r, i, a, o, s] = t, c = hC(r ?? i ?? ""), l = a ?? o ?? s, u = A_(c, { title: l == null ? void 0 : hC(l) }), d = n.split("[").length - 1, f = n.split("]").length - 1, p = n, m = "";
		if (d < f) return;
		if (d > f) {
			let e = n.split("[");
			m = "[" + e[0], p = e.slice(1).join("[");
		}
		let h = mo(p);
		return h.setFormat(e.getFormat()), u.append(h), e.replace(u), m && u.insertBefore(mo(m)), h;
	},
	trigger: ")",
	type: "text-match"
}, tw = [
	zC,
	BC,
	HC,
	UC
], nw = [VC], rw = [
	WC,
	KC,
	qC,
	JC,
	YC,
	GC,
	ZC,
	QC,
	XC
], iw = [ew], aw = [
	...tw,
	...nw,
	...rw,
	...iw
];
function ow(e) {
	return O(e) && !e.hasFormat("code");
}
function sw(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function cw(e, t, n, r, i) {
	if (!B(e.getParent()) || e.getFirstChild() !== t) return !1;
	let a = t.getTextContent();
	if (!i && a[n - 1] !== " ") return !1;
	for (let { regExp: o, replace: s } of r) {
		let r = a.match(o), c = i || r && r[0].endsWith(" ") ? n : n - 1;
		if (r && r[0].length === c) {
			let i = t.getNextSiblings(), [a, o] = t.splitText(n);
			if (!1 !== s(e, o ? [o, ...i] : i, r, !1)) return a.remove(), !0;
		}
	}
	return !1;
}
function lw(e, t, n, r, i) {
	if (!B(e.getParent()) || e.getFirstChild() !== t) return !1;
	let a = t.getTextContent();
	if (!i && a[n - 1] !== " ") return !1;
	for (let { regExpStart: o, replace: s, regExpEnd: c } of r) {
		if (c && !("optional" in c) || c && "optional" in c && !c.optional) continue;
		let r = a.match(o);
		if (r) {
			let a = i || r[0].endsWith(" ") ? n : n - 1;
			if (r[0].length !== a) continue;
			let o = t.getNextSiblings(), [c, l] = t.splitText(n);
			if (!1 !== s(e, l ? [l, ...o] : o, r, null, null, !1)) return c.remove(), !0;
		}
	}
	return !1;
}
function uw(e, t) {
	let n = 0, r = e.getTextContent();
	for (let e = 0; e < t; e++) r[e] === "`" && n++;
	return n % 2 != 0;
}
function dw(e, t, n) {
	let r = n.length;
	for (let i = t; i >= r; i--) {
		let t = i - r;
		if (pw(e, t, n, 0, r) && e[t + r] !== " ") return t;
	}
	return -1;
}
function fw(e) {
	let t = e.getNode(), n = 0;
	if (O(t)) n = e.offset;
	else if (N(t)) for (let r of t.getChildren().slice(0, e.offset)) n += r.getTextContentSize();
	for (let e = t.getPreviousSibling(); e !== null; e = e.getPreviousSibling()) n += e.getTextContentSize();
	return n;
}
function pw(e, t, n, r, i) {
	for (let a = 0; a < i; a++) if (e[t + a] !== n[r + a]) return !1;
	return !0;
}
function mw(e, t = aw) {
	let n = pC(t), r = n.element.filter((e) => e.triggerOnEnter), i = fC(n.textFormat, ({ tag: e }) => e[e.length - 1]), a = fC(n.textMatch, ({ trigger: e }) => e), o = /* @__PURE__ */ new Set([" "]);
	for (let e of n.textFormat) o.add(e.tag.slice(-1));
	for (let e of n.textMatch) e.trigger !== void 0 && o.add(e.trigger);
	for (let n of t) {
		let t = n.type;
		if (t === "element" || t === "text-match" || t === "multiline-element") {
			let t = n.dependencies;
			for (let n of t) e.hasNode(n) || sw(173, n.getType());
		}
	}
	let s = (e, t, r) => !!cw(e, t, r, n.element) || !!lw(e, t, r, n.multilineElement) || !!function(e, t, n) {
		let r = e.getTextContent(), i = n[r[t - 1]];
		if (i == null) return !1;
		t < r.length && (r = r.slice(0, t));
		for (let t of i) {
			if (!t.replace || !t.regExp) continue;
			let n = r.match(t.regExp);
			if (n === null) continue;
			let i = n.index || 0, a = i + n[0].length, o;
			return i === 0 ? [o] = e.splitText(a) : [, o] = e.splitText(i, a), o.selectNext(0, 0), t.replace(o, n), !0;
		}
		return !1;
	}(t, r, a) || !!function(e, t, n) {
		let r = e.getTextContent(), i = t - 1, a = r[i], o = n[a];
		if (!o) return !1;
		for (let t of o) {
			let { tag: n } = t, o = n.length, s = i - o + 1;
			if (o > 1 && !pw(r, s, n, 0, o) || r[s - 1] === " ") continue;
			let c = r[i + 1];
			if (!1 === t.intraword && c && !mC.test(c)) continue;
			let l = e, u = l, d = dw(r, s, n), f = u;
			for (; d < 0 && (f = f.getPreviousSibling()) && !F(f);) if (O(f)) {
				if (f.hasFormat("code")) continue;
				let e = f.getTextContent();
				u = f, d = dw(e, e.length, n);
			}
			if (d < 0 || u === l && d + o === s) continue;
			let p = u.getTextContent();
			if (d > 0 && p[d - 1] === a) continue;
			let m = p[d - 1];
			if (!1 === t.intraword && m && !mC.test(m) || !t.format.includes("code") && uw(u, d)) continue;
			let h = l.getTextContent(), g = h.slice(0, s) + h.slice(i + 1);
			l.setTextContent(g);
			let _ = u === l ? g : p;
			u.setTextContent(_.slice(0, d) + _.slice(d + o));
			let v = j(), y = Xo();
			R(y);
			let ee = i - o * (u === l ? 2 : 1) + 1;
			y.anchor.set(u.__key, d, "text"), y.focus.set(l.__key, ee, "text");
			for (let e of t.format) y.formatText(e, w[e]);
			y.anchor.set(y.focus.key, y.focus.offset, y.focus.type);
			for (let e of t.format) y.hasFormat(e) && y.toggleFormat(e);
			return k(v) && (y.format = v.format), !0;
		}
		return !1;
	}(t, r, i);
	return Tf(e.registerUpdateListener(({ tags: t, dirtyLeaves: n, editorState: r, prevEditorState: i }) => {
		if (t.has("collaboration") || t.has("historic") || e.isComposing()) return;
		let a = t.has(Ga), c = r.read(j), l = i.read(j);
		if (!k(l) || !k(c) || !c.isCollapsed() || c.is(l) && !a) return;
		let u = c.anchor.key, d = c.anchor.offset, f = r._nodeMap.get(u);
		if (O(f) && n.has(u) && (a || d === 1 || !(r.read(() => fw(c.anchor)) > i.read(() => fw(l.anchor)) + 1))) {
			if (a) {
				let e = r.read(() => f.getTextContent())[d - 1];
				if (!o.has(e)) return;
			}
			e.update(() => {
				if (!ow(f)) return;
				let e = f.getParent();
				e === null || Yb(e) || s(e, f, c.anchor.offset) && Ql("history-push");
			});
		}
	}), e.registerCommand(_i, (e) => {
		if (e !== null && e.shiftKey) return !1;
		let t = j();
		if (!k(t) || !t.isCollapsed()) return !1;
		let i = t.anchor.offset, a = t.anchor.getNode();
		if (!O(a) || !ow(a)) return !1;
		let o = a.getParent();
		return o === null || Yb(o) ? !1 : i === a.getTextContent().length && !(!lw(o, a, i, n.multilineElement, !0) && !cw(o, a, i, r, !0)) && (e !== null && e.preventDefault(), !0);
	}, 1));
}
var hw = class e extends Qs {
	static getType() {
		return "horizontal_divider";
	}
	static clone(t) {
		return new e(t.__key);
	}
	static importJSON(t) {
		return new e();
	}
	static importDOM() {
		return { hr: (t) => ({
			conversion: () => ({ node: new e() }),
			priority: 1
		}) };
	}
	constructor(e) {
		super(e);
	}
	createDOM() {
		let e = q("figure", {
			className: "horizontal-divider",
			role: "presentation"
		});
		return e.appendChild(q("hr")), e.dataset.lexicalNodeKey = this.__key, e;
	}
	updateDOM() {
		return !0;
	}
	getTextContent() {
		return "┄\n\n";
	}
	isInline() {
		return !1;
	}
	get label() {
		return "Horizontal divider";
	}
	exportDOM() {
		return { element: q("hr") };
	}
	exportJSON() {
		return {
			type: "horizontal_divider",
			version: 1
		};
	}
	decorate() {
		return null;
	}
}, gw = {
	dependencies: [hw],
	export: (e) => e instanceof hw ? "---" : null,
	regExpStart: /^-{3,}\s?$/,
	replace: (e, t, n, r, i, a) => {
		let o = new hw();
		if (e.replace(o), !a) {
			let e = I();
			o.insertAfter(e), e.select();
		}
	},
	type: "multiline-element"
}, _w = /[^\w]/;
function vw(e, t) {
	let n = t.filter((e) => e.type === "text-format").sort((e, t) => t.tag.length - e.tag.length);
	return e.registerUpdateListener(({ tags: t, dirtyLeaves: r, editorState: i, prevEditorState: a }) => {
		if (t.has("historic") || t.has("collaboration") || e.isComposing()) return;
		let o = i.read(j), s = a.read(j);
		if (!k(s) || !k(o) || !o.isCollapsed()) return;
		let c = o.anchor.key, l = o.anchor.offset;
		if (!r.has(c)) return;
		let u = i.read(() => L(c));
		if (!O(u) || l <= (s.anchor.key === c ? s.anchor.offset : 0)) return;
		let d = i.read(() => u.getTextContent());
		for (let t of n) {
			let n = t.tag, r = n.length, i = l - r;
			if (i < 0 || d.slice(i, l) !== n) continue;
			let a = n[0];
			if (i > 0 && d[i - 1] === a) continue;
			if (t.intraword === !1 && i > 0) {
				let e = d[i - 1];
				if (e && !_w.test(e)) continue;
			}
			let o = l, s = d.indexOf(n, o);
			if (s < 0 || d[s + r] === a || s > 0 && d[s - 1] === a) continue;
			let u = l, f = s;
			if (!(f <= u) && d[u] !== " " && d[f - 1] !== " ") {
				if (t.intraword === !1) {
					let e = d[s + r];
					if (e && !_w.test(e)) continue;
				}
				e.update(() => {
					let e = L(c);
					if (!e || !O(e)) return;
					let n = e.getParent();
					n === null || Yb(n) || yw(e, i, t);
				});
				break;
			}
		}
	});
}
function yw(e, t, n) {
	let r = n.tag, i = r.length, a = e.getTextContent(), o = t + i, s = a.indexOf(r, o);
	if (s < 0) return;
	let c = a.slice(o, s);
	if (c.length === 0) return;
	let l = a.slice(0, t), u = a.slice(s + i);
	e.setTextContent(l + c + u);
	let d = Xo();
	R(d), d.anchor.set(e.getKey(), t, "text"), d.focus.set(e.getKey(), t + c.length, "text");
	for (let e of n.format) d.hasFormat(e) || d.formatText(e);
	d.anchor.set(d.focus.key, d.focus.offset, d.focus.type);
	for (let e of n.format) d.hasFormat(e) && d.toggleFormat(e);
}
var bw = {
	text: {
		bold: "lexxy-content__bold",
		italic: "lexxy-content__italic",
		strikethrough: "lexxy-content__strikethrough",
		underline: "lexxy-content__underline",
		highlight: "lexxy-content__highlight"
	},
	tableCellHeader: "lexxy-content__table-cell--header",
	tableCellSelected: "lexxy-content__table-cell--selected",
	tableSelection: "lexxy-content__table--selection",
	tableScrollableWrapper: "lexxy-content__table-wrapper",
	tableCellHighlight: "lexxy-content__table-cell--highlight",
	tableCellFocus: "lexxy-content__table-cell--focus",
	list: { nested: { listitem: "lexxy-nested-listitem" } },
	codeHighlight: {
		addition: "code-token__selector",
		atrule: "code-token__attr",
		attr: "code-token__attr",
		"attr-name": "code-token__attr",
		"attr-value": "code-token__selector",
		boolean: "code-token__property",
		bold: "code-token__variable",
		builtin: "code-token__selector",
		cdata: "code-token__comment",
		char: "code-token__selector",
		class: "code-token__function",
		"class-name": "code-token__function",
		color: "code-token__property",
		comment: "code-token__comment",
		constant: "code-token__property",
		coord: "code-token__comment",
		decorator: "code-token__function",
		deleted: "code-token__operator",
		deletion: "code-token__operator",
		directive: "code-token__attr",
		"directive-hash": "code-token__property",
		doctype: "code-token__comment",
		entity: "code-token__operator",
		function: "code-token__function",
		hexcode: "code-token__property",
		important: "code-token__function",
		inserted: "code-token__selector",
		italic: "code-token__comment",
		keyword: "code-token__attr",
		line: "code-token__selector",
		namespace: "code-token__variable",
		number: "code-token__property",
		macro: "code-token__function",
		operator: "code-token__operator",
		parameter: "code-token__variable",
		prolog: "code-token__comment",
		property: "code-token__property",
		punctuation: "code-token__punctuation",
		"raw-string": "code-token__operator",
		regex: "code-token__variable",
		script: "code-token__function",
		selector: "code-token__selector",
		string: "code-token__selector",
		style: "code-token__function",
		symbol: "code-token__property",
		tag: "code-token__property",
		title: "code-token__function",
		"type-definition": "code-token__function",
		url: "code-token__operator",
		variable: "code-token__variable"
	}
}, xw = class e extends Xs {
	$config() {
		return this.config("image_gallery", { extends: Xs });
	}
	static transform() {
		return (e) => {
			e.unwrapEmptyNode() || e.replaceWithSingularChild() || e.splitAroundInvalidChild();
		};
	}
	static importDOM() {
		return { div: (e) => this.#e(e) ? {
			conversion: () => ({ node: Sw() }),
			priority: 2
		} : null };
	}
	static canCollapseWith(e) {
		return Cw(e) || this.isValidChild(e);
	}
	static isValidChild(e) {
		return aC(e) && e.isPreviewableImage;
	}
	static #e(e) {
		let t = e.querySelectorAll(`:scope > :is(${this.#t.join()})`);
		return e.textContent.trim() === "" && t.length > 0 && e.children.length === t.length;
	}
	static get #t() {
		return Object.keys(rC.importDOM());
	}
	createDOM() {
		let e = document.createElement("div");
		return e.className = this.#r, e;
	}
	updateDOM(e, t) {
		return t.className = this.#r, !1;
	}
	canBeEmpty() {
		return !0;
	}
	collapseAtStart(e) {
		return !0;
	}
	insertNewAfter(e, t) {
		if (e.anchor.getNode().is(this) && e.anchor.offset == this.getChildrenSize() - 1) {
			let e = I();
			return this.insertAfter(e, !1), e.insertAfter(this.getLastChild(), !1), e.selectEnd(), null;
		}
		let n = Sw();
		return this.insertAfter(n, t), n;
	}
	getImageAttachments() {
		return this.getChildren().filter(aC);
	}
	exportDOM() {
		let e = document.createElement("div");
		return e.className = this.#r, { element: e };
	}
	collapseWith(t, n) {
		return e.canCollapseWith(t) ? (n ? Cm(this, t) : this.append(t), wm(this, e.isValidChild), !0) : !1;
	}
	unwrapEmptyNode() {
		if (this.isEmpty()) {
			let e = I();
			return this.replace(e);
		}
	}
	replaceWithSingularChild() {
		if (this.#n) {
			let e = this.getFirstChild();
			return this.replace($y(e));
		}
	}
	splitAroundInvalidChild() {
		for (let t of Dm(this)) {
			if (e.isValidChild(t)) continue;
			let n = $y(t), [r, i] = this.splitAtIndex(n.getIndexWithinParent());
			r.insertAfter(n), n.selectEnd(), i.isEmpty() && i.remove();
			break;
		}
	}
	splitAtIndex(e) {
		return ku(this, e);
	}
	get #n() {
		return this.getChildrenSize() === 1;
	}
	get #r() {
		return `attachment-gallery attachment-gallery--${this.getChildrenSize()}`;
	}
};
function Sw() {
	return new xw();
}
function Cw(e) {
	return e instanceof xw;
}
function ww(e) {
	return xw.canCollapseWith(e) ? gm(e, xw) ?? ym(e, Sw) : null;
}
var Tw = class {
	#e;
	#t;
	#n = q("textarea", {
		className: "lexxy-caption-editor",
		hidden: !0,
		tabIndex: -1,
		rows: 1,
		placeholder: "Add caption..."
	});
	#r;
	#i;
	#a = new Ep();
	#o = new ResizeObserver(() => this.#u());
	constructor(e) {
		this.#e = e, this.#t = e.editor, e.append(this.#n), this.#a.track(K(this.#n, "blur", () => this.#s()), K(this.#n, "keydown", (e) => this.#l(e)), K(this.#n, "input", () => this.#u()), K(e, "scroll", () => this.#u(), {
			capture: !0,
			passive: !0
		}), this.#t.registerUpdateListener(() => this.#d()));
	}
	dispose() {
		this.#a.dispose(), this.#c(), this.#n.remove();
	}
	open(e) {
		let t = this.#t.getElementByKey(e)?.querySelector("figcaption.attachment__caption--editable");
		return t ? (this.#r !== e && this.#f(e, t), !0) : !1;
	}
	#s() {
		if (this.#r) {
			let e = this.#r, t = this.#n.value;
			this.#c(), this.#t.update(() => {
				let n = L(e);
				n && n.caption !== t && (n.getWritable().caption = t);
			}, {
				tag: Ha,
				discrete: !0
			});
		}
	}
	#c() {
		this.#r = null, this.#o.disconnect(), this.#i &&= (this.#i.classList.remove("attachment__caption--editing"), this.#i.style.removeProperty("min-height"), null), this.#n.hidden = !0;
	}
	#l(e) {
		if (!e.isComposing && ["Enter", "Escape"].includes(e.key)) {
			e.preventDefault();
			let t = this.#r;
			this.#n.blur(), this.#t.getRootElement()?.focus({ preventScroll: !0 }), this.#t.update(() => {
				let n = L(t);
				n && (e.key === "Enter" ? Cw(n.getParent()) && !n.getNextSibling() ? n.getParent().selectNext(0, 0) : n.selectNext(0, 0) : R(qy(n)));
			}, { tag: La });
		}
		e.stopPropagation();
	}
	#u() {
		if (this.#i?.isConnected) {
			let e = this.#i.getBoundingClientRect(), t = this.#e.getBoundingClientRect();
			this.#n.style.left = `${e.left - t.left - this.#e.clientLeft + this.#e.scrollLeft}px`, this.#n.style.top = `${e.top - t.top - this.#e.clientTop + this.#e.scrollTop}px`, this.#n.style.width = `${e.width}px`, this.#n.style.height = "0px";
			let n = this.#n.scrollHeight;
			this.#n.style.height = `${n}px`, this.#i.style.minHeight = `${n}px`;
		}
	}
	#d() {
		this.#r && this.#t.getElementByKey(this.#r)?.querySelector("figcaption") !== this.#i ? this.#c() : this.#u();
	}
	#f(e, t) {
		this.#s(), this.#r = e, this.#i = t, this.#t.getEditorState().read(() => {
			let t = L(e);
			this.#n.value = t.caption, t.isVideo ? this.#n.ariaLabel = "Video caption" : this.#n.ariaLabel = "Image caption";
		}), t.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
		let n = getComputedStyle(t);
		this.#n.style.font = n.font, this.#n.style.padding = n.padding, this.#n.style.color = n.color, this.#n.style.textAlign = getComputedStyle(t.firstElementChild).textAlign, this.#n.hidden = !1, t.classList.add("attachment__caption--editing"), this.#o.observe(t), this.#o.observe(this.#e), this.#u(), this.#n.focus({ preventScroll: !0 });
	}
}, Ew = class {
	#e = /* @__PURE__ */ new Map();
	track(e, t) {
		this.#e.set(e, t);
	}
	forget(e) {
		this.#e.delete(e);
	}
	abort(e) {
		let t = this.#e.get(e);
		t && (this.#e.delete(e), t.abort());
	}
	clear() {
		this.#e.clear();
	}
}, Dw = /^(\d+(?:\.\d+)?)px$/, X = {
	BOTH: 3,
	COLUMN: 2,
	NO_STATUS: 0,
	ROW: 1
}, Ow = class extends Xs {
	__colSpan;
	__rowSpan;
	__headerState;
	__width;
	__backgroundColor;
	__verticalAlign;
	$config() {
		return this.config("tablecell", {
			extends: Xs,
			importDOM: {
				td: () => ({
					conversion: Aw,
					priority: 0
				}),
				th: () => ({
					conversion: Aw,
					priority: 0
				})
			}
		});
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__rowSpan = e.__rowSpan, this.__backgroundColor = e.__backgroundColor, this.__verticalAlign = e.__verticalAlign, this.__colSpan = e.__colSpan, this.__headerState = e.__headerState, this.__width = e.__width;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setHeaderStyles(e.headerState).setColSpan(e.colSpan || 1).setRowSpan(e.rowSpan || 1).setWidth(e.width || void 0).setBackgroundColor(e.backgroundColor || null).setVerticalAlign(e.verticalAlign || void 0);
	}
	constructor(e = X.NO_STATUS, t = 1, n, r) {
		super(r), this.__colSpan = t, this.__rowSpan = 1, this.__headerState = e, this.__width = n, this.__backgroundColor = null, this.__verticalAlign = void 0;
	}
	createDOM(e) {
		let t = V().createElement(this.getTag());
		return this.__width && (t.style.width = `${this.__width}px`), this.__colSpan > 1 && (t.colSpan = this.__colSpan), this.__rowSpan > 1 && (t.rowSpan = this.__rowSpan), this.__backgroundColor !== null && (t.style.backgroundColor = this.__backgroundColor), kw(this.__verticalAlign) && (t.style.verticalAlign = this.__verticalAlign), Cf(t, e.theme.tableCell, this.hasHeader() && e.theme.tableCellHeader), t;
	}
	exportDOM(e) {
		let t = super.exportDOM(e);
		if (H(t.element)) {
			let e = t.element;
			e.setAttribute("data-temporary-table-cell-lexical-key", this.getKey()), e.style.border = "1px solid black", this.__colSpan > 1 && (e.colSpan = this.__colSpan), this.__rowSpan > 1 && (e.rowSpan = this.__rowSpan), e.style.width = `${this.getWidth() || 75}px`, e.style.verticalAlign = this.getVerticalAlign() || "top", e.style.textAlign = "start", this.__backgroundColor === null && this.hasHeader() && (e.style.backgroundColor = "#f2f3f5");
		}
		return t;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			...kw(this.__verticalAlign) && { verticalAlign: this.__verticalAlign },
			backgroundColor: this.getBackgroundColor(),
			colSpan: this.__colSpan,
			headerState: this.__headerState,
			rowSpan: this.__rowSpan,
			width: this.getWidth()
		};
	}
	getColSpan() {
		return this.getLatest().__colSpan;
	}
	setColSpan(e) {
		let t = this.getWritable();
		return t.__colSpan = e, t;
	}
	getRowSpan() {
		return this.getLatest().__rowSpan;
	}
	setRowSpan(e) {
		let t = this.getWritable();
		return t.__rowSpan = e, t;
	}
	getTag() {
		return this.hasHeader() ? "th" : "td";
	}
	setHeaderStyles(e, t = X.BOTH) {
		let n = this.getWritable();
		return n.__headerState = e & t | n.__headerState & ~t, n;
	}
	getHeaderStyles() {
		return this.getLatest().__headerState;
	}
	setWidth(e) {
		let t = this.getWritable();
		return t.__width = e, t;
	}
	getWidth() {
		return this.getLatest().__width;
	}
	getBackgroundColor() {
		return this.getLatest().__backgroundColor;
	}
	setBackgroundColor(e) {
		let t = this.getWritable();
		return t.__backgroundColor = e, t;
	}
	getVerticalAlign() {
		return this.getLatest().__verticalAlign;
	}
	setVerticalAlign(e) {
		let t = this.getWritable();
		return t.__verticalAlign = e || void 0, t;
	}
	toggleHeaderStyle(e) {
		let t = this.getWritable();
		return (t.__headerState & e) === e ? t.__headerState &= ~e : t.__headerState |= e, t;
	}
	hasHeaderState(e) {
		return (this.getHeaderStyles() & e) === e;
	}
	hasHeader() {
		return this.getLatest().__headerState !== X.NO_STATUS;
	}
	updateDOM(e) {
		return e.__headerState !== this.__headerState || e.__width !== this.__width || e.__colSpan !== this.__colSpan || e.__rowSpan !== this.__rowSpan || e.__backgroundColor !== this.__backgroundColor || e.__verticalAlign !== this.__verticalAlign;
	}
	isShadowRoot() {
		return !0;
	}
	collapseAtStart() {
		return !0;
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
};
function kw(e) {
	return e === "middle" || e === "bottom";
}
function Aw(e) {
	let t = e, n = e.nodeName.toLowerCase(), r;
	Dw.test(t.style.width) && (r = parseFloat(t.style.width));
	let i = X.NO_STATUS;
	if (n === "th") {
		let e = t.getAttribute("scope");
		if (e === "col") i = X.COLUMN;
		else if (e === "row") i = X.ROW;
		else {
			let e = t.parentElement, n = H(e) && e.nodeName.toLowerCase() === "tr" && H(e.parentElement) && (e.parentElement.nodeName.toLowerCase() === "thead" || e.rowIndex === 0), r = t.cellIndex === 0;
			n && (i |= X.ROW), r && (i |= X.COLUMN), i === X.NO_STATUS && (i = X.ROW);
		}
	}
	let a = jw(i, t.colSpan, r);
	a.__rowSpan = t.rowSpan;
	let o = t.style.backgroundColor;
	o !== "" && (a.__backgroundColor = o);
	let s = t.style.verticalAlign;
	kw(s) && (a.__verticalAlign = s), Qu(a, t);
	let c = t.style, l = (c && c.textDecoration || "").split(" "), u = c.fontWeight === "700" || c.fontWeight === "bold", d = l.includes("line-through"), f = c.fontStyle === "italic", p = l.includes("underline"), m = c.color;
	return {
		after: (e) => {
			let t = [], n = null, r = () => {
				if (n) {
					let e = n.getFirstChild();
					F(e) && n.getChildrenSize() === 1 && e.remove();
				}
			};
			for (let i of e) if (ru(i) || O(i) || F(i)) {
				if (O(i) && (u && i.toggleFormat("bold"), d && i.toggleFormat("strikethrough"), f && i.toggleFormat("italic"), p && i.toggleFormat("underline"), m)) {
					let e = i.getStyle();
					e.includes("color:") || i.setStyle(e + `color: ${m};`);
				}
				n ? n.append(i) : (n = I().append(i), t.push(n));
			} else t.push(i), r(), n = null;
			return r(), t.length === 0 && t.push(I()), t;
		},
		node: a
	};
}
function jw(e = X.NO_STATUS, t = 1, n) {
	return su(new Ow(e, t, n));
}
function Z(e) {
	return e instanceof Ow;
}
var Mw = /* @__PURE__ */ D("INSERT_TABLE_COMMAND");
function Q(e, ...t) {
	let n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (let e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var Nw = class extends Xs {
	__height;
	$config() {
		return this.config("tablerow", {
			extends: Xs,
			importDOM: { tr: () => ({
				conversion: Pw,
				priority: 0
			}) }
		});
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__height = e.__height;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setHeight(e.height);
	}
	constructor(e = void 0, t) {
		super(t), this.__height = e;
	}
	exportJSON() {
		let e = this.getHeight();
		return {
			...super.exportJSON(),
			...e === void 0 ? void 0 : { height: e }
		};
	}
	createDOM(e) {
		let t = V().createElement("tr");
		return this.__height && (t.style.height = `${this.__height}px`), Cf(t, e.theme.tableRow), t;
	}
	extractWithChild(e, t, n) {
		return n === "html";
	}
	isShadowRoot() {
		return !0;
	}
	setHeight(e) {
		let t = this.getWritable();
		return t.__height = e, t;
	}
	getHeight() {
		return this.getLatest().__height;
	}
	updateDOM(e) {
		return e.__height !== this.__height;
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
};
function Pw(e) {
	let t = e, n;
	return Dw.test(t.style.height) && (n = parseFloat(t.style.height)), {
		after: (e) => Em(e, Z),
		node: Qu(Fw(n), t)
	};
}
function Fw(e) {
	return su(new Nw(e));
}
function Iw(e) {
	return e instanceof Nw;
}
function Lw(e, t, n = !0) {
	let r = uE();
	for (let i = 0; i < e; i++) {
		let e = Fw();
		for (let r = 0; r < t; r++) {
			let t = X.NO_STATUS;
			typeof n == "object" ? (i === 0 && n.rows && (t |= X.ROW), r === 0 && n.columns && (t |= X.COLUMN)) : n && (i === 0 && (t |= X.ROW), r === 0 && (t |= X.COLUMN));
			let a = jw(t), o = I();
			o.append(mo()), a.append(o), e.append(a);
		}
		r.append(e);
	}
	return r;
}
function Rw(e) {
	let t = W(e, (e) => Z(e));
	return Z(t) ? t : null;
}
function zw(e) {
	let t = W(e, (e) => Iw(e));
	if (Iw(t)) return t;
	throw Error("Expected table cell to be inside of table row.");
}
function Bw(e) {
	let t = W(e, (e) => dE(e));
	if (dE(t)) return t;
	throw Error("Expected table cell to be inside of table.");
}
function Vw(e) {
	let t = zw(e);
	return Bw(t).getChildren().findIndex((e) => e.is(t));
}
function Hw(e) {
	return zw(e).getChildren().findIndex((t) => t.is(e));
}
var Uw = (e, t) => e === X.BOTH || e === t ? t : X.NO_STATUS;
function Ww(e = !0) {
	let t = j();
	k(t) || $(t) || Q(188);
	let n = t.anchor.getNode(), r = t.focus.getNode(), [i] = rT(n), [a, , o] = rT(r), [, s, c] = tT(o, a, i), { startRow: l } = c, { startRow: u } = s;
	return e ? Gw(l + i.__rowSpan > u + a.__rowSpan ? i : a, !0) : Gw(u < l ? a : i, !1);
}
function Gw(e, t = !0) {
	let [, , n] = rT(e), [r, i] = tT(n, e, e), a = r[0].length, { startRow: o } = i, s = null;
	if (t) {
		let t = o + e.__rowSpan - 1, i = r[t], c = Fw();
		for (let e = 0; e < a; e++) {
			let { cell: n, startRow: r } = i[e];
			if (r + n.__rowSpan - 1 <= t) {
				let t = i[e].cell.__headerState, n = Uw(t, X.COLUMN);
				c.append(jw(n).append(I()));
			} else n.setRowSpan(n.__rowSpan + 1);
		}
		let l = n.getChildAtIndex(t);
		Iw(l) || Q(256), l.insertAfter(c), s = c;
	} else {
		let e = o, t = r[e], i = Fw();
		for (let n = 0; n < a; n++) {
			let { cell: r, startRow: a } = t[n];
			if (a === e) {
				let e = t[n].cell.__headerState, r = Uw(e, X.COLUMN);
				i.append(jw(r).append(I()));
			} else r.setRowSpan(r.__rowSpan + 1);
		}
		let c = n.getChildAtIndex(e);
		Iw(c) || Q(257), c.insertBefore(i), s = i;
	}
	return s;
}
function Kw(e = !0) {
	let t = j();
	k(t) || $(t) || Q(188);
	let n = t.anchor.getNode(), r = t.focus.getNode(), [i] = rT(n), [a, , o] = rT(r), [, s, c] = tT(o, a, i), { startColumn: l } = c, { startColumn: u } = s;
	return e ? qw(l + i.__colSpan > u + a.__colSpan ? i : a, !0) : qw(u < l ? a : i, !1);
}
function qw(e, t = !0, n = !0) {
	let [, , r] = rT(e), [i, a] = tT(r, e, e), o = i.length, { startColumn: s } = a, c = t ? s + e.__colSpan - 1 : s - 1, l = r.getFirstChild();
	Iw(l) || Q(120);
	let u = null;
	function d(e = X.NO_STATUS) {
		let t = jw(e).append(I());
		return u === null && (u = t), t;
	}
	let f = l;
	for (let e = 0; e < o; e++) {
		if (e !== 0) {
			let e = f.getNextSibling();
			Iw(e) || Q(121), f = e;
		}
		let t = i[e], n = t[c < 0 ? 0 : c].cell.__headerState, r = Uw(n, X.ROW);
		if (c < 0) {
			Zw(f, d(r));
			continue;
		}
		let { cell: a, startColumn: o } = t[c];
		if (o + a.__colSpan - 1 <= c) {
			let n = null;
			for (let r = 0; r <= c; r++) {
				let i = t[r];
				i.startRow === e && (n = i.cell), i.cell.__colSpan > 1 && (r += i.cell.__colSpan - 1);
			}
			n === null ? Zw(f, d(r)) : n.insertAfter(d(r));
		} else a.setColSpan(a.__colSpan + 1);
	}
	u !== null && n && Xw(u);
	let p = r.getColWidths();
	if (p) {
		let e = [...p], t = c < 0 ? 0 : c, n = e[t];
		e.splice(t, 0, n), r.setColWidths(e);
	}
	return u;
}
function Jw() {
	let e = j();
	k(e) || $(e) || Q(188);
	let [t, n] = e.isBackward() ? [e.focus.getNode(), e.anchor.getNode()] : [e.anchor.getNode(), e.focus.getNode()], [r, , i] = rT(t), [a] = rT(n), [o, s, c] = tT(i, r, a), { startRow: l } = s, { startRow: u } = c, d = u + a.__rowSpan - 1;
	if (o.length === d - l + 1) return i.selectPrevious(), void i.remove();
	let f = o[0].length, p = o[d + 1], m = i.getChildAtIndex(d + 1);
	for (let e = d; e >= l; e--) {
		for (let t = f - 1; t >= 0; t--) {
			let { cell: n, startRow: r, startColumn: i } = o[e][t];
			if (i === t) {
				if (r < l || r + n.__rowSpan - 1 > d) {
					let e = Math.max(r, l), t = Math.min(n.__rowSpan + r - 1, d), i = e <= t ? t - e + 1 : 0;
					n.setRowSpan(n.__rowSpan - i);
				}
				if (r >= l && r + n.__rowSpan - 1 > d && e === d) {
					Iw(m) || Q(387);
					let r = null;
					for (let n = 0; n < t; n++) {
						let t = p[n], i = t.cell;
						t.startRow === e + 1 && (r = i), i.__colSpan > 1 && (n += i.__colSpan - 1);
					}
					r === null ? Zw(m, n) : r.insertAfter(n);
				}
			}
		}
		let t = i.getChildAtIndex(e);
		Iw(t) || Q(206, String(e)), t.remove();
	}
	if (p !== void 0) {
		let { cell: e } = p[0];
		Xw(e);
	} else {
		let { cell: e } = o[l - 1][0];
		Xw(e);
	}
}
function Yw() {
	let e = j();
	k(e) || $(e) || Q(188);
	let t = e.anchor.getNode(), n = e.focus.getNode(), [r, , i] = rT(t), [a] = rT(n), [o, s, c] = tT(i, r, a), { startColumn: l } = s, { startRow: u, startColumn: d } = c, f = Math.min(l, d), p = Math.max(l + r.__colSpan - 1, d + a.__colSpan - 1), m = p - f + 1;
	if (o[0].length === p - f + 1) return i.selectPrevious(), void i.remove();
	let h = o.length;
	for (let e = 0; e < h; e++) for (let t = f; t <= p; t++) {
		let { cell: n, startColumn: r } = o[e][t];
		if (r < f) {
			if (t === f) {
				let e = f - r;
				n.setColSpan(n.__colSpan - Math.min(m, n.__colSpan - e));
			}
		} else if (r + n.__colSpan - 1 > p) {
			if (t === p) {
				let e = p - r + 1;
				n.setColSpan(n.__colSpan - e);
			}
		} else n.remove();
	}
	let g = o[u], _ = l > d ? g[l + r.__colSpan] : g[d + a.__colSpan];
	if (_ !== void 0) {
		let { cell: e } = _;
		Xw(e);
	} else {
		let { cell: e } = d < l ? g[d - 1] : g[l - 1];
		Xw(e);
	}
	let v = i.getColWidths();
	if (v) {
		let e = [...v];
		e.splice(f, m), i.setColWidths(e);
	}
}
function Xw(e) {
	let t = e.getFirstDescendant();
	t == null ? e.selectStart() : t.getParentOrThrow().selectStart();
}
function Zw(e, t) {
	let n = e.getFirstChild();
	n === null ? e.append(t) : n.insertBefore(t);
}
function Qw(e) {
	if (e.length === 0) return null;
	let [t] = nT(Bw(e[0]), null, null), n = 1 / 0, r = -1 / 0, i = 1 / 0, a = -1 / 0, o = /* @__PURE__ */ new Set();
	for (let s of t) for (let t of s) {
		if (!t || !t.cell) continue;
		let s = t.cell.getKey();
		if (!o.has(s) && e.some((e) => e.is(t.cell))) {
			o.add(s);
			let e = t.startRow, c = t.startColumn, l = t.cell.__rowSpan || 1, u = t.cell.__colSpan || 1;
			n = Math.min(n, e), r = Math.max(r, e + l - 1), i = Math.min(i, c), a = Math.max(a, c + u - 1);
		}
	}
	if (n === 1 / 0 || i === 1 / 0) return null;
	let s = r - n + 1, c = a - i + 1, l = t[n][i];
	if (!l.cell) return null;
	let u = l.cell;
	u.setColSpan(c), u.setRowSpan(s);
	let d = /* @__PURE__ */ new Set([u.getKey()]);
	for (let e = n; e <= r; e++) for (let n = i; n <= a; n++) {
		let r = t[e][n];
		if (!r.cell) continue;
		let i = r.cell, a = i.getKey();
		d.has(a) || (d.add(a), $w(i) || u.append(...i.getChildren()), i.remove());
	}
	return u.getChildrenSize() === 0 && u.append(I()), u;
}
function $w(e) {
	if (e.getChildrenSize() !== 1) return !1;
	let t = e.getFirstChildOrThrow();
	return !(!Pc(t) || !t.isEmpty());
}
function eT(e) {
	let [t, n, r] = rT(e), i = t.__colSpan, a = t.__rowSpan;
	if (i === 1 && a === 1) return;
	let [o, s] = tT(r, t, t), { startColumn: c, startRow: l } = s, u = t.__headerState & X.COLUMN, d = Array.from({ length: i }, (e, t) => {
		let n = u;
		for (let e = 0; n !== 0 && e < o.length; e++) n &= o[e][t + c].cell.__headerState;
		return n;
	}), f = t.__headerState & X.ROW, p = Array.from({ length: a }, (e, t) => {
		let n = f;
		for (let e = 0; n !== 0 && e < o[0].length; e++) n &= o[t + l][e].cell.__headerState;
		return n;
	}), m = (e) => ou(t).setColSpan(1).setRowSpan(1).setHeaderStyles(e).setWidth(void 0).append(I());
	if (i > 1) {
		for (let e = 1; e < i; e++) t.insertAfter(m(d[e] | p[0]));
		t.setColSpan(1);
	}
	if (a > 1) {
		let e;
		for (let t = 1; t < a; t++) {
			let r = l + t, a = o[r];
			e = (e || n).getNextSibling(), Iw(e) || Q(125);
			let s = null;
			for (let e = 0; e < c; e++) {
				let t = a[e], n = t.cell;
				t.startRow === r && (s = n), n.__colSpan > 1 && (e += n.__colSpan - 1);
			}
			if (s === null) for (let n = i - 1; n >= 0; n--) Zw(e, m(d[n] | p[t]));
			else for (let e = i - 1; e >= 0; e--) s.insertAfter(m(d[e] | p[t]));
		}
		t.setRowSpan(1);
	}
}
function tT(e, t, n) {
	let [r, i, a] = nT(e, t, n);
	return i === null && Q(207), a === null && Q(208), [
		r,
		i,
		a
	];
}
function nT(e, t, n) {
	let r = [], i = null, a = null;
	function o(e) {
		let t = r[e];
		return t === void 0 && (r[e] = t = []), t;
	}
	let s = e.getChildren();
	for (let e = 0; e < s.length; e++) {
		let r = s[e];
		Iw(r) || Q(209);
		let c = o(e);
		for (let l = r.getFirstChild(), u = 0; l != null; l = l.getNextSibling()) {
			for (Z(l) || Q(147); c[u] !== void 0;) u++;
			let r = {
				cell: l,
				startColumn: u,
				startRow: e
			}, { __rowSpan: d, __colSpan: f } = l;
			for (let t = 0; t < d && !(e + t >= s.length); t++) {
				let n = o(e + t);
				for (let e = 0; e < f; e++) n[u + e] = r;
			}
			t !== null && i === null && t.is(l) && (i = r), n !== null && a === null && n.is(l) && (a = r);
		}
	}
	return [
		r,
		i,
		a
	];
}
function rT(e) {
	let t;
	if (e instanceof Ow) t = e;
	else if ("__type" in e) {
		let n = W(e, Z);
		Z(n) || Q(148), t = n;
	} else {
		let n = W(e.getNode(), Z);
		Z(n) || Q(148), t = n;
	}
	let n = t.getParent();
	Iw(n) || Q(149);
	let r = n.getParent();
	return dE(r) || Q(210), [
		t,
		n,
		r
	];
}
function iT(e, t, n) {
	let r, i = Math.min(t.startColumn, n.startColumn), a = Math.min(t.startRow, n.startRow), o = Math.max(t.startColumn + t.cell.__colSpan - 1, n.startColumn + n.cell.__colSpan - 1), s = Math.max(t.startRow + t.cell.__rowSpan - 1, n.startRow + n.cell.__rowSpan - 1);
	do {
		r = !1;
		for (let t = 0; t < e.length; t++) for (let n = 0; n < e[0].length; n++) {
			let c = e[t][n];
			if (!c) continue;
			let l = c.startColumn + c.cell.__colSpan - 1, u = c.startRow + c.cell.__rowSpan - 1, d = c.startColumn <= o && l >= i, f = c.startRow <= s && u >= a;
			if (d && f) {
				let e = Math.min(i, c.startColumn), t = Math.max(o, l), n = Math.min(a, c.startRow), d = Math.max(s, u);
				e === i && t === o && n === a && d === s || (i = e, o = t, a = n, s = d, r = !0);
			}
		}
	} while (r);
	return {
		maxColumn: o,
		maxRow: s,
		minColumn: i,
		minRow: a
	};
}
function aT(e) {
	let [t, , n] = rT(e), r = n.getChildren().filter(Iw), i = r.length, a = r[0].getChildren().length, o = Array(i);
	for (let e = 0; e < i; e++) o[e] = Array(a);
	for (let e = 0; e < i; e++) {
		let n = r[e].getChildren().filter(Z), i = 0;
		for (let r = 0; r < n.length; r++) {
			for (; o[e][i];) i++;
			let a = n[r], s = a.__rowSpan || 1, c = a.__colSpan || 1;
			for (let t = 0; t < s; t++) for (let n = 0; n < c; n++) o[e + t][i + n] = a;
			if (t === a) return {
				colSpan: c,
				columnIndex: i,
				rowIndex: e,
				rowSpan: s
			};
			i += c;
		}
	}
	return null;
}
function oT(e, t) {
	let n = t.getStartEndPoints(), r = $(t);
	if (n === null) return !1;
	let [i, a] = n, [o, s, c] = rT(i), l = W(a.getNode(), (e) => Z(e));
	if (!(Z(o) && Z(l) && Iw(s) && dE(c))) return !1;
	let [u, d, f] = tT(c, o, l), [p] = nT(e, null, null), m = u.length, h = m > 0 ? u[0].length : 0, g = d.startRow, _ = d.startColumn, v = p.length, y = v > 0 ? p[0].length : 0;
	if (r) {
		let e = iT(u, d, f), t = e.maxRow - e.minRow + 1, n = e.maxColumn - e.minColumn + 1;
		g = e.minRow, _ = e.minColumn, v = Math.min(v, t), y = Math.min(y, n);
	}
	let ee = !1, te = Math.min(m, g + v) - 1, b = Math.min(h, _ + y) - 1, x = /* @__PURE__ */ new Set();
	for (let e = g; e <= te; e++) for (let t = _; t <= b; t++) {
		let n = u[e][t];
		x.has(n.cell.getKey()) || n.cell.__rowSpan === 1 && n.cell.__colSpan === 1 || (eT(n.cell), x.add(n.cell.getKey()), ee = !0);
	}
	let [ne] = nT(c.getWritable(), null, null), re = v - m + g;
	for (let e = 0; e < re; e++) Gw(ne[m - 1][0].cell);
	let ie = y - h + _;
	for (let e = 0; e < ie; e++) qw(ne[0][h - 1].cell, !0, !1);
	[ne] = nT(c.getWritable(), null, null);
	for (let e = g; e < g + v; e++) for (let t = _; t < _ + y; t++) {
		let n = e - g, r = t - _, i = p[n][r];
		if (i.startRow !== n || i.startColumn !== r) continue;
		let a = i.cell;
		if (a.__rowSpan !== 1 || a.__colSpan !== 1) {
			let n = [], r = Math.min(e + a.__rowSpan, g + v) - 1, i = Math.min(t + a.__colSpan, _ + y) - 1;
			for (let a = e; a <= r; a++) for (let e = t; e <= i; e++) {
				let t = ne[a][e];
				n.push(t.cell);
			}
			Qw(n), ee = !0;
		}
		let { cell: o } = ne[e][t], s = a.getBackgroundColor();
		s != null && o.setBackgroundColor(s);
		let c = a.getVerticalAlign();
		c !== void 0 && o.setVerticalAlign(c);
		let l = o.getChildren();
		a.getChildren().forEach((e) => {
			O(e) && I().append(e), o.append(e);
		}), l.forEach((e) => e.remove());
	}
	if (r && ee) {
		let [e] = nT(c.getWritable(), null, null);
		e[d.startRow][d.startColumn].cell.selectEnd();
	}
	return !0;
}
function sT(e) {
	let [[t, n, r, i], [a, o, s, c]] = ["anchor", "focus"].map((t) => {
		let n = e[t].getNode(), r = W(n, Z);
		Z(r) || Q(238, t, n.getKey(), n.getType());
		let i = r.getParent();
		Iw(i) || Q(239, t);
		let a = i.getParent();
		return dE(a) || Q(240, t), [
			n,
			r,
			i,
			a
		];
	});
	return i.is(c) || Q(241), {
		anchorCell: n,
		anchorNode: t,
		anchorRow: r,
		anchorTable: i,
		focusCell: o,
		focusNode: a,
		focusRow: s,
		focusTable: c
	};
}
var cT = class e {
	tableKey;
	anchor;
	focus;
	_cachedNodes;
	dirty;
	constructor(e, t, n) {
		this.anchor = t, this.focus = n, t._selection = this, n._selection = this, this._cachedNodes = null, this.dirty = !1, this.tableKey = e;
	}
	getStartEndPoints() {
		return [this.anchor, this.focus];
	}
	isValid() {
		if (this.tableKey === "root" || this.anchor.key === "root" || this.anchor.type !== "element" || this.focus.key === "root" || this.focus.type !== "element") return !1;
		let e = L(this.tableKey), t = L(this.anchor.key), n = L(this.focus.key);
		return e !== null && t !== null && n !== null;
	}
	isBackward() {
		return this.focus.isBefore(this.anchor);
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(e) {
		this._cachedNodes = e;
	}
	is(e) {
		return $(e) && this.tableKey === e.tableKey && this.anchor.is(e.anchor) && this.focus.is(e.focus);
	}
	set(e, t, n) {
		this.dirty = this.dirty || e !== this.tableKey || t !== this.anchor.key || n !== this.focus.key, this.tableKey = e, this.anchor.key = t, this.focus.key = n, this._cachedNodes = null;
	}
	clone() {
		return new e(this.tableKey, bo(this.anchor.key, this.anchor.offset, this.anchor.type), bo(this.focus.key, this.focus.offset, this.focus.type));
	}
	isCollapsed() {
		return !1;
	}
	extract() {
		return this.getNodes();
	}
	insertRawText(e) {
		if (e === "") return;
		let t = (e.endsWith("\n") ? e.slice(0, -1) : e).split("\n").map((e) => e.split("	")), n = uE();
		for (let e of t) {
			let t = Fw();
			for (let n of e) {
				let e = jw(X.NO_STATUS), r = I();
				n && r.append(mo(n)), e.append(r), t.append(e);
			}
			n.append(t);
		}
		let { anchorCell: r } = sT(this);
		oT(n, r.select(0, r.getChildrenSize()));
	}
	insertText() {}
	hasFormat(e) {
		let t = 0;
		this.getNodes().filter(Z).forEach((e) => {
			let n = e.getFirstChild();
			Pc(n) && (t |= n.getTextFormat());
		});
		let n = w[e];
		return (t & n) !== 0;
	}
	insertNodes(e) {
		let t = this.focus.getNode();
		N(t) || Q(151), Kn(t.select(0, t.getChildrenSize())).insertNodes(e);
	}
	getShape() {
		let { anchorCell: e, focusCell: t } = sT(this), n = aT(e);
		n === null && Q(153);
		let r = aT(t);
		r === null && Q(155);
		let i = Math.min(n.columnIndex, r.columnIndex), a = Math.max(n.columnIndex + n.colSpan - 1, r.columnIndex + r.colSpan - 1), o = Math.min(n.rowIndex, r.rowIndex), s = Math.max(n.rowIndex + n.rowSpan - 1, r.rowIndex + r.rowSpan - 1);
		return {
			fromX: Math.min(i, a),
			fromY: Math.min(o, s),
			toX: Math.max(i, a),
			toY: Math.max(o, s)
		};
	}
	getNodes() {
		if (!this.isValid()) return [];
		let e = this._cachedNodes;
		if (e !== null) return e;
		let { anchorTable: t, anchorCell: n, focusCell: r } = sT(this), i = r.getParents()[1];
		if (i !== t) {
			if (t.isParentOf(r)) {
				let e = i.getParent();
				e ?? Q(159), this.set(this.tableKey, r.getKey(), e.getKey());
			} else {
				let e = t.getParent();
				e ?? Q(158), this.set(this.tableKey, e.getKey(), r.getKey());
			}
			return this.getNodes();
		}
		let [a, o, s] = tT(t, n, r), { minColumn: c, maxColumn: l, minRow: u, maxRow: d } = iT(a, o, s), f = /* @__PURE__ */ new Map([[t.getKey(), t]]), p = null;
		for (let e = u; e <= d; e++) for (let t = c; t <= l; t++) {
			let { cell: n } = a[e][t], r = n.getParent();
			Iw(r) || Q(160), r !== p && (f.set(r.getKey(), r), p = r), f.has(n.getKey()) || uT(n, (e) => {
				f.set(e.getKey(), e);
			});
		}
		let m = Array.from(f.values());
		return Ds() || (this._cachedNodes = m), m;
	}
	getTextContent() {
		let e = this.getNodes().filter((e) => Z(e)), t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.__parent, a = (e[n + 1] || {}).__parent;
			t += r.getTextContent() + (a === i ? "	" : "\n");
		}
		return t;
	}
};
function $(e) {
	return e instanceof cT;
}
function lT(e, t, n) {
	e.getKey(), t.getKey(), n.getKey();
	let r = j(), i = $(r) ? r.clone() : new cT("root", bo("root", 0, "element"), bo("root", 0, "element"));
	return i.set(e.getKey(), t.getKey(), n.getKey()), i;
}
function uT(e, t) {
	let n = [[e]];
	for (let e = n.at(-1); e !== void 0 && n.length > 0; e = n.at(-1)) {
		let r = e.pop();
		r === void 0 ? n.pop() : !1 !== t(r) && N(r) && n.push(r.getChildren());
	}
}
function dT(e, t = U()) {
	let n = L(e);
	dE(n) || Q(231, e);
	let r = yT(n, t.getElementByKey(e));
	return r === null && Q(232, e), {
		tableElement: r,
		tableNode: n
	};
}
var fT = class {
	observers;
	nextFocus;
	shouldCheckSelectionForTable;
	constructor() {
		this.observers = /* @__PURE__ */ new Map(), this.nextFocus = null, this.shouldCheckSelectionForTable = null;
	}
	setNextFocus(e) {
		this.nextFocus = e;
	}
	getAndClearNextFocus() {
		let { nextFocus: e } = this;
		return e !== null && (this.nextFocus = null), e;
	}
	setShouldCheckSelectionForTable(e) {
		this.shouldCheckSelectionForTable = e;
	}
	getAndClearShouldCheckSelectionForTable() {
		let { shouldCheckSelectionForTable: e } = this;
		return e ? (this.shouldCheckSelectionForTable = null, e) : null;
	}
	removeObserver(e) {
		let t = this.observers.get(e);
		return t !== void 0 && (t[0].removeListeners(), this.observers.delete(e), !0);
	}
	removeAllObservers() {
		for (let e of Array.from(this.observers.keys())) this.removeObserver(e);
	}
	$getTableNodesAndObservers() {
		let e = [];
		for (let [t, [n]] of Array.from(this.observers.entries())) {
			let r = L(t);
			dE(r) ? e.push([r, n]) : this.removeObserver(t);
		}
		return e;
	}
}, pT = class {
	focusX;
	focusY;
	listenersToRemove;
	table;
	isHighlightingCells;
	anchorX;
	anchorY;
	tableNodeKey;
	anchorCell;
	focusCell;
	anchorCellNodeKey;
	focusCellNodeKey;
	editor;
	tableSelection;
	hasHijackedSelectionStyles;
	isSelecting;
	isPointerDrag;
	pointerStartCell;
	pointerType;
	abortController;
	listenerOptions;
	constructor(e, t) {
		this.isHighlightingCells = !1, this.anchorX = -1, this.anchorY = -1, this.focusX = -1, this.focusY = -1, this.listenersToRemove = /* @__PURE__ */ new Set(), this.tableNodeKey = t, this.editor = e, this.table = {
			columns: 0,
			domRows: [],
			rows: 0
		}, this.tableSelection = null, this.anchorCellNodeKey = null, this.focusCellNodeKey = null, this.anchorCell = null, this.focusCell = null, this.hasHijackedSelectionStyles = !1, this.isSelecting = !1, this.isPointerDrag = !1, this.pointerStartCell = null, this.pointerType = null, this.abortController = new AbortController(), this.listenerOptions = { signal: this.abortController.signal }, this.trackTable();
	}
	getTable() {
		return this.table;
	}
	removeListeners() {
		this.abortController.abort("removeListeners"), Array.from(this.listenersToRemove).forEach((e) => e()), this.listenersToRemove.clear();
	}
	$lookup() {
		return dT(this.tableNodeKey, this.editor);
	}
	trackTable() {
		let e = new MutationObserver((e) => {
			this.editor.read("latest", () => {
				let t = !1;
				for (let n = 0; n < e.length; n++) {
					let r = e[n].target.nodeName;
					if (r === "TABLE" || r === "TBODY" || r === "THEAD" || r === "TR") {
						t = !0;
						break;
					}
				}
				if (!t) return;
				let { tableNode: n, tableElement: r } = this.$lookup();
				this.table = MT(n, r);
			});
		});
		this.listenersToRemove.add(() => e.disconnect()), this.editor.read("latest", () => {
			let { tableNode: t, tableElement: n } = this.$lookup();
			this.table = MT(t, n), e.observe(n, {
				attributes: !0,
				childList: !0,
				subtree: !0
			});
		});
	}
	$clearHighlight(e = !0) {
		let t = this.editor;
		this.isHighlightingCells = !1, this.anchorX = -1, this.anchorY = -1, this.focusX = -1, this.focusY = -1, this.tableSelection = null, this.anchorCellNodeKey = null, this.focusCellNodeKey = null, this.anchorCell = null, this.focusCell = null, this.hasHijackedSelectionStyles = !1, this.$enableHighlightStyle();
		let { tableNode: n, tableElement: r } = this.$lookup();
		NT(t, MT(n, r), null), e && j() !== null && (R(null), t.dispatchCommand(Gr));
	}
	$enableHighlightStyle() {
		let e = this.editor, { tableElement: t } = this.$lookup();
		wf(t, e._config.theme.tableSelection), t.classList.remove("disable-selection"), this.hasHijackedSelectionStyles = !1;
	}
	$disableHighlightStyle() {
		let { tableElement: e } = this.$lookup();
		Cf(e, this.editor._config.theme.tableSelection), this.hasHijackedSelectionStyles = !0;
	}
	$updateTableTableSelection(e) {
		if (e !== null) {
			e.tableKey !== this.tableNodeKey && Q(233, e.tableKey, this.tableNodeKey);
			let t = this.editor;
			this.tableSelection = e, this.isHighlightingCells = !0, this.$disableHighlightStyle(), this.updateDOMSelection(), NT(t, this.table, this.tableSelection);
		} else this.$clearHighlight();
	}
	updateDOMSelection() {
		if (this.anchorCell !== null && this.focusCell !== null) {
			let e = fu(this.editor._window);
			e && e.rangeCount > 0 && e.removeAllRanges();
		}
	}
	$setFocusCellForSelection(e, t = !1) {
		let n = this.editor, { tableNode: r } = this.$lookup(), i = e.x, a = e.y;
		if (this.focusCell = e, this.isHighlightingCells || (t || this.anchorX !== i || this.anchorY !== a || this.tableSelection != null && this.anchorCellNodeKey != null) && (this.isHighlightingCells = !0, this.$disableHighlightStyle()), this.focusX !== -1 && this.focusY !== -1 && i === this.focusX && a === this.focusY) return !1;
		if (this.focusX = i, this.focusY = a, this.isHighlightingCells) {
			let o = $T(r, e.elem);
			if (this.tableSelection != null && this.anchorCellNodeKey != null) {
				let e = o;
				if (e === null && t && (e = r.getCellNodeFromCords(i, a, this.table)), e !== null) {
					let t = this.$getAnchorTableCellOrThrow();
					return this.focusCellNodeKey = e.getKey(), this.tableSelection = lT(r, t, e), R(this.tableSelection), n.dispatchCommand(Gr), NT(n, this.table, this.tableSelection), !0;
				}
			}
		}
		return !1;
	}
	$getAnchorTableCell() {
		let e = this.anchorCellNodeKey ? L(this.anchorCellNodeKey) : null;
		return Z(e) ? e : null;
	}
	$getAnchorTableCellOrThrow() {
		let e = this.$getAnchorTableCell();
		return e === null && Q(234), e;
	}
	$getFocusTableCell() {
		let e = this.focusCellNodeKey ? L(this.focusCellNodeKey) : null;
		return Z(e) ? e : null;
	}
	$getFocusTableCellOrThrow() {
		let e = this.$getFocusTableCell();
		return e === null && Q(235), e;
	}
	$setAnchorCellForSelection(e) {
		this.isHighlightingCells = !1, this.anchorCell = e, this.anchorX = e.x, this.anchorY = e.y, this.focusX = -1, this.focusY = -1, this.focusCell = null, this.focusCellNodeKey = null;
		let { tableNode: t } = this.$lookup(), n = $T(t, e.elem);
		if (n !== null) {
			let e = n.getKey();
			this.tableSelection == null ? this.tableSelection = lT(t, n, n) : (this.tableSelection = this.tableSelection.clone(), this.tableSelection.set(t.getKey(), e, e)), this.anchorCellNodeKey = e;
		}
	}
	$formatCells(e) {
		let t = j();
		$(t) || Q(236);
		let n = Xo(), r = n.anchor, i = n.focus, a = t.getNodes().filter(Z);
		a.length > 0 || Q(237);
		let o = a[0].getFirstChild(), s = Pc(o) ? o.getFormatFlags(e, null) : null;
		a.forEach((t) => {
			r.set(t.getKey(), 0, "element"), i.set(t.getKey(), t.getChildrenSize(), "element"), n.formatText(e, s);
		}), R(t), this.editor.dispatchCommand(Gr);
	}
	$clearText() {
		let { editor: e } = this, t = L(this.tableNodeKey);
		if (!dE(t)) throw Error("Expected TableNode.");
		let n = j();
		$(n) || Q(253);
		let r = n.getNodes().filter(Z), i = t.getFirstChild(), a = t.getLastChild();
		if (r.length > 0 && i !== null && a !== null && Iw(i) && Iw(a) && r[0] === i.getFirstChild() && r[r.length - 1] === a.getLastChild()) {
			t.selectPrevious();
			let n = t.getParent();
			t.remove(), ec(n) && n.isEmpty() && e.dispatchCommand(ei);
		} else r.forEach((e) => {
			if (N(e)) {
				let t = e.getFirstChild(), n = Pc(t) ? ou(t) : I(), r = mo();
				n.append(r), e.append(n), e.getChildren().forEach((e) => {
					e !== n && e.remove();
				});
			}
		}), NT(e, this.table, null), R(null), e.dispatchCommand(Gr);
	}
}, mT = "__lexicalTableSelection";
function hT(e) {
	let t = lu(e);
	return dE(t) || Q(386, e), t;
}
var gT = 40;
function _T(e, t, n) {
	let r = (e) => Math.max(1, Math.ceil(Math.min(gT, e) / gT * 18));
	return e <= t + gT ? -r(t + gT - e) : e >= n - gT ? r(e - (n - gT)) : 0;
}
function vT(e) {
	return H(e) && e.nodeName === "TABLE";
}
function yT(e, t) {
	if (!t) return t;
	let n = vT(t) ? t : t.querySelector("table");
	return vT(n) || Q(341, e.constructor.name, e.getType(), e.getKey(), t.nodeName), n;
}
function bT(e) {
	return e._window;
}
function xT(e, t) {
	for (let n = t, r = null; n !== null; n = n.getParent()) {
		if (e.is(n)) return r;
		Z(n) && (r = n);
	}
	return null;
}
var ST = [
	[gi, "down"],
	[hi, "up"],
	[pi, "backward"],
	[di, "forward"]
], CT = [
	ii,
	ai,
	Qr
], wT = [yi, xi];
function TT(e, t) {
	return e.registerRootListener((n) => {
		if (n === null) return;
		let r = e._window;
		if (r !== null) return Ji(r, "pointerdown", (r) => {
			let i = Ou(r);
			if (r.button !== 0 || !Nu(i) || !n.contains(i)) return;
			let a = function(e) {
				let t = AT(e);
				if (t === null) return null;
				let n = t.elem;
				for (; n != null;) {
					if (n.nodeName === "TABLE" && mT in n && n[mT]) return {
						cellElement: t,
						tableElement: n,
						tableObserver: n[mT]
					};
					n = n.parentNode;
				}
				return null;
			}(i);
			e.update(() => {
				if ($(j())) {
					for (let [e] of t.observers.values()) e.$clearHighlight(!1);
					R(null), e.dispatchCommand(Gr);
				}
				if (!a) return;
				let { tableObserver: n, tableElement: i, cellElement: o } = a;
				(function(e, t, n, r, i, a) {
					let o = e._window;
					if (!o) return;
					let s = (n) => {
						if (i.isSelecting) return;
						i.isSelecting = !0, i.isPointerDrag = !1, i.pointerStartCell = n;
						let s = t.pointerType === "touch", c = t.pointerId, l = t.clientX, u = t.clientY, d = !s;
						s || i.anchorCell !== null || e.update(() => {
							i.$setAnchorCellForSelection(n);
						});
						let f = t.clientX, p = t.clientY, m = null, h = null, g = (e) => e.pointerId === c, _ = (e, t) => !(Math.abs(e - l) <= 10 && Math.abs(t - u) <= 10), v = () => {
							i.isSelecting = !1, i.isPointerDrag = !1, i.pointerStartCell = null, m !== null && (o.cancelAnimationFrame(m), m = null), h !== null && (h(), h = null);
						}, y = (e, t) => {
							let n = r.getRootNode();
							if (!sl(n) && !mu(n)) return null;
							for (let i of n.elementsFromPoint(e, t)) {
								let e = jT(r, i);
								if (e) return e;
							}
							return null;
						}, ee = (t, r) => {
							if (d || i.isPointerDrag && t.elem !== n.elem) {
								if (i.anchorCell === null || !d) {
									let r = d ? t : n;
									e.update(() => {
										i.$setAnchorCellForSelection(r);
									});
								}
								d = !0, i.focusCell !== null && t.elem === i.focusCell.elem || (a.setNextFocus({
									focusCell: t,
									override: r,
									tableKey: i.tableNodeKey
								}), e.dispatchCommand(Gr));
							}
						}, te = (e) => {
							for (let t = r.parentElement; t; t = t.parentElement) if (e === "x" ? t.scrollWidth > t.clientWidth : t.scrollHeight > t.clientHeight) {
								let n = o.getComputedStyle(t), r = e === "x" ? n.overflowX : n.overflowY;
								if (r === "auto" || r === "scroll") return t;
							}
							return null;
						}, b = (e, t, n) => {
							let r, i;
							if (e === null) r = 0, i = n === "x" ? o.innerWidth : o.innerHeight;
							else {
								let t = e.getBoundingClientRect();
								r = n === "x" ? t.left : t.top, i = n === "x" ? t.right : t.bottom;
							}
							let a = _T(t, r, i);
							if (a === 0) return !1;
							if (e === null) {
								let e = n === "x" ? o.scrollX : o.scrollY;
								return o.scrollBy(n === "x" ? a : 0, n === "x" ? 0 : a), (n === "x" ? o.scrollX : o.scrollY) !== e;
							}
							if (n === "x") {
								let t = e.scrollLeft;
								return e.scrollLeft += a, e.scrollLeft !== t;
							}
							let s = e.scrollTop;
							return e.scrollTop += a, e.scrollTop !== s;
						}, x = (e, t) => {
							let n = f, r = p;
							if (e === null) n = Math.min(Math.max(n, 1), o.innerWidth - 1);
							else {
								let t = e.getBoundingClientRect();
								n = Math.min(Math.max(n, t.left + 1), t.right - 1);
							}
							if (t === null) r = Math.min(Math.max(r, 1), o.innerHeight - 1);
							else {
								let e = t.getBoundingClientRect();
								r = Math.min(Math.max(r, e.top + 1), e.bottom - 1);
							}
							return [n, r];
						}, ne = () => {
							let e = te("x");
							if (e !== null) {
								let t = e.getBoundingClientRect();
								if (_T(f, t.left, t.right) !== 0) return !0;
							}
							let t = te("y"), n = t === null ? 0 : t.getBoundingClientRect().top, r = t === null ? o.innerHeight : t.getBoundingClientRect().bottom;
							return _T(p, n, r) !== 0;
						}, re = () => {
							if (m = null, !i.isSelecting) return;
							let e = te("x"), t = te("y"), n = e !== null && b(e, f, "x"), r = b(t, p, "y");
							if (n || r) {
								let [n, r] = x(e, t), i = y(n, r);
								i && ee(i, !1), m = o.requestAnimationFrame(re);
							}
						}, ie = () => {
							m !== null || s && !i.isPointerDrag || !ne() || (m = o.requestAnimationFrame(re));
						}, ae = (e) => {
							g(e) && v();
						};
						h = Ef(o, {
							lostpointercapture: ae,
							pointercancel: ae,
							pointermove: (e) => {
								if (!g(e)) return;
								if (!((e) => !(1 & ~e.buttons))(e) && i.isSelecting) return void v();
								let t = Ou(e);
								if (!Nu(t)) return;
								f = e.clientX, p = e.clientY, !i.isPointerDrag && _(f, p) && (i.isPointerDrag = !0);
								let n = null, a = !(xt || r.contains(t));
								n = a ? jT(r, t) : y(e.clientX, e.clientY), n && ee(n, a), ie();
							},
							pointerup: (e) => {
								g(e) && v();
							}
						}, i.listenerOptions);
					};
					i.pointerType = t.pointerType;
					let c = hT(i.tableNodeKey), l = es(), u = k(l) || $(l) ? GT(l.anchor.getNode()) : null, d = u !== null && u.isParentOf(c);
					if (xt && t.shiftKey && (k(l) || $(l)) && (VT(l, c) || d)) {
						let e = l.anchor.getNode(), r = xT(c, l.anchor.getNode());
						if (r) {
							let e = QT(i, r);
							e.elem === n.elem ? t.pointerType !== "touch" && i.$setAnchorCellForSelection(n) : (i.$setAnchorCellForSelection(e), i.$setFocusCellForSelection(n), YT(t));
						} else (c.isBefore(e) ? c.selectStart() : c.selectEnd()).anchor.set(l.anchor.key, l.anchor.offset, l.anchor.type), YT(t);
					} else t.pointerType !== "touch" && i.$setAnchorCellForSelection(n);
					s(n);
				})(e, r, o, i, n, t);
			});
		});
	});
}
function ET(e, t, n, r, i) {
	let a = n.getRootElement(), o = bT(n);
	a !== null && o !== null || Q(246);
	let s = new pT(n, e.getKey()), c = yT(e, t);
	(function(e, t) {
		kT(e) !== null && Q(205), e[mT] = t;
	})(c, s), s.listenersToRemove.add(() => function(e, t) {
		kT(e) === t && delete e[mT];
	}(c, s)), s.listenersToRemove.add(Ji(c, "mousedown", (e) => {
		let t = Ou(e);
		e.detail >= 3 && Nu(t) && AT(t) !== null && e.preventDefault();
	}, s.listenerOptions));
	for (let [t, r] of ST) s.listenersToRemove.add(n.registerCommand(t, (t) => JT(n, t, r, e, s, i), 3));
	s.listenersToRemove.add(n.registerCommand(bi, (t) => {
		let n = j();
		if ($(n)) {
			let r = xT(e, n.focus.getNode());
			if (r !== null) return YT(t), r.selectEnd(), !0;
		}
		return !1;
	}, 3));
	let l = () => {
		let t = j();
		return !!VT(t, e) && !!$(t) && (s.$clearText(), !0);
	};
	for (let e of CT) s.listenersToRemove.add(n.registerCommand(e, l, 3));
	let u = (t) => {
		let n = j();
		if (!$(n) && !k(n)) return !1;
		let r = e.isParentOf(n.anchor.getNode());
		if (r !== e.isParentOf(n.focus.getNode())) {
			let t = r ? "anchor" : "focus", i = r ? "focus" : "anchor", { key: a, offset: o, type: s } = n[i];
			return e[n[t].isBefore(n[i]) ? "selectPrevious" : "selectNext"]()[i].set(a, o, s), !1;
		}
		return !!VT(n, e) && !!$(n) && (t && (t.preventDefault(), t.stopPropagation()), s.$clearText(), !0);
	};
	for (let e of wT) s.listenersToRemove.add(n.registerCommand(e, u, 3));
	s.listenersToRemove.add(n.registerCommand(Mi, (e) => {
		let t = j();
		if (t) {
			if (!$(t) && !k(t)) return !1;
			Hv(n, bm(e, ClipboardEvent) ? e : null, Gv(t));
			let r = u(e);
			return k(t) ? (t.removeText(), !0) : r;
		}
		return !1;
	}, 3));
	let d = a.ownerDocument;
	return s.listenersToRemove.add(Ji(d, "paste", (t) => {
		t.defaultPrevented || n.read("latest", () => {
			let t = j();
			return a.contains(d.activeElement) && $(t) && VT(t, e);
		}) && (t.preventDefault(), n.dispatchCommand(ni, t));
	})), s.listenersToRemove.add(Ji(d, "copy", (t) => {
		if (t.defaultPrevented) return;
		let r = Ou(t);
		r === a || Nu(r) && a.contains(r) || n.read("latest", () => {
			let t = j();
			return a.contains(Eu(a)) && $(t) && VT(t, e);
		}) && (t.preventDefault(), n.dispatchCommand(ji, t));
	})), s.listenersToRemove.add(n.registerCommand(oi, (t) => {
		let n = j();
		return !!VT(n, e) && !!$(n) && (s.$formatCells(t), !0);
	}, 3)), s.listenersToRemove.add(n.registerCommand(Di, (t) => {
		let n = j();
		if (!$(n) || !VT(n, e)) return !1;
		let r = n.anchor.getNode(), i = n.focus.getNode();
		if (!Z(r) || !Z(i)) return !1;
		let [a, o, s] = tT(e, r, i), { minColumn: c, maxColumn: l, minRow: u, maxRow: d } = iT(a, o, s);
		if (u === 0 && c === 0 && d === a.length - 1 && l === a[0].length - 1) return e.setFormat(t), !0;
		let f = /* @__PURE__ */ new Set();
		for (let e = u; e <= d; e++) for (let n = c; n <= l; n++) {
			let r = a[e][n].cell;
			if (f.has(r)) continue;
			f.add(r), r.setFormat(t);
			let i = r.getChildren();
			for (let e = 0; e < i.length; e++) {
				let n = i[e];
				N(n) && !n.isInline() && n.setFormat(t);
			}
		}
		return !0;
	}, 3)), s.listenersToRemove.add(n.registerCommand(ti, (t) => {
		let r = j();
		if (!VT(r, e)) return !1;
		if ($(r)) return s.$clearHighlight(), !1;
		if (k(r)) {
			if (!Z(W(r.anchor.getNode(), (e) => Z(e)))) return !1;
			if (typeof t == "string") {
				let i = ZT(n, r, e);
				if (i) return XT(i, e, [mo(t)]), !0;
			}
		}
		return !1;
	}, 3)), r && s.listenersToRemove.add(n.registerCommand(Si, (t) => {
		let n = j();
		if (!k(n) || !n.isCollapsed() || !VT(n, e)) return !1;
		let r = GT(n.anchor.getNode());
		return !(r === null || !e.is(KT(r))) && (YT(t), function(e, t) {
			let n = t === "next" ? "getNextSibling" : "getPreviousSibling", r = t === "next" ? "getFirstChild" : "getLastChild", i = e[n]();
			if (N(i)) return i.selectEnd();
			let a = W(e, Iw);
			a === null && Q(247);
			for (let e = a[n](); Iw(e); e = e[n]()) {
				let t = e[r]();
				if (N(t)) return t.selectEnd();
			}
			let o = W(a, dE);
			o === null && Q(248), t === "next" ? o.selectNext() : o.selectPrevious();
		}(r, t.shiftKey ? "previous" : "next"), !0);
	}, 3)), s.listenersToRemove.add(n.registerCommand(Ri, (t) => e.isSelected(), 3)), s.listenersToRemove.add(n.registerCommand(ei, () => {
		let t = j();
		if (!k(t) || !t.isCollapsed() || !VT(t, e)) return !1;
		let r = ZT(n, t, e);
		return !!r && (XT(r, e), !0);
	}, 3)), s;
}
function DT(e, t) {
	let n = j(), r = es(), i = e.getAndClearNextFocus();
	if (i !== null) {
		let { tableKey: t, focusCell: r } = i, a = e.observers.get(t);
		a || Q(335, t);
		let [o] = a;
		if ($(n) && n.tableKey === o.tableNodeKey) return (r.x !== o.focusX || r.y !== o.focusY) && (o.$setFocusCellForSelection(r), !0);
		if (o.anchorCell !== null && o.anchorCellNodeKey !== null && r.elem !== o.anchorCell.elem && o.tableSelection !== null) return o.$setFocusCellForSelection(r, !0), !0;
	}
	let a = e.getAndClearShouldCheckSelectionForTable();
	if (a && k(r) && k(n) && n.isCollapsed()) {
		let e = L(a);
		if (dE(e)) {
			let t = n.anchor.getNode(), r = e.getFirstChild(), i = GT(t);
			if (i !== null && Iw(r)) {
				let t = r.getFirstChild();
				if (Z(t) && e.is(W(i, (n) => n.is(e) || n.is(t)))) return t.selectStart(), !0;
			}
		}
	}
	$(n) && function(e, t) {
		let n = bT(e), r = es();
		if (!t.is(r)) return;
		let i = hT(t.tableKey), a = fu(n), o = a && xu(a, e.getRootElement());
		if (a && o && o.anchorNode && o.focusNode) {
			let n = bl(o.focusNode), r = n && !i.isParentOf(n), s = bl(o.anchorNode), c = s && i.isParentOf(s);
			if (r && c && a.rangeCount > 0) {
				let n = Qo(a, e);
				n && (n.anchor.set(i.getKey(), t.isBackward() ? i.getChildrenSize() : 0, "element"), a.removeAllRanges(), R(n));
			}
		}
	}(t, n), k(n) && function(e, t) {
		let n = es(), { anchor: r, focus: i } = e, a = r.getNode(), o = i.getNode(), s = GT(a), c = GT(o), l = s ? KT(s) : null, u = c ? KT(c) : null, d = e.isBackward(), f = s && c && l && u && l.is(u), p = u && (!l || l.isParentOf(u)), m = l && (!u || u.isParentOf(l));
		if (p) {
			let t = e.clone(), [n] = tT(u, c, c), r = n[0][0].cell, i = n[n.length - 1].at(-1).cell;
			t.focus.set(d ? r.getKey() : i.getKey(), d ? 0 : i.getChildrenSize(), "element"), R(t);
		} else if (m) {
			let t = e.clone(), [n] = tT(l, s, s), r = n[0][0].cell, i = n[n.length - 1].at(-1).cell;
			t.anchor.set(d ? i.getKey() : r.getKey(), d ? i.getChildrenSize() : 0, "element"), R(t);
		} else if (f) {
			let r = t.observers.get(l.getKey());
			r || Q(335, l.getKey());
			let [i] = r;
			if (s.is(c) || (i.$setAnchorCellForSelection(QT(i, s)), i.$setFocusCellForSelection(QT(i, c), !0)), i.pointerType === "touch" && i.isSelecting && i.isPointerDrag && e.isCollapsed() && k(n) && n.isCollapsed()) {
				let e = GT(n.anchor.getNode()), { pointerStartCell: t } = i;
				t !== null && QT(i, c).elem !== t.elem && e && !e.is(c) && (i.$setAnchorCellForSelection(QT(i, e)), i.$setFocusCellForSelection(QT(i, c), !0), i.pointerType = null);
			}
		}
	}(n, e);
	for (let [n, r] of e.$getTableNodesAndObservers()) OT(t, n, r);
	return !1;
}
function OT(e, t, n) {
	let r = j(), i = es();
	r && !r.is(i) && ($(r) || $(i)) && n.tableSelection && !n.tableSelection.is(i) && ($(r) && r.tableKey === n.tableNodeKey ? n.$updateTableTableSelection(r) : !$(r) && $(i) && i.tableKey === n.tableNodeKey && n.$updateTableTableSelection(null)), n.hasHijackedSelectionStyles && !t.isSelected() ? function(e, t) {
		t.$enableHighlightStyle(), PT(t.table, (t) => {
			let n = t.elem;
			t.highlighted = !1, WT(e, t), n.getAttribute("style") || n.removeAttribute("style");
		});
	}(e, n) : !n.hasHijackedSelectionStyles && t.isSelected() && function(e, t) {
		t.$disableHighlightStyle(), PT(t.table, (t) => {
			t.highlighted = !0, UT(e, t);
		});
	}(e, n);
}
function kT(e) {
	return e[mT] || null;
}
function AT(e) {
	let t = e;
	for (; t != null;) {
		let e = t.nodeName;
		if (e === "TD" || e === "TH") {
			let e = t._cell;
			return e === void 0 ? null : e;
		}
		t = t.parentNode;
	}
	return null;
}
function jT(e, t) {
	if (!e.contains(t)) return null;
	let n = null;
	for (let r = t; r != null; r = r.parentNode) {
		if (r === e) return n;
		let t = r.nodeName;
		t !== "TD" && t !== "TH" || (n = r._cell || null);
	}
	return null;
}
function MT(e, t) {
	let n = [], r = {
		columns: 0,
		domRows: n,
		rows: 0
	}, i = yT(e, t).querySelector("tr"), a = 0, o = 0;
	for (n.length = 0; i != null;) {
		let e = i.nodeName;
		if (e === "TD" || e === "TH") {
			let e = {
				elem: i,
				hasBackgroundColor: i.style.backgroundColor !== "",
				highlighted: !1,
				x: a,
				y: o
			};
			i._cell = e;
			let t = n[o];
			t === void 0 && (t = n[o] = []), t[a] = e;
		} else {
			let e = i.firstChild;
			if (e != null) {
				i = e;
				continue;
			}
		}
		let t = i.nextSibling;
		if (t != null) {
			a++, i = t;
			continue;
		}
		let r = i.parentNode;
		if (r != null) {
			let e = r.nextSibling;
			if (e == null) break;
			o++, a = 0, i = e;
		}
	}
	return r.columns = a + 1, r.rows = o + 1, r;
}
function NT(e, t, n) {
	let r = new Set(n ? n.getNodes() : []);
	PT(t, (t, n) => {
		let i = t.elem;
		r.has(n) ? (t.highlighted = !0, UT(e, t)) : (t.highlighted = !1, WT(e, t), i.getAttribute("style") || i.removeAttribute("style"));
	});
}
function PT(e, t) {
	let { domRows: n } = e;
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		if (r) for (let n = 0; n < r.length; n++) {
			let i = r[n];
			if (!i) continue;
			let a = bl(i.elem);
			a !== null && t(i, a, {
				x: n,
				y: e
			});
		}
	}
}
var FT = (e, t, n, r, i) => {
	let a = i === "forward";
	switch (i) {
		case "backward":
		case "forward": return n === (a ? e.table.columns - 1 : 0) ? r === (a ? e.table.rows - 1 : 0) ? a ? t.selectNext() : t.selectPrevious() : HT(t.getCellNodeFromCordsOrThrow(a ? 0 : e.table.columns - 1, r + (a ? 1 : -1), e.table), a) : HT(t.getCellNodeFromCordsOrThrow(n + (a ? 1 : -1), r, e.table), a), !0;
		case "up": return r === 0 ? t.selectPrevious() : HT(t.getCellNodeFromCordsOrThrow(n, r - 1, e.table), !1), !0;
		case "down": return r === e.table.rows - 1 ? t.selectNext() : HT(t.getCellNodeFromCordsOrThrow(n, r + 1, e.table), !0), !0;
		default: return !1;
	}
};
function IT(e, t) {
	let n, r;
	if (t.startColumn === e.minColumn) n = "minColumn";
	else {
		if (t.startColumn + t.cell.__colSpan - 1 !== e.maxColumn) return null;
		n = "maxColumn";
	}
	if (t.startRow === e.minRow) r = "minRow";
	else {
		if (t.startRow + t.cell.__rowSpan - 1 !== e.maxRow) return null;
		r = "maxRow";
	}
	return [n, r];
}
function LT(e, t, n) {
	let r = IT(e, t);
	if (r) return r;
	let i = IT(e, n);
	return i ? RT(i) : ["minColumn", "minRow"];
}
function RT([e, t]) {
	return [e === "minColumn" ? "maxColumn" : "minColumn", t === "minRow" ? "maxRow" : "minRow"];
}
function zT(e, t, [n, r]) {
	let i = t[r], a = e[i];
	a === void 0 && Q(250, r, String(i));
	let o = t[n], s = a[o];
	return s === void 0 && Q(250, n, String(o)), s;
}
function BT(e, t, n, r, i) {
	let a = iT(t, n, r), { topSpan: o, leftSpan: s, bottomSpan: c, rightSpan: l } = function(e, t) {
		let { minColumn: n, maxColumn: r, minRow: i, maxRow: a } = t, o = 1, s = 1, c = 1, l = 1, u = e[i], d = e[a];
		for (let e = n; e <= r; e++) o = Math.max(o, u[e].cell.__rowSpan), l = Math.max(l, d[e].cell.__rowSpan);
		for (let t = i; t <= a; t++) s = Math.max(s, e[t][n].cell.__colSpan), c = Math.max(c, e[t][r].cell.__colSpan);
		return {
			bottomSpan: l,
			leftSpan: s,
			rightSpan: c,
			topSpan: o
		};
	}(t, a), [u, d] = RT(LT(a, n, r)), f = a[u], p = a[d];
	i === "forward" ? f += u === "maxColumn" ? 1 : s : i === "backward" ? f -= u === "minColumn" ? 1 : l : i === "down" ? p += d === "maxRow" ? 1 : o : i === "up" && (p -= d === "minRow" ? 1 : c);
	let m = t[p];
	if (m === void 0) return !1;
	let h = m[f];
	if (h === void 0) return !1;
	let [g, _] = function(e, t, n) {
		let r = iT(e, t, n), i = LT(r, t, n);
		return [zT(e, r, i), zT(e, r, RT(i))];
	}(t, n, h), v = QT(e, g.cell), y = QT(e, _.cell);
	return e.$setAnchorCellForSelection(v), e.$setFocusCellForSelection(y, !0), !0;
}
function VT(e, t) {
	if (k(e) || $(e)) {
		let n = t.isParentOf(e.anchor.getNode()), r = t.isParentOf(e.focus.getNode());
		return n && r;
	}
	return !1;
}
function HT(e, t) {
	t ? e.selectStart() : e.selectEnd();
}
function UT(e, t) {
	let n = t.elem, r = e._config.theme;
	Z(bl(n)) || Q(131), Cf(n, r.tableCellSelected);
}
function WT(e, t) {
	let n = t.elem;
	Z(bl(n)) || Q(131);
	let r = e._config.theme;
	wf(n, r.tableCellSelected);
}
function GT(e) {
	let t = W(e, Z);
	return Z(t) ? t : null;
}
function KT(e) {
	let t = W(e, dE);
	return dE(t) ? t : null;
}
function qT(e, t, n, r, i, a, o) {
	let s = pc(n.focus, i ? "previous" : "next");
	if (Cc(s)) return !1;
	let c = s;
	for (let e of cf(s).iterNodeCarets("shadowRoot")) {
		if (!Kd(e) || !N(e.origin)) return !1;
		c = e;
	}
	let l = c.getParentAtCaret();
	if (!Z(l)) return !1;
	let u = l, d = function(e) {
		for (let t of cf(e).iterNodeCarets("root")) {
			let { origin: n } = t;
			if (Z(n)) {
				if (qd(t)) return ef(n, e.direction);
			} else if (!Iw(n)) break;
		}
		return null;
	}(G(u, c.direction)), f = W(u, dE);
	if (!f || !f.is(a)) return !1;
	let p = e.getElementByKey(u.getKey()), m = AT(p);
	if (!p || !m) return !1;
	if (o.table = cE(e, f), d) {
		if (r === "extend") {
			let t = AT(e.getElementByKey(d.origin.getKey()));
			if (!t) return !1;
			o.$setAnchorCellForSelection(m), o.$setFocusCellForSelection(t, !0);
		} else {
			let e = Sc(d);
			mc(n.anchor, e), mc(n.focus, e);
		}
	} else if (r === "extend") o.$setAnchorCellForSelection(m), o.$setFocusCellForSelection(m, !0);
	else {
		let e = function(e) {
			let t = nf(e);
			return qd(t) ? Sc(t) : e;
		}(G(f, s.direction));
		mc(n.anchor, e), mc(n.focus, e);
	}
	return YT(t), !0;
}
function JT(e, t, n, r, i, a) {
	if ((n === "up" || n === "down") && function(e) {
		let t = e.getRootElement();
		return t ? t.hasAttribute("aria-controls") && t.getAttribute("aria-controls") === "typeahead-menu" : !1;
	}(e)) return !1;
	let o = j();
	if (!VT(o, r)) {
		if (k(o)) {
			if (n === "backward") {
				if (o.focus.offset > 0) return !1;
				let e = function(e) {
					for (let t = e, n = e; n !== null; t = n, n = n.getParent()) if (N(n)) {
						if (n !== t && n.getFirstChild() !== t) return null;
						if (!n.isInline()) return n;
					}
					return null;
				}(o.focus.getNode());
				if (!e) return !1;
				let n = e.getPreviousSibling();
				return !!dE(n) && (YT(t), t.shiftKey ? o.focus.set(n.getParentOrThrow().getKey(), n.getIndexWithinParent(), "element") : n.selectEnd(), !0);
			}
			if (t.shiftKey && (n === "up" || n === "down")) {
				let e = o.focus.getNode();
				if (!o.isCollapsed() && (n === "up" && !o.isBackward() || n === "down" && o.isBackward())) {
					let i = W(e, (e) => dE(e));
					if (Z(i) && (i = W(i, dE)), i !== r || !i) return !1;
					let a = n === "down" ? i.getNextSibling() : i.getPreviousSibling();
					if (!a) return !1;
					let s = 0;
					n === "up" && N(a) && (s = a.getChildrenSize());
					let c = a;
					n === "up" && N(a) && (c = a.getLastChild() || a, s = O(c) ? c.getTextContentSize() : 0);
					let l = o.clone();
					return l.focus.set(c.getKey(), s, O(c) ? "text" : "element"), R(l), YT(t), !0;
				}
				if (B(e)) {
					let e = n === "up" ? o.getNodes()[o.getNodes().length - 1] : o.getNodes()[0];
					if (e && xT(r, e) !== null) {
						let e = r.getFirstDescendant(), t = r.getLastDescendant();
						if (!e || !t) return !1;
						let [n] = rT(e), [a] = rT(t), o = r.getCordsFromCellNode(n, i.table), s = r.getCordsFromCellNode(a, i.table), c = r.getDOMCellFromCordsOrThrow(o.x, o.y, i.table), l = r.getDOMCellFromCordsOrThrow(s.x, s.y, i.table);
						return i.$setAnchorCellForSelection(c), i.$setFocusCellForSelection(l, !0), !0;
					}
					return !1;
				}
				{
					let r = W(e, (e) => N(e) && !e.isInline());
					if (Z(r) && (r = W(r, dE)), !r) return !1;
					let a = n === "down" ? r.getNextSibling() : r.getPreviousSibling();
					if (dE(a) && i.tableNodeKey === a.getKey()) {
						let e = a.getFirstDescendant(), r = a.getLastDescendant();
						if (!e || !r) return !1;
						let [i] = rT(e), [s] = rT(r), c = o.clone();
						return c.focus.set((n === "up" ? i : s).getKey(), n === "up" ? 0 : s.getChildrenSize(), "element"), YT(t), R(c), !0;
					}
				}
			}
		}
		return n === "down" && iE(e) && function(e, t) {
			if (!k(e)) return !1;
			let n = pc(e.focus, "next"), r = ef(t, "next");
			return gf(n.origin, r.origin) !== null && ff(n, r) < 0;
		}(o, r) && a.setShouldCheckSelectionForTable(r.getKey()), !1;
	}
	if (k(o)) {
		if (n === "backward" || n === "forward") return qT(e, t, o, t.shiftKey ? "extend" : "move", n === "backward", r, i);
		if (o.isCollapsed()) {
			let { anchor: s, focus: c } = o, l = W(s.getNode(), Z), u = W(c.getNode(), Z);
			if (!Z(l) || !l.is(u)) return !1;
			let d = KT(l);
			if (d !== r && d != null) {
				let r = yT(d, e.getElementByKey(d.getKey()));
				if (r != null) return i.table = MT(d, r), JT(e, t, n, d, i, a);
			}
			let f = e.getElementByKey(l.__key), p = e.getElementByKey(s.key);
			if (p == null || f == null) return !1;
			let m;
			if (s.type === "element") m = p.getBoundingClientRect();
			else {
				let t = fu(bT(e));
				if (t === null || t.rangeCount === 0) return !1;
				let n = bu(t, e.getRootElement());
				if (n === null) return !1;
				m = n.getBoundingClientRect();
			}
			let h = n === "up" ? l.getFirstChild() : l.getLastChild();
			if (h == null) return !1;
			let g = e.getElementByKey(h.__key);
			if (g == null) return !1;
			let _ = g.getBoundingClientRect();
			if (n === "up" ? _.top > m.top - m.height : m.bottom + m.height > _.bottom) {
				YT(t);
				let e = r.getCordsFromCellNode(l, i.table);
				if (!t.shiftKey) return FT(i, r, e.x, e.y, n);
				{
					let t = r.getDOMCellFromCordsOrThrow(e.x, e.y, i.table);
					i.$setAnchorCellForSelection(t), i.$setFocusCellForSelection(t, !0);
				}
				return !0;
			}
		}
	} else if ($(o)) {
		let { anchor: a, focus: s, tableKey: c } = o;
		if (c !== r.getKey()) return !1;
		let l = W(a.getNode(), Z), u = W(s.getNode(), Z), [d] = o.getNodes();
		dE(d) || Q(251);
		let f = yT(d, e.getElementByKey(d.getKey()));
		if (!Z(l) || !Z(u) || !dE(d) || f == null) return !1;
		i.$updateTableTableSelection(o);
		let p = MT(d, f), m = r.getCordsFromCellNode(l, p), h = r.getDOMCellFromCordsOrThrow(m.x, m.y, p);
		if (i.$setAnchorCellForSelection(h), YT(t), t.shiftKey) {
			let [e, t, a] = tT(r, l, u);
			return BT(i, e, t, a, n);
		}
		return u.selectEnd(), !0;
	}
	return !1;
}
function YT(e) {
	e.preventDefault(), e.stopImmediatePropagation(), e.stopPropagation();
}
function XT(e, t, n) {
	let r = I();
	e === "first" ? t.insertBefore(r) : t.insertAfter(r), r.append(...n || []), r.selectEnd();
}
function ZT(e, t, n) {
	let r = n.getParent();
	if (!r) return;
	let i = fu(bT(e));
	if (!i) return;
	let a = xu(i, e.getRootElement()).anchorNode, o = e.getElementByKey(r.getKey()), s = yT(n, e.getElementByKey(n.getKey()));
	if (!a || !o || !s || !o.contains(a) || s.contains(a)) return;
	let c = W(t.anchor.getNode(), (e) => Z(e));
	if (!c) return;
	let l = W(c, (e) => dE(e));
	if (!dE(l) || !l.is(n)) return;
	let [u, d] = tT(n, c, c), f = u[0][0], p = u[u.length - 1][u[0].length - 1], { startRow: m, startColumn: h } = d, g = m === f.startRow && h === f.startColumn, _ = m === p.startRow && h === p.startColumn;
	return g ? "first" : _ ? "last" : void 0;
}
function QT(e, t) {
	let { tableNode: n } = e.$lookup(), r = n.getCordsFromCellNode(t, e.table);
	return n.getDOMCellFromCordsOrThrow(r.x, r.y, e.table);
}
function $T(e, t, n) {
	return xT(e, bl(t, n));
}
function eE(e) {
	return H(e) && e.nodeName === "DIV";
}
function tE(e, t, n) {
	let r = e.querySelector(":scope > colgroup");
	if (!n) return void (r && r.remove());
	r || (r = V().createElement("colgroup"), ed(r), e.insertBefore(r, e.firstChild));
	let i = [];
	for (let e = 0; e < t; e++) {
		let t = V().createElement("col"), r = n[e];
		r && (t.style.width = `${r}px`), i.push(t);
	}
	r.replaceChildren(...i);
}
function nE(e, t, n) {
	if (!t.theme.tableAlignment) return;
	let r = [], i = [];
	for (let e of ["center", "right"]) {
		let a = t.theme.tableAlignment[e];
		a && (e === n ? i : r).push(a);
	}
	wf(e, ...r), Cf(e, ...i);
}
var rE = /* @__PURE__ */ new WeakSet();
function iE(e = U()) {
	return rE.has(e);
}
function aE(e = U()) {
	let t = Fh(e, "@lexical/table/Table");
	return !!t && t.output.hasStickyScrollbar.peek() && t.output.hasHorizontalScroll.peek();
}
function oE(e, t) {
	t ? rE.add(e) : rE.delete(e);
}
var sE = class extends Xs {
	__rowStriping = !1;
	__frozenColumnCount = 0;
	__frozenRowCount = 0;
	__colWidths = void 0;
	$config() {
		return this.config("table", {
			extends: Xs,
			importDOM: { table: () => ({
				conversion: lE,
				priority: 1
			}) }
		});
	}
	getColWidths() {
		return this.getLatest().__colWidths;
	}
	setColWidths(e) {
		let t = this.getWritable();
		return t.__colWidths = e, t;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__colWidths = e.__colWidths, this.__rowStriping = e.__rowStriping, this.__frozenColumnCount = e.__frozenColumnCount, this.__frozenRowCount = e.__frozenRowCount;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setRowStriping(e.rowStriping || !1).setFrozenColumns(e.frozenColumnCount || 0).setFrozenRows(e.frozenRowCount || 0).setColWidths(e.colWidths);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			colWidths: this.getColWidths(),
			frozenColumnCount: this.__frozenColumnCount ? this.__frozenColumnCount : void 0,
			frozenRowCount: this.__frozenRowCount ? this.__frozenRowCount : void 0,
			rowStriping: this.__rowStriping ? this.__rowStriping : void 0
		};
	}
	extractWithChild(e, t, n) {
		return n === "html";
	}
	getDOMSlot(e) {
		let t = vT(e) ? e : e.querySelector("table");
		return vT(t) || Q(229), super.getDOMSlot(e).withElement(t).withAfter(t.querySelector(":scope > colgroup"));
	}
	createDOM(e, t) {
		let n = V().createElement("table");
		if (this.__style && Xa(n.style, this.__style), this.getColWidths()) {
			let e = V().createElement("colgroup");
			n.appendChild(e), ed(e);
		}
		if (Cf(n, e.theme.table), this.updateTableElement(null, n, e), iE(t)) {
			let r = aE(t), i = function(e, t, n) {
				let r = V().createElement("div"), i = t.theme.tableScrollableWrapper;
				return i ? Cf(r, i) : r.style.overflowX = "auto", n && (r.style.scrollbarWidth = "none"), r.appendChild(e), r;
			}(n, e, r);
			if (this.updateTableWrapper(null, i, n, e), r) {
				let t = function(e) {
					let t = V(), n = t.createElement("div"), r = e.theme.tableStickyScrollbar;
					r ? Cf(n, r) : (n.style.position = "sticky", n.style.bottom = "0", n.style.overflowX = "scroll", n.style.overflowY = "hidden"), n.style.display = "none", n.setAttribute("aria-hidden", "true"), n.tabIndex = -1;
					let i = t.createElement("div");
					return i.style.height = "1px", i.style.width = "0px", n.appendChild(i), n;
				}(e), n = V().createElement("div");
				return n.setAttribute("data-lexical-sticky-scrollbar", "true"), n.appendChild(i), n.appendChild(t), ed(t), n;
			}
			return i;
		}
		return n;
	}
	updateTableWrapper(e, t, n, r) {
		this.__frozenColumnCount !== (e ? e.__frozenColumnCount : 0) && function(e, t, n, r) {
			r > 0 ? (Cf(e, n.theme.tableFrozenColumn), t.setAttribute("data-lexical-frozen-column", "true")) : (wf(e, n.theme.tableFrozenColumn), t.removeAttribute("data-lexical-frozen-column"));
		}(t, n, r, this.__frozenColumnCount), this.__frozenRowCount !== (e ? e.__frozenRowCount : 0) && function(e, t, n, r) {
			r > 0 ? (Cf(e, n.theme.tableFrozenRow), t.setAttribute("data-lexical-frozen-row", "true")) : (wf(e, n.theme.tableFrozenRow), t.removeAttribute("data-lexical-frozen-row"));
		}(t, n, r, this.__frozenRowCount);
	}
	updateTableElement(e, t, n) {
		this.__style !== (e ? e.__style : "") && Xa(t.style, this.__style, e ? e.__style : ""), this.__rowStriping !== (!!e && e.__rowStriping) && function(e, t, n) {
			n ? (Cf(e, t.theme.tableRowStriping), e.setAttribute("data-lexical-row-striping", "true")) : (wf(e, t.theme.tableRowStriping), e.removeAttribute("data-lexical-row-striping"));
		}(t, n, this.__rowStriping);
		let r = e ? e.getColumnCount() : 0, i = e ? e.__colWidths : void 0;
		this.getColumnCount() === r && this.getColWidths() === i || tE(t, this.getColumnCount(), this.getColWidths()), nE(t, n, this.getFormatType());
	}
	updateDOM(e, t, n) {
		let r = yT(this, t);
		if (t === r === iE()) return !0;
		if (eE(t)) {
			if (t.hasAttribute("data-lexical-sticky-scrollbar") !== aE()) return !0;
			let i = r.parentElement;
			eE(i) && this.updateTableWrapper(e, i, r, n);
		}
		return this.updateTableElement(e, r, n), !1;
	}
	scaleDOMColWidths(e, t) {
		let n = this.getColWidths();
		n && tE(yT(this, e), this.getColumnCount(), n.map((e) => e * t));
	}
	exportDOM(e) {
		let t = super.exportDOM(e), { element: n } = t, r = !vT(n) && H(n) ? n.querySelector("table") : n;
		if (H(n) && vT(r) && r !== n) {
			n.dir && (r.dir = n.dir);
			let { paddingInlineStart: e } = n.style;
			e && (r.style.paddingInlineStart = e);
			let t = n.getAttribute("data-lexical-indent");
			t !== null && r.setAttribute("data-lexical-indent", t);
		}
		return {
			after: (n) => {
				if (t.after && (n = t.after(n)), !vT(n) && H(n) && (n = n.querySelector("table")), !vT(n)) return null;
				nE(n, e._config, this.getFormatType());
				let [r] = nT(this, null, null), i = /* @__PURE__ */ new Map();
				for (let e of r) for (let t of e) {
					let e = t.cell.getKey();
					i.has(e) || i.set(e, {
						colSpan: t.cell.getColSpan(),
						startColumn: t.startColumn
					});
				}
				let a = /* @__PURE__ */ new Set();
				for (let e of n.querySelectorAll(":scope > tr > [data-temporary-table-cell-lexical-key]")) {
					let t = e.getAttribute("data-temporary-table-cell-lexical-key");
					if (t) {
						let n = i.get(t);
						if (e.removeAttribute("data-temporary-table-cell-lexical-key"), n) {
							i.delete(t);
							for (let e = 0; e < n.colSpan; e++) a.add(e + n.startColumn);
						}
					}
				}
				let o = n.querySelector(":scope > colgroup");
				if (o) {
					let e = Array.from(n.querySelectorAll(":scope > colgroup > col")).filter((e, t) => a.has(t));
					o.replaceChildren(...e);
				}
				let s = n.querySelectorAll(":scope > tr");
				if (s.length > 0) {
					let e = V().createElement("tbody");
					for (let t of s) e.appendChild(t);
					n.append(e);
				}
				return n;
			},
			element: r
		};
	}
	canBeEmpty() {
		return !1;
	}
	isShadowRoot() {
		return !0;
	}
	getCordsFromCellNode(e, t) {
		let { rows: n, domRows: r } = t;
		for (let t = 0; t < n; t++) {
			let n = r[t];
			if (n != null) for (let r = 0; r < n.length; r++) {
				let i = n[r];
				if (i == null) continue;
				let { elem: a } = i, o = $T(this, a);
				if (o !== null && e.is(o)) return {
					x: r,
					y: t
				};
			}
		}
		throw Error("Cell not found in table.");
	}
	getDOMCellFromCords(e, t, n) {
		let { domRows: r } = n, i = r[t];
		return i == null ? null : i[e < i.length ? e : i.length - 1] ?? null;
	}
	getDOMCellFromCordsOrThrow(e, t, n) {
		let r = this.getDOMCellFromCords(e, t, n);
		if (!r) throw Error("Cell not found at cords.");
		return r;
	}
	getCellNodeFromCords(e, t, n) {
		let r = this.getDOMCellFromCords(e, t, n);
		if (r == null) return null;
		let i = bl(r.elem);
		return Z(i) ? i : null;
	}
	getCellNodeFromCordsOrThrow(e, t, n) {
		let r = this.getCellNodeFromCords(e, t, n);
		if (!r) throw Error("Node at cords not TableCellNode.");
		return r;
	}
	getRowStriping() {
		return !!this.getLatest().__rowStriping;
	}
	setRowStriping(e) {
		let t = this.getWritable();
		return t.__rowStriping = e, t;
	}
	setFrozenColumns(e) {
		let t = this.getWritable();
		return t.__frozenColumnCount = e, t;
	}
	getFrozenColumns() {
		return this.getLatest().__frozenColumnCount;
	}
	setFrozenRows(e) {
		let t = this.getWritable();
		return t.__frozenRowCount = e, t;
	}
	getFrozenRows() {
		return this.getLatest().__frozenRowCount;
	}
	canSelectBefore() {
		return !0;
	}
	canIndent() {
		return !1;
	}
	getColumnCount() {
		let e = this.getFirstChild();
		if (!Iw(e)) return 0;
		let t = 0;
		return e.getChildren().forEach((e) => {
			Z(e) && (t += e.getColSpan());
		}), t;
	}
};
function cE(e, t) {
	let n = e.getElementByKey(t.getKey());
	return n === null && Q(230), MT(t, n);
}
function lE(e) {
	let t = uE();
	e.hasAttribute("data-lexical-row-striping") && t.setRowStriping(!0), e.hasAttribute("data-lexical-frozen-column") && t.setFrozenColumns(1), e.hasAttribute("data-lexical-frozen-row") && t.setFrozenRows(1);
	let n = e.querySelector(":scope > colgroup");
	if (n) {
		let e = [];
		for (let t of n.querySelectorAll(":scope > col")) {
			let n = t.style.width || "";
			if (!Dw.test(n) && (n = t.getAttribute("width") || "", !/^\d+$/.test(n))) {
				e = void 0;
				break;
			}
			e.push(parseFloat(n));
		}
		e && t.setColWidths(e);
	}
	return Qu(t, e), {
		after: (e) => Em(e, Iw),
		node: t
	};
}
function uE() {
	return su(new sE());
}
function dE(e) {
	return e instanceof sE;
}
function fE(e) {
	Iw(e.getParent()) ? e.isEmpty() && e.append(I()) : e.remove();
}
function pE(e) {
	dE(e.getParent()) ? wm(e, Z) : e.remove();
}
function mE(e) {
	wm(e, Iw);
	let [t] = nT(e, null, null), n = t.reduce((e, t) => Math.max(e, t.length), 0), r = e.getChildren();
	for (let e = 0; e < t.length; ++e) {
		let i = r[e];
		if (!i) continue;
		Iw(i) || Q(254, i.constructor.name, i.getType());
		let a = t[e].reduce((e, t) => t ? 1 + e : e, 0);
		if (a === n) continue;
		let o = i.getLastChild(), s = Z(o) ? o.getHeaderStyles() & X.ROW : X.NO_STATUS;
		for (let e = a; e < n; ++e) {
			let e = jw(s);
			e.append(I()), i.append(e);
		}
	}
	let i = e.getColWidths(), a = e.getColumnCount();
	if (i && i.length !== a) {
		let t;
		if (a < i.length) t = i.slice(0, a);
		else if (i.length > 0) {
			let e = i[i.length - 1];
			t = [...i, ...Array(a - i.length).fill(e)];
		}
		e.setColWidths(t);
	}
}
function hE(e) {
	if (e.detail < 3 || !Nu(e.target)) return !1;
	let t = bl(e.target);
	if (t === null) return !1;
	let n = W(t, (e) => N(e) && !e.isInline());
	return n !== null && !!Z(n.getParent()) && (n.select(0), !0);
}
function gE() {
	let e = j();
	if (!k(e)) return !1;
	let t = KT(e.anchor.getNode());
	if (t === null) return !1;
	let n = Cl();
	if (!n.is(t.getParent()) || n.getChildrenSize() !== 1) return !1;
	let [r] = nT(t, null, null);
	if (r.length === 0 || r[0].length === 0) return !1;
	let i = r[0][0];
	if (!i || !i.cell) return !1;
	let a = r[r.length - 1], o = a[a.length - 1];
	return !o || !o.cell ? !1 : (R(lT(t, i.cell, o.cell)), !0);
}
function _E(e, t = !0) {
	let n = new fT(), r = (r, i, a) => {
		let o = yT(r, a), s = ET(r, o, e, t, n);
		n.observers.set(i, [s, o]);
	};
	return Tf(TT(e, n), e.registerCommand(Gr, () => DT(n, e), 3), e.registerMutationListener(sE, (t) => {
		e.read("latest", () => {
			for (let [e, i] of t) {
				let t = n.observers.get(e);
				if (i === "created" || i === "updated") {
					let { tableNode: i, tableElement: a } = dT(e);
					t === void 0 ? r(i, e, a) : a !== t[1] && (n.removeObserver(e), r(i, e, a));
				} else i === "destroyed" && n.removeObserver(e);
			}
		});
	}, { skipInitialization: !1 }), () => {
		n.removeAllObservers();
	});
}
function vE(e, t) {
	e.hasNodes([sE]) || Q(255);
	let { hasNestedTables: n = Jm(!1) } = t ?? {};
	return Tf(e.registerCommand(Mw, (e) => function({ rows: e, columns: t, includeHeaders: n }, r) {
		let i = j() || es();
		if (!i || !k(i) || !r && KT(i.anchor.getNode())) return !1;
		let a = Lw(Number(e), Number(t), n);
		vm(a);
		let o = a.getFirstDescendant();
		return O(o) && o.select(), !0;
	}(e, n.peek()), 0), e.registerCommand(Kr, (t, r) => e === r && function(e, t) {
		let { nodes: n, selection: r } = e;
		if (!n.some((e) => dE(e) || dm(e).some((e) => dE(e.node)))) {
			if ($(r)) {
				let e = "", t = !1;
				for (let r of n) {
					let n = N(r) && !r.isInline();
					e.length > 0 && (n || t) && (e += "\n"), e += r.getTextContent(), t = n;
				}
				return r.insertRawText(e), !0;
			}
			return !1;
		}
		let i = $(r), a = k(r);
		return a && W(r.anchor.getNode(), (e) => Z(e)) !== null && W(r.focus.getNode(), (e) => Z(e)) !== null || i ? n.length === 1 && dE(n[0]) ? oT(n[0], r) : !(a && t.peek() && !function(e) {
			return !!($(e) && !e.focus.getNode().is(e.anchor.getNode()) || k(e) && Z(e.anchor.getNode()) && !e.anchor.getNode().is(e.focus.getNode()));
		}(r)) : !1;
	}(t, n), 0), e.registerCommand(Ni, gE, 1), e.registerCommand(qr, hE, 0), e.registerNodeTransform(sE, mE), e.registerNodeTransform(Nw, pE), e.registerNodeTransform(Ow, fE));
}
var yE = [
	"bold",
	"italic",
	"strikethrough",
	"underline",
	"link",
	"unlink",
	"toggleHighlight",
	"removeHighlight",
	"setFormatHeadingLarge",
	"setFormatHeadingMedium",
	"setFormatHeadingSmall",
	"setFormatParagraph",
	"applyHeadingFormat",
	"clearFormatting",
	"insertUnorderedList",
	"insertOrderedList",
	"insertQuoteBlock",
	"insertCodeBlock",
	"setCodeLanguage",
	"insertHorizontalDivider",
	"uploadImage",
	"uploadFile",
	"insertTable",
	"undo",
	"redo"
], bE = class e {
	#e = null;
	#t = new Ep();
	static configureFor(t) {
		return new e(t);
	}
	constructor(e) {
		this.editorElement = e, this.editor = e.editor, this.selection = e.selection, this.contents = e.contents, this.#o(), this.#c(), this.#d();
	}
	dispatchBold() {
		this.editor.dispatchCommand(oi, "bold");
	}
	dispatchItalic() {
		this.editor.dispatchCommand(oi, "italic");
	}
	dispatchStrikethrough() {
		this.editor.dispatchCommand(oi, "strikethrough");
	}
	dispatchUnderline() {
		this.editor.dispatchCommand(oi, "underline");
	}
	dispatchToggleHighlight(e) {
		this.editor.dispatchCommand(Ix, e);
	}
	dispatchRemoveHighlight() {
		this.editor.dispatchCommand(Lx);
	}
	dispatchLink(e) {
		this.editor.update(() => {
			let t = j();
			if (!k(t)) return;
			let n = t.anchor.getNode();
			if (t.isCollapsed() && !gm(n, O_)) {
				let n = N_(e), r = mo(e);
				n.append(r), t.insertNodes([n]);
			} else I_(e);
		});
	}
	dispatchUnlink() {
		this.editor.update(() => {
			this.editorElement.adapter.unlinkFrozenNode?.() || I_(null);
		});
	}
	dispatchInsertUnorderedList() {
		let e = j();
		if (!k(e)) return;
		let t = e.anchor.getNode();
		this.selection.isInsideList && t && eb(t) === "bullet" ? this.contents.applyParagraphFormat() : this.contents.applyUnorderedListFormat();
	}
	dispatchInsertOrderedList() {
		let e = j();
		if (!k(e)) return;
		let t = e.anchor.getNode();
		this.selection.isInsideList && t && eb(t) === "number" ? this.contents.applyParagraphFormat() : this.contents.applyOrderedListFormat();
	}
	dispatchInsertQuoteBlock() {
		this.contents.toggleBlockquote();
	}
	dispatchInsertCodeBlock() {
		this.selection.hasSelectedWordsInSingleLine ? this.#n() : this.contents.toggleCodeBlock();
	}
	#n() {
		let e = j();
		if (k(e)) {
			if (!e.isCollapsed()) {
				let t = e.getNodes().filter(O);
				t.every((e) => e.hasFormat("code")) || this.#r(e, t);
			}
			this.editor.dispatchCommand(oi, "code");
		}
	}
	#r(e, t) {
		let n = e.isBackward(), r = n ? e.focus : e.anchor, i = n ? e.anchor : e.focus;
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (n.getFormat() === 0) continue;
			let a = e === 0, o = e === t.length - 1, s = a && r.type === "text" ? r.offset : 0, c = o && i.type === "text" ? i.offset : n.getTextContentSize();
			if (s === 0 && c === n.getTextContentSize()) n.setFormat(0);
			else {
				let e = n.splitText(s, c), t = s === 0 ? e[0] : e[1];
				t.setFormat(0), a && r.type === "text" && r.set(t.getKey(), 0, "text"), o && i.type === "text" && i.set(t.getKey(), c - s, "text");
			}
		}
	}
	dispatchSetCodeLanguage(e) {
		this.editor.update(() => {
			if (!this.selection.isInsideCodeBlock) return;
			let t = this.selection.nearestNodeOfType(qb);
			t && t.setLanguage(e);
		});
	}
	dispatchInsertHorizontalDivider() {
		vm(new hw());
	}
	dispatchSetFormatHeadingLarge() {
		this.#a(0);
	}
	dispatchSetFormatHeadingMedium() {
		this.#a(1);
	}
	dispatchSetFormatHeadingSmall() {
		this.#a(2);
	}
	dispatchSetFormatParagraph() {
		this.contents.applyParagraphFormat();
	}
	dispatchApplyHeadingFormat(e) {
		this.contents.applyHeadingFormat(e);
	}
	dispatchClearFormatting() {
		this.contents.clearFormatting();
	}
	dispatchUploadImage() {
		this.#i("image/*,video/*");
	}
	dispatchUploadFile() {
		this.#i();
	}
	#i(e = null) {
		let t = {
			type: "file",
			multiple: !0,
			style: "display: none;",
			onchange: ({ target: { files: e } }) => {
				this.contents.uploadFiles(e, { selectLast: !0 });
			}
		};
		e && (t.accept = e);
		let n = q("input", t);
		this.editorElement.appendChild(n), n.click(), setTimeout(() => n.remove(), 1e3);
	}
	dispatchInsertTable() {
		this.editor.dispatchCommand(Mw, {
			rows: 3,
			columns: 3,
			includeHeaders: !0
		});
	}
	dispatchUndo() {
		this.editor.dispatchCommand(ci, void 0);
	}
	dispatchRedo() {
		this.editor.dispatchCommand(li, void 0);
	}
	dispose() {
		this.#t.dispose();
	}
	#a(e) {
		let t = this.editorElement.config.get("headings")[e];
		t && this.contents.applyHeadingFormat(t);
	}
	#o() {
		for (let e of yE) {
			let t = `dispatch${xE(e)}`;
			this.#s(e, 0, this[t].bind(this));
		}
	}
	#s(e, t, n) {
		this.#t.track(this.editor.registerCommand(e, n, t));
	}
	#c() {
		this.#s(di, 2, this.#u.bind(this)), this.#s(Si, 2, this.#y.bind(this)), this.#s($r, 3, this.#l.bind(this)), this.#s(ei, 3, this.#l.bind(this));
	}
	#l() {
		return Ab(), !1;
	}
	#u(e) {
		let t = j();
		if (!k(t) || !t.isCollapsed() || this.selection.isInsideCodeBlock || !t.hasFormat("code")) return !1;
		let n = t.anchor.getNode();
		return !O(n) || t.anchor.offset !== n.getTextContentSize() || n.getNextSibling() !== null ? !1 : (e.preventDefault(), t.toggleFormat("code"), !0);
	}
	#d() {
		this.editorElement.supportsAttachments && (this.dragCounter = 0, this.#t.track(this.editor.registerRootListener((e) => {
			if (e) {
				let t = [
					K(e, "dragover", this.#m.bind(this)),
					K(e, "drop", this.#h.bind(this)),
					K(e, "dragenter", this.#f.bind(this)),
					K(e, "dragleave", this.#p.bind(this))
				];
				return () => t.forEach((e) => e());
			}
		})));
	}
	#f(e) {
		this.#v(e) || (this.dragCounter++, this.dragCounter === 1 && (this.#g(), this.editor.getRootElement().classList.add("lexxy-editor--drag-over")));
	}
	#p(e) {
		this.#v(e) || (this.dragCounter--, this.dragCounter === 0 && (this.#e = null, this.editor.getRootElement().classList.remove("lexxy-editor--drag-over")));
	}
	#m(e) {
		this.#v(e) || e.preventDefault();
	}
	#h(e) {
		if (this.#v(e)) return;
		e.preventDefault(), this.dragCounter = 0, this.editor.getRootElement().classList.remove("lexxy-editor--drag-over");
		let t = e.dataTransfer;
		if (!t) return;
		let n = Array.from(t.files);
		n.length && (this.#_(), this.contents.uploadFiles(n, { selectLast: !0 }), this.editor.focus());
	}
	#g() {
		this.editor.getEditorState().read(() => {
			this.#e = j()?.clone();
		});
	}
	#_() {
		this.#e &&= (this.editor.update(() => {
			R(this.#e);
		}), null);
	}
	#v(e) {
		return e.dataTransfer?.types.some((e) => e.startsWith("application/x-lexxy-"));
	}
	#y(e) {
		return this.selection.isInsideList ? this.#b(e) : this.selection.isInsideCodeBlock ? this.#x() : !1;
	}
	#b(e) {
		if (e.shiftKey && !this.selection.isIndentedList) return !1;
		e.preventDefault();
		let t = e.shiftKey ? Ti : wi;
		return this.editor.dispatchCommand(t);
	}
	#x() {
		let e = j();
		return k(e) && e.isCollapsed();
	}
};
function xE(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
var SE = class {
	#e = new Ep();
	constructor(e) {
		this.editorElement = e, this.editorContentElement = e.editorContentElement, this.editor = this.editorElement.editor, this.previouslySelectedKeys = /* @__PURE__ */ new Set(), this.#s(), this.#i(), this.#c(), this.#n();
	}
	get hasNodeSelection() {
		return this.editor.getEditorState().read(() => {
			let e = j();
			return e !== null && A(e);
		});
	}
	get cursorPosition() {
		let e = null;
		return this.editor.getEditorState().read(() => {
			let t = this.#j();
			if (!t) return;
			let n = this.#M(t);
			this.#N(n) || (e = this.#L(n, t));
		}), e;
	}
	placeCursorAtTheEnd() {
		this.editor.update(() => {
			let e = Cl(), t = e.getLastDescendant();
			t && O(t) ? t.selectEnd() : e.selectEnd();
		});
	}
	selectedNodeWithOffset() {
		let e = j();
		if (!e) return {
			node: null,
			offset: 0
		};
		if (k(e)) return {
			node: e.anchor.getNode(),
			offset: e.anchor.offset
		};
		if (A(e)) {
			let [t] = e.getNodes();
			return {
				node: t,
				offset: 0
			};
		}
		return {
			node: null,
			offset: 0
		};
	}
	getFormat() {
		let e = j();
		if (!k(e)) return {};
		let t = e.anchor.getNode();
		if (!t.getParent()) return {};
		let n = eb(t), r = this.#C(t);
		return {
			isBold: e.hasFormat("bold"),
			isItalic: e.hasFormat("italic"),
			isStrikethrough: e.hasFormat("strikethrough"),
			isUnderline: e.hasFormat("underline"),
			isHighlight: $p(e),
			isInLink: gm(t, O_) !== null,
			isInQuote: gm(t, fy) !== null,
			isInHeading: r !== null,
			isInCode: this.#t(e, t),
			headingTag: r?.getTag() ?? null,
			isInList: n !== null,
			listType: n,
			isInTable: Rw(t) !== null
		};
	}
	nearestNodeOfType(e) {
		let t = j()?.anchor?.getNode();
		return gm(t, e);
	}
	get hasSelectedWordsInSingleLine() {
		let e = j();
		if (!k(e) || e.isCollapsed()) return !1;
		let t = e.anchor.getNode(), n = e.focus.getNode();
		if (t.getTopLevelElement() !== n.getTopLevelElement()) return !1;
		let r = t.getTopLevelElement();
		if (!r) return !1;
		let i = N(t) ? t : t.getParent();
		if (i !== (N(n) ? n : n.getParent()) && i !== r) return !1;
		let a = e.getNodes();
		for (let e of a) if (F(e)) return !1;
		return !0;
	}
	get isInsideList() {
		return this.nearestNodeOfType(rv);
	}
	get isInsideBlockQuote() {
		return this.nearestNodeOfType(fy);
	}
	get isIndentedList() {
		let e = this.nearestNodeOfType(cv);
		return e && V_(e) > 1;
	}
	get isInsideCodeBlock() {
		return this.nearestNodeOfType(qb) !== null;
	}
	get isTableCellSelected() {
		let e = j(), { anchor: t, focus: n } = e;
		return !k(e) || t.key !== n.key ? !1 : this.nearestNodeOfType(Ow) !== null;
	}
	get isOnPreviewableImage() {
		return this.previewableImageNode != null;
	}
	get previewableImageNode() {
		let e = j()?.getNodes().at(0);
		return aC(e) && e.isPreviewableImage ? e : null;
	}
	get isAtNodeStart() {
		let { anchorNode: e, offset: t } = this.#B();
		return e && t === 0;
	}
	get nodeAfterCursor() {
		let { anchorNode: e, offset: t } = this.#B();
		return e ? O(e) ? this.#V(e, t) : N(e) ? this.#U(e, t) : this.#q(e) : null;
	}
	get topLevelNodeAfterCursor() {
		let { anchorNode: e, offset: t } = this.#B();
		if (!e) return null;
		if (O(e)) {
			if (t === e.getTextContentSize()) return this.#H(e);
			if (this.#X(e)) {
				let t = e.getTopLevelElement();
				return t ? t.getNextSibling() : null;
			}
			return null;
		}
		return N(e) ? this.#U(e, t) : this.#q(e);
	}
	get nodeBeforeCursor() {
		let { anchorNode: e, offset: t } = this.#B();
		return e ? O(e) ? this.#W(e, t) : N(e) ? this.#K(e, t) : this.#J(e) : null;
	}
	get topLevelNodeBeforeCursor() {
		let { anchorNode: e, offset: t } = this.#B();
		if (!e) return null;
		if (O(e)) {
			if (t === 0) return this.#G(e);
			if (this.#Y(e)) {
				let t = e.getTopLevelElement();
				return t ? t.getPreviousSibling() : null;
			}
			return null;
		}
		return N(e) ? this.#K(e, t) : this.#J(e);
	}
	dispose() {
		this.editorElement = null, this.editorContentElement = null, this.editor = null, this.previouslySelectedKeys = null, this.#e.dispose();
	}
	#t(e, t) {
		return gm(t, qb) === null ? e.hasFormat("code") ? O(t) && t.hasFormat("code") : !1 : !0;
	}
	#n() {
		this.#e.track(this.editor.registerUpdateListener(({ editorState: e, tags: t }) => {
			if (t.has("history-merge") || t.has("skip-dom-selection")) return;
			let n = !1;
			e.read(() => {
				let e = j();
				if (!k(e) || !e.isCollapsed() || !e.hasFormat("code")) return;
				let t = e.anchor.getNode();
				this.#t(e, t) || (n = !0);
			}), n && setTimeout(() => {
				this.editor.update(() => {
					let e = j();
					if (!k(e) || !e.hasFormat("code")) return;
					let t = e.anchor.getNode();
					this.#t(e, t) || e.toggleFormat("code");
				});
			}, 0);
		}));
	}
	get #r() {
		if (this.currentlySelectedKeys) return this.currentlySelectedKeys;
		this.currentlySelectedKeys = /* @__PURE__ */ new Set();
		let e = j();
		if (e && A(e)) for (let t of e.getNodes()) this.currentlySelectedKeys.add(t.getKey());
		return this.currentlySelectedKeys;
	}
	#i() {
		this.#e.track(this.editor.registerCommand(pi, Dp(this.#p.bind(this)), 1), this.editor.registerCommand(di, Dp(this.#m.bind(this)), 1), this.editor.registerCommand(hi, Dp(this.#h.bind(this)), 1), this.editor.registerCommand(gi, Dp(this.#g.bind(this)), 1), this.editor.registerCommand(Qr, this.#D.bind(this), 1), this.editor.registerCommand(Gr, () => {
			this.#u();
		}, 1), this.editor.registerCommand(Gr, () => (this.#a(), !1), 4));
	}
	#a() {
		this.#o && Ql(Ha);
	}
	get #o() {
		let e = this.editor.getRootElement(), t = e?.ownerDocument.activeElement;
		return t && t !== e.ownerDocument.body && !e.contains(t);
	}
	#s() {
		this.#e.track(this.editor.registerCommand(qr, ({ target: e }) => {
			if (!Nu(e)) return !1;
			let t = bl(e);
			return P(t) && this.#E(t);
		}, 1)), this.#e.track(this.editor.registerRootListener((e) => {
			if (e) return K(e, "lexxy:internal:move-to-next-line", () => this.#y());
		}));
	}
	#c() {
		this.#e.track(this.editor.registerRootListener((e) => {
			if (e) {
				let t = (e) => this.#l(e);
				return e.addEventListener("keydown", t, !0), () => e.removeEventListener("keydown", t, !0);
			}
		}));
	}
	#l(e) {
		if (e.key === "ArrowUp") {
			let t = this.editor.getRootElement().querySelector("[data-lexical-cursor]");
			if (t) {
				let n = t.previousElementSibling;
				for (; n && n.hasAttribute("data-lexical-cursor");) n = n.previousElementSibling;
				n || e.preventDefault();
			}
		}
		if (e.key === "ArrowDown") {
			let t = this.editor.getRootElement().querySelector("[data-lexical-cursor]");
			if (t) {
				let n = t.nextElementSibling;
				for (; n && n.hasAttribute("data-lexical-cursor");) n = n.nextElementSibling;
				n || e.preventDefault();
			}
		}
	}
	#u() {
		this.#d(), this.#f(), this.previouslySelectedKeys = this.#r, this.currentlySelectedKeys = null;
	}
	#d() {
		for (let e of this.previouslySelectedKeys) if (!this.#r.has(e)) {
			let t = this.editor.getElementByKey(e);
			t && t.classList.remove("node--selected");
		}
	}
	#f() {
		for (let e of this.#r) if (!this.previouslySelectedKeys.has(e)) {
			let t = this.editor.getElementByKey(e);
			t && t.classList.add("node--selected");
		}
	}
	#p(e) {
		return e.shiftKey ? this.#_((e) => (this.#v(e, "forward").modify("extend", !0, "character"), !0)) : this.#_((e) => e.selectPrevious()) || this.#E(this.nodeBeforeCursor);
	}
	#m(e) {
		return e.shiftKey ? this.#_((e) => (this.#v(e, "forward").modify("extend", !1, "character"), !0)) : this.#_((e) => e.selectNext(0, 0)) || this.#E(this.nodeAfterCursor);
	}
	#h() {
		return this.#_((e) => e.getTopLevelElement().selectPrevious()) || this.#E(this.topLevelNodeBeforeCursor);
	}
	#g() {
		return this.#_((e) => e.getTopLevelElement().selectNext(0, 0)) || this.#E(this.topLevelNodeAfterCursor);
	}
	#_(e) {
		let t = this.hasNodeSelection ? j() : null, n = A(t) ? t.getNodes()[0] : void 0;
		return n ? e(n) : !1;
	}
	#v(e, t = "forward") {
		if (P(e)) {
			let [n, r] = t === "forward" ? [0, 1] : [1, 0], i = e.getIndexWithinParent();
			return e.getParent().select(i + n, i + r);
		}
	}
	async #y() {
		this.editor.update(() => {
			let e = this.#b();
			e && this.#w(e);
		});
	}
	#b() {
		let e = j();
		return e ? A(e) ? this.#x(e) : k(e) ? this.#S(e) : null : null;
	}
	#x(e) {
		let t = e.getNodes();
		return t.length > 0 ? t[0].getTopLevelElement() : null;
	}
	#S(e) {
		return e.anchor.getNode().getTopLevelElement();
	}
	#C(e) {
		let t = e.getTopLevelElementOrThrow(), n = by(t) ? t : null;
		if (!n) {
			let t = e.getParent();
			for (; t;) {
				if (by(t)) {
					n = t;
					break;
				}
				t = t.getParent();
			}
		}
		return n;
	}
	#w(e) {
		let t = e.getNextSibling();
		t ? t.selectStart() : this.#T();
	}
	#T() {
		let e = Cl(), t = I();
		e.append(t), t.selectStart();
	}
	#E(e) {
		if (P(e)) {
			Ql(La);
			let t = qy(e);
			return R(t), t;
		}
		return !1;
	}
	#D(e) {
		if (e && this.#O()) return !0;
		let t = e ? this.nodeBeforeCursor : this.nodeAfterCursor;
		return P(t) ? this.#k(t) ? !0 : (this.#A(), !!this.#E(t)) : !1;
	}
	#O() {
		let e = j();
		if (!k(e) || !e.isCollapsed()) return !1;
		let t = gm(e.anchor.getNode(), rv);
		if (!t || !ub(t)) return !1;
		let n = t.getNextSibling();
		if (!n) return !1;
		let r = t.getPreviousSibling(), i = gm(t, cv);
		if (!i) return !1;
		if (r) r.selectEnd(), t.remove();
		else if (my(i.getParent())) n.selectStart(), t.remove();
		else {
			let e = I();
			i.insertBefore(e), t.remove(), e.selectStart();
		}
		return !0;
	}
	#k(e) {
		let t = j()?.anchor?.getNode(), n = t && gm(t, rv);
		if (!n || n.isParentOf(e)) return !1;
		let r = gm(n, cv);
		if (!r) return !1;
		let i = I();
		return n.getChildren().forEach((e) => i.append(e)), r.getChildrenSize() === 1 ? (r.insertBefore(i), r.remove()) : (r.insertBefore(i), n.remove()), i.selectStart(), !0;
	}
	#A(e = j()?.anchor) {
		let t = e?.getNode();
		N(t) && t?.isEmpty() && t.remove();
	}
	#j() {
		let e = j();
		if (!e || !e.isCollapsed()) return null;
		let t = window.getSelection();
		return !t || t.rangeCount === 0 ? null : t.getRangeAt(0);
	}
	#M(e) {
		let t = e.getBoundingClientRect();
		if (this.#N(t)) {
			let n = this.#P(e);
			t = n.getBoundingClientRect(), this.#I(n), n.remove();
		}
		return t;
	}
	#N(e) {
		return e.width === 0 && e.height === 0 || e.top === 0 && e.left === 0;
	}
	#P(e) {
		let t = this.#F();
		return e.insertNode(t), t;
	}
	#F() {
		let e = document.createElement("span");
		return e.textContent = "​", e.style.display = "inline-block", e.style.width = "1px", e.style.height = "1em", e.style.lineHeight = "normal", e.setAttribute("nonce", Tp()), e;
	}
	#I(e) {
		let t = window.getSelection();
		t.removeAllRanges();
		let n = document.createRange();
		n.setStartAfter(e), n.collapse(!0), t.addRange(n);
	}
	#L(e, t) {
		let n = this.editor.getRootElement().getBoundingClientRect(), r = e.left - n.left, i = e.top - n.top, a = this.#R(t);
		return isNaN(a) || (i += a), {
			x: r,
			y: i,
			fontSize: a
		};
	}
	#R(e) {
		let t = window.getSelection().anchorNode, n = this.#z(t);
		if (n instanceof HTMLElement) {
			let e = window.getComputedStyle(n);
			return parseFloat(e.fontSize);
		}
		return 0;
	}
	#z(e) {
		return e?.nodeType === Node.TEXT_NODE ? e.parentElement : e;
	}
	#B() {
		let e = j();
		if (!k(e) || !e.isCollapsed()) return {
			anchorNode: null,
			offset: 0
		};
		let { anchor: t } = e;
		return {
			anchorNode: t.getNode(),
			offset: t.offset
		};
	}
	#V(e, t) {
		return t === e.getTextContentSize() ? this.#H(e) : null;
	}
	#H(e) {
		let t = e.getNextSibling();
		if (P(t)) return t;
		if (t != null) return null;
		let n = e.getParent();
		return n ? n.getNextSibling() : null;
	}
	#U(e, t) {
		return t < e.getChildrenSize() ? e.getChildAtIndex(t) : this.#q(e);
	}
	#W(e, t) {
		return t === 0 ? this.#G(e) : null;
	}
	#G(e) {
		let t = e.getPreviousSibling();
		if (P(t)) return t;
		if (t != null) return null;
		let n = e.getParent();
		return n ? n.getPreviousSibling() : null;
	}
	#K(e, t) {
		return t > 0 ? e.getChildAtIndex(t - 1) : this.#J(e);
	}
	#q(e) {
		let t = e;
		for (; t && t.getNextSibling() == null;) t = t.getParent();
		return t ? t.getNextSibling() : null;
	}
	#J(e) {
		let t = e;
		for (; t && t.getPreviousSibling() == null;) t = t.getParent();
		return t ? t.getPreviousSibling() : null;
	}
	#Y(e) {
		return this.#Z(e, "first");
	}
	#X(e) {
		return this.#Z(e, "last");
	}
	#Z(e, t) {
		let n = e.getTopLevelElement();
		if (!n) return !1;
		let r = this.editor.getElementByKey(n.getKey());
		if (!r) return !1;
		let i = window.getSelection();
		if (!i?.rangeCount) return !1;
		let a = this.#M(i.getRangeAt(0));
		if (!a || this.#N(a)) return !1;
		let o = this.#Q(r, t);
		if (!o || this.#N(o)) return !1;
		let s = o.height > 0 ? o.height * .5 : 5;
		return Math.abs(a.top - o.top) < s;
	}
	#Q(e, t) {
		let n = document.createTreeWalker(e, 4), r;
		if (t === "first") r = n.nextNode();
		else for (; n.nextNode();) r = n.currentNode;
		if (!r || r.length === 0) return null;
		let i = document.createRange();
		return t === "first" ? (i.setStart(r, 0), i.setEnd(r, 1)) : (i.setStart(r, r.length - 1), i.setEnd(r, r.length)), i.getBoundingClientRect();
	}
}, CE = class {
	#e;
	#t;
	constructor(e) {
		this.#e = e, this.#t = new Qf(tp.presets.get("default"), tp.presets.get(e.preset), this.#n);
	}
	get(e) {
		return this.#t.get(e);
	}
	get #n() {
		let e = {};
		for (let t of this.#r) {
			let n = PS(t);
			this.#e.hasAttribute(n) && (e[t] = this.#i(n));
		}
		return e;
	}
	get #r() {
		return Object.keys(tp.presets.get("default"));
	}
	#i(e) {
		let t = this.#e.getAttribute(e);
		try {
			return JSON.parse(t);
		} catch {
			return t;
		}
	}
}, wE = class e {
	#e;
	static for(t, n, r = {}) {
		return new (TE.handle(t, n) ? TE : e)(t, n, r);
	}
	constructor(e, t, n = {}) {
		this.#e = t, this.options = n, this.editorElement = e, this.contents = e.contents, this.selection = e.selection;
	}
	get files() {
		return Array.from(this.#e);
	}
	$uploadFiles() {
		this.$createUploadNodes(), this.$insertUploadNodes();
	}
	$createUploadNodes() {
		this.nodes = this.files.map((e) => this.#t(e));
	}
	#t(e) {
		return this.options.pending ? this.contents.$createPendingUploadNode(e) : this.contents.$createUploadNode(e);
	}
	$insertUploadNodes() {
		this.contents.insertAtCursor(...this.nodes);
	}
}, TE = class extends wE {
	#e;
	static handle(e, t) {
		return this.isMultipleImageUpload(t) || this.gallerySelection(e.selection);
	}
	static isMultipleImageUpload(e) {
		let t = 0;
		for (let n of e) if (Ap(n.type) && t++, t > 1) return !0;
		return !1;
	}
	static gallerySelection(e) {
		return e.isOnPreviewableImage || this.selectionIsAfterGalleryEdge(e);
	}
	static selectionIsAfterGalleryEdge(e) {
		return e.isAtNodeStart && xw.canCollapseWith(e.nodeBeforeCursor);
	}
	$insertUploadNodes() {
		this.#t(), this.#s(), this.#c();
	}
	#t() {
		this.selection.isOnPreviewableImage ? this.#e = ww(this.selection.previewableImageNode) : this.#n ? this.#e = ww(this.selection.nodeBeforeCursor) : (this.#e = Sw(), this.contents.insertAtCursor(this.#e));
	}
	get #n() {
		return this.constructor.selectionIsAfterGalleryEdge(this.selection);
	}
	get #r() {
		let { node: e } = this.selection.selectedNodeWithOffset();
		return e;
	}
	get #i() {
		if (this.#n) return this.#e.getChildrenSize();
		let e = j()?.anchor;
		if (e?.getNode().is(this.#e)) return e.offset;
		let t = this.#r, n = this.#e.isParentOf(t) && t.getIndexWithinParent();
		return n === !1 ? 0 : n + 1;
	}
	get #a() {
		return this.nodes.filter((e) => xw.isValidChild(e));
	}
	get #o() {
		return this.nodes.filter((e) => !xw.isValidChild(e));
	}
	#s() {
		this.#e.splice(this.#i, 0, this.#a);
	}
	#c() {
		let e = this.#e;
		for (let t of this.#o) e.insertAfter(t), e = t;
	}
};
async function EE(e, t) {
	return new Promise((n) => {
		let r = new FileReader();
		t.addEventListener("load", () => {
			n(t);
		}), r.onload = (e) => {
			t.src = e.target.result || null;
		}, r.readAsDataURL(e);
	});
}
var DE = /* @__PURE__ */ c({
	DirectUpload: () => XE,
	DirectUploadController: () => ZE,
	DirectUploadsController: () => $E,
	dispatchEvent: () => jE,
	start: () => PE
});
function OE(e) {
	let t = AE(document.head, `meta[name="${e}"]`);
	if (t) return t.getAttribute("content");
}
function kE(e, t) {
	return typeof e == "string" && (t = e, e = document), ME(e.querySelectorAll(t));
}
function AE(e, t) {
	return typeof e == "string" && (t = e, e = document), e.querySelector(t);
}
function jE(e, t, n = {}) {
	let { disabled: r } = e, { bubbles: i, cancelable: a, detail: o } = n, s = document.createEvent("Event");
	s.initEvent(t, i || !0, a || !0), s.detail = o || {};
	try {
		e.disabled = !1, e.dispatchEvent(s);
	} finally {
		e.disabled = r;
	}
	return s;
}
function ME(e) {
	return Array.isArray(e) ? e : Array.from ? Array.from(e) : [].slice.call(e);
}
function NE(e, t, ...n) {
	if (e && typeof e[t] == "function") return e[t](...n);
}
function PE() {
	nD || (nD = !0, document.addEventListener("click", FE, !0), document.addEventListener("submit", IE, !0), document.addEventListener("ajax:before", LE));
}
function FE(e) {
	let t = e.target.closest("button, input");
	t && t.type === "submit" && t.form && tD.set(t.form, t);
}
function IE(e) {
	RE(e);
}
function LE(e) {
	e.target.tagName == "FORM" && RE(e);
}
function RE(e) {
	let t = e.target;
	if (t.hasAttribute(eD)) {
		e.preventDefault();
		return;
	}
	let n = new $E(t), { inputs: r } = n;
	r.length && (e.preventDefault(), t.setAttribute(eD, ""), r.forEach(BE), n.start(((e) => {
		t.removeAttribute(eD), e ? r.forEach(VE) : zE(t);
	})));
}
function zE(e) {
	let t = tD.get(e) || AE(e, "input[type=submit], button[type=submit]");
	if (t) {
		let { disabled: e } = t;
		t.disabled = !1, t.focus(), t.click(), t.disabled = e;
	} else t = document.createElement("input"), t.type = "submit", t.style.display = "none", e.appendChild(t), t.click(), e.removeChild(t);
	tD.delete(e);
}
function BE(e) {
	e.disabled = !0;
}
function VE(e) {
	e.disabled = !1;
}
function HE() {
	window.ActiveStorage && PE();
}
var UE, WE, GE, KE, qE, JE, YE, XE, ZE, QE, $E, eD, tD, nD, rD = o((() => {
	UE = { exports: {} }, (function(e, t) {
		(function(t) {
			e.exports = t();
		})((function(e) {
			var t = [
				"0",
				"1",
				"2",
				"3",
				"4",
				"5",
				"6",
				"7",
				"8",
				"9",
				"a",
				"b",
				"c",
				"d",
				"e",
				"f"
			];
			function n(e, t) {
				var n = e[0], r = e[1], i = e[2], a = e[3];
				n += (r & i | ~r & a) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + r | 0, a += (n & r | ~n & i) + t[1] - 389564586 | 0, a = (a << 12 | a >>> 20) + n | 0, i += (a & n | ~a & r) + t[2] + 606105819 | 0, i = (i << 17 | i >>> 15) + a | 0, r += (i & a | ~i & n) + t[3] - 1044525330 | 0, r = (r << 22 | r >>> 10) + i | 0, n += (r & i | ~r & a) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + r | 0, a += (n & r | ~n & i) + t[5] + 1200080426 | 0, a = (a << 12 | a >>> 20) + n | 0, i += (a & n | ~a & r) + t[6] - 1473231341 | 0, i = (i << 17 | i >>> 15) + a | 0, r += (i & a | ~i & n) + t[7] - 45705983 | 0, r = (r << 22 | r >>> 10) + i | 0, n += (r & i | ~r & a) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + r | 0, a += (n & r | ~n & i) + t[9] - 1958414417 | 0, a = (a << 12 | a >>> 20) + n | 0, i += (a & n | ~a & r) + t[10] - 42063 | 0, i = (i << 17 | i >>> 15) + a | 0, r += (i & a | ~i & n) + t[11] - 1990404162 | 0, r = (r << 22 | r >>> 10) + i | 0, n += (r & i | ~r & a) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + r | 0, a += (n & r | ~n & i) + t[13] - 40341101 | 0, a = (a << 12 | a >>> 20) + n | 0, i += (a & n | ~a & r) + t[14] - 1502002290 | 0, i = (i << 17 | i >>> 15) + a | 0, r += (i & a | ~i & n) + t[15] + 1236535329 | 0, r = (r << 22 | r >>> 10) + i | 0, n += (r & a | i & ~a) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + r | 0, a += (n & i | r & ~i) + t[6] - 1069501632 | 0, a = (a << 9 | a >>> 23) + n | 0, i += (a & r | n & ~r) + t[11] + 643717713 | 0, i = (i << 14 | i >>> 18) + a | 0, r += (i & n | a & ~n) + t[0] - 373897302 | 0, r = (r << 20 | r >>> 12) + i | 0, n += (r & a | i & ~a) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + r | 0, a += (n & i | r & ~i) + t[10] + 38016083 | 0, a = (a << 9 | a >>> 23) + n | 0, i += (a & r | n & ~r) + t[15] - 660478335 | 0, i = (i << 14 | i >>> 18) + a | 0, r += (i & n | a & ~n) + t[4] - 405537848 | 0, r = (r << 20 | r >>> 12) + i | 0, n += (r & a | i & ~a) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + r | 0, a += (n & i | r & ~i) + t[14] - 1019803690 | 0, a = (a << 9 | a >>> 23) + n | 0, i += (a & r | n & ~r) + t[3] - 187363961 | 0, i = (i << 14 | i >>> 18) + a | 0, r += (i & n | a & ~n) + t[8] + 1163531501 | 0, r = (r << 20 | r >>> 12) + i | 0, n += (r & a | i & ~a) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + r | 0, a += (n & i | r & ~i) + t[2] - 51403784 | 0, a = (a << 9 | a >>> 23) + n | 0, i += (a & r | n & ~r) + t[7] + 1735328473 | 0, i = (i << 14 | i >>> 18) + a | 0, r += (i & n | a & ~n) + t[12] - 1926607734 | 0, r = (r << 20 | r >>> 12) + i | 0, n += (r ^ i ^ a) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + r | 0, a += (n ^ r ^ i) + t[8] - 2022574463 | 0, a = (a << 11 | a >>> 21) + n | 0, i += (a ^ n ^ r) + t[11] + 1839030562 | 0, i = (i << 16 | i >>> 16) + a | 0, r += (i ^ a ^ n) + t[14] - 35309556 | 0, r = (r << 23 | r >>> 9) + i | 0, n += (r ^ i ^ a) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + r | 0, a += (n ^ r ^ i) + t[4] + 1272893353 | 0, a = (a << 11 | a >>> 21) + n | 0, i += (a ^ n ^ r) + t[7] - 155497632 | 0, i = (i << 16 | i >>> 16) + a | 0, r += (i ^ a ^ n) + t[10] - 1094730640 | 0, r = (r << 23 | r >>> 9) + i | 0, n += (r ^ i ^ a) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + r | 0, a += (n ^ r ^ i) + t[0] - 358537222 | 0, a = (a << 11 | a >>> 21) + n | 0, i += (a ^ n ^ r) + t[3] - 722521979 | 0, i = (i << 16 | i >>> 16) + a | 0, r += (i ^ a ^ n) + t[6] + 76029189 | 0, r = (r << 23 | r >>> 9) + i | 0, n += (r ^ i ^ a) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + r | 0, a += (n ^ r ^ i) + t[12] - 421815835 | 0, a = (a << 11 | a >>> 21) + n | 0, i += (a ^ n ^ r) + t[15] + 530742520 | 0, i = (i << 16 | i >>> 16) + a | 0, r += (i ^ a ^ n) + t[2] - 995338651 | 0, r = (r << 23 | r >>> 9) + i | 0, n += (i ^ (r | ~a)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + r | 0, a += (r ^ (n | ~i)) + t[7] + 1126891415 | 0, a = (a << 10 | a >>> 22) + n | 0, i += (n ^ (a | ~r)) + t[14] - 1416354905 | 0, i = (i << 15 | i >>> 17) + a | 0, r += (a ^ (i | ~n)) + t[5] - 57434055 | 0, r = (r << 21 | r >>> 11) + i | 0, n += (i ^ (r | ~a)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + r | 0, a += (r ^ (n | ~i)) + t[3] - 1894986606 | 0, a = (a << 10 | a >>> 22) + n | 0, i += (n ^ (a | ~r)) + t[10] - 1051523 | 0, i = (i << 15 | i >>> 17) + a | 0, r += (a ^ (i | ~n)) + t[1] - 2054922799 | 0, r = (r << 21 | r >>> 11) + i | 0, n += (i ^ (r | ~a)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + r | 0, a += (r ^ (n | ~i)) + t[15] - 30611744 | 0, a = (a << 10 | a >>> 22) + n | 0, i += (n ^ (a | ~r)) + t[6] - 1560198380 | 0, i = (i << 15 | i >>> 17) + a | 0, r += (a ^ (i | ~n)) + t[13] + 1309151649 | 0, r = (r << 21 | r >>> 11) + i | 0, n += (i ^ (r | ~a)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + r | 0, a += (r ^ (n | ~i)) + t[11] - 1120210379 | 0, a = (a << 10 | a >>> 22) + n | 0, i += (n ^ (a | ~r)) + t[2] + 718787259 | 0, i = (i << 15 | i >>> 17) + a | 0, r += (a ^ (i | ~n)) + t[9] - 343485551 | 0, r = (r << 21 | r >>> 11) + i | 0, e[0] = n + e[0] | 0, e[1] = r + e[1] | 0, e[2] = i + e[2] | 0, e[3] = a + e[3] | 0;
			}
			function r(e) {
				for (var t = [], n = 0; n < 64; n += 4) t[n >> 2] = e.charCodeAt(n) + (e.charCodeAt(n + 1) << 8) + (e.charCodeAt(n + 2) << 16) + (e.charCodeAt(n + 3) << 24);
				return t;
			}
			function i(e) {
				for (var t = [], n = 0; n < 64; n += 4) t[n >> 2] = e[n] + (e[n + 1] << 8) + (e[n + 2] << 16) + (e[n + 3] << 24);
				return t;
			}
			function a(e) {
				for (var t = e.length, i = [
					1732584193,
					-271733879,
					-1732584194,
					271733878
				], a = 64, o, s, c, l, u; a <= t; a += 64) n(i, r(e.substring(a - 64, a)));
				for (e = e.substring(a - 64), o = e.length, s = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				], a = 0; a < o; a += 1) s[a >> 2] |= e.charCodeAt(a) << (a % 4 << 3);
				if (s[a >> 2] |= 128 << (a % 4 << 3), a > 55) for (n(i, s), a = 0; a < 16; a += 1) s[a] = 0;
				return c = t * 8, c = c.toString(16).match(/(.*?)(.{0,8})$/), l = parseInt(c[2], 16), u = parseInt(c[1], 16) || 0, s[14] = l, s[15] = u, n(i, s), i;
			}
			function o(e) {
				for (var t = e.length, r = [
					1732584193,
					-271733879,
					-1732584194,
					271733878
				], a = 64, o, s, c, l, u; a <= t; a += 64) n(r, i(e.subarray(a - 64, a)));
				for (e = a - 64 < t ? e.subarray(a - 64) : /* @__PURE__ */ new Uint8Array(), o = e.length, s = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				], a = 0; a < o; a += 1) s[a >> 2] |= e[a] << (a % 4 << 3);
				if (s[a >> 2] |= 128 << (a % 4 << 3), a > 55) for (n(r, s), a = 0; a < 16; a += 1) s[a] = 0;
				return c = t * 8, c = c.toString(16).match(/(.*?)(.{0,8})$/), l = parseInt(c[2], 16), u = parseInt(c[1], 16) || 0, s[14] = l, s[15] = u, n(r, s), r;
			}
			function s(e) {
				for (var n = "", r = 0; r < 4; r += 1) n += t[e >> r * 8 + 4 & 15] + t[e >> r * 8 & 15];
				return n;
			}
			function c(e) {
				for (var t = 0; t < e.length; t += 1) e[t] = s(e[t]);
				return e.join("");
			}
			c(a("hello")), typeof ArrayBuffer < "u" && !ArrayBuffer.prototype.slice && (function() {
				function t(e, t) {
					return e = e | 0 || 0, e < 0 ? Math.max(e + t, 0) : Math.min(e, t);
				}
				ArrayBuffer.prototype.slice = function(n, r) {
					var i = this.byteLength, a = t(n, i), o = i, s, c, l, u;
					return r !== e && (o = t(r, i)), a > o ? /* @__PURE__ */ new ArrayBuffer(0) : (s = o - a, c = new ArrayBuffer(s), l = new Uint8Array(c), u = new Uint8Array(this, a, s), l.set(u), c);
				};
			})();
			function l(e) {
				return /[\u0080-\uFFFF]/.test(e) && (e = unescape(encodeURIComponent(e))), e;
			}
			function u(e, t) {
				for (var n = e.length, r = new ArrayBuffer(n), i = new Uint8Array(r), a = 0; a < n; a += 1) i[a] = e.charCodeAt(a);
				return t ? i : r;
			}
			function d(e) {
				return String.fromCharCode.apply(null, new Uint8Array(e));
			}
			function f(e, t, n) {
				var r = new Uint8Array(e.byteLength + t.byteLength);
				return r.set(new Uint8Array(e)), r.set(new Uint8Array(t), e.byteLength), n ? r : r.buffer;
			}
			function p(e) {
				for (var t = [], n = e.length, r = 0; r < n - 1; r += 2) t.push(parseInt(e.substr(r, 2), 16));
				return String.fromCharCode.apply(String, t);
			}
			function m() {
				this.reset();
			}
			return m.prototype.append = function(e) {
				return this.appendBinary(l(e)), this;
			}, m.prototype.appendBinary = function(e) {
				this._buff += e, this._length += e.length;
				for (var t = this._buff.length, i = 64; i <= t; i += 64) n(this._hash, r(this._buff.substring(i - 64, i)));
				return this._buff = this._buff.substring(i - 64), this;
			}, m.prototype.end = function(e) {
				var t = this._buff, n = t.length, r, i = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				], a;
				for (r = 0; r < n; r += 1) i[r >> 2] |= t.charCodeAt(r) << (r % 4 << 3);
				return this._finish(i, n), a = c(this._hash), e && (a = p(a)), this.reset(), a;
			}, m.prototype.reset = function() {
				return this._buff = "", this._length = 0, this._hash = [
					1732584193,
					-271733879,
					-1732584194,
					271733878
				], this;
			}, m.prototype.getState = function() {
				return {
					buff: this._buff,
					length: this._length,
					hash: this._hash.slice()
				};
			}, m.prototype.setState = function(e) {
				return this._buff = e.buff, this._length = e.length, this._hash = e.hash, this;
			}, m.prototype.destroy = function() {
				delete this._hash, delete this._buff, delete this._length;
			}, m.prototype._finish = function(e, t) {
				var r = t, i, a, o;
				if (e[r >> 2] |= 128 << (r % 4 << 3), r > 55) for (n(this._hash, e), r = 0; r < 16; r += 1) e[r] = 0;
				i = this._length * 8, i = i.toString(16).match(/(.*?)(.{0,8})$/), a = parseInt(i[2], 16), o = parseInt(i[1], 16) || 0, e[14] = a, e[15] = o, n(this._hash, e);
			}, m.hash = function(e, t) {
				return m.hashBinary(l(e), t);
			}, m.hashBinary = function(e, t) {
				var n = c(a(e));
				return t ? p(n) : n;
			}, m.ArrayBuffer = function() {
				this.reset();
			}, m.ArrayBuffer.prototype.append = function(e) {
				var t = f(this._buff.buffer, e, !0), r = t.length, a;
				for (this._length += e.byteLength, a = 64; a <= r; a += 64) n(this._hash, i(t.subarray(a - 64, a)));
				return this._buff = a - 64 < r ? new Uint8Array(t.buffer.slice(a - 64)) : /* @__PURE__ */ new Uint8Array(), this;
			}, m.ArrayBuffer.prototype.end = function(e) {
				for (var t = this._buff, n = t.length, r = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				], i = 0, a; i < n; i += 1) r[i >> 2] |= t[i] << (i % 4 << 3);
				return this._finish(r, n), a = c(this._hash), e && (a = p(a)), this.reset(), a;
			}, m.ArrayBuffer.prototype.reset = function() {
				return this._buff = /* @__PURE__ */ new Uint8Array(), this._length = 0, this._hash = [
					1732584193,
					-271733879,
					-1732584194,
					271733878
				], this;
			}, m.ArrayBuffer.prototype.getState = function() {
				var e = m.prototype.getState.call(this);
				return e.buff = d(e.buff), e;
			}, m.ArrayBuffer.prototype.setState = function(e) {
				return e.buff = u(e.buff, !0), m.prototype.setState.call(this, e);
			}, m.ArrayBuffer.prototype.destroy = m.prototype.destroy, m.ArrayBuffer.prototype._finish = m.prototype._finish, m.ArrayBuffer.hash = function(e, t) {
				var n = c(o(new Uint8Array(e)));
				return t ? p(n) : n;
			}, m;
		}));
	})(UE), WE = UE.exports, GE = File.prototype.slice || File.prototype.mozSlice || File.prototype.webkitSlice, KE = class e {
		static create(t, n) {
			new e(t).create(n);
		}
		constructor(e) {
			this.file = e, this.chunkSize = 2097152, this.chunkCount = Math.ceil(this.file.size / this.chunkSize), this.chunkIndex = 0;
		}
		create(e) {
			this.callback = e, this.md5Buffer = new WE.ArrayBuffer(), this.fileReader = new FileReader(), this.fileReader.addEventListener("load", ((e) => this.fileReaderDidLoad(e))), this.fileReader.addEventListener("error", ((e) => this.fileReaderDidError(e))), this.readNextChunk();
		}
		fileReaderDidLoad(e) {
			if (this.md5Buffer.append(e.target.result), !this.readNextChunk()) {
				let e = this.md5Buffer.end(!0), t = btoa(e);
				this.callback(null, t);
			}
		}
		fileReaderDidError(e) {
			this.callback(`Error reading ${this.file.name}`);
		}
		readNextChunk() {
			if (this.chunkIndex < this.chunkCount || this.chunkIndex == 0 && this.chunkCount == 0) {
				let e = this.chunkIndex * this.chunkSize, t = Math.min(e + this.chunkSize, this.file.size), n = GE.call(this.file, e, t);
				return this.fileReader.readAsArrayBuffer(n), this.chunkIndex++, !0;
			}
			return !1;
		}
	}, qE = class {
		constructor(e, t, n, r = {}) {
			this.file = e, this.attributes = {
				filename: e.name,
				content_type: e.type || "application/octet-stream",
				byte_size: e.size,
				checksum: t
			}, this.xhr = new XMLHttpRequest(), this.xhr.open("POST", n, !0), this.xhr.responseType = "json", this.xhr.setRequestHeader("Content-Type", "application/json"), this.xhr.setRequestHeader("Accept", "application/json"), this.xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest"), Object.keys(r).forEach(((e) => {
				this.xhr.setRequestHeader(e, r[e]);
			}));
			let i = OE("csrf-token");
			i != null && this.xhr.setRequestHeader("X-CSRF-Token", i), this.xhr.addEventListener("load", ((e) => this.requestDidLoad(e))), this.xhr.addEventListener("error", ((e) => this.requestDidError(e)));
		}
		get status() {
			return this.xhr.status;
		}
		get response() {
			let { responseType: e, response: t } = this.xhr;
			return e == "json" ? t : JSON.parse(t);
		}
		create(e) {
			this.callback = e, this.xhr.send(JSON.stringify({ blob: this.attributes }));
		}
		requestDidLoad(e) {
			if (this.status >= 200 && this.status < 300) {
				let { response: e } = this, { direct_upload: t } = e;
				delete e.direct_upload, this.attributes = e, this.directUploadData = t, this.callback(null, this.toJSON());
			} else this.requestDidError(e);
		}
		requestDidError(e) {
			this.callback(`Error creating Blob for "${this.file.name}". Status: ${this.status}`);
		}
		toJSON() {
			let e = {};
			for (let t in this.attributes) e[t] = this.attributes[t];
			return e;
		}
	}, JE = class {
		constructor(e) {
			this.blob = e, this.file = e.file;
			let { url: t, headers: n } = e.directUploadData;
			this.xhr = new XMLHttpRequest(), this.xhr.open("PUT", t, !0), this.xhr.responseType = "text";
			for (let e in n) this.xhr.setRequestHeader(e, n[e]);
			this.xhr.addEventListener("load", ((e) => this.requestDidLoad(e))), this.xhr.addEventListener("error", ((e) => this.requestDidError(e)));
		}
		create(e) {
			this.callback = e, this.xhr.send(this.file.slice());
		}
		requestDidLoad(e) {
			let { status: t, response: n } = this.xhr;
			t >= 200 && t < 300 ? this.callback(null, n) : this.requestDidError(e);
		}
		requestDidError(e) {
			this.callback(`Error storing "${this.file.name}". Status: ${this.xhr.status}`);
		}
	}, YE = 0, XE = class {
		constructor(e, t, n, r = {}) {
			this.id = ++YE, this.file = e, this.url = t, this.delegate = n, this.customHeaders = r;
		}
		create(e) {
			KE.create(this.file, ((t, n) => {
				if (t) {
					e(t);
					return;
				}
				let r = new qE(this.file, n, this.url, this.customHeaders);
				NE(this.delegate, "directUploadWillCreateBlobWithXHR", r.xhr), r.create(((t) => {
					if (t) e(t);
					else {
						let t = new JE(r);
						NE(this.delegate, "directUploadWillStoreFileWithXHR", t.xhr), t.create(((t) => {
							t ? e(t) : e(null, r.toJSON());
						}));
					}
				}));
			}));
		}
	}, ZE = class {
		constructor(e, t) {
			this.input = e, this.file = t, this.directUpload = new XE(this.file, this.url, this), this.dispatch("initialize");
		}
		start(e) {
			let t = document.createElement("input");
			t.type = "hidden", t.name = this.input.name, this.input.insertAdjacentElement("beforebegin", t), this.dispatch("start"), this.directUpload.create(((n, r) => {
				n ? (t.parentNode.removeChild(t), this.dispatchError(n)) : t.value = r.signed_id, this.dispatch("end"), e(n);
			}));
		}
		uploadRequestDidProgress(e) {
			let t = e.loaded / e.total * 90;
			t && this.dispatch("progress", { progress: t });
		}
		get url() {
			return this.input.getAttribute("data-direct-upload-url");
		}
		dispatch(e, t = {}) {
			return t.file = this.file, t.id = this.directUpload.id, jE(this.input, `direct-upload:${e}`, { detail: t });
		}
		dispatchError(e) {
			this.dispatch("error", { error: e }).defaultPrevented || alert(e);
		}
		directUploadWillCreateBlobWithXHR(e) {
			this.dispatch("before-blob-request", { xhr: e });
		}
		directUploadWillStoreFileWithXHR(e) {
			this.dispatch("before-storage-request", { xhr: e }), e.upload.addEventListener("progress", ((e) => this.uploadRequestDidProgress(e))), e.upload.addEventListener("loadend", (() => {
				this.simulateResponseProgress(e);
			}));
		}
		simulateResponseProgress(e) {
			let t = 90, n = Date.now(), r = () => {
				let i = Date.now() - n, a = this.estimateResponseTime();
				t = 90 + Math.min(i / a, 1) * 9, this.dispatch("progress", { progress: t }), e.readyState !== XMLHttpRequest.DONE && t < 99 && requestAnimationFrame(r);
			};
			e.addEventListener("loadend", (() => {
				this.dispatch("progress", { progress: 100 });
			})), requestAnimationFrame(r);
		}
		estimateResponseTime() {
			let e = this.file.size, t = 1048576;
			return e < t ? 1e3 : e < 10 * t ? 2e3 : 3e3 + e / t * 50;
		}
	}, QE = "input[type=file][data-direct-upload-url]:not([disabled])", $E = class {
		constructor(e) {
			this.form = e, this.inputs = kE(e, QE).filter(((e) => e.files.length));
		}
		start(e) {
			let t = this.createDirectUploadControllers(), n = () => {
				let r = t.shift();
				r ? r.start(((t) => {
					t ? (e(t), this.dispatch("end")) : n();
				})) : (e(), this.dispatch("end"));
			};
			this.dispatch("start"), n();
		}
		createDirectUploadControllers() {
			let e = [];
			return this.inputs.forEach(((t) => {
				ME(t.files).forEach(((n) => {
					let r = new ZE(t, n);
					e.push(r);
				}));
			})), e;
		}
		dispatch(e, t = {}) {
			return jE(this.form, `direct-uploads:${e}`, { detail: t });
		}
	}, eD = "data-direct-uploads-processing", tD = /* @__PURE__ */ new WeakMap(), nD = !1, setTimeout(HE, 1);
})), iD = class e extends rC {
	static getType() {
		return "action_text_attachment_upload";
	}
	static clone(t) {
		return new e({ ...t }, t.__key);
	}
	static importJSON(t) {
		return new e({ ...t });
	}
	static importDOM() {
		return null;
	}
	constructor(e = {}, t) {
		let { file: n, uploadUrl: r, blobUrlTemplate: i, progress: a, width: o, height: s, uploadError: c, fileName: l, contentType: u } = e;
		super({
			...e,
			contentType: n?.type ?? u
		}, t), this.file = n ?? null, this.fileName = n?.name ?? l, this.uploadUrl = r, this.blobUrlTemplate = i, this.progress = a ?? null, this.width = o, this.height = s, this.uploadError = c;
	}
	createDOM() {
		if (this.uploadError) return this.createDOMForError();
		this.#c();
		let e = this.isPreviewableAttachment && this.uploadUrl != null && this.file != null, t = this.createAttachmentFigure(e);
		if (e) {
			let e = t.appendChild(this.#t());
			EE(this.file, e).then((e) => this.#o(e));
		} else t.appendChild(this.#n());
		return t.appendChild(this.#i()), t.appendChild(this.#a()), t;
	}
	updateDOM(e, t) {
		if (this.uploadError !== e.uploadError) return !0;
		let n = t.querySelector("img");
		if (n && e.altText !== this.altText && (n.alt = this.altText), e.progress !== this.progress) {
			let e = t.querySelector("progress");
			e.value = this.progress ?? 0;
		}
		return !1;
	}
	exportDOM() {
		return { element: null };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			type: "action_text_attachment_upload",
			version: 1,
			fileName: this.fileName,
			contentType: this.contentType,
			uploadUrl: this.uploadUrl,
			blobUrlTemplate: this.blobUrlTemplate,
			progress: this.progress,
			width: this.width,
			height: this.height,
			uploadError: this.uploadError
		};
	}
	get #e() {
		return this.progress !== null;
	}
	#t() {
		return q("img", { alt: this.altText });
	}
	#n() {
		return q("span", {
			className: "attachment__icon",
			textContent: this.#r()
		});
	}
	#r() {
		return (this.fileName || "").split(".").pop().toLowerCase();
	}
	#i() {
		let e = q("figcaption", { className: "attachment__caption" }), t = q("span", {
			className: "attachment__name",
			textContent: this.caption || this.fileName || ""
		});
		if (e.appendChild(t), this.file) {
			let t = q("span", {
				className: "attachment__size",
				textContent: By(this.file.size)
			});
			e.appendChild(t);
		}
		return e;
	}
	#a() {
		return q("progress", {
			value: this.progress ?? 0,
			max: 100
		});
	}
	#o({ width: e, height: t }) {
		this.#s || this.patchAndRewriteHistory({
			width: e,
			height: t
		});
	}
	get #s() {
		return !!(this.width && this.height);
	}
	async #c() {
		if (this.#e || !this.uploadUrl || !this.file) return;
		this.#p();
		let { DirectUpload: e } = await Promise.resolve().then(() => (rD(), DE)), t = new e(this.file, this.uploadUrl, this);
		t.delegate = this.#l(), this.#v("lexxy:upload-start", { file: this.file }), t.create((e, t) => {
			this.#u(), e ? (this.#v("lexxy:upload-end", {
				file: this.file,
				error: e
			}), this.#g(e)) : (this.#v("lexxy:upload-end", {
				file: this.file,
				error: null
			}), this.editor.update(() => {
				this.$showUploadedAttachment(t);
			}));
		});
	}
	#l() {
		let e = tp.global.get("authenticatedUploads");
		return {
			directUploadWillCreateBlobWithXHR: (t) => {
				e && (t.withCredentials = !0);
			},
			directUploadWillStoreFileWithXHR: (t) => {
				e && (t.withCredentials = !0), this.#d(t), t.upload.addEventListener("progress", (e) => this.#m(e, t));
			}
		};
	}
	#u() {
		this.#f?.uploadRequests.forget(this.getKey());
	}
	#d(e) {
		this.#f?.uploadRequests.track(this.getKey(), e);
	}
	get #f() {
		return this.editor.getRootElement()?.closest("lexxy-editor");
	}
	#p() {
		this.#h(1);
	}
	#m(e, t) {
		let n = Math.round(e.loaded / e.total * 100);
		try {
			this.#h(n), this.#v("lexxy:upload-progress", {
				file: this.file,
				progress: n
			});
		} catch {
			t.abort();
		}
	}
	#h(e) {
		this.patchAndRewriteHistory({ progress: e });
	}
	#g(e) {
		console.warn(`Upload error for ${this.file?.name ?? "file"}: ${e}`), this.patchAndRewriteHistory({ uploadError: !0 });
	}
	$showUploadedAttachment(e) {
		let t = this.isPreviewableImage && this.file ? URL.createObjectURL(this.file) : null, n = this.#_(e, t);
		return this.replaceAndRewriteHistory(n), n.getKey();
	}
	#_(e, t) {
		return new aD(this, e, t).toAttachmentNode();
	}
	#v(e, t) {
		let n = this.editor.getElementByKey(this.getKey());
		n && jp(n, e, t);
	}
}, aD = class {
	constructor(e, t, n) {
		this.uploadNode = e, this.blob = t, this.previewSrc = n;
	}
	toAttachmentNode() {
		return new rC({
			...this.uploadNode,
			...this.#e,
			src: this.#t,
			previewSrc: this.previewSrc,
			pendingPreview: !!this.blob.pending_preview
		});
	}
	get #e() {
		let { blob: e } = this;
		return {
			sgid: e.attachable_sgid,
			contentType: e.content_type,
			fileName: e.filename,
			fileSize: e.byte_size,
			previewable: e.previewable,
			previewStatusUrl: e.preview_status_url,
			width: e.preview_width,
			height: e.preview_height
		};
	}
	get #t() {
		return this.blob.preview_url || (this.blob.previewable ? this.blob.url : this.#n);
	}
	get #n() {
		return this.uploadNode.blobUrlTemplate.replace(":signed_id", this.blob.signed_id).replace(":filename", encodeURIComponent(this.blob.filename));
	}
};
function oD(...e) {
	return new iD(...e);
}
var sD = class {
	constructor(e) {
		this.selection = e;
	}
}, cD = [
	class extends sD {
		static handles(e) {
			return gm(e.anchor?.getNode(), qb);
		}
		insertNodes(e) {
			this.selection.isCollapsed() || this.selection.removeText(), Lf(this.selection);
			let t = this.selection.focus.getNode(), n = gm(t, qb), r = Tc(n, (t.is(n) ? 0 : t.getIndexWithinParent()) + 1, "previous"), i = new Set(e.filter((e) => e.isAttached())), a = [];
			for (let t of e) {
				if (i.has(t)) {
					if (!t.isAttached()) continue;
				} else if (!this.#e(t)) {
					a.push(t);
					continue;
				}
				r.getNodeAtCaret() && N(t) && r.insert(lc()), r.insert(this.#n(t));
			}
			(this.#t(n, a) ?? r.getNodeAtCaret())?.selectEnd();
		}
		#e(e) {
			return O(e) || F(e);
		}
		#t(e, t) {
			let n = e;
			for (let e of t) n.insertAfter(e), n = e;
			return t.at(-1);
		}
		#n(e) {
			return F(e) ? e : (e.remove(), mo(e.getTextContent()));
		}
	},
	class extends sD {
		static handles(e) {
			let t = e?.anchor?.getNode();
			return Zy(t) && !my(t);
		}
		insertNodes(e) {
			let t = this.selection.anchor.getNode(), n = I();
			t.append(n), n.selectStart().insertNodes(e);
		}
	},
	class extends sD {
		static handles(e) {
			return A(e) && e.getNodes().length > 0;
		}
		insertNodes(e) {
			let t = this.selection.getNodes().at(-1);
			for (let n of e) {
				let e = this.#e(t) ? $y(n) : n;
				t = t.insertAfter(e);
			}
		}
		#e(e) {
			return e.is(e.getTopLevelElement());
		}
	},
	class extends sD {
		static handles(e) {
			return k(e) && gm(e.anchor.getNode(), rv);
		}
		insertNodes(e) {
			e.some((e) => this.#a(e)) ? this.#e(e) : this.selection.insertNodes(e);
		}
		#e(e) {
			this.selection.isCollapsed() || this.selection.removeText();
			let t = this.selection.anchor.getNode(), n = this.#n(t);
			if (!n) {
				this.selection.insertNodes(e);
				return;
			}
			let r = this.#r(t, n), [i, a] = ku(n, this.#t(r));
			r && cb(r) && r.remove();
			let o = i ?? a;
			for (let t of e) o.insertAfter(t), o = t;
			this.#i(i), this.#i(a), e.at(-1).selectNext();
		}
		#t(e) {
			if (!e) return this.selection.anchor.offset;
			let t = cb(e) ? e.getPreviousSibling() : e;
			return t ? t.getIndexWithinParent() + 1 : 0;
		}
		#n(e) {
			return [e, ...e.getParents()].reverse().find(Y);
		}
		#r(e, t) {
			return [e, ...e.getParents()].find((e) => J(e) && e.getParent()?.is(t));
		}
		#i(e) {
			Y(e) && e.isEmpty() && e.remove();
		}
		#a(e) {
			return P(e) && !e.isInline();
		}
	},
	class extends sD {
		static handles(e) {
			return kb(e);
		}
		insertNodes(e) {
			Kn(this.selection), this.selection.insertNodes(e);
		}
	}
];
sD.for = (e) => {
	let t = cD.find((t) => t.handles(e));
	return t ? new t(e) : e;
};
var lD = sD, uD = class {
	constructor(e) {
		this.doc = e;
	}
	format() {
		for (let e of this.#e()) this.#r(e);
	}
	#e() {
		let e = [], t = /* @__PURE__ */ new Set();
		for (let n of this.doc.querySelectorAll("p[style*='mso-list']")) {
			if (t.has(n) || this.#s(n) === null) continue;
			let r = [], i = n;
			for (; i;) r.push(i), t.add(i), i = this.#t(i);
			e.push(r);
		}
		return e;
	}
	#t(e) {
		let t = e.nextSibling;
		for (; t && this.#n(t);) t = t.nextSibling;
		return t && t.nodeType === Node.ELEMENT_NODE && this.#s(t) !== null ? t : null;
	}
	#n(e) {
		return e.nodeType === Node.COMMENT_NODE || e.nodeType === Node.TEXT_NODE && e.textContent.trim() === "";
	}
	#r(e) {
		let t = e.map((e) => this.#s(e)), n = Math.min(...t), r = [], i = [];
		e.forEach((e, a) => {
			let o = t[a] - n + 1, s = this.#a(e);
			for (; i.length > o;) i.pop();
			for (i.length === o && i[o - 1].tagName !== s.toUpperCase() && i.pop(); i.length < o;) {
				let e = this.doc.createElement(s);
				i.length === 0 ? r.push(e) : this.#i(i[i.length - 1]).appendChild(e), i.push(e);
			}
			i[i.length - 1].appendChild(this.#o(e));
		}), e[0].replaceWith(...r);
		for (let t of e.slice(1)) t.remove();
	}
	#i(e) {
		return e.lastElementChild || e.appendChild(this.doc.createElement("li")), e.lastElementChild;
	}
	#a(e) {
		let t = e.querySelector("[style*='mso-list:Ignore']")?.textContent || "";
		return /\d/.test(t) || /^\(?[A-Za-z]+[.)]/.test(t) ? "ol" : "ul";
	}
	#o(e) {
		for (let t of e.querySelectorAll("[style*='mso-list:Ignore']")) t.remove();
		let t = this.doc.createElement("li");
		return t.append(...e.childNodes), t;
	}
	#s(e) {
		let t = /mso-list:[^;"']*\blevel(\d+)/.exec(e.getAttribute("style") || "");
		return t ? parseInt(t[1], 10) : null;
	}
}, dD = { p: ["margin-top", "margin-bottom"] }, fD = class {
	constructor(e) {
		this.doc = e;
	}
	format() {
		return this.#e(), this.#t(), this.#n(), this.#r(), new uD(this.doc).format(), this.#i(), this.#o(), this.#s(), this.#h(), this.doc;
	}
	#e() {
		let e = this.#c();
		if (e.length !== 0) for (let [t, n] of Object.entries(dD)) for (let r of this.doc.querySelectorAll(t)) this.#l(r, n, e);
	}
	#t() {
		for (let e of this.doc.querySelectorAll("style")) e.remove();
	}
	#n() {
		for (let e of this.doc.querySelectorAll("a")) {
			let t = e.getAttribute("href") || "";
			(t === "" || t === "#") && e.replaceWith(...e.childNodes);
		}
	}
	#r() {
		for (let e of this.doc.querySelectorAll("td, th")) e.style.removeProperty("background-color"), e.style.removeProperty("background"), e.style.removeProperty("color");
	}
	#i() {
		for (let e of this.doc.querySelectorAll("ol, ul")) {
			let t = this.#a(e);
			for (; t;) t.replaceWith(...t.childNodes), t = this.#a(e);
		}
	}
	#a(e) {
		for (let t of e.children) if (t.tagName !== "LI" && !this.#p(t) && this.#m(t)) return t;
		return null;
	}
	#o() {
		for (let e of this.doc.querySelectorAll("ol, ul")) for (let t of Array.from(e.children)) {
			if (t.tagName !== "OL" && t.tagName !== "UL") continue;
			let e = t.previousElementSibling;
			e && e.tagName === "LI" && e.appendChild(t);
		}
	}
	#s() {
		for (let e of this.doc.querySelectorAll("ol, ul")) {
			let t = this.#f(e);
			for (; t;) this.#m(t) ? t.replaceWith(...t.childNodes) : t.remove(), t = this.#f(e);
		}
	}
	#c() {
		let e = Array.from(this.doc.querySelectorAll("style"), (e) => e.textContent).join("\n");
		if (e.trim() === "") return [];
		let t = new CSSStyleSheet();
		t.replaceSync(e);
		let n = [];
		for (let e of t.cssRules) e instanceof CSSStyleRule && n.push(e);
		return n;
	}
	#l(e, t, n) {
		for (let r of t) if (e.style.getPropertyValue(r) === "") {
			let t = this.#u(n, e, r);
			t && this.#d(e, r, t);
		}
	}
	#u(e, t, n) {
		let r = /* @__PURE__ */ new Set();
		for (let i of e) {
			let e = i.style.getPropertyValue(n);
			e !== "" && t.matches(i.selectorText) && r.add(e);
		}
		return r.size === 1 ? r.values().next().value : null;
	}
	#d(e, t, n) {
		let r = e.getAttribute("style"), i = `${t}:${n}`;
		r === null || r.trim() === "" ? e.setAttribute("style", i) : e.setAttribute("style", `${r.replace(/;\s*$/, "")};${i}`);
	}
	#f(e) {
		for (let t of e.childNodes) if (t.nodeType !== Node.ELEMENT_NODE || t.tagName !== "LI") return t;
		return null;
	}
	#p(e) {
		return e.nodeType === Node.ELEMENT_NODE && (e.tagName === "OL" || e.tagName === "UL");
	}
	#m(e) {
		return e.nodeType === Node.ELEMENT_NODE && e.querySelector("li") !== null;
	}
	#h() {
		for (let e of this.doc.querySelectorAll("img[data-emoji]")) {
			let t = e.dataset.emoji;
			t === e.alt && e.replaceWith(t);
		}
	}
}, pD = class {
	constructor(e) {
		this.editorElement = e, this.editor = e.editor;
	}
	dispose() {
		this.editorElement = null, this.editor = null;
	}
	get selection() {
		return this.editorElement.selection;
	}
	insertHtml(e, { tag: t } = {}) {
		this.insertDOM(Op(e), { tag: t });
	}
	insertDOM(e, { tag: t } = {}) {
		this.editor.update(() => {
			Zl("paste") && this.#a(e);
			let t = this.editorElement.$generateNodesFromDOM(e);
			Zl("paste") && this.#o(t) || this.#_(t) || this.insertAtCursor(...t);
		}, { tag: t });
	}
	insertText(e, { tag: t } = {}) {
		this.editor.update(() => {
			let t = I();
			e.split(/\r\n|\r|\n/).forEach((e, n) => {
				n > 0 && t.append(lc()), t.append(mo(e));
			}), this.insertAtCursor(t);
		}, { tag: t });
	}
	insertAtCursor(...e) {
		let t = this.#i();
		lD.for(t).insertNodes(e);
	}
	applyParagraphFormat() {
		let e = j();
		k(e) && (mb(e, (e) => _m(e)), Bf(e, () => I(), mD));
	}
	applyHeadingFormat(e) {
		let t = j();
		k(t) && (mb(t), Bf(t, () => yy(e), mD));
	}
	applyUnorderedListFormat() {
		this.#l("bullet", mv);
	}
	applyOrderedListFormat() {
		this.#l("number", hv);
	}
	clearFormatting() {
		let e = j();
		k(e) && (If((e) => {
			e.setFormat(0), e.setStyle("");
		}), e.setStyle(""), e.format = 0, I_(null), this.#h(e).filter(my).forEach((e) => this.#v(e)), Bf(e, () => I(), (e, t) => t.setFormat("").setIndent(0).setStyle("")));
	}
	toggleCodeBlock() {
		let e = j();
		if (!k(e) || this.#s(Jb("plain"))) return;
		let t = this.#m(e);
		if (t.every(Yb)) t.forEach((e) => this.#c(e));
		else {
			mb(e);
			let t = this.#g(this.#m(e));
			if (t.length === 0) return;
			let n = Jb("plain");
			t.at(-1).insertAfter(n), n.selectEnd(), this.insertAtCursor(...t);
		}
	}
	toggleBlockquote() {
		let e = j();
		if (!k(e) || this.#s(py())) return;
		let t = this.#h(e);
		if (t.length > 0 && t.every(my)) t.forEach((e) => this.#v(e));
		else {
			t.filter(my).forEach((e) => this.#v(e)), mb(e);
			let n = this.#h(e);
			if (n.length === 0) return;
			let r = py();
			n[0].insertBefore(r), n.forEach((e) => r.append(e));
		}
	}
	hasSelectedText() {
		let e = !1;
		return this.editor.read(() => {
			let t = j();
			e = k(t) && !t.isCollapsed();
		}), e;
	}
	createLink(e) {
		let t = null;
		return this.editor.update(() => {
			let n = mo(e), r = A_(e);
			r.append(n);
			let i = j();
			k(i) && (lD.for(i).insertNodes([r]), t = r.getKey());
		}), t;
	}
	createLinkWithSelectedText(e) {
		this.hasSelectedText() && this.editor.update(() => {
			I_(null), I_(e);
		});
	}
	textBackUntil(e) {
		let t = "";
		return this.editor.getEditorState().read(() => {
			let n = j();
			if (!n || !n.isCollapsed()) return;
			let r = n.anchor, i = r.getNode();
			if (!O(i)) return;
			let a = i.getTextContent(), o = r.offset, s = a.slice(0, o).lastIndexOf(e);
			s !== -1 && (t = a.slice(s + e.length, this.#e(a, o)));
		}), t;
	}
	#e(e, t) {
		for (let n = t; n < e.length; n++) if (this.#t(e, n)) return n;
		return e.length;
	}
	#t(e, t) {
		let n = e[t];
		return /\s/.test(n) ? !0 : /\p{P}/u.test(n) ? !(this.#n(e[t - 1]) && this.#n(e[t + 1])) : !1;
	}
	#n(e) {
		return e != null && /[\p{L}\p{N}]/u.test(e);
	}
	containsTextBackUntil(e) {
		let t = !1;
		return this.editor.getEditorState().read(() => {
			let n = j();
			if (!n || !n.isCollapsed()) return;
			let r = n.anchor, i = r.getNode();
			if (!O(i)) return;
			let a = i.getTextContent(), o = r.offset;
			t = a.slice(0, o).includes(e);
		}), t;
	}
	replaceTextBackUntil(e, t) {
		t = Array.isArray(t) ? t : [t];
		let { anchorNode: n, offset: r } = this.#y();
		if (!n) return;
		let i = this.#b(n, r, e);
		i !== -1 && this.#x(n, i, e, t);
	}
	uploadFiles(e, { selectLast: t, altText: n } = {}) {
		if (!this.editorElement) return;
		if (!this.editorElement.supportsAttachments) {
			console.warn("This editor does not supports attachments (it's configured with [attachments=false])");
			return;
		}
		let r = Array.from(e).filter((e) => this.editorElement.acceptsFile(e));
		this.editor.update(() => {
			let i = wE.for(this.editorElement, r);
			i.$uploadFiles(), n && e.length === 1 && i.nodes.length === 1 && (i.nodes[0].getWritable().altText = n), t && i.nodes?.length && (i.nodes.at(-1).selectEnd(), this.#D());
		});
	}
	$createUploadNode(e) {
		return oD({
			file: e,
			uploadUrl: this.editorElement.directUploadUrl,
			blobUrlTemplate: this.editorElement.blobUrlTemplate,
			contentType: e.type
		});
	}
	$createPendingUploadNode(e) {
		return oD({
			file: e,
			uploadUrl: null,
			blobUrlTemplate: this.editorElement.blobUrlTemplate,
			contentType: e.type
		});
	}
	insertPendingAttachment(e) {
		if (!this.editorElement.supportsAttachments) return null;
		let t = null;
		return this.editor.update(() => {
			let n = this.$createPendingUploadNode(e);
			this.insertAtCursor(n), t = n.getKey();
		}, {
			discrete: !0,
			tag: Ia
		}), t ? this.#r(t) : null;
	}
	insertPendingAttachments(e) {
		let t = Array.from(e);
		if (!this.editorElement.supportsAttachments || t.length === 0) return [];
		let n = [];
		return this.editor.update(() => {
			let e = wE.for(this.editorElement, t, { pending: !0 });
			e.$uploadFiles(), n = (e.nodes ?? []).map((e) => e.getKey());
		}, {
			discrete: !0,
			tag: Ia
		}), n.map((e) => this.#r(e));
	}
	#r(e) {
		let t = this.editor, n = e;
		return {
			setAttributes(e) {
				t.update(() => {
					let t = L(n);
					if (!(t instanceof iD)) return;
					let r = t.$showUploadedAttachment(e);
					r && (n = r);
				}, { tag: La });
			},
			setUploadProgress(e) {
				t.update(() => {
					let t = L(n);
					t instanceof iD && (t.getWritable().progress = e);
				}, { tag: La });
			},
			remove() {
				t.update(() => {
					let e = L(n);
					e && e.remove();
				});
			}
		};
	}
	replaceNodeWithHTML(e, t, n = {}) {
		this.editor.update(() => {
			let r = L(e);
			if (!r) return;
			let i = j(), a = !1;
			if (k(i)) {
				let e = i.getNodes();
				a = e.includes(r) || e.some((e) => e.getParent() === r), a && R(null);
			}
			let o = n.attachment ? this.#T(t, n.attachment) : this.#E(t);
			r.replace(o), a && o.selectEnd();
		});
	}
	insertHTMLBelowNode(e, t, n = {}) {
		this.editor.update(() => {
			let r = L(e);
			if (!r) return;
			let i = r.getTopLevelElement() || r, a = n.attachment ? this.#T(t, n.attachment) : this.#E(t);
			i.insertAfter(a);
		});
	}
	#i() {
		let e = j();
		return A(e) && e.getNodes().length === 0 ? Cl().selectEnd() : e ?? Cl().selectEnd();
	}
	#a(e) {
		new fD(e).format();
	}
	#o(e) {
		return this.editor.dispatchCommand(Kr, {
			nodes: e,
			selection: j()
		});
	}
	#s(e) {
		let t = j();
		if (!k(t)) return !1;
		let n = t.anchor.getNode();
		return B(n) ? (n.append(e), e.selectEnd(), !0) : !1;
	}
	#c(e) {
		let t = e.getChildren(), n = [[]];
		for (let e of t) F(e) ? n.push([]) : n[n.length - 1].push(e.getTextContent());
		for (let t of n) {
			let n = I(), r = t.join("");
			r && n.append(mo(r)), e.insertBefore(n);
		}
		e.remove();
	}
	#l(e, t) {
		this.selection.isInsideBlockQuote ? this.#u(e) : (this.#p(), this.editor.dispatchCommand(t));
	}
	#u(e) {
		for (let t of jb(this.#d())) this.#f(t, e);
	}
	#d() {
		let e = j();
		return k(e) ? this.#g(this.#m(e)).filter((e) => my(e.getParent())) : [];
	}
	#f(e, t) {
		let n = fv(t);
		e[0].insertBefore(n);
		for (let t of e) {
			let e = sv();
			Y(t) ? e.append(...t.getChildren().flatMap((e) => e.getChildren())) : e.append(...t.getChildren()), n.append(e), t.remove();
		}
	}
	#p() {
		if (this.selection.isInsideList) return;
		let e = j();
		k(e) && (mb(e), pb(e));
	}
	#m(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e.getNodes()) t.add(_m(n));
		return Array.from(t);
	}
	#h(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e.getNodes()) {
			let e = n.getTopLevelElement();
			for (; my(e?.getParent());) e = e.getParent();
			e && t.add(e);
		}
		return Array.from(t);
	}
	#g(e) {
		return e.filter((t) => e.every((e) => e === t || !t.getParents().includes(e)));
	}
	#_(e) {
		if (e.every(aC)) {
			let t = wE.for(this.editorElement, []);
			return t.nodes = e, t.$insertUploadNodes(), !0;
		}
	}
	#v(e) {
		let t = e.getChildren();
		t.length == 0 ? e.insertBefore(I()) : t.forEach((t) => {
			if (O(t) && t.getTextContent().trim() !== "") {
				let n = I();
				n.append(t), e.insertBefore(n);
			} else F(t) || e.insertBefore(t);
		}), e.remove();
	}
	#y() {
		let e = j();
		if (!e || !e.isCollapsed()) return {
			anchorNode: null,
			offset: 0
		};
		let t = e.anchor, n = t.getNode();
		return O(n) ? {
			anchorNode: n,
			offset: t.offset
		} : {
			anchorNode: null,
			offset: 0
		};
	}
	#b(e, t, n) {
		return t === 0 ? -1 : e.getTextContent().lastIndexOf(n, t - 1);
	}
	#x(e, t, n, r) {
		let i = e.getTextContent(), a = i.slice(0, t), o = i.slice(t + n.length), s = this.#S(e, a), c = this.#S(e, o || " ");
		e.replace(s), this.#C(s, r).insertAfter(c), this.#w(c.getParentOrThrow());
		let l = +!o;
		c.select(l, l);
	}
	#S(e, t) {
		return mo(t).setFormat(e.getFormat()).setDetail(e.getDetail()).setMode(e.getMode()).setStyle(e.getStyle());
	}
	#C(e, t) {
		let n = e;
		for (let e of t) n.insertAfter(e), n = e;
		return n;
	}
	#w(e) {
		if (Pc(e) && this.editorElement.supportsMultiLine) {
			let t = e.getChildren(), n = t[t.length - 1], r = t[t.length - 2];
			O(n) && n.getTextContent() === "" && r && !O(r) && e.append(lc());
		}
	}
	#T(e, t = {}) {
		let n = typeof t == "object" ? t : {}, r = n.contentType || "text/html";
		return this.editorElement.permitsAttachmentContentType(r) ? new Wy({
			sgid: n.sgid || null,
			contentType: r,
			innerHtml: e
		}) : this.#E(e);
	}
	#E(e) {
		return this.editorElement.$generateNodesFromDOM(Op(e))[0] || I();
	}
	#D() {
		let e = j();
		if (!k(e)) return;
		let t = e.anchor.getNode();
		if (!Zy(t)) return;
		let n = I();
		t.append(n), n.selectStart();
	}
};
function mD(e, t) {
	Rf(e, t), J(e) && t.setIndent(0);
}
function hD() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var gD = hD();
function _D(e) {
	gD = e;
}
var vD = { exec: () => null };
function yD(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(bD.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var bD = {
	codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceTabs: /^\t+/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] /,
	listReplaceTask: /^\[[ xX]\] +/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
	hrRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
	fencesBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
	headingBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
	htmlBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, xD = /^(?:[ \t]*(?:\n|$))+/, SD = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, CD = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, wD = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, TD = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, ED = /(?:[*+-]|\d{1,9}[.)])/, DD = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, OD = yD(DD).replace(/bull/g, ED).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), kD = yD(DD).replace(/bull/g, ED).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), AD = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, jD = /^[^\n]+/, MD = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, ND = yD(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", MD).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), PD = yD(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, ED).getRegex(), FD = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", ID = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, LD = yD("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", ID).replace("tag", FD).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), RD = yD(AD).replace("hr", wD).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", FD).getRegex(), zD = {
	blockquote: yD(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", RD).getRegex(),
	code: SD,
	def: ND,
	fences: CD,
	heading: TD,
	hr: wD,
	html: LD,
	lheading: OD,
	list: PD,
	newline: xD,
	paragraph: RD,
	table: vD,
	text: jD
}, BD = yD("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", wD).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", FD).getRegex(), VD = {
	...zD,
	lheading: kD,
	table: BD,
	paragraph: yD(AD).replace("hr", wD).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", BD).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", FD).getRegex()
}, HD = {
	...zD,
	html: yD("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", ID).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: vD,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: yD(AD).replace("hr", wD).replace("heading", " *#{1,6} *[^\n]").replace("lheading", OD).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, UD = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, WD = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, GD = /^( {2,}|\\)\n(?!\s*$)/, KD = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, qD = /[\p{P}\p{S}]/u, JD = /[\s\p{P}\p{S}]/u, YD = /[^\s\p{P}\p{S}]/u, XD = yD(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, JD).getRegex(), ZD = /(?!~)[\p{P}\p{S}]/u, QD = /(?!~)[\s\p{P}\p{S}]/u, $D = /(?:[^\s\p{P}\p{S}]|~)/u, eO = yD(/link|code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<!`)(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("code", /(?<!`)(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), tO = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, nO = yD(tO, "u").replace(/punct/g, qD).getRegex(), rO = yD(tO, "u").replace(/punct/g, ZD).getRegex(), iO = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", aO = yD(iO, "gu").replace(/notPunctSpace/g, YD).replace(/punctSpace/g, JD).replace(/punct/g, qD).getRegex(), oO = yD(iO, "gu").replace(/notPunctSpace/g, $D).replace(/punctSpace/g, QD).replace(/punct/g, ZD).getRegex(), sO = yD("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, YD).replace(/punctSpace/g, JD).replace(/punct/g, qD).getRegex(), cO = yD(/\\(punct)/, "gu").replace(/punct/g, qD).getRegex(), lO = yD(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), uO = yD(ID).replace("(?:-->|$)", "-->").getRegex(), dO = yD("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", uO).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), fO = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, pO = yD(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", fO).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), mO = yD(/^!?\[(label)\]\[(ref)\]/).replace("label", fO).replace("ref", MD).getRegex(), hO = yD(/^!?\[(ref)\](?:\[\])?/).replace("ref", MD).getRegex(), gO = yD("reflink|nolink(?!\\()", "g").replace("reflink", mO).replace("nolink", hO).getRegex(), _O = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, vO = {
	_backpedal: vD,
	anyPunctuation: cO,
	autolink: lO,
	blockSkip: eO,
	br: GD,
	code: WD,
	del: vD,
	emStrongLDelim: nO,
	emStrongRDelimAst: aO,
	emStrongRDelimUnd: sO,
	escape: UD,
	link: pO,
	nolink: hO,
	punctuation: XD,
	reflink: mO,
	reflinkSearch: gO,
	tag: dO,
	text: KD,
	url: vD
}, yO = {
	...vO,
	link: yD(/^!?\[(label)\]\((.*?)\)/).replace("label", fO).getRegex(),
	reflink: yD(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", fO).getRegex()
}, bO = {
	...vO,
	emStrongRDelimAst: oO,
	emStrongLDelim: rO,
	url: yD(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", _O).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: yD(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", _O).getRegex()
}, xO = {
	...bO,
	br: yD(GD).replace("{2,}", "*").getRegex(),
	text: yD(bO.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, SO = {
	normal: zD,
	gfm: VD,
	pedantic: HD
}, CO = {
	normal: vO,
	gfm: bO,
	breaks: xO,
	pedantic: yO
}, wO = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, TO = (e) => wO[e];
function EO(e, t) {
	if (t) {
		if (bD.escapeTest.test(e)) return e.replace(bD.escapeReplace, TO);
	} else if (bD.escapeTestNoEncode.test(e)) return e.replace(bD.escapeReplaceNoEncode, TO);
	return e;
}
function DO(e) {
	try {
		e = encodeURI(e).replace(bD.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function OO(e, t) {
	let n = e.replace(bD.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(bD.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(bD.slashPipe, "|");
	return n;
}
function kO(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function AO(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && (n--, n < 0)) return r;
	return n > 0 ? -2 : -1;
}
function jO(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1");
	r.state.inLink = !0;
	let c = {
		type: e[0].charAt(0) === "!" ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: r.inlineTokens(s)
	};
	return r.state.inLink = !1, c;
}
function MO(e, t, n) {
	let r = e.match(n.other.indentCodeCompensation);
	if (r === null) return t;
	let i = r[1];
	return t.split("\n").map((e) => {
		let t = e.match(n.other.beginningSpace);
		if (t === null) return e;
		let [r] = t;
		return r.length >= i.length ? e.slice(i.length) : e;
	}).join("\n");
}
var NO = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || gD;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = t[0].replace(this.rules.other.codeRemoveIndent, "");
			return {
				type: "code",
				raw: t[0],
				codeBlockStyle: "indented",
				text: this.options.pedantic ? e : kO(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = MO(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = kO(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: t[0],
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: kO(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = kO(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code") break;
				if (u?.type === "blockquote") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.blockquote(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - t.raw.length) + o.raw, r = r.substring(0, r.length - t.text.length) + o.text;
					break;
				}
				if (u?.type === "list") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.list(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - u.raw.length) + o.raw, r = r.substring(0, r.length - t.raw.length) + o.raw, e = a.substring(i.at(-1).raw.length).split("\n");
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = t[1].trim(), r = n.length > 1, i = {
				type: "list",
				raw: "",
				ordered: r,
				start: r ? +n.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
			let a = this.rules.other.listItemRegex(n), o = !1;
			for (; e;) {
				let n = !1, r = "", s = "";
				if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
				r = t[0], e = e.substring(r.length);
				let c = t[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e) => " ".repeat(3 * e.length)), l = e.split("\n", 1)[0], u = !c.trim(), d = 0;
				if (this.options.pedantic ? (d = 2, s = c.trimStart()) : u ? d = t[1].length + 1 : (d = t[2].search(this.rules.other.nonSpaceChar), d = d > 4 ? 1 : d, s = c.slice(d), d += t[1].length), u && this.rules.other.blankLine.test(l) && (r += l + "\n", e = e.substring(l.length + 1), n = !0), !n) {
					let t = this.rules.other.nextBulletRegex(d), n = this.rules.other.hrRegex(d), i = this.rules.other.fencesBeginRegex(d), a = this.rules.other.headingBeginRegex(d), o = this.rules.other.htmlBeginRegex(d);
					for (; e;) {
						let f = e.split("\n", 1)[0], p;
						if (l = f, this.options.pedantic ? (l = l.replace(this.rules.other.listReplaceNesting, "  "), p = l) : p = l.replace(this.rules.other.tabCharGlobal, "    "), i.test(l) || a.test(l) || o.test(l) || t.test(l) || n.test(l)) break;
						if (p.search(this.rules.other.nonSpaceChar) >= d || !l.trim()) s += "\n" + p.slice(d);
						else {
							if (u || c.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i.test(c) || a.test(c) || n.test(c)) break;
							s += "\n" + l;
						}
						!u && !l.trim() && (u = !0), r += f + "\n", e = e.substring(f.length + 1), c = p.slice(d);
					}
				}
				i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(r) && (o = !0));
				let f = null, p;
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s), f && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
					type: "list_item",
					raw: r,
					task: !!f,
					checked: p,
					loose: !1,
					text: s,
					tokens: []
				}), i.raw += r;
			}
			let s = i.items.at(-1);
			if (s) s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
			else return;
			i.raw = i.raw.trimEnd();
			for (let e = 0; e < i.items.length; e++) if (this.lexer.state.top = !1, i.items[e].tokens = this.lexer.blockTokens(i.items[e].text, []), !i.loose) {
				let t = i.items[e].tokens.filter((e) => e.type === "space");
				i.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			if (i.loose) for (let e = 0; e < i.items.length; e++) i.items[e].loose = !0;
			return i;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) return {
			type: "html",
			block: !0,
			raw: t[0],
			pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
			text: t[0]
		};
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			let e = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: t[0],
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = OO(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: t[0],
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(OO(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) return {
			type: "heading",
			raw: t[0],
			depth: t[2].charAt(0) === "=" ? 1 : 2,
			text: t[1],
			tokens: this.lexer.inline(t[1])
		};
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let e = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e)) {
				if (!this.rules.other.endAngleBracket.test(e)) return;
				let t = kO(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = AO(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let n = t[2], r = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(n);
				e && (n = e[1], r = e[3]);
			} else r = t[3] ? t[3].slice(1, -1) : "";
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), jO(t, {
				href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
				title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let e = t[(n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
			if (!e) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return jO(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!(!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !i) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if (o -= a, o > 0) continue;
				a = Math.min(a, a + o + s);
				let t = [...r[0]][0].length, c = e.slice(0, n + r.index + t + a);
				if (Math.min(n, a) % 2) {
					let e = c.slice(1, -1);
					return {
						type: "em",
						raw: c,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let l = c.slice(2, -2);
				return {
					type: "strong",
					raw: c,
					text: l,
					tokens: this.lexer.inlineTokens(l)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e) {
		let t = this.rules.inline.del.exec(e);
		if (t) return {
			type: "del",
			raw: t[0],
			text: t[2],
			tokens: this.lexer.inlineTokens(t[2])
		};
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: t[0],
				escaped: e
			};
		}
	}
}, PO = class e {
	tokens;
	options;
	state;
	tokenizer;
	inlineQueue;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || gD, this.options.tokenizer = this.options.tokenizer || new NO(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: bD,
			block: SO.normal,
			inline: CO.normal
		};
		this.options.pedantic ? (t.block = SO.pedantic, t.inline = CO.pedantic) : this.options.gfm && (t.block = SO.gfm, t.inline = this.options.breaks ? CO.breaks : CO.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: SO,
			inline: CO
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(bD.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(bD.tabCharGlobal, "    ").replace(bD.spaceLine, "")); e;) {
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				}, t.push(r));
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(i))) {
				let a = t.at(-1);
				n && a?.type === "paragraph" ? (a.raw += (a.raw.endsWith("\n") ? "" : "\n") + r.raw, a.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		let n = e, r = null;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
		for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null;) n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
		n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
		let i = !1, a = "";
		for (; e;) {
			i || (a = ""), i = !1;
			let r;
			if (this.options.extensions?.inline?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if ((r = this.tokenizer.escape(e)) || (r = this.tokenizer.tag(e)) || (r = this.tokenizer.link(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.type === "text" && n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.emStrong(e, n, a)) || (r = this.tokenizer.codespan(e)) || (r = this.tokenizer.br(e)) || (r = this.tokenizer.del(e)) || (r = this.tokenizer.autolink(e)) || !this.state.inLink && (r = this.tokenizer.url(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let o = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (o = e.substring(0, t + 1));
			}
			if (r = this.tokenizer.inlineText(o)) {
				e = e.substring(r.raw.length), r.raw.slice(-1) !== "_" && (a = r.raw.slice(-1)), i = !0;
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return t;
	}
}, FO = class {
	options;
	parser;
	constructor(e) {
		this.options = e || gD;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(bD.notSpaceStart)?.[0], i = e.replace(bD.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + EO(r) + "\">" + (n ? i : EO(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : EO(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		let t = "";
		if (e.task) {
			let n = this.checkbox({ checked: !!e.checked });
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + EO(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
				type: "text",
				raw: n + " ",
				text: n + " ",
				escaped: !0
			}) : t += n + " ";
		}
		return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${EO(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = DO(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + EO(t) + "\""), a += ">" + r + "</a>", a;
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = DO(e);
		if (i === null) return EO(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${EO(t)}"`), a += ">", a;
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : EO(e.text);
	}
}, IO = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
}, LO = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || gD, this.options.renderer = this.options.renderer || new FO(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new IO();
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e, t = !0) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = i, t = this.options.extensions.renderers[e.type].call({ parser: this }, e);
				if (t !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(e.type)) {
					n += t || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "space":
					n += this.renderer.space(a);
					continue;
				case "hr":
					n += this.renderer.hr(a);
					continue;
				case "heading":
					n += this.renderer.heading(a);
					continue;
				case "code":
					n += this.renderer.code(a);
					continue;
				case "table":
					n += this.renderer.table(a);
					continue;
				case "blockquote":
					n += this.renderer.blockquote(a);
					continue;
				case "list":
					n += this.renderer.list(a);
					continue;
				case "html":
					n += this.renderer.html(a);
					continue;
				case "def":
					n += this.renderer.def(a);
					continue;
				case "paragraph":
					n += this.renderer.paragraph(a);
					continue;
				case "text": {
					let i = a, o = this.renderer.text(i);
					for (; r + 1 < e.length && e[r + 1].type === "text";) i = e[++r], o += "\n" + this.renderer.text(i);
					n += t ? this.renderer.paragraph({
						type: "paragraph",
						raw: o,
						text: o,
						tokens: [{
							type: "text",
							raw: o,
							text: o,
							escaped: !0
						}]
					}) : o;
					continue;
				}
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "escape":
					n += t.text(a);
					break;
				case "html":
					n += t.html(a);
					break;
				case "link":
					n += t.link(a);
					break;
				case "image":
					n += t.image(a);
					break;
				case "strong":
					n += t.strong(a);
					break;
				case "em":
					n += t.em(a);
					break;
				case "codespan":
					n += t.codespan(a);
					break;
				case "br":
					n += t.br(a);
					break;
				case "del":
					n += t.del(a);
					break;
				case "text":
					n += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, RO = class {
	options;
	block;
	constructor(e) {
		this.options = e || gD;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer() {
		return this.block ? PO.lex : PO.lexInline;
	}
	provideParser() {
		return this.block ? LO.parse : LO.parseInline;
	}
}, zO = class {
	defaults = hD();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = LO;
	Renderer = FO;
	TextRenderer = IO;
	Lexer = PO;
	Tokenizer = NO;
	Hooks = RO;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) n = n.concat(this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) n = n.concat(this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				n = n.concat(this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1 / 0);
					n = n.concat(this.walkTokens(i, t));
				}) : e.tokens && (n = n.concat(this.walkTokens(e.tokens, t)));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new FO(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n || "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new NO(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new RO();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = RO.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async && RO.passThroughHooksRespectAsync.has(n)) return (async () => {
							let n = await i.call(t, e);
							return a.call(t, n);
						})();
						let r = i.call(t, e);
						return a.call(t, r);
					} : (...e) => {
						if (this.defaults.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return n.push(r.call(this, e)), t && (n = n.concat(t.call(this, e))), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return PO.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return LO.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && (i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer() : e ? PO.lex : PO.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser() : e ? LO.parse : LO.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer() : e ? PO.lex : PO.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser() : e ? LO.parse : LO.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + EO(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}, BO = new zO();
function VO(e, t) {
	return BO.parse(e, t);
}
VO.options = VO.setOptions = function(e) {
	return BO.setOptions(e), VO.defaults = BO.defaults, _D(VO.defaults), VO;
}, VO.getDefaults = hD, VO.defaults = gD, VO.use = function(...e) {
	return BO.use(...e), VO.defaults = BO.defaults, _D(VO.defaults), VO;
}, VO.walkTokens = function(e, t) {
	return BO.walkTokens(e, t);
}, VO.parseInline = BO.parseInline, VO.Parser = LO, VO.parser = LO.parse, VO.Renderer = FO, VO.TextRenderer = IO, VO.Lexer = PO, VO.lexer = PO.lex, VO.Tokenizer = NO, VO.Hooks = RO, VO.parse = VO, VO.options, VO.setOptions, VO.use, VO.walkTokens, VO.parseInline, LO.parse, PO.lex;
function HO(e) {
	return UO.parse(e);
}
var UO = new zO({
	breaks: !0,
	renderer: { html: GO }
}).use({ tokenizer: { code: () => void 0 } }), WO = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
function GO(e) {
	return e.text.replace(WO, (e, t, n) => qO(n) ? e : KO(e));
}
function KO(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function qO(e) {
	let t = e.toLowerCase();
	return !(document.createElement(t) instanceof HTMLUnknownElement) && !t.includes("-");
}
var JO = class {
	#e = new Ep();
	constructor(e) {
		this.editorElement = e, this.editor = e.editor, this.contents = e.contents, this.#t();
	}
	dispose() {
		this.editorElement = null, this.editor = null, this.contents = null, this.#e.dispose();
	}
	paste(e) {
		let t = e.clipboardData;
		if (!t) return !1;
		if (this.#s()) return this.#c(t), e.preventDefault(), !0;
		if (this.#r(t)) return this.#l(t), e.preventDefault(), !0;
		let n = this.#_(t);
		return n && e.preventDefault(), n;
	}
	#t() {
		this.#e.track(this.editor.registerCommand(ni, this.paste.bind(this), 2), this.editor.registerCommand(Kr, (e) => this.#n(e), 2));
	}
	#n({ nodes: e, selection: t }) {
		let n = YO(e);
		if (n && k(t)) return this.#f(t, n), !0;
	}
	#r(e) {
		return this.#i(e) || this.#a(e);
	}
	#i(e) {
		let t = Array.from(e.types);
		return t.length === 1 && t[0] === "text/plain";
	}
	#a(e) {
		if (this.#v(e)) return !1;
		let t = Array.from(e.types);
		if (t.includes("text/uri-list")) return t.every((e) => e === "text/plain" || e === "text/uri-list");
		if (e.files.length) return !1;
		let n = e.getData("text/plain").trim();
		if (!FS(n)) return !1;
		let r = e.getData("text/html");
		return !r || this.#o(r, n);
	}
	#o(e, t) {
		let n = Op(e);
		if (n.body.textContent.trim() !== t) return !1;
		let r = n.body.querySelectorAll("a");
		return r.length === 0 || r.length === 1 && r[0].getAttribute("href") === t;
	}
	#s() {
		let e = !1;
		return this.editor.getEditorState().read(() => {
			let t = j();
			if (!k(t)) return;
			let n = t.anchor.getNode();
			for (; n;) {
				if (Yb(n)) {
					e = !0;
					return;
				}
				n = n.getParent();
			}
		}), e;
	}
	#c(e) {
		let t = e.getData("text/plain");
		t && this.editor.update(() => {
			let e = j();
			k(e) && e.insertRawText(t);
		}, { tag: Ra });
	}
	#l(e) {
		this.#u(e).getAsString((t) => {
			let n = t.trim();
			FS(n) ? this.#d(n) : this.editorElement.supportsMarkdown ? this.#m(t) : this.#g(e);
		});
	}
	#u(e) {
		let t = Array.from(e.items);
		return t.find((e) => e.type === "text/plain") || t.find((e) => e.type === "text/uri-list");
	}
	#d(e) {
		if (this.contents.hasSelectedText()) this.contents.createLinkWithSelectedText(e);
		else {
			let t = this.contents.createLink(e);
			this.#p(t, { url: e });
		}
	}
	#f(e, t) {
		if (!k(e)) return;
		if (!e.isCollapsed()) {
			I_(null), I_(t);
			return;
		}
		let n = A_(t).append(mo(t));
		lD.for(e).insertNodes([n]), $l(() => this.#p(n.getKey(), { url: t }));
	}
	#p(e, t) {
		let n = {
			replaceLinkWith: (t, n) => this.contents.replaceNodeWithHTML(e, t, n),
			insertBelowLink: (t, n) => this.contents.insertHTMLBelowNode(e, t, n)
		};
		jp(this.editorElement, "lexxy:insert-link", {
			...t,
			...n
		});
	}
	#m(e) {
		let t = Op(HO(e));
		if (this.#h(t)) this.contents.insertText(e, { tag: Ra });
		else {
			let n = Object.freeze({
				markdown: e,
				document: t,
				addBlockSpacing: () => Mp(t)
			});
			jp(this.editorElement, "lexxy:insert-markdown", n), this.contents.insertDOM(t, { tag: Ra });
		}
	}
	#h(e) {
		let t = Array.from(e.body.children);
		if (t.length !== 1) return !1;
		let n = t[0];
		return n.nodeName === "P" && Array.from(n.childNodes).every((e) => e.nodeType === Node.TEXT_NODE || e.nodeName === "BR");
	}
	#g(e) {
		this.editor.update(() => {
			jv(e, j(), this.editor);
		}, { tag: Ra });
	}
	#_(e) {
		if (this.editorElement.supportsAttachments) {
			let t = e.getData("text/html"), n = e.files, r = n.length && this.#y(t);
			return r ? (this.#b(n, r.getAttribute("alt")), !0) : t && !this.#v(e) ? (this.contents.insertHtml(t, { tag: Ra }), !0) : n.length ? (this.#b(n), !0) : !1;
		}
		return !1;
	}
	#v(e) {
		return Array.from(e.types).includes("application/x-lexical-editor");
	}
	#y(e) {
		if (e) {
			let t = Op(e), n = Array.from(t.body.children);
			return n.length === 1 && n[0].tagName === "IMG" ? n[0] : null;
		}
		return null;
	}
	#b(e, t) {
		this.#x(() => {
			e.length && this.contents.uploadFiles(e, {
				selectLast: !0,
				altText: t
			});
		});
	}
	async #x(e) {
		let t = window.scrollY, n = window.scrollX;
		e(), await Kp(), window.scrollTo(n, t), this.editor.focus();
	}
};
function YO(e) {
	if (e.length !== 1) return null;
	let t = e[0];
	if (j_(t)) return XO(t);
	if (Pc(t)) {
		let e = t.getChildren();
		if (e.length === 1 && j_(e[0])) return XO(e[0]);
	}
	return null;
}
function XO(e) {
	let t = e.getURL();
	return t && e.getTextContent() === t ? t : null;
}
var ZO = class {
	constructor(e) {
		this.lexxyElement = e, this.enabledExtensions = this.#a();
	}
	get lexicalExtensions() {
		return this.enabledExtensions.map((e) => e.lexicalExtension).filter(Boolean);
	}
	initializeToolbars() {
		let e = this.#n;
		e && (this.#e(e), this.#t(e), e.requestOverflowRefresh());
	}
	dispose() {
		for (; this.enabledExtensions.length;) this.enabledExtensions.pop().dispose();
	}
	#e(e) {
		e.querySelectorAll("[data-lexxy-extension]").forEach((e) => e.remove());
	}
	#t(e) {
		this.enabledExtensions.forEach((t) => {
			let n = new Set(e.children);
			t.initializeToolbar(e);
			for (let t of e.children) n.has(t) || t.setAttribute("data-lexxy-extension", "");
		});
	}
	get allowedElements() {
		return this.enabledExtensions.flatMap((e) => e.allowedElements);
	}
	get #n() {
		return this.lexxyElement.toolbar;
	}
	get #r() {
		return this.lexxyElement.baseExtensions;
	}
	get #i() {
		return tp.global.get("extensions");
	}
	#a() {
		return this.#r.concat(this.#i).map((e) => new e(this.lexxyElement)).filter((e) => e.enabled);
	}
}, QO = class {
	frozenLinkKey = null;
	dispatchAttributesChange(e, t, n, r) {}
	dispatchEditorInitialized(e) {}
	freeze() {}
	thaw() {}
	unlinkFrozenNode() {
		return !1;
	}
}, $O = kn("codeLink", { parse: (e) => e && typeof e.url == "string" ? e : null });
function ek(e) {
	return An(e, $O);
}
function tk(e, t) {
	Mn(e, $O, t);
}
function nk(e) {
	let t = [], n = 0;
	function r(e) {
		for (let i of e.getChildren()) if (j_(i)) {
			let e = i.getTextContent().length;
			ok(t, {
				start: n,
				end: n + e,
				link: ck(i)
			}), n += e;
		} else if (N(i)) r(i);
		else {
			let e = i.getTextContent().length;
			if (O(i)) {
				let r = ek(i);
				r && ok(t, {
					start: n,
					end: n + e,
					link: r
				});
			}
			n += e;
		}
	}
	return r(e), t;
}
function rk(e, t) {
	if (t.length === 0) return e;
	let n = [], r = 0;
	for (let i of e) ox(i) ? n.push(...ik(i, r, t)) : n.push(i), r += i.getTextContentSize();
	return n;
}
function ik(e, t, n) {
	let r = e.getTextContent(), i = Px(r, t, n);
	if (i.length === 1) {
		let [t] = i;
		return t.range && tk(e, t.range.link), [e];
	}
	return i.map((t) => {
		let n = ak(e, r.slice(t.start, t.end));
		return t.range && tk(n, t.range.link), n;
	});
}
function ak(e, t) {
	let n = ax(t, e.getHighlightType());
	return n.setStyle(e.getStyle()), n.getWritable().__format = e.getFormat(), n;
}
function ok(e, t) {
	let n = e[e.length - 1];
	n && n.end === t.start && sk(n.link, t.link) ? n.end = t.end : e.push(t);
}
function sk(e, t) {
	return e.url === t.url && e.target === t.target && e.rel === t.rel && e.title === t.title;
}
function ck(e) {
	let t = { url: e.getURL() };
	return e.getTarget() && (t.target = e.getTarget()), e.getRel() && (t.rel = e.getRel()), e.getTitle() && (t.title = e.getTitle()), t;
}
function lk(e, t) {
	let n = dk(e, t), r = ek(t);
	return r ? { element: uk(n.element, r) } : n;
}
function uk(e, t) {
	let n = document.createElement("a");
	return n.setAttribute("href", t.url), t.target && n.setAttribute("target", t.target), t.rel && n.setAttribute("rel", t.rel), t.title && n.setAttribute("title", t.title), n.appendChild(e), n;
}
function dk(e, t) {
	let n = t.createDOM(e._config, e);
	n.style.whiteSpace = "pre-wrap", t.hasFormat("lowercase") ? n.style.textTransform = "lowercase" : t.hasFormat("uppercase") ? n.style.textTransform = "uppercase" : t.hasFormat("capitalize") && (n.style.textTransform = "capitalize");
	let r = n;
	t.hasFormat("bold") && !fk(n, "strong") && (r = pk(r, "b")), t.hasFormat("italic") && !fk(n, "em") && (r = pk(r, "i")), t.hasFormat("strikethrough") && (r = pk(r, "s")), t.hasFormat("underline") && (r = pk(r, "u"));
	for (let e of ["subscript", "superscript"]) {
		let i = e === "subscript" ? "sub" : "sup";
		t.hasFormat(e) && !fk(n, i) && (r = pk(r, i));
	}
	return { element: mk(r) };
}
function fk(e, t) {
	let n = t.toUpperCase();
	return e.tagName === n || e.querySelector(t) !== null;
}
function pk(e, t) {
	let n = document.createElement(t);
	return n.appendChild(e), n;
}
function mk(e) {
	if (e.tagName === "SPAN" && !hk(e)) return e.firstChild;
	for (let t of e.querySelectorAll("span")) hk(t) || t.replaceWith(...t.childNodes);
	return e;
}
function hk(e) {
	return e.removeAttribute("class"), !!(e.style.fontSize || e.style.fontFamily || e.style.color || e.style.backgroundColor);
}
var gk = class e extends Mc {
	$config() {
		return this.config("provisonal_paragraph", {
			extends: Mc,
			importDOM: () => null,
			$transform: (e) => {
				e.concretizeIfEdited(e), e.removeUnlessRequired(e);
			}
		});
	}
	static neededBetween(e, t) {
		return !vk(e, "next") && !vk(t, "previous");
	}
	createDOM(e) {
		let t = super.createDOM(e), n = this.isSelected(j());
		return t.classList.add("provisional-paragraph"), t.classList.toggle("hidden", !n), t;
	}
	updateDOM(e, t) {
		let n = this.isSelected(j());
		return t.classList.toggle("hidden", !n), !1;
	}
	getTextContent() {
		return "";
	}
	exportDOM() {
		return { element: null };
	}
	isSelected(e = null) {
		let t = e || j();
		if (!t) return !1;
		if (t.getNodes().some((e) => e.is(this) || this.isParentOf(e))) return !0;
		if (k(t) && t.isCollapsed()) {
			let { anchor: e } = t, n = this.getParent();
			if (n && e.getNode().is(n) && e.type === "element") {
				let t = this.getIndexWithinParent();
				return e.offset === t || e.offset === t + 1;
			}
		}
		return !1;
	}
	removeUnlessRequired(e = this.getLatest()) {
		e.required || e.remove();
	}
	concretizeIfEdited(e = this.getLatest()) {
		e.getTextContentSize() > 0 && e.replace(I(), !0);
	}
	get required() {
		return this.isDirectRootChild && e.neededBetween(...this.immediateSiblings);
	}
	get isDirectRootChild() {
		return B(this.getParent());
	}
	get immediateSiblings() {
		return [this.getPreviousSibling(), this.getNextSibling()];
	}
};
function _k(e) {
	return e instanceof gk;
}
function vk(e, t) {
	return N(e) && (t === "next" ? e.canInsertTextBefore() : e.canInsertTextAfter());
}
var yk = class extends Fx {
	get lexicalExtension() {
		return _f({
			name: "lexxy/provisional-paragraph",
			nodes: [gk],
			register(e) {
				return Tf(e.registerNodeTransform($s, bk), e.registerNodeTransform($s, Sk), e.registerCommand(Gr, Ck, 3));
			}
		});
	}
};
function bk(e) {
	let t = xk(e), n = e.getFirstChild();
	gk.neededBetween(null, n) && Cm(e, new gk());
	for (let n of Dm(e)) {
		let e = n.getNextSibling();
		gk.neededBetween(n, e) && (n.insertAfter(new gk()), n.is(t) && n.selectNext());
	}
}
function xk(e) {
	let t = j();
	return B(t?.anchor?.getNode()) ? e.getChildAtIndex(t.anchor.offset - 1) : null;
}
function Sk(e) {
	for (let t of wk(e)) t.removeUnlessRequired();
}
function Ck() {
	Ql(La);
	for (let e of wk()) e.markDirty();
}
function wk(e = Cl()) {
	return Em(e.getChildren(), _k);
}
var Tk = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/code-highlighting",
			register(e) {
				return Nx(e, Ek(e));
			}
		});
	}
};
function Ek(e) {
	return {
		defaultLanguage: Mx.defaultLanguage,
		tokenize(e, t) {
			return Mx.tokenize(e, t);
		},
		$tokenize(t, n) {
			let r = nk(t), i = Yx(e, t);
			return rk(Xx(Mx.$tokenize(t, n), i), r);
		}
	};
}
var Dk = "language", Ok = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/trix-content",
			html: { import: {
				em: (e) => kk(e, {
					conversion: ab("i", Hx),
					priority: 1
				}),
				span: (e) => kk(e, {
					conversion: ab("mark", Hx),
					priority: 1
				}),
				strong: (e) => kk(e, {
					conversion: ab("b", Hx),
					priority: 1
				}),
				del: () => ({
					conversion: ab("s", Ak, Hx),
					priority: 1
				}),
				pre: (e) => jk(e, {
					conversion: ob(qb, "pre", Mk),
					priority: 1
				})
			} }
		});
	}
};
function kk(e, t) {
	return e.style.color !== "" || e.style.backgroundColor !== "" ? t : null;
}
function Ak(e) {
	return e.hasFormat("strikethrough") || e.toggleFormat("strikethrough"), e;
}
function jk(e, t) {
	return e.hasAttribute(Dk) ? t : null;
}
function Mk(e, t) {
	let n = jx(t.getAttribute(Dk));
	e.node.setLanguage(n);
}
var Nk = class extends sE {
	$config() {
		return this.config("wrapped_table_node", { extends: sE });
	}
	static importDOM() {
		return super.importDOM();
	}
	canInsertTextBefore() {
		return !1;
	}
	canInsertTextAfter() {
		return !1;
	}
	exportDOM(e) {
		let t = super.exportDOM(e);
		return {
			...t,
			after: (e) => t.after ? (e = t.after(e), q("figure", { className: "lexxy-content__table-wrapper" }, e.cloneNode(!0).outerHTML)) : e
		};
	}
}, Pk = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get allowedElements() {
		return ["figure", "tbody"];
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/tables",
			nodes: [
				Nk,
				{
					replace: sE,
					with: () => new Nk(),
					withKlass: Nk
				},
				Ow,
				Nw
			],
			register(e) {
				return oE(e, !0), Tf(vE(e), e.registerRootListener((t) => {
					if (t) return _E(e, !0);
				}), e.registerNodeTransform(Ow, (e) => {
					e.getBackgroundColor() !== "" && e.setBackgroundColor("");
				}), e.registerNodeTransform(Ow, (e) => {
					let t = e.getHeaderStyles();
					if (t !== X.ROW) return;
					let n = e.getParent(), r = n?.getParent();
					if (!r) return;
					let i = r.getChildren(), a = n.getChildren().indexOf(e), o = n.getChildren().every((e) => e.getHeaderStyles() !== X.NO_STATUS), s = i.every((e) => {
						let t = e.getChildren()[a];
						return t && t.getHeaderStyles() !== X.NO_STATUS;
					}), c = X.NO_STATUS;
					o && (c |= X.ROW), s && (c |= X.COLUMN), c !== t && e.setHeaderStyles(c, X.BOTH);
				}), e.registerCommand("insertTableRowAfter", () => {
					Ww(!0);
				}, 2), e.registerCommand("insertTableRowBefore", () => {
					Ww(!1);
				}, 2), e.registerCommand("insertTableColumnAfter", () => {
					Kw(!0);
				}, 2), e.registerCommand("insertTableColumnBefore", () => {
					Kw(!1);
				}, 2), e.registerCommand("deleteTableRow", () => {
					Jw();
				}, 2), e.registerCommand("deleteTableColumn", () => {
					Yw();
				}, 2), e.registerCommand("deleteTable", () => {
					let e = j();
					if (!k(e)) return !1;
					KT(e.anchor.getNode())?.remove();
				}, 2));
			}
		});
	}
}, Fk = "application/x-lexxy-node-key", Ik = class e {
	#e;
	#t = null;
	#n = null;
	#r = null;
	#i = new Ep();
	constructor(e) {
		this.#e = e, this.#i.track(e.registerCommand(Oi, (e) => this.#a(e), 3), e.registerCommand(Ei, (e) => this.#s(e), 3)), this.#i.track(e.registerRootListener((e, t) => {
			t && (t.removeEventListener("dragover", this.#o), t.removeEventListener("dragend", this.#c)), e && (e.addEventListener("dragover", this.#o), e.addEventListener("dragend", this.#c));
		}));
	}
	destroy() {
		this.#S(), this.#i.dispose();
	}
	#a(e) {
		if (e.target.closest?.("textarea")) return !1;
		let t = e.target.closest?.("figure.attachment[data-lexical-node-key]");
		return t ? (this.#t = t.dataset.lexicalNodeKey, e.dataTransfer.setData(Fk, this.#t), e.dataTransfer.effectAllowed = "move", this.#r = requestAnimationFrame(() => {
			this.#r = null, t.classList.add("lexxy-dragging");
		}), !0) : !1;
	}
	#o = (e) => {
		this.#t && (e.preventDefault(), e.dataTransfer.dropEffect = "move", this.#n ||= requestAnimationFrame(() => {
			this.#n = null, this.#l(e);
		}));
	};
	#s(e) {
		if (!this.#t) return !1;
		e.preventDefault();
		let t = this.#u(e), n = this.#t;
		return this.#S(), t && this.#_(n, t), !0;
	}
	#c = () => {
		this.#S();
	};
	#l(e) {
		this.#g();
		let t = this.#u(e);
		t && (t.type === "gallery" || t.type === "gallery-reorder" ? t.element.classList.add(`lexxy-drop-target--gallery-${t.position}`) : t.type === "list-item" ? t.element.classList.add(`lexxy-drop-target--list-${t.position}`) : t.element.classList.add(`lexxy-drop-target--block-${t.position}`));
	}
	#u(e) {
		let t = document.elementFromPoint(e.clientX, e.clientY);
		if (!t) return null;
		let n = this.#e.getRootElement();
		if (!n || !n.contains(t)) return null;
		let r = t.closest("figure.attachment--preview[data-lexical-node-key]");
		if (r && r.dataset.lexicalNodeKey !== this.#t) {
			let t = r.closest(".attachment-gallery");
			if (t) {
				let i = n.querySelector(`[data-lexical-node-key="${this.#t}"]`);
				if (i && t.contains(i)) {
					let t = this.#p(r, e.clientX);
					return {
						type: "gallery-reorder",
						element: r,
						nodeKey: r.dataset.lexicalNodeKey,
						position: t
					};
				}
			}
			let i = this.#p(r, e.clientX);
			return {
				type: "gallery",
				element: r,
				nodeKey: r.dataset.lexicalNodeKey,
				position: i
			};
		}
		if (r && r.closest(".attachment-gallery")) return null;
		let i = t.closest(".attachment-gallery");
		if (i) {
			let n = t.closest("figure.attachment[data-lexical-node-key]");
			if (n ||= this.#m(i, e.clientX), n && n.dataset.lexicalNodeKey !== this.#t) {
				let t = this.#p(n, e.clientX);
				return {
					type: "gallery-reorder",
					element: n,
					nodeKey: n.dataset.lexicalNodeKey,
					position: t
				};
			}
			if (n) return null;
		}
		let a = t.closest("li");
		if (a && n.contains(a)) return {
			type: "list-item",
			element: a,
			position: this.#f(a, e.clientY)
		};
		let o = this.#d(t, n, e.clientY);
		if (!o) return null;
		let s = this.#f(o, e.clientY);
		return s === "before" && o.previousElementSibling ? {
			type: "block",
			element: o.previousElementSibling,
			position: "after"
		} : {
			type: "block",
			element: o,
			position: s
		};
	}
	#d(e, t, n) {
		let r = e;
		for (; r && r !== t;) {
			if (r.parentElement === t) return r;
			r = r.parentElement;
		}
		let i = null, a = Infinity;
		for (let e of t.children) {
			let t = e.getBoundingClientRect(), r = Math.min(Math.abs(n - t.top), Math.abs(n - t.bottom));
			r < a && (a = r, i = e);
		}
		return i;
	}
	#f(e, t) {
		let n = e.getBoundingClientRect();
		return t < n.top + n.height / 2 ? "before" : "after";
	}
	#p(e, t) {
		let n = e.getBoundingClientRect();
		return t < n.left + n.width / 2 ? "before" : "after";
	}
	#m(e, t) {
		let n = e.querySelectorAll("figure.attachment[data-lexical-node-key]"), r = null, i = Infinity;
		for (let e of n) {
			let n = e.getBoundingClientRect(), a = n.left + n.width / 2, o = Math.abs(t - a);
			o < i && (i = o, r = e);
		}
		return r;
	}
	static #h = [
		"lexxy-drop-target--gallery-before",
		"lexxy-drop-target--gallery-after",
		"lexxy-drop-target--list-before",
		"lexxy-drop-target--list-after",
		"lexxy-drop-target--block-before",
		"lexxy-drop-target--block-after"
	];
	#g() {
		let t = this.#e.getRootElement();
		if (t) for (let n of t.querySelectorAll("[class*='lexxy-drop-target--']")) n.classList.remove(...e.#h);
	}
	#_(e, t) {
		let n = L(e);
		n && aC(n) && (t.type === "gallery" ? this.#v(n, t.nodeKey, t.position) : t.type === "gallery-reorder" ? this.#y(n, t.nodeKey, t.position) : t.type === "list-item" ? this.#b(n, t) : this.#x(n, t), R(null));
	}
	#v(e, t, n) {
		let r = L(t);
		r && aC(r) && (e.is(r) || (e.remove(), ww(r) && (n === "before" ? r.insertBefore(e) : r.insertAfter(e))));
	}
	#y(e, t, n) {
		let r = L(t);
		r && !e.is(r) && (e.remove(), n === "before" ? r.insertBefore(e) : r.insertAfter(e));
	}
	#b(e, t) {
		let n = bl(t.element);
		if (!n || !J(n)) return;
		let r = n.getParent();
		if (!r || !Y(r)) return;
		let i = r.getChildren(), a = i.indexOf(n);
		if (a === -1) return;
		let o = t.position === "before" ? a : a + 1;
		if (e.remove(), o === 0) r.insertBefore(e);
		else if (o >= i.length) r.insertAfter(e);
		else {
			let [, t] = ku(r, o);
			t.insertBefore(e);
		}
	}
	#x(e, t) {
		let n = bl(t.element);
		if (!n) return;
		let r = n.getTopLevelElement?.() || n;
		e.is(r) || (e.remove(), t.position === "before" ? r.insertBefore(e) : r.insertAfter(e));
	}
	#S() {
		if (this.#g(), this.#t) {
			let e = this.#e.getRootElement();
			e && e.querySelector(`[data-lexical-node-key="${this.#t}"]`)?.classList.remove("lexxy-dragging");
		}
		this.#t = null, this.#n &&= (cancelAnimationFrame(this.#n), null), this.#r &&= (cancelAnimationFrame(this.#r), null);
	}
}, Lk = class {
	#e;
	#t = new Ep();
	#n = q("span", { className: "lexxy-fake-selection" });
	constructor(e) {
		this.#e = e, this.#t.track(Xy(e, (e) => this.#r(e)));
	}
	destroy() {
		this.#t.dispose(), this.#n.remove(), this.#n = null;
	}
	#r(e) {
		if (this.#n) {
			let t = e && this.#e.getElementByKey(e.key);
			if (t) {
				let n = e.label || "Attachment";
				this.#n.textContent !== n && (this.#n.textContent = n), this.#n.parentNode !== t && t.append(this.#n), this.#i();
			} else this.#n.remove();
		}
	}
	#i() {
		let e = this.#n.firstChild;
		if (e && this.#a && !this.#o) {
			let t = document.createRange();
			t.setStart(e, 0), t.setEnd(e, e.length);
			let n = window.getSelection();
			n.removeAllRanges(), n.addRange(t);
		}
	}
	get #a() {
		let e = this.#e.getRootElement();
		return e != null && document.activeElement === e;
	}
	get #o() {
		let e = window.getSelection();
		if (e?.rangeCount === 1) {
			let t = this.#n.firstChild;
			return e.anchorNode === t && e.focusNode === t && e.anchorOffset === 0 && e.focusOffset === t.length;
		}
		return !1;
	}
}, Rk = class {
	#e;
	#t = new Ep();
	#n;
	constructor(e) {
		this.#e = e, this.#t.track(e.registerCommand(ui, this.#r, 3));
	}
	destroy() {
		this.#t.dispose(), cancelAnimationFrame(this.#n);
	}
	#r = (e) => {
		let t = Jy();
		if (e.altKey && e.shiftKey && e.key.startsWith("Arrow") && aC(t)) {
			e.preventDefault();
			let n = this.#i(e.key, t);
			return R(qy(t)), tb(this.#e, n), this.#a(t), !0;
		}
		return !1;
	};
	#i(e, t) {
		switch (e) {
			case "ArrowUp": return new zk(t, "previous").moveVertically();
			case "ArrowDown": return new zk(t, "next").moveVertically();
			case "ArrowLeft": return new zk(t, "previous").reorderInGallery();
			case "ArrowRight": return new zk(t, "next").reorderInGallery();
			default: return null;
		}
	}
	#a(e) {
		let t = e.getKey();
		cancelAnimationFrame(this.#n), this.#n = requestAnimationFrame(() => {
			this.#e.getElementByKey(t)?.scrollIntoView({ block: "nearest" });
		});
	}
}, zk = class {
	constructor(e, t) {
		this.node = e, this.direction = t;
	}
	moveVertically() {
		return Cw(this.node.getParent()) ? this.#e() : this.#t() || this.#c;
	}
	reorderInGallery() {
		let e = G(this.node, this.direction).getNodeAtCaret();
		return Cw(this.node.getParent()) && e ? (G(e, this.direction).insert(this.node), "Image reordered in gallery") : this.#c;
	}
	#e() {
		return G(this.node.getParent(), this.direction).insert(this.node), "Image removed from gallery";
	}
	#t() {
		let e = this.#n(G(this.node, this.direction).getNodeAtCaret());
		return this.#r(e) ? this.#i(e) : this.#a(e) ? this.#o(e) : e ? this.#s(e) : null;
	}
	#n(e) {
		let t = e;
		for (; t && _k(t);) t = G(t, this.direction).getNodeAtCaret();
		return t;
	}
	#r(e) {
		return Cw(e) && xw.isValidChild(this.node);
	}
	#i(e) {
		return ef(e, this.direction).insert(this.node), "Image added to gallery";
	}
	#a(e) {
		return aC(e) && e.isPreviewableImage && this.node.isPreviewableImage;
	}
	#o(e) {
		return ww(e) ? (G(e, Bd(this.direction)).insert(this.node), "Gallery created") : null;
	}
	#s(e) {
		return G(e, this.direction).insert(this.node), this.direction === "next" ? "Attachment moved down" : "Attachment moved up";
	}
	get #c() {
		return this.direction === "next" ? "Already at the end" : "Already at the start";
	}
}, Bk = class {
	#e;
	#t = new Ep();
	#n = null;
	constructor(e) {
		this.#e = e, this.#t.track(e.registerUpdateListener(this.#r), e.registerRootListener((e) => {
			if (e) return K(e, "blur", () => this.#a());
		}));
	}
	destroy() {
		this.#t.dispose(), this.#a();
	}
	#r = ({ editorState: e }) => {
		document.activeElement === this.#e.getRootElement() ? e.read(() => {
			let e = j(), t = Vk(e) || Hk(e);
			t ? this.#i(t) : this.#a();
		}) : this.#a();
	};
	#i(e) {
		let t = this.#e.getElementByKey(e.getKey());
		t && t !== this.#n?.figure && (this.#a(), e.exposeLabel(t), this.#n = {
			figure: t,
			attachment: e
		});
	}
	#a() {
		if (this.#n) {
			let { attachment: e, figure: t } = this.#n;
			e.restoreLabel(t), this.#n = null;
		}
	}
};
function Vk(e) {
	if (A(e)) {
		let t = e.getNodes();
		return t.length === 1 && Gy(t[0]) ? t[0] : null;
	}
	return null;
}
function Hk(e) {
	if (k(e) && e.isCollapsed()) {
		let t = e.anchor, n = t.getNode(), r = [];
		if (t.type === "text") {
			let e = n.getTextContentSize() - t.offset;
			e <= 1 && r.push({
				node: n.getNextSibling(),
				distance: e
			}), t.offset <= 1 && r.push({
				node: n.getPreviousSibling(),
				distance: t.offset
			});
		} else r.push({
			node: n.getChildAtIndex(t.offset),
			distance: 0
		}), r.push({
			node: n.getChildAtIndex(t.offset - 1),
			distance: 0
		});
		return r.filter(({ node: e }) => Gy(e)).sort((e, t) => e.distance - t.distance)[0]?.node ?? null;
	}
	return null;
}
var Uk = [
	"alt",
	"caption",
	"content",
	"content-type",
	"data-direct-upload-id",
	"data-sgid",
	"filename",
	"filesize",
	"height",
	"pending-preview",
	"presentation",
	"preview-status-url",
	"previewable",
	"sgid",
	"url",
	"width"
], Wk = "Please wait for all files to upload", Gk = class extends Fx {
	#e = 0;
	get enabled() {
		return this.editorElement.supportsAttachments;
	}
	get allowedElements() {
		return [{
			tag: rC.TAG_NAME,
			attributes: Uk
		}];
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/action-text-attachments",
			nodes: [
				rC,
				iD,
				xw
			],
			register: (e) => {
				let t = new Ik(e), n = new Rk(e), r = new Lk(e), i = new Bk(e);
				return Tf(e.registerNodeTransform(rC, Kk), e.registerCommand(Qr, qk, 2), e.registerCommand(Si, Xk, 3), e.registerMutationListener(iD, this.#t.bind(this)), () => t.destroy(), () => n.destroy(), () => r.destroy(), () => i.destroy());
			}
		});
	}
	#t(e) {
		let t = this.#e;
		for (let [t, n] of e) n === "created" ? this.#e++ : n === "destroyed" && (this.#e--, this.editorElement.uploadRequests.abort(t));
		this.#e !== t && this.#n();
	}
	#n() {
		this.#e ? this.setEditorValidity({ customError: !0 }, Wk) : this.setEditorValidity({});
	}
};
function Kk(e) {
	let t = e.getParent();
	if (Pc(t)) {
		if (t.getChildrenSize() === 1) t.replace(e);
		else {
			let [n, r] = ku(t, e.getIndexWithinParent());
			n.insertAfter(e);
			for (let e of [n, r]) e.isEmpty() && e.remove();
		}
	}
}
function qk(e) {
	let t = j()?.anchor;
	return t ? Yk(t, e) ? !0 : e ? Jk(t) || Zk(t) : !1 : !1;
}
function Jk(e) {
	let t = e.getNode();
	if (!t) return !1;
	let n = Pc(t) && t.isEmpty(), r = ww(t.getPreviousSibling()), i = r?.getChildrenSize();
	return n && r?.collapseWith(t.getNextSibling()) ? (r.select(i, i), t.remove(), !0) : !1;
}
function Yk(e, t) {
	let n = e.getNode();
	if (!Cw(n)) return !1;
	let r = rb(e, t), i = t ? n.getPreviousSibling() : n.getNextSibling();
	if (r && n.collapseWith(i, t)) {
		let e = t ? 1 : n.getChildrenSize() - 1;
		return n.select(e, e), !0;
	}
	return !1;
}
function Xk(e) {
	let t = Jy();
	return !e.shiftKey && aC(t) && t.focusCaption() ? (e.preventDefault(), !0) : !1;
}
function Zk(e) {
	let t = e.getNode().getPreviousSibling();
	return !Cw(e.getNode()) || !rb(e, !0) || !t || P(t) ? !1 : (t.isEmpty() ? t.remove() : t.selectEnd(), !0);
}
var Qk = class e extends qb {
	$config() {
		return this.config("early_escape_code", { extends: qb });
	}
	static $fromSelection(t) {
		let n = t.anchor.getNode();
		return gm(n, e) || (n instanceof e ? n : null);
	}
	insertNewAfter(e, t) {
		return Zl("paste") || !e.isCollapsed() ? super.insertNewAfter(e, t) : this.#e(e) ? this.#r() : this.#n(e) ? this.#i(e, t) : this.#t(e) ? this.#a() : super.insertNewAfter(e, t);
	}
	#e(e) {
		let { anchor: t } = e;
		if (!ib(t)) return !1;
		let n = t.getNode();
		return this.is(n) || this.getFirstChild()?.is(n);
	}
	#t(e) {
		if (!sb(e)) return !1;
		let t = this.getTextContent();
		return t === "" || t.endsWith("\n");
	}
	#n(e) {
		if (!sb(e)) return !1;
		let t = this.getTextContent(), n = t.lastIndexOf("\n"), r = n === -1 ? t : t.slice(n + 1);
		return r.length > 0 && r.trim() === "";
	}
	#r() {
		return this.insertBefore(I()), null;
	}
	#i(e, t) {
		return super.insertNewAfter(e, t), this.getLastChild().remove(), null;
	}
	#a() {
		lb(this);
		let e = I();
		return this.insertAfter(e), e;
	}
}, $k = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get allowedElements() {
		return [{
			tag: "ol",
			attributes: ["start"]
		}, {
			tag: "li",
			attributes: ["value"]
		}];
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/format-escape",
			nodes: [
				Qk,
				{
					replace: qb,
					with: (e) => new Qk(e.getLanguage()),
					withKlass: Qk
				},
				Mb,
				{
					replace: rv,
					with: () => new Mb(),
					withKlass: Mb
				}
			],
			register(e) {
				return Tf(e.registerCommand(ei, () => eA(), 3), e.registerCommand(gi, (e) => aA(e), 2), e.registerNodeTransform(fy, oA));
			}
		});
	}
};
function eA() {
	return nA() || rA() || tA();
}
function tA() {
	let e = j();
	if (!k(e) || !e.isCollapsed()) return !1;
	let t = gm(e.anchor.getNode(), Mb)?.escapeFromList(e);
	return t ? (t.selectStart(), !0) : !1;
}
function nA() {
	let e = j();
	if (!k(e) || !e.isCollapsed() || e.anchor.offset !== 0) return !1;
	let t = gm(e.anchor.getNode(), Mc);
	if (t && !cb(t) && !t.getPreviousSibling()) {
		let e = t.getParent();
		if (my(e)) return e.insertBefore(I()), !0;
	}
	return !1;
}
function rA() {
	let e = gm(j().anchor.getNode(), Mc);
	if (!e || !cb(e)) return !1;
	let t = e.getParent();
	return my(t) ? (e.getNextSiblings().filter((e) => !cb(e)).length > 0 ? iA(t, e) : (t.insertAfter(e), e.selectStart()), !0) : !1;
}
function iA(e, t) {
	let n = Ry(e, t.getIndexWithinParent());
	n[0].insertAfter(t), n.forEach(lb), t.selectEnd();
}
function aA(e) {
	let t = j();
	if (!k(t) || !t.isCollapsed()) return !1;
	let n = Qk.$fromSelection(t);
	if (!n) return !1;
	if (sb(t) && !n.getNextSibling()) {
		e?.preventDefault();
		let t = I();
		return n.insertAfter(t), t.selectEnd(), !0;
	}
	return !1;
}
function oA(e) {
	e.isShadowRoot() || e.setIsShadowRoot(!0), e.isEmpty() && (e.append(I()), Ky(e) && e.getFirstChild().select());
}
var sA = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/link-opener",
			register: (e) => Tf(e.registerCommand(qr, this.#e.bind(this), 2), K(this.editorElement.editorContentElement, "auxclick", this.#t.bind(this)), K(window, "keydown", this.#n.bind(this)), K(window, "keyup", this.#n.bind(this)), K(window, "focus", this.#r.bind(this)))
		});
	}
	#e(e) {
		return this.#a(e) ? cA(e.target) : !1;
	}
	#t(e) {
		e.button === 1 && this.editorElement.editor.read(() => cA(e.target));
	}
	#n(e) {
		this.#i(e);
	}
	async #r() {
		await Gp(200), this.editorElement.addEventListener("mousemove", this.#i.bind(this), { once: !0 });
	}
	#i(e) {
		this.editorElement.toggleAttribute("data-links-openable", this.#a(e));
	}
	#a(e) {
		return bt ? e.metaKey : e.ctrlKey;
	}
};
function cA(e) {
	let t = W(bl(e), j_);
	if (t) {
		let e = t.sanitizeUrl(t.getURL());
		return window.open(e, "_blank", "noopener,noreferrer"), !0;
	}
	return !1;
}
var lA = class extends Fx {
	get lexicalExtension() {
		return _f({
			name: "lexxy/prevent-lexical-triple-click",
			register: (e) => e.registerRootListener((e) => {
				if (e) return K(e, "click", this.#e.bind(this), { capture: !0 });
			})
		});
	}
	#e(e) {
		e.detail === 3 && e.stopPropagation();
	}
};
function uA(e, t) {
	let n = document.createRange();
	n.setStart(e, t), n.collapse(!0);
	let r = n.getBoundingClientRect();
	return r.height > 0 ? r : null;
}
function dA(e, t) {
	if (document.caretPositionFromPoint) {
		let n = document.caretPositionFromPoint(e, t);
		if (n) return {
			node: n.offsetNode,
			offset: n.offset
		};
	} else if (document.caretRangeFromPoint) {
		let n = document.caretRangeFromPoint(e, t);
		if (n) return {
			node: n.startContainer,
			offset: n.startOffset
		};
	}
	return null;
}
var fA = "application/x-lexxy-custom-attachment-key", pA = class {
	#e;
	#t = null;
	#n = null;
	#r = null;
	#i = null;
	#a = new Ep();
	constructor(e) {
		this.#e = e, this.#a.track(e.registerCommand(Oi, (e) => this.#o(e), 3), e.registerCommand(Ei, (e) => this.#l(e), 3)), this.#a.track(e.registerRootListener((e, t) => {
			t && (t.removeEventListener("dragover", this.#s), t.removeEventListener("dragend", this.#c)), e && (e.addEventListener("dragover", this.#s), e.addEventListener("dragend", this.#c));
		}));
	}
	destroy() {
		this.#T(), this.#i?.remove(), this.#i = null, this.#a.dispose();
	}
	#o(e) {
		let t = this.#w(e.target);
		return t ? (this.#t = t.dataset.lexicalNodeKey, e.dataTransfer.setData(fA, this.#t), e.dataTransfer.effectAllowed = "move", this.#n = requestAnimationFrame(() => {
			this.#n = null, t.classList.add("lexxy-dragging");
		}), !0) : !1;
	}
	#s = (e) => {
		this.#t && (e.preventDefault(), e.dataTransfer.dropEffect = "move", this.#r ||= requestAnimationFrame(() => {
			this.#r = null, this.#_(e);
		}));
	};
	#c = () => {
		this.#T();
	};
	#l(e) {
		if (!this.#t) return !1;
		e.preventDefault();
		let t = this.#u(e), n = this.#t;
		return this.#T(), t && this.#m(n, t), !0;
	}
	#u(e) {
		let t = this.#e.getRootElement();
		if (!t) return null;
		let n = dA(e.clientX, e.clientY);
		if (!n || !t.contains(n.node)) return null;
		if (n.node === t) return this.#d(t, e.clientY);
		let r = this.#f(n.node);
		return r ? this.#p(r, e.clientX) : n;
	}
	#d(e, t) {
		let n = null, r = Infinity;
		for (let i of e.children) {
			let e = i.getBoundingClientRect(), a = Math.min(Math.abs(t - e.top), Math.abs(t - e.bottom));
			a < r && (r = a, n = i);
		}
		return n ? t < n.getBoundingClientRect().top ? {
			node: n,
			offset: 0
		} : {
			node: n,
			offset: n.childNodes.length
		} : null;
	}
	#f(e) {
		return (e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement)?.closest("[data-lexxy-decorator][data-lexical-node-key]");
	}
	#p(e, t) {
		let n = e.getBoundingClientRect(), r = t > n.left + n.width / 2 ? "after" : "before";
		return {
			decoratorKey: e.dataset.lexicalNodeKey,
			placement: r
		};
	}
	#m(e, t) {
		this.#e.update(() => {
			let n = L(e);
			Gy(n) && (t.decoratorKey ? this.#h(n, t) : this.#g(n, t));
		});
	}
	#h(e, { decoratorKey: t, placement: n }) {
		let r = L(t);
		r && r !== e && (e.remove(), n === "after" ? r.insertAfter(e) : r.insertBefore(e));
	}
	#g(e, t) {
		let n = Qo({
			anchorNode: t.node,
			anchorOffset: t.offset,
			focusNode: t.node,
			focusOffset: t.offset
		}, this.#e);
		n && (R(n), e.remove(), n.insertNodes([e]));
	}
	#_(e) {
		this.#C();
		let t = this.#u(e);
		t && this.#b(this.#v(t));
	}
	#v(e) {
		if (e.decoratorKey) return this.#y(e);
		let { node: t, offset: n } = e, r = uA(t, n);
		if (r) return r;
		let i = t.nodeType === Node.TEXT_NODE ? t.parentElement : t;
		if (!i) return null;
		let a = i.getBoundingClientRect();
		return {
			left: a.left,
			top: a.top,
			height: a.height
		};
	}
	#y({ decoratorKey: e, placement: t }) {
		let n = this.#e.getRootElement()?.querySelector(`[data-lexical-node-key="${e}"]`);
		if (!n) return null;
		let r = n.getBoundingClientRect();
		return {
			left: t === "after" ? r.right : r.left,
			top: r.top,
			height: r.height
		};
	}
	#b(e) {
		if (!e) return;
		let t = this.#x();
		t.style.blockSize = `${e.height}px`, t.style.insetInlineStart = `${e.left}px`, t.style.insetBlockStart = `${e.top}px`;
	}
	#x() {
		return this.#i ||= q("div", { className: "lexxy-drop-caret" }), this.#S().appendChild(this.#i), this.#i.style.display = "block", this.#i;
	}
	#S() {
		return this.#e.getRootElement().closest("lexxy-editor");
	}
	#C() {
		this.#i && (this.#i.style.display = "none");
	}
	#w(e) {
		return e?.closest?.("[data-lexxy-decorator][data-lexical-node-key]");
	}
	#T() {
		this.#t && (this.#e.getRootElement()?.querySelector(`[data-lexical-node-key="${this.#t}"]`))?.classList.remove("lexxy-dragging"), this.#C(), this.#t = null, this.#n &&= (cancelAnimationFrame(this.#n), null), this.#r &&= (cancelAnimationFrame(this.#r), null);
	}
}, mA = class extends Fx {
	get enabled() {
		return this.editorElement.supportsRichText;
	}
	get lexicalExtension() {
		return _f({
			name: "lexxy/custom-attachment-drag-and-drop",
			register: (e) => {
				let t = new pA(e);
				return () => t.destroy();
			}
		});
	}
}, hA = /\r\n|[\n\r\u2028\u2029]/, gA = class extends Fx {
	get lexicalExtension() {
		return this.defineExtension({
			name: "lexxy/line-separators",
			register(e) {
				return e.registerNodeTransform(io, _A);
			}
		});
	}
};
function _A(e) {
	let t = e.getTextContent().match(hA);
	if (t) {
		let n;
		t.index === 0 ? [n] = e.splitText(t[0].length) : [, n] = e.splitText(t.index, t.index + t[0].length), n.replace(lc());
	}
}
var vA = class e extends HTMLElement {
	static formAssociated = !0;
	static debug = !1;
	static commands = [
		"bold",
		"italic",
		"strikethrough"
	];
	static observedAttributes = [
		"autocapitalize",
		"connected",
		"required"
	];
	#e = "";
	#t = null;
	#n = !1;
	#r = !1;
	#i = new Ep();
	#a = [];
	#o = {
		undo: !1,
		redo: !1
	};
	#s = /* @__PURE__ */ new Map();
	#c = !1;
	#l = document.createElement("textarea");
	#u;
	#d;
	constructor() {
		super(), this.internals = this.attachInternals(), this.internals.role = "presentation";
	}
	get uploadRequests() {
		return this.#u;
	}
	connectedCallback() {
		this.id ||= Np("lexxy-editor"), this.config = new CE(this), this.extensions = new ZO(this), this.#a.push(this.extensions), this.editor = this.#y(), this.#a.push(this.editor), this.#a.push(this.#i), this.contents = new pD(this), this.#a.push(this.contents), this.selection = new SE(this), this.#a.push(this.selection), this.clipboard = new JO(this), this.#a.push(this.clipboard), this.#d = this.querySelector("lexxy-live-region") ?? q("lexxy-live-region"), this.append(this.#d), this.#a.push(this.#d), this.adapter = new QO(), this.#u = new Ew();
		let e = bE.configureFor(this);
		this.#a.push(e), this.#_(), this.toggleAttribute("connected", !0), requestAnimationFrame(() => {
			this.#b(), this.#X(), this.#se();
		});
	}
	disconnectedCallback() {
		this.#n = !1, this.#r = !1, this.#t = null, this.valueBeforeDisconnect = this.value, this.#z(), this.#de();
	}
	attributeChangedCallback(e, t, n) {
		typeof this[`${e}ChangedCallback`] == "function" && this[`${e}ChangedCallback`](t, n);
	}
	autocapitalizeChangedCallback() {
		this.editorContentElement && this.#C(this.editorContentElement, "autocapitalize");
	}
	connectedChangedCallback(e, t) {
		this.isConnected && e != null && e !== t && requestAnimationFrame(() => this.#pe());
	}
	requiredChangedCallback() {
		this.editorContentElement && this.#D("aria-required"), this.isConnected && this.#F();
	}
	formResetCallback() {
		this.#c = !1, this.#D("aria-invalid"), this.value = this.#e, this.editor.dispatchCommand(Fi, void 0);
	}
	toString() {
		return this.cachedStringValue ??= this.editor?.read(() => yA(Cl()));
	}
	get form() {
		return this.internals.form;
	}
	get name() {
		return this.getAttribute("name");
	}
	get required() {
		return this.hasAttribute("required");
	}
	get validity() {
		return this.internals.validity;
	}
	get validationMessage() {
		return this.internals.validationMessage;
	}
	setCustomValidity(e) {
		this.#l.setCustomValidity(e), this.#I();
	}
	checkValidity() {
		return this.internals.checkValidity();
	}
	reportValidity() {
		return this.internals.reportValidity();
	}
	setElementValidity(e, t, n) {
		this.#s.set(e, {
			flags: t,
			message: n
		}), this.#F();
	}
	get toolbarElement() {
		return this.#te ? (this.toolbar ??= this.#ee(), this.toolbar) : null;
	}
	get baseExtensions() {
		return [
			yk,
			Tk,
			Vx,
			Ok,
			Pk,
			XS,
			Gk,
			$k,
			sA,
			lA,
			mA,
			gA,
			vS
		];
	}
	get directUploadUrl() {
		return this.dataset.directUploadUrl;
	}
	get blobUrlTemplate() {
		return this.dataset.blobUrlTemplate;
	}
	get permittedAttachmentTypes() {
		let e = this.config.get("permittedAttachmentTypes");
		if (e == null) return null;
		{
			let t = Array.isArray(e) ? e : String(e).split(/\s+/);
			return Object.freeze(t.filter((e) => e && e !== "false"));
		}
	}
	permitsAttachmentContentType(e) {
		if (this.supportsAttachments) {
			let t = this.permittedAttachmentTypes;
			return t === null || t.includes(e);
		}
		return !1;
	}
	acceptsFile(e) {
		return jp(this, "lexxy:file-accept", { file: e }, !0);
	}
	announce(e) {
		e && (typeof document.ariaNotify == "function" ? document.ariaNotify(e, { priority: "high" }) : this.#d?.announce(e));
	}
	$generateNodesFromDOM(e, { editor: t = this.editor } = {}) {
		let n = x_(t, e);
		return Zl("paste") && (n = cC(n, this)), oC(n, this);
	}
	get isEmpty() {
		return [
			"<p><br></p>",
			"<p></p>",
			""
		].includes(this.value.trim());
	}
	get isBlank() {
		return this.isEmpty || this.toString().match(/^\s*$/g) !== null;
	}
	get hasOpenPrompt() {
		return this.querySelector(".lexxy-prompt-menu.lexxy-prompt-menu--visible") !== null;
	}
	get preset() {
		return this.getAttribute("preset") || "default";
	}
	get supportsAttachments() {
		return this.config.get("attachments");
	}
	get supportsMarkdown() {
		return this.supportsRichText && this.config.get("markdown");
	}
	get supportsMultiLine() {
		return this.config.get("multiLine") && !this.isSingleLineMode;
	}
	get supportsRichText() {
		return this.config.get("richText");
	}
	registerAdapter(e) {
		this.adapter = e, this.editor && (this.#oe(), this.#ae());
	}
	freezeSelection() {
		this.adapter.freeze();
	}
	thawSelection() {
		this.adapter.thaw();
	}
	dispatchAttributesChange() {
		this.#ae();
	}
	dispatchEditorInitialized() {
		this.#oe();
	}
	get isSingleLineMode() {
		return this.hasAttribute("single-line");
	}
	get contentTabIndex() {
		return parseInt(this.editorContentElement?.getAttribute("tabindex") ?? "0");
	}
	focus() {
		this.#f || this.editor.focus(() => this.#Y());
	}
	get #f() {
		return !!this.editor && nb(this.editor);
	}
	get value() {
		return this.cachedValue ??= this.#p();
	}
	set value(e) {
		let t = this.#f;
		this.editor.update(() => {
			t ? $l(() => this.editor.focus()) : Ql(Ha), this.#j(e), this.#re();
		}, { discrete: !0 });
	}
	get canUndo() {
		return this.#o.undo;
	}
	get canRedo() {
		return this.#o.redo;
	}
	#p() {
		return this.editor?.read(() => this.sanitizer.sanitize(C_(this.editor, null))) ?? null;
	}
	#m(e, { editor: t = this.editor } = {}) {
		return e ||= "<p></p>", this.$generateNodesFromDOM(Op(`${e}`), { editor: t }).filter(this.#h).map(this.#g);
	}
	#h(e) {
		return !(F(e) || O(e) && e.getTextContent().trim() === "");
	}
	#g(e) {
		if (!O(e)) return e;
		let t = I();
		return t.append(e), t;
	}
	#_() {
		this.#B(), this.#W(), this.#G(), this.#Z(), this.#v(), this.#Q(), this.#$(), this.#M(), this.#E(), this.#k(this.value, { suppressEvent: !0 }), this.#P();
	}
	#v() {
		this.#i.track(K(this, "lexxy:file-accept", (e) => {
			this.permitsAttachmentContentType(e.detail.file.type) || e.preventDefault();
		}));
	}
	#y() {
		return this.editorContentElement ||= this.#S(), this.appendChild(this.editorContentElement), kh({
			name: "lexxy/core",
			namespace: "Lexxy",
			theme: bw,
			nodes: this.#x,
			html: { export: /* @__PURE__ */ new Map([[io, dk], [rx, lk]]) },
			$initialEditorState: (e) => {
				this.#ie(e), this.#A(e);
			}
		}, ...this.extensions.lexicalExtensions);
	}
	#b() {
		this.editor.setEditable(!1), this.editor.setRootElement(this.editorContentElement), this.editor.setEditable(!0);
	}
	get #x() {
		let e = [Wy];
		return this.supportsRichText && e.push(fy, hy, cv, rv, qb, rx, O_, M_, hw), e;
	}
	#S() {
		let e = q("div", {
			id: `${this.id}-content`,
			classList: "lexxy-editor__content",
			contenteditable: !0,
			role: "textbox",
			"aria-multiline": this.supportsMultiLine,
			"aria-required": this.required,
			"aria-invalid": !1,
			"aria-label": this.#w,
			placeholder: this.getAttribute("placeholder")
		});
		return this.#T.forEach((t) => e.setAttribute(t.name, t.value)), this.#C(e, "autocapitalize"), this.#C(e, "tabindex", {
			defaultValue: 0,
			removeSource: !0
		}), e;
	}
	#C(e, t, { defaultValue: n = null, removeSource: r = !1 } = {}) {
		this.hasAttribute(t) ? e.setAttribute(t, this.getAttribute(t)) : n === null ? e.removeAttribute(t) : e.setAttribute(t, n), r && this.removeAttribute(t);
	}
	get #w() {
		return Array.from(this.internals.labels).map((e) => e.textContent).join(" ");
	}
	get #T() {
		return Array.from(this.attributes).filter((e) => e.name.startsWith("aria-"));
	}
	#E() {
		let e = new MutationObserver((e) => {
			for (let { attributeName: t } of e) t.startsWith("aria-") ? this.#D(t) : t === "single-line" && this.#D("aria-multiline");
		});
		e.observe(this, { attributes: !0 }), this.#i.track(() => e.disconnect(), K(this, "invalid", () => {
			this.#c = !0, this.#D("aria-invalid");
		}));
	}
	#D(e) {
		let t = this.getAttribute(e) ?? this.#O(e);
		t === null ? this.editorContentElement.removeAttribute(e) : this.editorContentElement.getAttribute(e) !== String(t) && this.editorContentElement.setAttribute(e, t);
	}
	#O(e) {
		switch (e) {
			case "aria-label": return this.#w;
			case "aria-required": return this.required;
			case "aria-multiline": return this.supportsMultiLine;
			case "aria-invalid": return this.#c && !this.validity.valid;
			default: return null;
		}
	}
	#k(e, { suppressEvent: t = !1 } = {}) {
		let n = e !== this.#t;
		this.internals.setFormValue(e), this.#t = e, n && jp(this, t ? "lexxy:background-change" : "lexxy:change");
	}
	#A(e) {
		let t = this.valueBeforeDisconnect || this.getAttribute("value") || "<p><br></p>";
		this.#e = t, this.#j(t, { editor: e });
	}
	#j(e, { editor: t = this.editor } = {}) {
		Cl().clear().selectEnd().insertNodes(this.#m(e, { editor: t }));
	}
	#M() {
		this.#i.track(K(document, "turbo:before-cache", this.#N));
	}
	#N = (e) => {
		this.closest("[data-turbo-permanent]") || this.#de();
	};
	#P() {
		this.#i.track(this.editor.registerUpdateListener(({ editorState: e, tags: t }) => {
			this.#z(), this.#k(this.value, { suppressEvent: t.has(YS) }), this.#re(), this.#F(), this.#ae();
		}));
	}
	async #F() {
		await Kp(), this.isConnected && this.#I();
	}
	#I() {
		this.#L();
		let { validity: e, message: t } = this.#R();
		this.internals.setValidity(e, t, this.editorContentElement ?? void 0), this.editorContentElement && this.#D("aria-invalid");
	}
	#L() {
		this.editorContentElement && (this.#l.required = this.required && this.isBlank);
		let e = this.#l.validity, t = this.#l.validationMessage;
		this.#s.set(this, {
			flags: e,
			message: t
		});
	}
	#R() {
		let e = {}, t = [];
		for (let { flags: n, message: r } of this.#s.values()) {
			if (n.valid === !0) continue;
			let i = !1;
			for (let t in n) n[t] && (e[t] = !0, i = !0);
			i && t.push(r);
		}
		return {
			validity: e,
			message: t.join("\n")
		};
	}
	#z() {
		this.cachedValue = null, this.cachedStringValue = null;
	}
	#B() {
		let e = [];
		if (this.supportsRichText) {
			if (e.push(Ly(this.editor), _v(this.editor)), this.#V(), this.#H(), this.#U(), this.supportsMarkdown) {
				let t = [...aw, gw];
				e.push(mw(this.editor, t), vw(this.editor, t));
			}
		} else e.push(NS(this.editor));
		this.#i.track(...e);
	}
	#V() {
		let e = this.querySelector("lexxy-table-tools");
		e ??= q("lexxy-table-tools"), this.append(e), this.#a.push(e);
	}
	#H() {
		let e = this.querySelector("lexxy-code-language-picker");
		e ??= q("lexxy-code-language-picker"), this.append(e), this.#a.push(e);
	}
	#U() {
		let e = this.querySelector("lexxy-attachment-toolbar");
		e ??= q("lexxy-attachment-toolbar"), this.append(e), this.#a.push(e), this.supportsAttachments && (this.captionEditor = new Tw(this), this.#a.push(this.captionEditor));
	}
	#W() {
		this.#i.track(this.editor.registerCommand(_i, (e) => e.ctrlKey || e.metaKey || !this.supportsMultiLine ? (e.preventDefault(), !0) : !1, 2));
	}
	#G() {
		this.#i.track(K(this, "focusin", this.#K), K(this, "focusout", this.#q));
	}
	#K(e) {
		this.#J(e.target) && !this.currentlyFocused && (this.#ae(), jp(this, "lexxy:focus"), this.currentlyFocused = !0);
	}
	#q(e) {
		this.#J(e.relatedTarget) || (jp(this, "lexxy:blur"), this.currentlyFocused = !1);
	}
	#J(e) {
		return this.contains(e) || this.toolbarElement?.contains(e);
	}
	#Y() {
		this.isEmpty && this.selection.placeCursorAtTheEnd();
	}
	#X() {
		document.querySelector(":focus") || this.hasAttribute("autofocus") && document.querySelector("[autofocus]") === this && this.focus();
	}
	#Z() {
		this.#i.track(this.editor.registerCommand(Li, (e) => {
			this.#o.undo = e;
		}, 2), this.editor.registerCommand(Ii, (e) => {
			this.#o.redo = e;
		}, 2));
	}
	#Q() {
		e.debug && this.#i.track(this.editor.registerUpdateListener(({ editorState: e }) => {
			e.read(() => {
				console.debug("HTML: ", this.value, "String:", this.toString()), console.debug("empty", this.isEmpty, "blank", this.isBlank);
			});
		}));
	}
	#$() {
		this.#te && (this.toolbarElement.setEditor(this), typeof this.toolbarElement.dispose == "function" && this.#a.push(this.toolbarElement), this.extensions.initializeToolbars());
	}
	#ee() {
		let e = this.config.get("toolbar");
		return typeof e == "string" ? document.getElementById(e) : this.querySelector("lexxy-toolbar") ?? this.#ne();
	}
	get #te() {
		return this.supportsRichText && !!this.config.get("toolbar");
	}
	#ne() {
		let e = q("lexxy-toolbar");
		return e.innerHTML = Hp.defaultTemplate, e.setAttribute("data-attachments", this.supportsAttachments), e.configure(this.config.get("toolbar")), this.prepend(e), e;
	}
	#re() {
		this.classList.toggle("lexxy-editor--empty", this.isEmpty);
	}
	#ie(e) {
		this.sanitizer = zy.register(e, this.extensions.allowedElements);
	}
	#ae() {
		let e = null, t = null, n = null, r = null;
		this.editor.getEditorState().read(() => {
			let i = j();
			if (!k(i)) return;
			let a = this.selection.getFormat();
			if (Object.keys(a).length === 0) return;
			let o = gm(i.anchor.getNode(), O_);
			e = {
				bold: {
					active: a.isBold,
					enabled: !0
				},
				italic: {
					active: a.isItalic,
					enabled: !0
				},
				strikethrough: {
					active: a.isStrikethrough,
					enabled: !0
				},
				code: {
					active: a.isInCode,
					enabled: !0
				},
				highlight: {
					active: a.isHighlight,
					enabled: !0
				},
				link: {
					active: a.isInLink,
					enabled: !0
				},
				quote: {
					active: a.isInQuote,
					enabled: !0
				},
				heading: {
					active: a.isInHeading,
					enabled: !0
				},
				"unordered-list": {
					active: a.isInList && a.listType === "bullet",
					enabled: !0
				},
				"ordered-list": {
					active: a.isInList && a.listType === "number",
					enabled: !0
				},
				undo: {
					active: !1,
					enabled: this.canUndo
				},
				redo: {
					active: !1,
					enabled: this.canRedo
				}
			}, t = o ? o.getURL() : null, n = a.isHighlight ? em(i) : null, r = a.headingTag ?? null;
		}), e && this.adapter.dispatchAttributesChange(e, t, n, r);
	}
	#oe() {
		this.adapter && (this.#r = !0, this.adapter.dispatchEditorInitialized({
			highlightColors: this.#ce,
			headingFormats: this.#le
		}));
	}
	#se() {
		this.isConnected && this.adapter && (this.#n || (this.#n = !0, jp(this, "lexxy:initialize")), this.#r || this.#oe());
	}
	get #ce() {
		let e = this.config.get("highlight.buttons");
		return e ? {
			colors: this.#ue("color", e.color || []),
			backgroundColors: this.#ue("background-color", e["background-color"] || [])
		} : null;
	}
	get #le() {
		return this.supportsRichText ? [{
			label: "Normal",
			command: "setFormatParagraph",
			tag: null
		}, ...this.config.get("headings").map((e, t) => ({
			label: Xp.labelFor(e, t),
			command: Xp.commandFor(t),
			tag: e
		}))] : [];
	}
	#ue(e, t) {
		let n = document.createElement("span");
		n.style.display = "none";
		let r = nm(t).map(({ value: t, label: r }) => {
			let i = document.createElement("span");
			return i.style.setProperty(e, t), n.appendChild(i), {
				element: i,
				name: t,
				label: r
			};
		});
		Qp().appendChild(n);
		let i = r.map(({ element: t, name: n, label: r }) => ({
			name: n,
			label: r,
			value: window.getComputedStyle(t).getPropertyValue(e)
		}));
		return n.remove(), i;
	}
	#de() {
		this.#fe(), this.#me(), this.#u?.clear(), this.editorContentElement?.remove(), this.editorContentElement = null, this.toolbar = null;
	}
	#fe() {
		for (; this.#a.length;) this.#a.pop().dispose();
	}
	#pe() {
		this.disconnectedCallback(), this.valueBeforeDisconnect = null, this.connectedCallback();
	}
	#me() {
		this.#s = /* @__PURE__ */ new Map(), this.#c = !1;
	}
};
function yA(e) {
	if (e instanceof Wy) return e.getReadableTextContent();
	if (N(e)) {
		let t = "", n = e.getChildren();
		for (let e = 0; e < n.length; e++) {
			let r = n[e], i = n[e - 1];
			fb(r, i, e, n.length) || (t += yA(r), N(r) && e !== n.length - 1 && !r.isInline() && (t += "\n\n"));
		}
		return t;
	}
	return e.getTextContent();
}
var bA = 1e3, xA = class extends HTMLElement {
	#e = q("span", {
		ariaLive: "assertive",
		ariaRelevant: "additions"
	});
	#t = /* @__PURE__ */ new Set();
	connectedCallback() {
		this.replaceChildren(this.#e);
	}
	disconnectedCallback() {
		this.dispose();
	}
	dispose() {
		for (let e of this.#t) clearTimeout(e);
		this.#t.clear(), this.#e.replaceChildren(), this.replaceChildren();
	}
	announce(e) {
		let t = q("div", { textContent: e });
		this.#e.appendChild(t);
		let n = setTimeout(() => {
			t.remove(), this.#t.delete(n);
		}, bA);
		this.#t.add(n);
	}
}, SA = class {
	async buildListItems(e = "") {
		return Promise.resolve([]);
	}
	promptItemFor(e) {
		return null;
	}
	buildListItemElementFor(e) {
		let t = e.querySelector("template[type='menu']").content.cloneNode(!0), n = q("li", {
			role: "option",
			id: Np("prompt-item"),
			tabindex: "0"
		});
		return n.classList.add("lexxy-prompt-menu__item"), n.appendChild(t), n;
	}
	async loadPromptItemsFromUrl(e) {
		try {
			let t = Op(await (await fetch(e)).text()).querySelectorAll("lexxy-prompt-item");
			return Promise.resolve(Array.from(t));
		} catch (e) {
			return Promise.reject(e);
		}
	}
}, CA = 100, wA = class extends SA {
	async buildListItems(e = "") {
		let t = await this.fetchPromptItems();
		return this.#e(t, e);
	}
	async fetchPromptItems(e) {
		return Promise.resolve([]);
	}
	promptItemFor(e) {
		return this.promptItemByListItem.get(e);
	}
	#e(e, t) {
		if (this.promptItemByListItem = /* @__PURE__ */ new WeakMap(), !t) return this.#t(e);
		let n = [];
		for (let r of e) {
			let e = LS(r.getAttribute("search"), t);
			e >= 0 && n.push({
				promptItem: r,
				position: e
			});
		}
		n.sort((e, t) => e.position - t.position);
		let r = [];
		for (let { promptItem: e } of n) {
			if (r.length >= CA) break;
			let t = this.buildListItemElementFor(e);
			this.promptItemByListItem.set(t, e), r.push(t);
		}
		return r;
	}
	#t(e) {
		let t = [];
		for (let n of e) {
			if (t.length >= CA) break;
			let e = this.buildListItemElementFor(n);
			this.promptItemByListItem.set(e, n), t.push(e);
		}
		return t;
	}
}, TA = class extends wA {
	constructor(e) {
		super(), this.inlinePromptItemElements = Array.from(e);
	}
	async fetchPromptItems() {
		return Promise.resolve(this.inlinePromptItemElements);
	}
}, EA = class extends wA {
	constructor(e) {
		super(), this.url = e, this.fetchPromptItems();
	}
	async fetchPromptItems() {
		return this.promptItems ??= await this.loadPromptItemsFromUrl(this.url), Promise.resolve(this.promptItems);
	}
}, DA = 200, OA = 100, kA = class extends SA {
	constructor(e) {
		super(), this.baseURL = e, this.loadAndFilterListItems = Wp(this.fetchFilteredListItems.bind(this), DA);
	}
	async buildListItems(e = "") {
		return await this.loadAndFilterListItems(e);
	}
	promptItemFor(e) {
		return this.promptItemByListItem.get(e);
	}
	async fetchFilteredListItems(e) {
		let t = await this.loadPromptItemsFromUrl(this.#e(e));
		return this.#t(t);
	}
	#e(e) {
		let t = new URL(this.baseURL, window.location.origin);
		return t.searchParams.append("filter", e), t.toString();
	}
	#t(e) {
		let t = [];
		this.promptItemByListItem = /* @__PURE__ */ new WeakMap();
		for (let n of e) {
			if (t.length >= OA) break;
			let e = this.buildListItemElementFor(n);
			this.promptItemByListItem.set(e, n), t.push(e);
		}
		return t;
	}
}, AA = "Nothing found", jA = 50, MA = "^|[ \\n]", NA = class extends HTMLElement {
	#e = new Ep();
	#t = new Ep();
	#n = Up(() => this.#A(), jA);
	constructor() {
		super(), this.showPopoverId = 0;
	}
	static observedAttributes = ["connected"];
	connectedCallback() {
		this.source = this.#i(), this.#a(), this.#O(), this.toggleAttribute("connected", !0);
	}
	disconnectedCallback() {
		this.#t.dispose(), this.#e.dispose(), this.source?.dispose?.(), this.source = null, this.#k();
	}
	attributeChangedCallback(e, t, n) {
		e === "connected" && this.isConnected && t != null && t !== n && requestAnimationFrame(() => this.#te());
	}
	get name() {
		return this.getAttribute("name");
	}
	get trigger() {
		return this.getAttribute("trigger");
	}
	get supportsSpaceInSearches() {
		return this.hasAttribute("supports-space-in-searches");
	}
	get onlyAt() {
		return this.getAttribute("only-at");
	}
	get verticalDirection() {
		return this.getAttribute("vertical-direction");
	}
	get open() {
		return this.popoverElement?.classList?.contains("lexxy-prompt-menu--visible");
	}
	get closed() {
		return !this.open;
	}
	get #r() {
		return !this.supportsSpaceInSearches;
	}
	#i() {
		if (this.lexxyPromptSource) return this.lexxyPromptSource;
		let e = this.getAttribute("src");
		return e ? this.hasAttribute("remote-filtering") ? new kA(e) : new EA(e) : new TA(this.querySelectorAll("lexxy-prompt-item"));
	}
	#a() {
		this.#s && this.#t.track(this.#u.registerUpdateListener(({ editorState: e }) => {
			e.read(() => {
				if (this.#f.isInsideCodeBlock) return;
				let { node: e, offset: t } = this.#f.selectedNodeWithOffset();
				if (e && O(e)) {
					let n = e.getTextContent(), r = this.trigger.length;
					if (t >= r && n.slice(t - r, t) === this.trigger) {
						let n = db(e, t - r);
						this.#o.test(n) && (this.#t.dispose(), this.#p());
					}
				}
			});
		}));
	}
	get #o() {
		return RegExp(`(?:${this.onlyAt ?? MA})$`);
	}
	get #s() {
		if (this.hasAttribute("insert-editable-text")) return !0;
		let e = this.#d;
		if (e.supportsAttachments) {
			let t = Array.from(this.querySelectorAll("template[type='editor']"));
			return (this.lexxyPromptContentTypes ?? (t.length ? t.map((e) => e.getAttribute("content-type") || this.#Y) : [this.#Y])).some((t) => e.permitsAttachmentContentType(t));
		}
		return !1;
	}
	#c() {
		this.#t.track(this.#u.registerUpdateListener(({ editorState: e }) => {
			this.closed || e.read(() => {
				if (this.#f.isInsideCodeBlock) {
					this.#D();
					return;
				}
				let { node: e, offset: t } = this.#f.selectedNodeWithOffset();
				e && (this.#l(e, t) ? this.popoverElement.hasAttribute("data-anchored") || this.#C() : this.#D());
			});
		}));
	}
	#l(e, t) {
		if (!O(e) || t === 0) return !1;
		let n = e.getTextContent().slice(0, t), r = n.lastIndexOf(this.trigger);
		if (r === -1) return !1;
		let i = n.slice(r + this.trigger.length);
		return !(this.supportsSpaceInSearches ? /\n/ : /[ \n]/).test(i);
	}
	get #u() {
		return this.#d.editor;
	}
	get #d() {
		return this.closest("lexxy-editor");
	}
	get #f() {
		return this.#d.selection;
	}
	async #p() {
		let e = ++this.showPopoverId;
		this.popoverElement ??= await this.#$(), this.showPopoverId === e && (this.#E(), await this.#A(), this.showPopoverId === e && (this.popoverElement.classList.toggle("lexxy-prompt-menu--visible", !0), this.#_(), this.#t.track(K(this.#d, "keydown", this.#F), K(this.#d, "lexxy:change", this.#n)), this.#m(), this.#c()));
	}
	#m() {
		this.#t.track(this.#u.registerCommand(_i, this.#V.bind(this), 4), this.#u.registerCommand(Si, this.#V.bind(this), 4)), this.#r && (this.#t.track(this.#u.registerCommand(vi, this.#V.bind(this), 4)), this.#t.track(this.#u.registerCommand(Yr, this.#I.bind(this), 4))), this.#t.track(this.#u.registerCommand(hi, this.#h.bind(this), 4), this.#u.registerCommand(gi, this.#g.bind(this), 4));
	}
	#h(e) {
		return this.#R(), e.preventDefault(), !0;
	}
	#g(e) {
		return this.#L(), e.preventDefault(), !0;
	}
	#_() {
		let e = this.#v[0];
		e && this.#y(e);
	}
	get #v() {
		return Array.from(this.popoverElement.querySelectorAll(".lexxy-prompt-menu__item"));
	}
	#y(e, { scrollIntoView: t = !1 } = {}) {
		this.#b(), e.toggleAttribute("aria-selected", !0), t && e.scrollIntoView({
			block: "nearest",
			container: "nearest",
			behavior: "smooth"
		}), this.#S("aria-controls", this.popoverElement.id), this.#S("aria-activedescendant", e.id), this.#S("aria-haspopup", "listbox");
	}
	#b() {
		this.#v.forEach((e) => {
			e.toggleAttribute("aria-selected", !1);
		});
	}
	#x() {
		this.#b(), this.#Q.removeAttribute("aria-controls"), this.#Q.removeAttribute("aria-activedescendant"), this.#Q.removeAttribute("aria-haspopup");
	}
	#S(e, t) {
		this.#Q.getAttribute(e) !== t && this.#Q.setAttribute(e, t);
	}
	#C() {
		let e = this.#f.cursorPosition;
		if (!e) return;
		let { x: t, y: n, fontSize: r } = e, i = this.#d.getBoundingClientRect(), a = this.#Q.getBoundingClientRect(), o = a.top - i.top;
		this.popoverElement.hasAttribute("data-anchored") || (this.#w(t), this.#T(n + o), this.popoverElement.toggleAttribute("data-anchored", !0));
		let s = this.popoverElement.getBoundingClientRect();
		s.right > i.right && this.popoverElement.toggleAttribute("data-clipped-at-right", !0);
		let c = this.verticalDirection === "top", l = this.verticalDirection === "bottom", u = s.bottom > window.innerHeight;
		!l && (c || u) && (this.#T(a.height - n + r), this.popoverElement.toggleAttribute("data-clipped-at-bottom", !0));
	}
	#w(e) {
		this.popoverElement.style.setProperty("--lexxy-prompt-offset-x", `${e}px`);
	}
	#T(e) {
		this.popoverElement.style.setProperty("--lexxy-prompt-offset-y", `${e}px`);
	}
	#E() {
		this.popoverElement.removeAttribute("data-clipped-at-bottom"), this.popoverElement.removeAttribute("data-clipped-at-right"), this.popoverElement.removeAttribute("data-anchored");
	}
	async #D() {
		this.showPopoverId++, this.#x(), this.popoverElement.classList.toggle("lexxy-prompt-menu--visible", !1), this.#t.dispose(), await Kp(), this.#a();
	}
	#O() {
		this.#e.track(K(document, "turbo:before-cache", () => this.#k()));
	}
	#k() {
		this.#t.dispose(), this.popoverElement?.remove(), this.popoverElement = null;
	}
	#A = async () => {
		if (this.initialPrompt) this.initialPrompt = !1;
		else if (this.#Z.containsTextBackUntil(this.trigger)) {
			if (await this.#j(), !this.#Z.containsTextBackUntil(this.trigger)) {
				this.#D();
				return;
			}
			await Kp(), this.#C();
		} else this.#D();
	};
	async #j() {
		let e = this.showPopoverId, t = this.#Z.textBackUntil(this.trigger), n = await this.source.buildListItems(t);
		this.showPopoverId === e && this.#Z.containsTextBackUntil(this.trigger) && (this.popoverElement.innerHTML = "", n.length > 0 ? this.#M(n) : this.#N(), this.#_());
	}
	#M(e) {
		this.popoverElement.classList.remove("lexxy-prompt-menu--empty"), this.popoverElement.append(...e);
	}
	#N() {
		this.popoverElement.classList.add("lexxy-prompt-menu--empty");
		let e = q("li", { textContent: this.#P });
		e.classList.add("lexxy-prompt-menu__item--empty"), this.popoverElement.append(e);
	}
	get #P() {
		return this.getAttribute("empty-results") || AA;
	}
	#F = (e) => {
		e.key === "Escape" ? (this.#D(), this.#d.focus(), e.stopPropagation()) : e.key === "," && (e.preventDefault(), e.stopPropagation(), this.#H(), this.#u.update(() => {
			let e = j();
			k(e) && e.insertText(",");
		}));
	};
	#I(e) {
		if (e.inputType === "insertText" && e.data === " ") return this.#V(e);
	}
	#L() {
		let e = this.#z + 1;
		e < this.#v.length && this.#y(this.#v[e], { scrollIntoView: !0 });
	}
	#R() {
		let e = this.#z - 1;
		e >= 0 && this.#y(this.#v[e], { scrollIntoView: !0 });
	}
	get #z() {
		return this.#v.findIndex((e) => e.hasAttribute("aria-selected"));
	}
	get #B() {
		return this.#v[this.#z];
	}
	#V(e) {
		return e.preventDefault(), e.stopPropagation(), this.#H(), !0;
	}
	#H() {
		this.#U(), this.#D(), this.#d.focus();
	}
	#U() {
		let e = this.source.promptItemFor(this.#B);
		if (!e) return;
		let t = Array.from(e.querySelectorAll("template[type='editor']")), n = `${this.trigger}${this.#Z.textBackUntil(this.trigger)}`;
		this.hasAttribute("insert-editable-text") ? this.#W(t, n) : this.#K(t, n, e.getAttribute("sgid"));
	}
	#W(e, t) {
		this.#u.update(() => {
			let n = e.flatMap((e) => this.#G(e));
			this.#Z.replaceTextBackUntil(t, n);
		});
	}
	#G(e) {
		return this.#d.$generateNodesFromDOM(Op(`${e.innerHTML}`));
	}
	#K(e, t, n = null) {
		this.#u.update(() => {
			let r = this.#q(e, n).flatMap((e) => [e, this.#J()]).slice(0, -1);
			this.#Z.replaceTextBackUntil(t, r);
		});
	}
	#q(e, t = null) {
		return e.filter((e) => this.#d.permitsAttachmentContentType(e.getAttribute("content-type") || this.#Y)).map((e) => this.#X(e.innerHTML, e.getAttribute("content-type") || this.#Y, e.getAttribute("sgid") || t));
	}
	#J() {
		return mo(" ");
	}
	get #Y() {
		return `application/vnd.${tp.global.get("attachmentContentTypeNamespace")}.${this.name}`;
	}
	#X(e, t, n) {
		return new Wy({
			sgid: n,
			contentType: t,
			innerHtml: e
		});
	}
	get #Z() {
		return this.#d.contents;
	}
	get #Q() {
		return this.#d.editorContentElement;
	}
	async #$() {
		let e = q("ul", {
			role: "listbox",
			id: Np("prompt-popover")
		});
		return e.classList.add("lexxy-prompt-menu"), e.style.position = "absolute", e.setAttribute("nonce", Tp()), e.append(...await this.source.buildListItems()), this.#e.track(K(e, "click", this.#ee)), this.#d.appendChild(e), e;
	}
	#ee = (e) => {
		let t = e.target.closest(".lexxy-prompt-menu__item");
		t && (this.#y(t), this.#H());
	};
	#te() {
		this.disconnectedCallback(), this.connectedCallback();
	}
}, PA = class extends HTMLElement {
	#e = null;
	#t = new Ep();
	connectedCallback() {
		this.editorElement = this.closest("lexxy-editor"), this.editor = this.editorElement.editor, this.classList.add("lexxy-floating-controls"), this.#e = new AbortController(), this.#t.track(() => this.#e?.abort()), this.#n(), this.#h(), this.#l();
	}
	disconnectedCallback() {
		this.dispose();
	}
	dispose() {
		this.#t.dispose();
	}
	#n() {
		this.languagePickerElement = this.#r() ?? this.#i();
		let e = this.#e.signal;
		this.#t.track(K(this.languagePickerElement, "change", () => {
			this.#c(this.languagePickerElement.value);
		}, { signal: e })), this.#t.track(K(this.languagePickerElement, "mousedown", (e) => {
			this.#o(e);
		}, { signal: e })), this.languagePickerElement.setAttribute("nonce", Tp()), this.appendChild(this.languagePickerElement);
	}
	#r() {
		return this.querySelector("select");
	}
	#i() {
		let e = q("select", {
			className: "lexxy-code-language-picker",
			"aria-label": "Pick a language…",
			name: "lexxy-code-language"
		});
		for (let [t, n] of Object.entries(this.#a)) {
			let r = document.createElement("option");
			r.value = t, r.textContent = n, e.appendChild(r);
		}
		return e;
	}
	get #a() {
		let e = { ...Ax };
		e.ruby ||= "Ruby", e.php ||= "PHP", e.go ||= "Go", e.bash ||= "Bash", e.json ||= "JSON", e.diff ||= "Diff", e.kotlin ||= "Kotlin", delete e.plain;
		let t = Object.entries(e).sort((e, t) => e[1].localeCompare(t[1]));
		return {
			plain: "Plain text",
			...Object.fromEntries(t)
		};
	}
	#o(e) {
		jp(this.editorElement, "lexxy:code-language-picker-open", {
			languages: this.#s,
			currentLanguage: this.languagePickerElement.value
		}, !0) || e.preventDefault();
	}
	get #s() {
		return Object.entries(this.#a).map(([e, t]) => ({
			key: e,
			name: t
		}));
	}
	#c(e) {
		this.editor.update(() => {
			let t = this.#u();
			t && t.setLanguage(e);
		});
	}
	#l() {
		this.#t.track(this.editor.registerUpdateListener(({ editorState: e }) => {
			e.read(() => {
				let e = this.#u();
				e ? this.#d(e) : this.#h();
			});
		}));
	}
	#u() {
		return this.editorElement.selection.nearestNodeOfType(qb);
	}
	#d(e) {
		let t = e.getLanguage();
		this.#f(t), this.#m(), this.#p(e);
	}
	#f(e) {
		if (this.languagePickerElement && e) {
			let t = jx(e);
			this.languagePickerElement.value = t;
		}
	}
	#p(e) {
		let t = this.editor.getElementByKey(e.getKey());
		if (!t) return;
		let n = t.getBoundingClientRect(), r = this.editorElement.getBoundingClientRect(), i = n.top - r.top, a = r.right - n.right;
		this.style.top = `${i}px`, this.style.right = `${a}px`;
	}
	#m() {
		this.hidden = !1;
	}
	#h() {
		this.hidden = !0;
	}
}, FA = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o = new Ep();
	constructor(e) {
		this.#e = e.editor, this.#t = e, this.#n = q("dialog", {
			className: "lexxy-alternative-text-dialog",
			ariaLabel: "Alternative text"
		}), this.#r = q("textarea", {
			rows: 1,
			autofocus: !0,
			ariaLabel: "Description",
			placeholder: "Keep it short, but enough to convey the context…"
		});
		let t = q("h2", { textContent: "Describe the image for people who can't see it:" }), n = q("div", { className: "lexxy-alternative-text-dialog__actions" }), r = q("button", {
			type: "button",
			textContent: "Cancel"
		}), i = q("button", {
			type: "button",
			className: "lexxy-alternative-text-dialog__save",
			textContent: "Save"
		});
		n.append(r, i);
		let a = q("div", { className: "lexxy-alternative-text-dialog__controls" });
		a.append(this.#r, n), this.#n.append(t, a), e.appendChild(this.#n), this.#o.track(K(r, "click", () => this.#d()), K(i, "click", () => this.#c()), K(this.#n, "keydown", this.#l), K(document, "pointerdown", this.#u), this.#e.registerEditableListener((e) => {
			!e && this.#n.open && this.#d({ refocus: !1 });
		}));
	}
	dispose() {
		this.#n.remove(), this.#o.dispose();
	}
	open(e) {
		if (!this.#e.isEditable()) return;
		let t = this.#e.read(() => {
			let t = L(e);
			if (aC(t)) return t.altText;
		});
		t !== void 0 && (this.#i = e, this.#r.value = t, this.#s(e), this.#a = document.activeElement, this.#t.querySelector("lexxy-toolbar")?.closeDropdowns(), this.#n.show(), this.#r.focus());
	}
	#s(e) {
		let t = this.#e.getElementByKey(e);
		if (t) {
			let e = t.getBoundingClientRect(), n = this.#t.getBoundingClientRect(), r = e.bottom - n.top - this.#t.clientTop + this.#t.scrollTop;
			this.#n.style.setProperty("--lexxy-anchor-bottom", `${r}px`);
		}
	}
	#c() {
		if (!this.#n.open || !this.#e.isEditable()) {
			this.#d({ refocus: !1 });
			return;
		}
		let e = this.#i, t = this.#r.value.trim();
		this.#e.update(() => {
			if (!this.#e.isEditable()) return;
			let n = L(e);
			aC(n) && n.altText !== t && (n.getWritable().altText = t);
		}, { tag: [Ia, Ha] }), this.#d();
	}
	#l = (e) => {
		e.stopPropagation(), e.key === "Escape" ? this.#d() : Rp(this.#n, e);
	};
	#u = (e) => {
		this.#n.open && !this.#n.contains(e.target) && this.#d({ refocus: !1 });
	};
	#d({ refocus: e = !0 } = {}) {
		this.#n.close(), this.#i = null, e && this.#a?.isConnected && this.#a.focus(), this.#a = null;
	}
}, IA = "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M11.2041 1.01074C12.2128 1.113 13 1.96435 13 3V4H15L15.1025 4.00488C15.6067 4.05621 16 4.48232 16 5C16 5.55228 15.5523 6 15 6H14.8457L14.1416 15.1533C14.0614 16.1953 13.1925 17 12.1475 17H5.85254L5.6582 16.9902C4.76514 16.9041 4.03607 16.2296 3.88184 15.3457L3.8584 15.1533L3.1543 6H3C2.44772 6 2 5.55228 2 5C2 4.44772 2.44772 4 3 4H5V3C5 1.89543 5.89543 1 7 1H11L11.2041 1.01074ZM5.85254 15H12.1475L12.8398 6H5.16016L5.85254 15ZM7 4H11V3H7V4Z\"/>\n</svg>", LA = class extends HTMLElement {
	#e = new Ep();
	#t = [];
	#n;
	#r;
	#i = null;
	#a = new ResizeObserver(() => this.#D());
	#o = new MutationObserver(() => this.#x());
	#s = null;
	connectedCallback() {
		this.classList.add("lexxy-floating-controls"), this.role = "toolbar", this.hidden = !0, this.#c && (this.#u(), this.#v(), this.#A(), this.#j());
	}
	disconnectedCallback() {
		this.dispose();
	}
	dispose() {
		this.#e.dispose(), this.#a.disconnect(), this.#o.disconnect(), this.#r?.dispose();
	}
	get #c() {
		return this.#l?.editor;
	}
	get #l() {
		return this.closest("lexxy-editor");
	}
	#u() {
		this.innerHTML = "";
		let e = q("div", { className: "lexxy-floating-controls__group" });
		e.appendChild(this.#m()), e.appendChild(this.#d()), this.#r = new FA(this.#l), this.appendChild(e), this.#t = Array.from(this.querySelectorAll("button")), this.#e.track(K(this, "keydown", this.#h), K(this, "focusout", this.#_));
	}
	#d() {
		let e = q("button", {
			type: "button",
			className: "lexxy-attachment-toolbar__remove",
			ariaLabel: "Remove",
			tabIndex: -1
		});
		return e.innerHTML = IA, this.#e.track(K(e, "click", () => this.#f())), e;
	}
	#f() {
		if (this.#p && this.#c.isEditable()) {
			let e = this.#i;
			this.#c.update(() => {
				this.#c.isEditable() && L(e)?.remove();
			}), this.#c.focus();
		}
	}
	get #p() {
		return this.#i !== null;
	}
	#m() {
		return this.#n = q("button", {
			type: "button",
			className: "lexxy-attachment-toolbar__alternative-text",
			ariaLabel: "Alternative text",
			title: "Alternative text",
			ariaHasPopup: "dialog",
			tabIndex: -1
		}), this.#n.appendChild(q("span", null, "ALT")), this.#e.track(K(this.#n, "click", () => {
			this.#r.open(this.#i);
		})), this.#n;
	}
	#h = (e) => {
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), this.#g()) : zp(this.#t, e);
	};
	#g() {
		if (this.#c.getRootElement()?.focus({ preventScroll: !0 }), this.#i) {
			let e = this.#i;
			this.#c.update(() => {
				let t = L(e);
				t && R(qy(t));
			});
		}
	}
	#_ = (e) => {
		this.contains(e.relatedTarget) || this.#t.forEach((e) => e.tabIndex = -1);
	};
	#v() {
		let e = (e) => {
			this.inert = !e, this.setAttribute("aria-disabled", String(!e));
		};
		e(this.#c.isEditable()), this.#e.track(Xy(this.#c, (e) => this.#y(e)), this.#c.registerEditableListener(e));
	}
	#y(e) {
		e ? this.#b(e.key) : this.#k();
	}
	#b(e) {
		this.#i = e, this.#x(), this.hidden = !1, this.#a.observe(this.#l);
	}
	#x() {
		this.#p && (this.#S(this.#i), this.#C(this.#i), this.#D());
	}
	#S(e) {
		let t = this.#c.getElementByKey(e);
		t !== this.#s && (this.#o.disconnect(), this.#s = t, t && this.#o.observe(t, {
			attributes: !0,
			attributeFilter: ["class"]
		}));
	}
	#C(e) {
		let t = this.#c.getElementByKey(e);
		this.#c.getEditorState().read(() => {
			let n = L(e);
			this.#n.hidden = !this.#w(n), this.dataset.nodeType = n.getType(), this.dataset.presentation = this.#T(n, t), n.contentType ? this.dataset.contentType = n.contentType : delete this.dataset.contentType;
		});
	}
	#w(e) {
		return this.#l.dataset.actionTextSupportsAlt !== "false" && e.getType() === "action_text_attachment" && e.isPreviewableAttachment;
	}
	#T(e, t) {
		return Cw(e.getParent()) ? "gallery" : e.isInline() && this.#E(t) ? "inline" : t?.classList.contains("attachment--preview") ? "preview" : "block";
	}
	#E(e) {
		return e != null && getComputedStyle(e).display.startsWith("inline");
	}
	#D() {
		let e = this.#c.getElementByKey(this.#i);
		if (e) {
			let t = e.getBoundingClientRect(), n = this.#l.getBoundingClientRect(), r = this.#l.clientTop, i = this.#l.clientLeft;
			this.style.setProperty("--lexxy-anchor-top", `${t.top - n.top - r}px`), this.style.setProperty("--lexxy-anchor-left", `${t.left - n.left - i}px`), this.style.setProperty("--lexxy-anchor-width", `${t.width}px`), this.style.setProperty("--lexxy-anchor-height", `${t.height}px`), this.#O(n);
		}
	}
	#O(e) {
		this.removeAttribute("data-overflow"), this.getBoundingClientRect().right > e.right && this.setAttribute("data-overflow", "");
	}
	#k() {
		this.#p && (this.#i = null, this.hidden = !0, this.#a.disconnect(), this.#o.disconnect(), this.#s = null);
	}
	#A() {
		this.#e.track(K(this.#l, "scroll", () => this.#D(), {
			capture: !0,
			passive: !0
		}));
	}
	#j() {
		this.#e.track(this.#c.registerCommand(ui, this.#M, 3));
	}
	#M = (e) => this.#p && e.altKey && e.key === "F10" ? (e.preventDefault(), this.#t.find(Fp)?.focus(), !0) : !1;
}, RA = class {
	#e = new Ep();
	constructor(e) {
		this.editor = e.editor, this.contents = e.contents, this.selection = e.selection, this.currentTableNodeKey = null, this.currentCellKey = null, this.#v();
	}
	destroy() {
		this.currentTableNodeKey = null, this.currentCellKey = null, this.#e.dispose();
	}
	get currentCell() {
		return this.currentCellKey ? this.editor.getEditorState().read(() => {
			let e = L(this.currentCellKey);
			return e instanceof Ow ? e : null;
		}) : null;
	}
	get currentTableNode() {
		return this.currentTableNodeKey ? this.editor.getEditorState().read(() => {
			let e = L(this.currentTableNodeKey);
			return e instanceof sE ? e : null;
		}) : null;
	}
	get currentRowCells() {
		let e = this.currentRowIndex, t = this.tableRows;
		return t ? this.editor.getEditorState().read(() => t[e]?.getChildren() ?? null) ?? null : null;
	}
	get currentRowIndex() {
		let e = this.currentCell;
		return e ? this.editor.getEditorState().read(() => Vw(e)) ?? 0 : 0;
	}
	get currentColumnCells() {
		let e = this.currentColumnIndex, t = this.tableRows;
		return t ? this.editor.getEditorState().read(() => t.map((t) => t.getChildAtIndex(e))) ?? null : null;
	}
	get currentColumnIndex() {
		let e = this.currentCell;
		return e ? this.editor.getEditorState().read(() => Hw(e)) ?? 0 : 0;
	}
	get tableRows() {
		return this.editor.getEditorState().read(() => this.currentTableNode?.getChildren()) ?? null;
	}
	updateSelectedTable() {
		let e = null, t = null;
		return this.editor.getEditorState().read(() => {
			let n = j();
			if (!n || !this.selection.isTableCellSelected) return;
			let r = n.getNodes()[0];
			e = GT(r), t = KT(r);
		}), this.currentCellKey = e?.getKey() ?? null, this.currentTableNodeKey = t?.getKey() ?? null, t;
	}
	executeTableCommand(e, t = null) {
		e.action === "delete" && e.childType === "table" ? this.#r() : e.action === "toggle" ? this.#n(e) : this.#t(e, t);
	}
	#t(e, t = null) {
		this.#i(), this.editor.dispatchCommand(this.#a(e)), this.#c(e, t);
	}
	#n(e) {
		let t = e.childType, n = null, r = null;
		t === "row" ? (n = this.currentRowCells, r = X.ROW) : t === "column" && (n = this.currentColumnCells, r = X.COLUMN), n && n.length !== 0 && this.editor.update(() => {
			let e = Rw(n[0]);
			if (!e) return;
			let t = e.getHeaderStyles() ^ r;
			n.forEach((e) => {
				this.#o(e, t, r);
			});
		});
	}
	#r() {
		this.#i(), this.editor.dispatchCommand("deleteTable");
	}
	#i() {
		this.editor.update(() => {
			let e = j();
			if (!e) return;
			let t = e.getNodes()[0];
			GT(t)?.selectEnd();
		});
	}
	#a(e) {
		let { action: t, childType: n, direction: r } = e;
		return `${t}Table${RS(n)}${t == "insert" ? RS(r) : ""}`;
	}
	#o(e, t, n) {
		Rw(e)?.setHeaderStyles(t, n);
	}
	async #s(e, t) {
		if (await Kp(), !this.currentTableNode) return;
		let n = this.tableRows;
		if (!n) return;
		let r = n[e];
		r && this.editor.update(() => {
			Rw(r.getChildAtIndex(t))?.selectEnd();
		});
	}
	#c(e, t = null) {
		let { childType: n, direction: r } = e, i = this.currentRowIndex, a = t === null ? this.currentColumnIndex : t, o = e.action === "delete" ? -1 : 0, s = r === "after" ? 1 : o;
		n === "row" ? i += s : n === "column" && (a += s), this.#s(i, a);
	}
	#l() {
		let e = this.tableRows;
		if (!e) return;
		let t = e.at(this.currentRowIndex + 1);
		t && this.editor.update(() => {
			t.getChildAtIndex(this.currentColumnIndex)?.selectEnd();
		});
	}
	#u() {
		let e = this.currentCell;
		e && this.editor.update(() => {
			e.selectPrevious();
		});
	}
	#d() {
		this.executeTableCommand({
			action: "insert",
			childType: "row",
			direction: "after"
		}, 0);
	}
	#f() {
		this.executeTableCommand({
			action: "delete",
			childType: "row"
		}, -1);
	}
	#p() {
		let e = this.currentTableNode;
		this.executeTableCommand({
			action: "delete",
			childType: "row"
		}), this.editor.update(() => {
			let t = e?.getNextSibling();
			if (Pc(t)) t.selectStart();
			else {
				let e = I();
				this.currentTableNode.insertAfter(e), e.selectStart();
			}
		});
	}
	#m() {
		if (!this.currentTableNode) return !1;
		let e = this.currentCell;
		return e ? e.getTextContent().trim() === "" : !1;
	}
	#h() {
		if (!this.currentTableNode) return !1;
		let e = this.tableRows;
		return e ? e.length === this.currentRowIndex + 1 : !1;
	}
	#g() {
		if (!this.currentTableNode) return !1;
		let e = this.currentRowCells;
		return e ? e.every((e) => e.getTextContent().trim() === "") : !1;
	}
	#_() {
		if (!this.currentTableNode) return !1;
		let e = this.currentRowCells;
		return e ? e.indexOf(this.currentCell) === 0 : !1;
	}
	#v() {
		this.#e.track(this.editor.registerCommand(yi, (e) => this.#y(e), 3), this.editor.registerCommand(_i, (e) => this.#b(e), 3));
	}
	#y(e) {
		return this.currentTableNode ? this.#g() && this.#_() ? (e.preventDefault(), this.#f(), !0) : this.#m() && !this.#_() ? (e.preventDefault(), this.#u(), !0) : !1 : !1;
	}
	#b(e) {
		return e.ctrlKey || e.metaKey || e.shiftKey || !this.currentTableNode || this.selection.isInsideList || this.selection.isInsideCodeBlock ? !1 : (e.preventDefault(), this.#h() && this.#g() ? this.#p() : this.#h() ? this.#d() : this.#l(), !0);
	}
}, zA = {
	"insert-row-before": "<svg  viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M7.86804e-07 15C8.29055e-07 15.8284 0.671574 16.5 1.5 16.5H15L15.1533 16.4922C15.8593 16.4205 16.4205 15.8593 16.4922 15.1533L16.5 15V4.5L16.4922 4.34668C16.4154 3.59028 15.7767 3 15 3H13.5L13.5 4.5H15V9H1.5L1.5 4.5L3 4.5V3H1.5C0.671574 3 1.20956e-06 3.67157 1.24577e-06 4.5L7.86804e-07 15ZM15 10.5V15H1.5L1.5 10.5H15Z\"/>\n    <path d=\"M4.5 4.5H7.5V7.5H9V4.5H12L12 3L9 3V6.55671e-08L7.5 0V3L4.5 3V4.5Z\"/>\n    </svg>",
	"insert-row-after": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M7.86804e-07 13.5C7.50592e-07 14.3284 0.671574 15 1.5 15H3V13.5H1.5L1.5 9L15 9V13.5H13.5V15H15C15.7767 15 16.4154 14.4097 16.4922 13.6533L16.5 13.5V3L16.4922 2.84668C16.4205 2.14069 15.8593 1.57949 15.1533 1.50781L15 1.5L1.5 1.5C0.671574 1.5 1.28803e-06 2.17157 1.24577e-06 3L7.86804e-07 13.5ZM15 3V7.5L1.5 7.5L1.5 3L15 3Z\"/>\n    <path d=\"M7.5 15V18H9V15H12V13.5H9V10.5H7.5V13.5H4.5V15H7.5Z\"/>\n    </svg>",
	"delete-row": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M16.4922 12.1533C16.4154 12.9097 15.7767 13.5 15 13.5L12 13.5V12H15V6L1.5 6L1.5 12H4.5V13.5H1.5C0.723337 13.5 0.0846104 12.9097 0.00781328 12.1533L7.86804e-07 12L1.04907e-06 6C1.17362e-06 5.22334 0.590278 4.58461 1.34668 4.50781L1.5 4.5L15 4.5C15.8284 4.5 16.5 5.17157 16.5 6V12L16.4922 12.1533Z\"/>\n    <path d=\"M10.3711 15.9316L8.25 13.8096L6.12793 15.9316L5.06738 14.8711L7.18945 12.75L5.06738 10.6289L6.12793 9.56836L8.25 11.6895L10.3711 9.56836L11.4316 10.6289L9.31055 12.75L11.4316 14.8711L10.3711 15.9316Z\"/>\n    </svg>",
	"toggle-row": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M0.00781328 13.6533C0.0846108 14.4097 0.723337 15 1.5 15L15 15L15.1533 14.9922C15.8593 14.9205 16.4205 14.3593 16.4922 13.6533L16.5 13.5V4.5L16.4922 4.34668C16.4205 3.64069 15.8593 3.07949 15.1533 3.00781L15 3L1.5 3C0.671574 3 1.24863e-06 3.67157 1.18021e-06 4.5L7.86804e-07 13.5L0.00781328 13.6533ZM15 9V13.5L1.5 13.5L1.5 9L15 9Z\"/>\n    </svg>",
	"insert-column-before": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4.5 0C3.67157 0 3 0.671573 3 1.5V3H4.5V1.5H9V15H4.5V13.5H3V15C3 15.7767 3.59028 16.4154 4.34668 16.4922L4.5 16.5H15L15.1533 16.4922C15.8593 16.4205 16.4205 15.8593 16.4922 15.1533L16.5 15V1.5C16.5 0.671573 15.8284 6.03989e-09 15 0H4.5ZM15 15H10.5V1.5H15V15Z\"/>\n    <path d=\"M3 7.5H0V9H3V12H4.5V9H7.5V7.5H4.5V4.5H3V7.5Z\"/>\n    </svg>",
	"insert-column-after": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.5 0C14.3284 0 15 0.671573 15 1.5V3H13.5V1.5H9V15H13.5V13.5H15V15C15 15.7767 14.4097 16.4154 13.6533 16.4922L13.5 16.5H3L2.84668 16.4922C2.14069 16.4205 1.57949 15.8593 1.50781 15.1533L1.5 15V1.5C1.5 0.671573 2.17157 6.03989e-09 3 0H13.5ZM3 15H7.5V1.5H3V15Z\"/>\n    <path d=\"M15 7.5H18V9H15V12H13.5V9H10.5V7.5H13.5V4.5H15V7.5Z\"/>\n    </svg>",
	"delete-column": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M12.1533 0.0078125C12.9097 0.0846097 13.5 0.723336 13.5 1.5V4.5H12V1.5H6V15H12V12H13.5V15C13.5 15.7767 12.9097 16.4154 12.1533 16.4922L12 16.5H6C5.22334 16.5 4.58461 15.9097 4.50781 15.1533L4.5 15V1.5C4.5 0.671573 5.17157 2.41596e-08 6 0H12L12.1533 0.0078125Z\"/>\n    <path d=\"M15.9316 6.12891L13.8105 8.24902L15.9326 10.3711L14.8711 11.4316L12.75 9.31055L10.6289 11.4316L9.56738 10.3711L11.6885 8.24902L9.56836 6.12891L10.6289 5.06836L12.75 7.18848L14.8711 5.06836L15.9316 6.12891Z\"/>\n    </svg>",
	"toggle-column": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.6533 17.9922C14.4097 17.9154 15 17.2767 15 16.5L15 3L14.9922 2.84668C14.9205 2.14069 14.3593 1.57949 13.6533 1.50781L13.5 1.5L4.5 1.5L4.34668 1.50781C3.59028 1.58461 3 2.22334 3 3L3 16.5C3 17.2767 3.59028 17.9154 4.34668 17.9922L4.5 18L13.5 18L13.6533 17.9922ZM9 3L13.5 3L13.5 16.5L9 16.5L9 3Z\"/>\n    </svg>",
	"delete-table": "<svg viewBox=\"0 0 18 18\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M11.2041 1.01074C12.2128 1.113 13 1.96435 13 3V4H15L15.1025 4.00488C15.6067 4.05621 16 4.48232 16 5C16 5.55228 15.5523 6 15 6H14.8457L14.1416 15.1533C14.0614 16.1953 13.1925 17 12.1475 17H5.85254L5.6582 16.9902C4.76514 16.9041 4.03607 16.2296 3.88184 15.3457L3.8584 15.1533L3.1543 6H3C2.44772 6 2 5.55228 2 5C2 4.44772 2.44772 4 3 4H5V3C5 1.89543 5.89543 1 7 1H11L11.2041 1.01074ZM5.85254 15H12.1475L12.8398 6H5.16016L5.85254 15ZM7 4H11V3H7V4Z\"/>\n    </svg>"
}, BA = class extends HTMLElement {
	#e = new Ep();
	connectedCallback() {
		this.tableController = new RA(this.editorElement), this.classList.add("lexxy-floating-controls"), this.role = "toolbar", this.#i(), this.#x(), this.#v(), this.#f();
	}
	disconnectedCallback() {
		this.dispose();
	}
	dispose() {
		this.#e.dispose(), this.tableController?.destroy(), this.tableController = null;
	}
	get editorElement() {
		return this.closest("lexxy-editor");
	}
	get editor() {
		return this.editorElement.editor;
	}
	getEditorElement() {
		return this.editorElement;
	}
	closeDropdowns({ except: e } = {}) {
		this.#t.forEach((t) => {
			t !== e && t.close({ focusEditor: !1 });
		});
	}
	get #t() {
		return this.querySelectorAll("lexxy-toolbar-dropdown");
	}
	get #n() {
		return Array.from(this.#t).some((e) => e.isOpen);
	}
	get #r() {
		return Array.from(this.querySelectorAll("button")).filter((e) => !e.closest("[data-dropdown-panel]"));
	}
	#i() {
		this.innerHTML = "", this.appendChild(this.#s()), this.appendChild(this.#c()), this.appendChild(this.#u()), this.#e.track(K(this, "keydown", this.#h));
	}
	#a(e, t, n) {
		let r = q("div", { className: `lexxy-floating-controls__group lexxy-table-control lexxy-table-control--${e}` }), i = this.#d(`Add ${e}`, {
			action: "insert",
			childType: e,
			direction: "after"
		}, "+"), a = this.#d(`Remove ${e}`, {
			action: "delete",
			childType: e
		}, "−");
		return r.appendChild(a), r.appendChild(this.#o(e, t, n)), r.appendChild(i), r;
	}
	#o(e, t, n) {
		let r = q("lexxy-toolbar-dropdown", { className: "lexxy-table-control__more-menu" }), i = q("button", {
			type: "button",
			className: "lexxy-table-control__more-menu-trigger",
			dataset: { dropdownTrigger: "" },
			"aria-haspopup": "menu",
			"aria-expanded": "false"
		}, `_ ${e}s`);
		return i.tabIndex = -1, t(i), n.dataset.dropdownPanel = "", n.role = "menu", n.setAttribute("aria-label", `${e} options`), n.hidden = !0, r.appendChild(i), r.appendChild(n), r;
	}
	#s() {
		return this.#a("row", (e) => {
			this.rowCount = e;
		}, this.#l("row"));
	}
	#c() {
		return this.#a("column", (e) => {
			this.columnCount = e;
		}, this.#l("column"));
	}
	#l(e) {
		let t = q("div", { className: "lexxy-floating-controls__group lexxy-table-control__more-menu-details" });
		return [
			this.#d(`Add ${e} before`, {
				action: "insert",
				childType: e,
				direction: "before"
			}),
			this.#d(`Add ${e} after`, {
				action: "insert",
				childType: e,
				direction: "after"
			}),
			this.#d(`Toggle ${e} style`, {
				action: "toggle",
				childType: e
			}),
			this.#d(`Remove ${e}`, {
				action: "delete",
				childType: e
			})
		].forEach((e) => {
			e.role = "menuitem", t.appendChild(e);
		}), t;
	}
	#u() {
		let e = q("div", { className: "lexxy-table-control lexxy-floating-controls__group" }), t = this.#d("Delete this table?", {
			action: "delete",
			childType: "table"
		});
		return t.classList.add("lexxy-table-control__button--delete-table"), e.appendChild(t), this.deleteContainer = e, e;
	}
	#d(e, t = {}, n = this.#O(t)) {
		let r = q("button", {
			className: "lexxy-table-control__button",
			"aria-label": e,
			type: "button"
		});
		return r.tabIndex = -1, r.innerHTML = `${n} <span>${e}</span>`, r.dataset.action = t.action, r.dataset.childType = t.childType, r.dataset.direction = t.direction, r.addEventListener("click", () => this.#y(t)), r.addEventListener("mouseover", () => this.#_()), r.addEventListener("focus", () => this.#_()), r.addEventListener("mouseout", () => this.#_()), r;
	}
	#f() {
		this.#e.track(this.editor.registerCommand(ui, this.#p, 3));
	}
	#p = (e) => this.#m && e.altKey && e.key === "F10" ? (e.preventDefault(), this.#r[0]?.focus({ focusVisible: !0 }), !0) : !1;
	get #m() {
		return this.tableController?.currentTableNodeKey != null;
	}
	#h = (e) => {
		e.key === "Escape" ? this.#g() : zp(this.#r, e);
	};
	#g() {
		let e = this.tableController.currentCell;
		e && (this.editor.update(() => {
			e.select(), this.editor.focus();
		}), this.#S());
	}
	async #_() {
		await Kp(), this.#D();
		let e = this.querySelector("button:hover, button:focus");
		if (!e) return;
		let t = {
			action: e.dataset.action,
			childType: e.dataset.childType,
			direction: e.dataset.direction
		}, n = null;
		switch (t.childType) {
			case "row":
				n = this.tableController.currentRowCells;
				break;
			case "column":
				n = this.tableController.currentColumnCells;
				break;
			case "table": n = this.tableController.tableRows;
		}
		n && n.forEach((e) => {
			let n = this.editor.getElementByKey(e.getKey());
			n && (n.classList.toggle(bw.tableCellHighlight, !0), Object.assign(n.dataset, t));
		});
	}
	#v() {
		this.#e.track(this.editor.registerUpdateListener(() => {
			this.editor.getRootElement() && this.tableController.updateSelectedTable() ? this.#b() : this.#x();
		}));
	}
	#y(e) {
		let t = this.#n;
		this.tableController.executeTableCommand(e), this.#S(), t && this.editor.focus();
	}
	#b() {
		this.#w(), this.style.display = "flex", this.#T(), this.#C(), this.#_();
	}
	#x() {
		this.style.display = "none", this.#D();
	}
	#S() {
		this.#w(), this.#T(), this.#C(), this.#_();
	}
	#C() {
		this.closeDropdowns();
	}
	#w() {
		let e = this.tableController.currentTableNode;
		if (!e) return;
		let t = this.editor.getElementByKey(e.getKey());
		if (!t) return;
		let n = t.getBoundingClientRect(), r = this.editorElement.getBoundingClientRect(), i = n.top - r.top, a = (n.left + n.right) / 2 - r.left;
		this.style.top = `${i}px`, this.style.left = `${a}px`;
	}
	#T() {
		let e = this.tableController.currentTableNode;
		if (!e) return;
		let t = cE(this.editor, e);
		if (!t) return;
		let n = t.rows, r = t.columns;
		this.rowCount.textContent = `${n} row${n === 1 ? "" : "s"}`, this.columnCount.textContent = `${r} column${r === 1 ? "" : "s"}`;
	}
	#E() {
		let e = this.tableController.currentCell;
		if (!e) return;
		let t = this.editor.getElementByKey(e.getKey());
		t?.contains(document.getSelection()?.anchorNode) && t.classList.add(bw.tableCellFocus);
	}
	#D() {
		this.editorElement.querySelectorAll(`.${bw.tableCellFocus}`)?.forEach((e) => {
			e.classList.remove(bw.tableCellFocus);
		}), this.editorElement.querySelectorAll(`.${bw.tableCellHighlight}`)?.forEach((e) => {
			e.classList.remove(bw.tableCellHighlight), e.removeAttribute("data-action"), e.removeAttribute("data-child-type"), e.removeAttribute("data-direction");
		}), this.#E();
	}
	#O(e) {
		let { action: t, childType: n } = e;
		return zA[[
			t,
			n,
			t == "insert" ? e.direction : null
		].filter(Boolean).join("-")];
	}
};
function VA() {
	Object.entries({
		"lexxy-toolbar": Hp,
		"lexxy-toolbar-dropdown": qp,
		"lexxy-heading-dropdown": Xp,
		"lexxy-highlight-dropdown": lm,
		"lexxy-link-dropdown": z_,
		"lexxy-editor": vA,
		"lexxy-prompt": NA,
		"lexxy-code-language-picker": PA,
		"lexxy-live-region": xA,
		"lexxy-attachment-toolbar": LA,
		"lexxy-table-tools": BA
	}).forEach(([e, t]) => {
		customElements.define(e, t);
	});
}
function HA(e = document) {
	e.querySelectorAll("pre[data-language]:not([data-highlighted])").forEach((e) => {
		UA(e);
	});
}
function UA(e) {
	if (e.dataset.highlighted === "true") return;
	let t = e.getAttribute("data-language"), n = d.languages?.[t];
	if (!n) return;
	let { code: r, highlights: i, links: a } = WA(e);
	e.innerHTML = d.highlight(r, n, t), i.length > 0 && qA(e, i), a.length > 0 && JA(e, a), e.dataset.highlighted = "true";
}
function WA(e) {
	let t = e.querySelector("code") || e, n = [], r = [], i = "";
	function a(e) {
		if (e.nodeType === Node.TEXT_NODE) i += e.textContent;
		else if (e.nodeType === Node.ELEMENT_NODE) {
			if (e.tagName === "BR") i += "\n";
			else if (e.tagName === "MARK") {
				let t = i.length;
				for (let t of e.childNodes) a(t);
				let r = KA(e);
				r && n.push({
					start: t,
					end: i.length,
					style: r
				});
			} else if (e.tagName === "A" && e.getAttribute("href")) {
				let t = i.length;
				for (let t of e.childNodes) a(t);
				r.push({
					start: t,
					end: i.length,
					attributes: GA(e)
				});
			} else for (let t of e.childNodes) a(t);
		}
	}
	for (let e of t.childNodes) a(e);
	return {
		code: i,
		highlights: n,
		links: r
	};
}
function GA(e) {
	let t = { href: e.getAttribute("href") };
	for (let n of [
		"target",
		"rel",
		"title"
	]) e.getAttribute(n) && (t[n] = e.getAttribute(n));
	return t;
}
function KA(e) {
	let t = [];
	return e.style?.color && t.push(`color: ${e.style.color};`), e.style?.backgroundColor && t.push(`background-color: ${e.style.backgroundColor};`), t.length > 0 ? t.join(" ") : null;
}
function qA(e, t) {
	for (let { start: n, end: r, style: i } of t) YA(e, n, r, () => {
		let e = document.createElement("mark");
		return e.setAttribute("style", i), e;
	});
}
function JA(e, t) {
	for (let { start: n, end: r, attributes: i } of t) YA(e, n, r, () => {
		let e = document.createElement("a");
		for (let [t, n] of Object.entries(i)) e.setAttribute(t, n);
		return e;
	});
}
function YA(e, t, n, r) {
	let i = XA(e);
	for (let e = i.length - 1; e >= 0; e--) {
		let { node: a, start: o, end: s } = i[e], c = Math.max(t, o), l = Math.min(n, s);
		if (c >= l) continue;
		let u = c - o, d = l - o, f = a.textContent, p = a.parentNode, m = r();
		m.textContent = f.slice(u, d), d < f.length && p.insertBefore(document.createTextNode(f.slice(d)), a.nextSibling), p.insertBefore(m, a.nextSibling), u > 0 ? a.textContent = f.slice(0, u) : p.removeChild(a);
	}
}
function XA(e) {
	let t = [], n = 0, r = document.createTreeWalker(e, 4), i;
	for (; i = r.nextNode();) {
		let e = i.textContent.length;
		t.push({
			node: i,
			start: n,
			end: n + e
		}), n += e;
	}
	return t;
}
var ZA = class {
	frozenLinkKey = null;
	constructor(e) {
		this.editorElement = e, this.editorContentElement = e.editorContentElement;
	}
	dispatchAttributesChange(e, t, n, r) {
		jp(this.editorElement, "lexxy:attributes-change", {
			attributes: e,
			link: t ? { href: t } : null,
			highlight: n,
			headingTag: r
		});
	}
	dispatchEditorInitialized(e) {
		jp(this.editorElement, "lexxy:editor-initialized", e);
	}
	freeze() {
		let e = null;
		this.editorElement.editor?.getEditorState().read(() => {
			let t = j();
			if (!k(t)) return;
			let n = gm(t.anchor.getNode(), O_);
			n && (e = n.getKey());
		}), this.frozenLinkKey = e, this.editorContentElement.contentEditable = "false";
	}
	thaw() {
		this.editorContentElement.contentEditable = "true";
	}
	unlinkFrozenNode() {
		let e = this.frozenLinkKey;
		if (!e) return !1;
		let t = L(e);
		if (!j_(t)) return this.frozenLinkKey = null, !1;
		let n = t.getChildren();
		for (let e of n) t.insertBefore(e);
		t.remove();
		let r = this.#e(n), i = this.#t(n);
		if (r && i) {
			let e = j();
			k(e) && (e.anchor.set(r.getKey(), 0, "text"), e.focus.set(i.getKey(), i.getTextContent().length, "text"));
		}
		return this.frozenLinkKey = null, !0;
	}
	#e(e) {
		for (let t of e) {
			if (O(t)) return t;
			if (N(t)) {
				let e = this.#e(t.getChildren());
				if (e) return e;
			}
		}
		return null;
	}
	#t(e) {
		for (let t = e.length - 1; t >= 0; t--) {
			let n = e[t];
			if (O(n)) return n;
			if (N(n)) {
				let e = this.#t(n.getChildren());
				if (e) return e;
			}
		}
		return null;
	}
}, QA = tp.configure;
setTimeout(VA, 0);
export { iC as $createActionTextAttachmentNode, oD as $createActionTextAttachmentUploadNode, aC as $isActionTextAttachmentNode, Gy as $isCustomActionTextAttachmentNode, rC as ActionTextAttachmentNode, iD as ActionTextAttachmentUploadNode, Wy as CustomActionTextAttachmentNode, zy as EditorSanitizer, Fx as Extension, hw as HorizontalDividerNode, gt as Lexical, ZA as NativeAdapter, JS as REWRITE_HISTORY_COMMAND, QA as configure, jS as documentFormatting, HA as highlightCode, UA as highlightElement };
