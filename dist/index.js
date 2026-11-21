/* eslint-disable */
Object.defineProperty(exports, "__esModule", {
    value: !0
});

var e, r = {
    __proto__: null,
    Error: 1,
    EvalError: 1,
    RangeError: 1,
    ReferenceError: 1,
    SyntaxError: 1,
    TypeError: 1,
    URIError: 1
}, a = String;

function noopReturnFirst(e) {
    return e;
}

function noopReturnTrue() {
    return !0;
}

function keyToNumMayBe(e) {
    var r = +e;
    return e !== a(r) ? e : r;
}

function getObjectName(e) {
    return Object.prototype.toString.call(e).slice(8, -1);
}

function getGlobalThis() {
    if (!e) {
        var r = "object";
        e = typeof globalThis === r ? globalThis : typeof window === r ? window : typeof global === r ? global : typeof self === r ? self : Function("return this")() || {};
    }
    return e;
}

function isPrototypeLikeObject(e) {
    return ("function" != typeof e.constructor || e.constructor.prototype !== e) && "object" == typeof e;
}

function fastCheckMapKey(e, r, a, t) {
    var s = !0;
    if (e) switch (typeof e) {
      case "function":
        s = null != (s = r && r(e)) && s !== e;
        break;

      case "object":
        if (e instanceof Error) s = null !== (s = t && t(e)); else {
            var n = Object.getPrototypeOf(e);
            n && n !== Object.prototype && !isPrototypeLikeObject(n) && n !== getGlobalThis()[getObjectName(e)].prototype && (s = null !== (s = a && a(e)));
        }
    }
    return s;
}

function validatePrepareFns(e) {
    return null == e || "function" == typeof e ? e : null;
}

var t = "function" == typeof btoa ? btoa : function(e) {
    return Buffer.from(e).toString("base64");
};

var s = "function" == typeof atob ? atob : function(e) {
    return Buffer.from(e, "base64").toString();
};

var n = /[·"\\<\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;

function replaceForEncode(e) {
    switch (e) {
      case '"':
        return '\\"';

      case "\\":
        return "\\\\";

      case "\b":
        return "\\b";

      case "\t":
        return "\\t";

      case "\n":
        return "\\n";

      case "\v":
        return "\\v";

      case "\f":
        return "\\f";

      case "\r":
        return "\\r";

      default:
        return "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4);
    }
}

function stringEncode(e) {
    return e.replace(n, replaceForEncode);
}

var c, o = /\\u([\da-f]{4})|\\./gi;

function replaceForDecode(e, r) {
    switch (e[1]) {
      case "b":
        return "\b";

      case "t":
        return "\t";

      case "n":
        return "\n";

      case "v":
        return "\v";

      case "f":
        return "\f";

      case "r":
        return "\r";

      case "u":
        return String.fromCharCode(parseInt(r, 16));

      default:
        return e[1];
    }
}

function slice_1(e) {
    return e.slice(1);
}

function slice_1_and_split(e) {
    return e.slice(1).split("_");
}

function decode(e, r) {
    var t;
    if (e && "string" == typeof e && (e = e.split("·")).length) {
        r || (r = {});
        var n = validatePrepareFns(r.prepareFunctions), i = validatePrepareFns(r.prepareClasses), p = validatePrepareFns(r.prepareErrors), u = getGlobalThis(), l = Object.create, f = l(null);
        function setObjProps(e, r) {
            if (r) {
                r = r.split(",");
                for (var a, t = 0; t < r.length; ++t) 1 === (a = r[t].split(":")).length ? e[t] = parse(a[0]) : e[parse(a[0])] = parse(a[1]);
            }
        }
        function parse(r) {
            if (r && !(r in f)) {
                var t, b = e[+r];
                if (b) switch (b[0]) {
                  case "u":
                    t = void 0;
                    break;

                  case "b":
                    t = !!+b[1];
                    break;

                  default:
                    t = +b;
                    break;

                  case "i":
                    t = BigInt(slice_1(b));
                    break;

                  case "t":
                    t = function stringDecode(e) {
                        return e.replace(o, replaceForDecode);
                    }(slice_1(b));
                    break;

                  case "k":
                    t = Symbol.for(parse(slice_1(b)));
                    break;

                  case "f":
                    (b = slice_1(b)) && (t = parse(b), n && (t = n(t)));
                    break;

                  case "n":
                    t = null;
                    break;

                  case "B":
                    t = new Boolean(+b[1]);
                    break;

                  case "N":
                    t = new Number(parse(slice_1(b)));
                    break;

                  case "T":
                    t = new a(parse(slice_1(b)));
                    break;

                  case "R":
                    b = slice_1_and_split(b), t = new RegExp(parse(b[0]), b[1] ? parse(b[1]) : void 0);
                    break;

                  case "D":
                    b = slice_1(b), t = new Date(b ? parse(b) : NaN);
                    break;

                  case "E":
                    (b = slice_1_and_split(b)).length < 2 ? b[0] && (t = parse(b[0]), p && (t = p(t))) : (f[r] = t = new (b[0] && u[parse(b[0])] || Error)("", b[2] ? {
                        cause: 1
                    } : void 0), b[1] && (t.message = parse(b[1])), b[2] && (t.cause = parse(b[2])), 
                    t.stack = b[3] ? parse(b[3]) : "", b[4] && (t.name = parse(b[4])));
                    break;

                  case "A":
                    b = slice_1_and_split(b), f[r] = t = Array(+b[0]), setObjProps(t, b[1]);
                    break;

                  case "S":
                    if (f[r] = t = new Set, b = slice_1(b)) for (var y = b.split(","), h = 0, g = y.length; h < g; ) t.add(parse(y[h++]));
                    break;

                  case "M":
                    if (f[r] = t = new Map, b = slice_1(b)) for (var k = b.split(","), d = 0, v = k.length; d < v; ) t.set(parse(k[d++]), parse(k[d++]));
                    break;

                  case "U":
                    b = slice_1_and_split(b), (t = u[parse(b[0])]) && (t = new t(parse(b[1])));
                    break;

                  case "Y":
                    t = function base64ToArrayBuffer(e) {
                        for (var r = (e = s(e)).length, a = new ArrayBuffer(r), t = new DataView(a), n = 0; n < r; ++n) t.setUint8(n, e.charCodeAt(n));
                        return a;
                    }(slice_1(b));
                    break;

                  case "O":
                    b = slice_1_and_split(b), f[r] = t = +b[0] ? {} : l(null), setObjProps(t, b[1]);
                    break;

                  case "P":
                    b = slice_1_and_split(b), f[r] = t = l(b[0] ? parse(b[0]) : null), setObjProps(t, b[1]);
                    break;

                  case "G":
                    b = slice_1_and_split(b), f[r] = t = function createClass(e) {
                        if (c || (getGlobalThis().CyclepackClass = c = Object.create(null)), !(e in c)) {
                            var r;
                            try {
                                r = Function(`return CyclepackClass["${stringEncode(e)}"]=function(){}`)();
                            } catch (a) {
                                r = function CyclepackClass() {};
                            }
                            Object.defineProperty(r.prototype, "_CyclepackClass", {
                                value: e
                            }), c[e] = r;
                        }
                        return new c[e];
                    }(parse(b[0])), setObjProps(t, b[1]);
                    break;

                  case "C":
                    (b = slice_1(b)) && (t = parse(b), i && (t = i(t)));
                }
                f[r] = t;
            }
            return f[r];
        }
        f[-1] = void 0, t = parse("0");
    }
    return t;
}

function checkParsedKey$1(e) {
    return e > -1;
}

function encode(e, s) {
    s || (s = {});
    var n = {}, c = {}, o = [], i = [], p = [], u = (s.filterByList || []).slice(), l = s.filterByFunction || noopReturnTrue, f = 0, b = !s.removeArrayHoles, y = !s.removeEmptyObjects, h = validatePrepareFns(s.prepareFunctions), g = validatePrepareFns(s.prepareClasses), k = validatePrepareFns(s.prepareErrors);
    function getSymbols(e) {
        for (var r, a, t = [], s = Object.getOwnPropertySymbols(e), n = 0; n < s.length; ++n) {
            try {
                a = e[r = s[n]];
            } catch (c) {
                continue;
            }
            checkParsedKey$1(a = parse(a)) && t.push(parse(r, 1) + ":" + a);
        }
        return t.join(",");
    }
    function getObjProps(e, r) {
        var a, t, s = [], n = 0;
        for (a in e) {
            try {
                t = e[a];
            } catch (c) {
                continue;
            }
            checkParsedKey$1(t = parse(t)) && (r && (n = a >>> 0), s.push((a = keyToNumMayBe(a)) === n ? t : parse(a, 1) + ":" + t), 
            ++n);
        }
        return (t = getSymbols(e)) && s.push(t), s.length ? "_" + s.join(",") : "";
    }
    var d = getGlobalThis(), v = g ? function(e, r, a) {
        var t = e;
        return r !== d[a].prototype && (t = null === (t = g(e)) ? NaN : void 0 === t || t === e ? e : "C" + parse(t, 1, 1)), 
        t;
    } : null === g ? function(e, r, a) {
        return r !== d[a].prototype ? NaN : e;
    } : noopReturnFirst;
    function parse(e, s, d) {
        var N;
        if (d && ++f, s || (s = f), s || !u.includes(e) && (l(e) || (u.push(e), 0))) {
            var m = e != e ? n : 0 === e && 1 / e < 0 ? c : e;
            if ((N = o.indexOf(m)) < 0) {
                var j = typeof e;
                switch (N = o.length, o[N] = m, j) {
                  case "undefined":
                    m = "u";
                    break;

                  case "boolean":
                    m = "b" + +e;
                    break;

                  case "number":
                    m = isFinite(e) ? m === c ? "-0" : a(e) : e < 0 ? a(e) : "+" + e;
                    break;

                  case "bigint":
                    m = "i" + e;
                    break;

                  case "string":
                    m = "t" + stringEncode(e);
                    break;

                  case "symbol":
                    m = "k" + parse(keyToNumMayBe(a(e).slice(7, -1)), 1);
                    break;

                  case "function":
                    null == (m = h && h(e)) || m === e ? m = NaN : (p.push(N), m = "f" + parse(m, 1, 1), 
                    p.pop());
                    break;

                  default:
                    if (null === e) m = "n"; else switch (j = Object.getPrototypeOf(e), m = getObjectName(e)) {
                      case "Boolean":
                        (m = v(e, j, m)) === e && (m = "B" + +e);
                        break;

                      case "Number":
                        (m = v(e, j, m)) === e && (m = "N" + parse(+e, 1));
                        break;

                      case "String":
                        (m = v(e, j, m)) === e && (m = "T" + parse(keyToNumMayBe(a(e)), 1));
                        break;

                      case "RegExp":
                        (m = v(e, j, m)) === e && (m = "R" + parse(a(e.source), 1) + (e.flags ? "_" + parse(a(e.flags), 1) : ""));
                        break;

                      case "Date":
                        (m = v(e, j, m)) === e && (m = isNaN(e.getDate()) ? "D" : "D" + parse(e.toISOString(), 1));
                        break;

                      case "Error":
                        null === (m = k && k(e)) ? m = NaN : void 0 === m || m === e ? m = "E" + (j.name in r ? parse(j.name, 1) : "") + "_" + ("" !== e.message ? parse(e.message, 1) : "") + "_" + ("cause" in e ? parse(e.cause, 1) : "") + "_" + ("stack" in e ? parse(e.stack, 1) : "") + "_" + (e.name in r ? "" : parse(e.name, 1)) : (p.push(N), 
                        m = "E" + parse(m, 1, 1), p.pop());
                        break;

                      case "Array":
                        (m = v(e, j, m)) === e && (m = (m = getObjProps(e, !(f || b))) || s || y ? "A" + (f || b ? e.length : 0) + m : NaN);
                        break;

                      case "Set":
                        (m = v(e, j, m)) === e && (e.forEach(function(e) {
                            checkParsedKey$1(e = parse(e)) && this.push(e);
                        }, m = []), m = (m = m.join(",")) || s || y ? "S" + m : NaN);
                        break;

                      case "Map":
                        (m = v(e, j, m)) === e && (e.forEach(function(e, r) {
                            if (fastCheckMapKey(r, h, g, k)) {
                                var a = o.length, t = i.length;
                                checkParsedKey$1(e = parse(e)) && (checkParsedKey$1(r = parse(r, 1)) ? this.push(r, e) : (o.length = a, 
                                i.length = t));
                            }
                        }, m = []), m = (m = m.join(",")) || s || y ? "M" + m : NaN);
                        break;

                      case "URL":
                      case "URLSearchParams":
                        (m = v(e, j, j = m)) === e && (m = "U" + parse(j, 1) + "_" + parse(a(e), 1));
                        break;

                      case "DataView":
                      case "Int8Array":
                      case "Uint8Array":
                      case "Uint8ClampedArray":
                      case "Int16Array":
                      case "Uint16Array":
                      case "Int32Array":
                      case "Uint32Array":
                      case "BigInt64Array":
                      case "BigUint64Array":
                      case "Float16Array":
                      case "Float32Array":
                      case "Float64Array":
                        (m = v(e, j, j = m)) === e && (m = "U" + parse(j, 1) + "_" + parse(e.buffer, 1));
                        break;

                      case "ArrayBuffer":
                        (m = v(e, j, m)) === e && (m = "Y" + function arrayBufferToBase64(e) {
                            for (var r = new DataView(e), a = r.byteLength, s = Array(a), n = String.fromCharCode, c = 0; c < a; ++c) s[c] = n(r.getUint8(c));
                            return t(s.join(""));
                        }(e));
                        break;

                      default:
                        j && j !== Object.prototype ? isPrototypeLikeObject(j) ? (m = ((m = parse(j)) < 0 ? "" : m) + function getObjPropsWithProto(e) {
                            for (var r, a, t = [], s = 0, n = Object.keys(e), c = 0; c < n.length; ++c) {
                                try {
                                    a = e[r = n[c]];
                                } catch (o) {
                                    continue;
                                }
                                checkParsedKey$1(a = parse(a)) && (t.push((r = keyToNumMayBe(r)) === s ? a : parse(r, 1) + ":" + a), 
                                ++s);
                            }
                            return (a = getSymbols(e)) && t.push(a), t.length ? "_" + t.join(",") : "";
                        }(e), m = m || s || y ? "P" + m : NaN) : null === (m = g && g(e)) ? m = NaN : void 0 === m || m === e ? m = (m = getObjProps(e)) || s || y ? "G" + parse(a(j.constructor.name), 1) + m : NaN : (p.push(N), 
                        m = "C" + parse(m, 1, 1), p.pop()) : m = (m = getObjProps(e)) || s || y ? "O" + (j ? 1 : 0) + m : NaN;
                    }
                }
                m == m ? i[N] = m : (u.push(o.pop()), N = -1);
            } else if (p.length && p.indexOf(N) > -1) throw new Error(`The "${m.constructor.name}" instance is repeated in the prepared return value.`);
        } else N = -1;
        return d && --f, N;
    }
    return parse(e), "u" === (e = i.join("·")) ? "" : e;
}

function checkParsedKey(e) {
    return "void 0" !== e;
}

function uneval(e, t) {
    t || (t = {});
    var s, n = {}, c = {}, o = [], i = [], p = [], u = [], l = (t.filterByList || []).slice(), f = t.filterByFunction || noopReturnTrue, b = 0, y = !t.removeArrayHoles, h = !t.removeEmptyObjects, g = validatePrepareFns(t.prepareFunctions), k = validatePrepareFns(t.prepareClasses), d = validatePrepareFns(t.prepareErrors);
    function getSymbols(e, r) {
        for (var a, t, s = !1, n = Object.getOwnPropertySymbols(e), c = 0; c < n.length; c++) {
            try {
                t = e[a = n[c]];
            } catch (o) {
                continue;
            }
            checkParsedKey(t = parse(t)) && (s = !0, p.push(`${r}[${parse(a, 1)}]=${t}`));
        }
        return s;
    }
    function getObjProps(e, r, a) {
        var t, s, n = !1, c = 0;
        for (t in e) {
            try {
                s = e[t];
            } catch (o) {
                continue;
            }
            checkParsedKey(s = parse(s)) && (n = !0, p.push(`${r}[${t !== (t = keyToNumMayBe(t)) ? a && t === t >>> 0 ? c++ : t : parse(t, 1)}]=${s}`));
        }
        return getSymbols(e, r) || n;
    }
    var v, N = getGlobalThis(), m = k ? function(e, r, a) {
        var t = e;
        return r !== N[a].prototype && (null === (t = k(e)) ? t = NaN : void 0 === t || t === e ? t = e : "string" != typeof t && (t = parse(t, 1, 1))), 
        t;
    } : null === k ? function(e, r, a) {
        return r !== N[a].prototype ? NaN : e;
    } : noopReturnFirst;
    function parse(e, t, v) {
        if (v && ++b, t || (t = b), t || !l.includes(e) && (f(e) || (l.push(e), 0))) {
            var N = e != e ? n : 0 === e && 1 / e < 0 ? c : e, j = o.indexOf(N);
            if (j < 0) {
                j = o.length, o[j] = N, j = "v" + j;
                var P = typeof e;
                switch (P) {
                  case "undefined":
                    N = "void 0";
                    break;

                  case "boolean":
                    N = e ? "!0" : "!1";
                    break;

                  case "number":
                    N = N === c ? "-0" : a(e);
                    break;

                  case "bigint":
                    N = `BigInt(${e})`;
                    break;

                  case "string":
                    N = `"${stringEncode(e)}"`;
                    break;

                  case "symbol":
                    N = `Symbol.for(${N = parse(keyToNumMayBe(a(e).slice(7, -1)), 1)})`;
                    break;

                  case "function":
                    null == (N = g && g(e)) || N === e ? N = NaN : "string" != typeof N && (N = parse(N, 1, 1));
                    break;

                  default:
                    if (null === e) N = "null"; else switch (P = Object.getPrototypeOf(e), N = getObjectName(e)) {
                      case "Boolean":
                        (N = m(e, P, N)) === e && (N = `new Boolean(${+e})`);
                        break;

                      case "Number":
                        (N = m(e, P, N)) === e && (N = `new Number(${parse(+e, 1)})`);
                        break;

                      case "String":
                        (N = m(e, P, N)) === e && (N = `new String(${parse(keyToNumMayBe(a(e)), 1)})`);
                        break;

                      case "RegExp":
                        (N = m(e, P, N)) === e && (N = a(e));
                        break;

                      case "Date":
                        (N = m(e, P, N)) === e && (N = `new Date(${N = isNaN(e.getDate()) ? "NaN" : parse(e.toISOString(), 1)})`);
                        break;

                      case "Error":
                        null === (N = d && d(e)) ? N = NaN : void 0 === N || N === e ? (N = "new " + (P.name in r ? P.name : "Error") + ("cause" in e ? '("",{cause:1})' : '("")'), 
                        "" === e.message || p.push(`${j}.message=${parse(e.message, 1)}`), "cause" in e && 1 !== e.cause && p.push(`${j}.cause=${parse(e.cause, 1)}`), 
                        p.push(`${j}.stack=${"stack" in e ? parse(e.stack, 1) : '""'}`), e.name in r || p.push(`${j}.name=${parse(e.name, 1)}`)) : "string" != typeof N && (N = parse(N, 1, 1));
                        break;

                      case "Array":
                        (N = m(e, P, N)) === e && (N = (N = getObjProps(e, j, !(b || y))) || t || h ? b || y ? `Array(${e.length})` : "[]" : NaN);
                        break;

                      case "Set":
                        (N = m(e, P, N)) === e && (e.forEach(function(e) {
                            checkParsedKey(e = parse(e)) && (this.b = 1, p.push(`${this.i}.add(${e})`));
                        }, N = {
                            b: 0,
                            i: j
                        }), N = N.b || t || h ? "new Set()" : NaN);
                        break;

                      case "Map":
                        (N = m(e, P, N)) === e && (e.forEach(function(e, r) {
                            if (fastCheckMapKey(r, g, k, d)) {
                                var a = o.length, t = p.length, s = i.length;
                                checkParsedKey(e = parse(e)) && (checkParsedKey(r = parse(r, 1)) ? (this.b = 1, 
                                p.push(`${this.i}.set(${r},${e})`)) : (o.length = a, p.length = t, i.length = s));
                            }
                        }, N = {
                            b: 0,
                            i: j
                        }), N = N.b || t || h ? "new Map()" : NaN);
                        break;

                      case "URL":
                      case "URLSearchParams":
                        (N = m(e, P, P = N)) === e && (N = `new ${P}(${parse(a(e), 1)})`);
                        break;

                      case "DataView":
                      case "Int8Array":
                      case "Uint8Array":
                      case "Uint8ClampedArray":
                      case "Int16Array":
                      case "Uint16Array":
                      case "Int32Array":
                      case "Uint32Array":
                      case "BigInt64Array":
                      case "BigUint64Array":
                      case "Float16Array":
                      case "Float32Array":
                      case "Float64Array":
                        (N = m(e, P, P = N)) === e && (N = `new ${P}(${parse(e.buffer, 1)})`);
                        break;

                      case "ArrayBuffer":
                        (N = m(e, P, N)) === e && (N = `(new Uint8Array([${new Uint8Array(e)}])).buffer`);
                        break;

                      default:
                        P && P !== Object.prototype ? isPrototypeLikeObject(P) ? (checkParsedKey(P = parse(P)) || (P = null), 
                        N = function getObjPropsWithProto(e, r) {
                            for (var a, t, s = !1, n = 0, c = Object.keys(e); n < c.length; ++n) {
                                try {
                                    t = e[a = c[n]];
                                } catch (o) {
                                    continue;
                                }
                                checkParsedKey(t = parse(t)) && (s = !0, p.push(`${r}[${a !== (a = keyToNumMayBe(a)) ? a : parse(a, 1)}]=${t}`));
                            }
                            return getSymbols(e, r) || s;
                        }(e, j), N = N || P || t || h ? `Object.create(${P})` : NaN) : null === (N = k && k(e)) ? N = NaN : void 0 === N || N === e ? (P = a(P.constructor.name), 
                        N = (N = getObjProps(e, j)) || t || h ? function createClass(e, r) {
                            if (s || (s = {}, u.push('var G="object";G=typeof globalThis===G?globalThis:typeof global===G?global:typeof window===G?window:typeof self===G?self:Function("return this")()||{}\nvar CyclepackClass=G.CyclepackClass||(G.CyclepackClass=Object.create(null))\nfunction c(f,v){Object.defineProperty(f.prototype,"_CyclepackClass",{value:v})}\nfunction n(v){return new CyclepackClass[v]()}')), 
                            !(e in s)) {
                                var a = s[e] = `"${stringEncode(e)}"`, t = `CyclepackClass[${a}]`;
                                u.push(`if(!${t})c(${t}=function(){},${a})`);
                            }
                            return `n(${r})`;
                        }(P, parse(P, 1)) : NaN) : "string" != typeof N && (N = parse(N, 1, 1)) : N = (N = getObjProps(e, j)) || t || h ? P ? "{}" : "Object.create(null)" : NaN;
                    }
                }
                N == N ? (e = j, i.push(`${e}=${N}`)) : (e = "void 0", l.push(o.pop()));
            } else e = "v" + j;
        } else e = "void 0";
        return v && --b, e;
    }
    switch (parse(e), u.length + i.length + p.length) {
      case 0:
        v = "void 0";
        break;

      case 1:
        v = i[0].slice(3);
        break;

      default:
        u.push("var"), v = `(function() {\n${u.join("\n")}\n${i.join(",\n")}\n${p.join("\n")}\nreturn v0\n})()`;
    }
    return v;
}

const i = {
    encode: encode,
    decode: decode,
    uneval: uneval
};

exports.decode = decode, exports.default = i, exports.encode = encode, exports.uneval = uneval;
