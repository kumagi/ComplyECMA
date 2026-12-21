/*---
description: go-quickjs TestTreeTierMatchesInterpreter
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(n) { var r = []; for (var i = -3; i < n; i++) { var x = i * 1.5, y = i - 2;
	   r.push(x + y, x - y, x * y, x / y, x % y, -x, i & 5, i | 9, i ^ 3, i << 3, i >> 1, i >>> 1,
	     i < y, i <= y, i > y, i >= y, i == y, i != y, i === y, i !== y, 1 / -0 * i, i % 0) } return r.join() } checkEval(f(5), "-9.5,0.5,22.5,0.9,-4.5,4.5,5,-3,-2,-24,-2,2147483646,false,false,true,true,false,true,false,true,Infinity,NaN,-7,1,12,0.75,-3,3,4,-1,-3,-16,-1,2147483647,false,false,true,true,false,true,false,true,Infinity,NaN,-4.5,1.5,4.5,0.5,-1.5,1.5,5,-1,-4,-8,-1,2147483647,false,false,true,true,false,true,false,true,Infinity,NaN,-2,2,0,0,0,0,0,9,3,0,0,0,false,false,true,true,false,true,false,true,NaN,NaN,0.5,2.5,-1.5,-1.5,0.5,-1.5,1,9,2,8,0,0,false,false,true,true,false,true,false,true,-Infinity,NaN,3,3,0,Infinity,NaN,-3,0,11,1,16,1,1,false,false,true,true,false,true,false,true,-Infinity,NaN,5.5,3.5,4.5,4.5,0.5,-4.5,1,11,0,24,1,1,false,false,true,true,false,true,false,true,-Infinity,NaN,8,4,12,3,0,-6,4,13,7,32,2,2,false,false,true,true,false,true,false,true,-Infinity,NaN");
});

testCase(1, function () {
function f() { var r = []; for (var i = 0; i < 4; i++) { var x = 2147483647 + i, y = -2147483648 - i;
	   r.push(x | 0, y | 0, x >>> 0, y >>> 0, x << 1, y >> 33, x & y, ~~x, x ^ -1, 1e21 | 0, NaN | 0) } return r.join() } checkEval(f(), "2147483647,-2147483648,2147483647,2147483648,-2,-1073741824,0,2147483647,-2147483648,-559939584,0,-2147483648,2147483647,2147483648,2147483647,0,1073741823,0,-2147483648,2147483647,-559939584,0,-2147483647,2147483646,2147483649,2147483646,2,1073741823,0,-2147483647,2147483646,-559939584,0,-2147483646,2147483645,2147483650,2147483645,4,1073741822,0,-2147483646,2147483645,-559939584,0");
});

testCase(2, function () {
function f(a, b) { var r = []; for (var i = 0; i < 1; i++) { r.push(a == b, a != b); if (a == b) r.push("eq"); if (a != b) r.push("ne") } return r.join("") }
	 var vals = [0, -0, 1, NaN, Infinity, -Infinity, "1", true, null, { valueOf() { return 1 } }], out = [];
	 for (var x of vals) for (var y of vals) out.push(f(x, y)); checkEval(out.join(" "), "truefalseeq truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene truefalseeq truefalseeq falsetruene truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene truefalseeq truefalseeq falsetruene truefalseeq falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene truefalseeq truefalseeq falsetruene truefalseeq falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene truefalseeq falsetruene falsetruene falsetruene truefalseeq truefalseeq falsetruene truefalseeq");
});

testCase(3, function () {
function f() { var log = [], s = ""; var o = { valueOf() { log.push("v" + s.length); return 2 } };
	   for (var i = 0; i < 3; i++) { s = s + i + "-"; var t = o * i + o - i / o; log.push(t, "a" < "b" + i, "10" < 9 + i, o > i) }
	   return s + " " + log.join() } checkEval(f(), "0-1-2- v2,v2,v2,v2,2,true,false,true,v4,v4,v4,v4,3.5,true,false,true,v6,v6,v6,v6,5,true,true,false");
});

testCase(4, function () {
function f() { var r = []; var a = { valueOf() { r.push("a"); return 1 } }, b = { valueOf() { r.push("b"); return 2 } };
	   for (var i = 0; i < 2; i++) { r.push(a + b, a - b, a < b, a == 1, b != "2", a | b, a << b) } return r.join() } checkEval(f(), "a,b,a,b,a,b,a,b,a,b,a,b,3,-1,true,true,false,3,4,a,b,a,b,a,b,a,b,a,b,a,b,3,-1,true,true,false,3,4");
});

testCase(5, function () {
function f() { var r = [], b = 10n, s = "5", u, o = { valueOf() { return 7 } };
	   for (var i = 0; i < 3; i++) { b++; r.push(b, b * 3n, -b, b % 4n); s++; u--; var p = o++; r.push(s, u, p, o, typeof o) }
	   return r.join() } function g(b) { for (var i = 0; i < 1; i++) b = b + 1; return b }
	 checkEval(f() + " " + (function () { try { return g(1n) } catch (e) { return e.constructor.name } })(), "11,33,-11,3,6,NaN,7,8,number,12,36,-12,0,7,NaN,8,9,number,13,39,-13,1,8,NaN,9,10,number TypeError");
});

testCase(6, function () {
function f() { var r = []; var a = [1, 2, 3], i = 0, s = "1"; for (var k = 0; k < 3; k++) { r.push(a[i++], a[++i - 1], a[s++]) } return r.join() } checkEval(f(), "1,2,2,3,,3,,,");
});

testCase(7, function () {
function f() { var log = [], o = {}, v = { valueOf() { log.push("v"); return 1 } };
	   Object.defineProperty(o, "x", { get() { log.push("g"); return v }, set(n) { log.push("s" + n) } });
	   for (var i = 0; i < 2; i++) { o.x += 1; o.x++; ++o.x; log.push(o.x++ + "|" + ++o.x) }
	   return log.join() } checkEval(f(), "g,v,s2,g,v,s2,g,v,s2,g,v,s2,g,v,s2,1|2,g,v,s2,g,v,s2,g,v,s2,g,v,s2,g,v,s2,1|2");
});

testCase(8, function () {
function f() { var r = [], a = { n: 1 }, b = { n: 10 }, o = a;
	   Object.defineProperty(a, "m", { get() { o = b; return 5 }, set(v) { r.push("a.m=" + v) } });
	   for (var i = 0; i < 2; i++) { o = a; o.m += 1; r.push(o === b); o = a; o.m++; o = a; o[0] = 1; o[0] += o === a ? 1 : 2 }
	   return r.join() + " " + a.n + " " + b.n + " " + a[0] } checkEval(f(), "a.m=6,true,a.m=6,a.m=6,true,a.m=6 1 10 2");
});

testCase(9, function () {
function f() { var r = [], k = { toString() { r.push("k"); return "p" } }, o = { p: 1 }, t = [1, 2, 3];
	   for (var i = 0; i < 2; i++) { o[k] += 1; o[k]++; t[0] += 10; t[1]++; t[2] -= o[k]; r.push(o.p, t.join("/")) }
	   return r.join() } checkEval(f(), "k,k,k,3,11/3/0,k,k,k,5,21/4/-5");
});

testCase(11, function () {
function C() { this.n = 0; this.big = 1n } C.prototype.bump = function () { this.n++; this.big += 2n; return this };
	 C.prototype.down = function (o) { o.count--; o.k -= 3 };
	 function f() { var c = new C(), o = { count: 5, k: "9" }; for (var i = 0; i < 3; i++) { c.bump(); c.down(o) }
	   var s = { x: Symbol() }, e1, e2; try { s.x++ } catch (e) { e1 = e.constructor.name } try { ++s.x } catch (e) { e2 = e.constructor.name }
	   return [c.n, c.big, o.count, o.k, e1, e2].join() } checkEval(f(), "3,7,2,0,TypeError,TypeError");
});

testCase(13, function () {
function f(s) { var r = []; for (var i = 0; i < 3; i++) { var re = /fox/g, a = /fox/;
	   r.push(re.lastIndex, re.test(s), re.lastIndex, a.exec(s).index, /over the/.exec(s)[0], /cat/.exec(s),
	     s.replace(/o/g, "0"), s.split(/ /).length, s.match(/the/g).length, /FOX/i.test(s), /quick/y.test(s), re === /fox/g) }
	   return r.join() } checkEval(f("the quick brown fox jumped over the lazy dog"), "0,true,19,16,over the,,the quick br0wn f0x jumped 0ver the lazy d0g,9,2,true,false,false,0,true,19,16,over the,,the quick br0wn f0x jumped 0ver the lazy d0g,9,2,true,false,false,0,true,19,16,over the,,the quick br0wn f0x jumped 0ver the lazy d0g,9,2,true,false,false");
});

testCase(14, function () {
function g(a, b, c) { return String(a) + String(b) + String(c) }
	 function tag(s, x) { return s.raw.join("|") + x }
	 function f() { var r = []; for (var i = 0; i < 2; i++) {
	   r.push(g(i, i + 1, /x+/g), g(i, [i], tag`a${i}b`), g(/a/, /b/, /c/.source)) } return r.join() } checkEval(f(), "01/x+/g,00a|b0,/a//b/c,12/x+/g,11a|b1,/a//b/c");
});

testCase(15, function () {
function f() { Object.defineProperty(Array.prototype, 3, { get() { return "proto3" }, set(v) { log.push("set" + v) }, configurable: true });
	   var log = [], a = [0, , 2], r = []; for (var i = -1; i < 6; i++) { r.push(a[i], a[i + 0.5], a["" + i]); a[i] = i * 2 }
	   delete Array.prototype[3]; return r.join() + " " + a.join() + " " + log.join() } checkEval(f(), ",,,,,0,,,,2,,2,proto3,,proto3,,,,,, 0,2,4,,8,10 set0,set6");
});

testCase(16, function () {
function f() { var t = new Float64Array(4), u = new Uint8Array(3), r = []; for (var i = 0; i < 5; i++) { t[i] = i / 3; u[i] = i * 100; r.push(t[i], u[i]) } return r.join() } checkEval(f(), "0,0,0.3333333333333333,100,0.6666666666666666,200,1,,,");
});

testCase(18, function () {
function f() { var a = Object.freeze([1, 2]); for (var i = 0; i < 2; i++) a[i] = 9; return a.join() } checkEval(f(), "1,2");
});

testCase(19, function () {
function f() { var log = [], p = { get x() { log.push("get"); return 1 }, set x(v) { log.push("set" + v) } };
	   var q = new Proxy({}, { get(t, k) { log.push("pget " + String(k)); return 5 }, set(t, k, v) { log.push("pset " + String(k) + v); return true } });
	   var s = 0; for (var i = 0; i < 2; i++) { s += p.x + q.y; p.x = i; q.z = i; s += Object.create(p).x } return s + " " + log.join() } checkEval(f(), "14 get,pget y,set0,pset z0,get,get,pget y,set1,pset z1,get");
});

testCase(20, function () {
function P(v) { this.v = v } P.prototype.get = function () { return this.v };
	 function f() { var s = 0, o; for (var i = 0; i < 4; i++) { o = new P(i); s += o.get() * 10 + o.v } return s } checkEval(f(), "66");
});

testCase(21, function () {
function f() { var o = { n: 0, inc() { return ++this.n } }, s = 0; for (var i = 0; i < 5; i++) { s += o.inc(); o.m = o.n } return s + "," + o.m } checkEval(f(), "15,5");
});

testCase(23, function () {
function f() { var r = []; for (var i = 0; i < 2; i++) { newGlobal = i; r.push(newGlobal) } return r.join() }
	 function g() { for (var i = 0; i < 1; i++) return undeclared + 1 }
	 checkEval(f() + " " + newGlobal + " " + (function () { try { g() } catch (e) { return e.constructor.name + ": " + e.message } })(), "0,1 1 ReferenceError: undeclared is not defined");
});

testCase(24, function () {
checkEval((0, eval)("\"use strict\"; function f() { for (var i = 0; i < 2; i++) strictUndeclared = i } try { f() } catch (e) { e.constructor.name + \": \" + e.message }"), "ReferenceError: strictUndeclared is not defined");
});

testCase(26, function () {
function outer() { var a = 1, fs = []; function f() { for (var i = 0; i < 4; i++) { a = a * 2 + i; fs.push(function () { return a + i }) } return a }
	   var r = f(); return r + " " + fs.map(g => g()).join() } checkEval(outer(), "27 31,31,31,31");
});

testCase(27, function () {
function fib(n) { var a = 0, b = 1; for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t } return n < 2 ? n : fib(n - 1) + a - fib(n - 1) + b - b } checkEval(fib(12), "144");
});

testCase(28, function () {
function f() { var s = 0, a = [0, 0, 0], b = [0, 0, 0], o = {}, q = {}; for (var i = 0; i < 6; i++) {
	   s += (i % 2 ? i : -i) + (i && 3 || 4) + (i > 2 ? (i > 4 ? 100 : 10) : 1);
	   var v = a[i % 3] = b[(i + 1) % 3] = i * 2; o.p = q.r = v; s += o.p + q.r + v } return s + " " + a + " " + b } checkEval(f(), "235 6,8,10 10,6,8");
});

testCase(29, function () {
function f() { var r = []; for (var i = 0; i < 4; i++) { var x = i === 0 ? null : i === 1 ? undefined : i; r.push(x || "dflt", x && x * 2, !x, !!x) } return r.join() } checkEval(f(), "dflt,,true,false,dflt,,true,false,2,4,false,true,3,6,false,true");
});

testCase(30, function () {
function f() { var h = [1, 2, 3], s = 0; function g(i) { h[i] = h[i] * 10; return i } for (var i = 0; i < 3; i++) { s += h[i] + g(i) * h[i] + h[i] } return s + " " + h } checkEval(f(), "146 10,20,30");
});

testCase(31, function () {
function f() { var x = 1, r = []; for (var i = 0; i < 3; i++) { r.push(x + (x = x + 1) + x, x++ + x, x + x++) } return r.join() } checkEval(f(), "5,5,6,14,11,12,23,17,18");
});

testCase(32, function () {
function f() { var x = 1, y = 2.5, a = [5, 6, 7, 8], r = []; for (var i = 0; i < 3; i++) {
	   r.push(x * x++, x - (x = 10), y / (y = 4), (x = 3) - x, x + 0.5, 0.5 - x, 2 * y, x * y, a[i] + a[x - i], a[i++] + a[i]) } return r.join() } checkEval(f(), "1,-8,0.625,0,3.5,-2.5,8,12,13,11,9,-6,1,0,3.5,-2.5,8,12,13,15");
});

testCase(33, function () {
function f() { var a = [0, 0, 0], i = 0, r = []; for (var n = 0; n < 2; n++) { a[i] = (i = 2); r.push(a.join(), i); a[i - 1] = i++ } return r.join("|") + " " + a } checkEval(f(), "2,0,0|2|2,2,0,2|2 2,2,0,2");
});

testCase(34, function () {
function outer() { var lim = 3, u = 1.5; function f() { var r = []; for (var i = 0; i < lim; i++) { if (u < i) r.push("u" + i); if (i >= u) r.push("ge"); r.push(i) } lim = 1; return r.join() }
	   return f() + " " + f() } checkEval(outer(), "0,1,u2,ge,2 0");
});

testCase(35, function () {
function f() { var n = 0; for (var i = 0; i < i++ + 1 && n < 5;) n++; var r = [n, i];
	   for (var j = 0; j < NaN; j++) r.push("nan"); for (var s = "a"; s < "aaa"; s += "a") r.push(s);
	   for (var k = 0; k <= "2"; k++) r.push(k); var o = { valueOf() { r.push("v"); return 1 } };
	   for (var m = 0; m < o; m++) r.push("m"); for (var p = 3; p > 1n; p--) r.push(p); return r.join() } checkEval(f(), "5,6,a,aa,0,1,2,v,m,v,3,2");
});

testCase(36, function () {
function f(a) { var s = "abc", r = ""; for (var i = -1; i < 4; i++) { r += a[i] + "/" + s[i] + "/" + a[i + 1] + ";"; a[i] = i } return r + " " + a } checkEval(f([1, , 3]), "undefined/undefined/1;1/a/undefined;undefined/b/3;3/c/undefined;undefined/undefined/undefined; 0,1,2,3");
});

testCase(37, function () {
function f(n) { var r = []; outer: for (var i = 0; i < n; i++) { for (var j = 0; j < n; j++) { if (j > i) continue outer; if (i + j > 5) break outer;
	   switch (j % 3) { case 0: r.push("z"); break; case 1: r.push(i); default: r.push(j) } } } return r.join() } checkEval(f(5), "z,z,1,1,z,2,1,2,z,3,1,2");
});

testCase(38, function () {
function f(a) { for (var i = 0; i < a.length; i++) { if (a[i] < 0) return i; while (a[i] > 10) a[i] -= 7 } return -1 } checkEval(f([3, 20, 15, -1, 2]) + "," + f([1]), "3,-1");
});

testCase(39, function () {
function f() { var s = 0; for (var i = 0; i < 3; i++) s += this.k * i; return s } checkEval(f.call({ k: 7 }) + "," + (function () { var c = 0; for (var i = 0; i < 2; i++) c += this === globalThis; return c })(), "21,2");
});

testCase(40, function () {
function rd(o) { var s = ""; for (var i = 0; i < 3; i++) s += o.x + ","; return s }
	 function P() { this.x = 1; this.y = 2 } P.prototype.z = "pz";
	 var a = new P(), b = new P(), r = [rd(a), rd(b)];
	 delete b.x; r.push(rd(b)); b.x = 5; r.push(rd(b));
	 Object.defineProperty(a, "x", { get() { return "g" }, configurable: true }); r.push(rd(a));
	 var c = Object.create({ x: "inh" }), d = { x: "own" }; for (var k = 0; k < 4; k++) r.push(rd(k % 2 ? c : d));
	 var f = Object.freeze(new P()); r.push(rd(f)); var q = new P(); q.x = "changed"; r.push(rd(q));
	 function m(o) { var s = 0; for (var i = 0; i < 3; i++) s += o.y; return s } r.push(m(new P()), m({ y: 10 }), m({ a: 1, y: 20 }));
	 checkEval(r.join("|"), "1,1,1,|1,1,1,|undefined,undefined,undefined,|5,5,5,|g,g,g,|own,own,own,|inh,inh,inh,|own,own,own,|inh,inh,inh,|1,1,1,|changed,changed,changed,|6|30|60");
});

testCase(43, function () {
class A { constructor() { this.a = 1 } } class B extends A { constructor(early) { var r = "", f = () => this.a;
	   if (early) { try { r += this.a } catch (e) { r += e.constructor.name } try { r += f() } catch (e) { r += e.constructor.name } }
	   super(); for (var i = 0; i < 2; i++) { this.a += i; r += "," + this.a + f() } this.r = r } }
	 checkEval(new B(true).r + " " + new B(false).r, "ReferenceErrorReferenceError,11,22 ,11,22");
});

testCase(44, function () {
var o = { k: 2, m() { var s = 0; for (var i = 0; i < 3; i++) { s += this.k; this.k = this.k + 1 } return s + "," + this.k } }; checkEval(o.m() + " " + o.m.call({ k: "x" }), "9,5 0xx1x11,x111");
});

testCase(46, function () {
class A extends Array {} var sp = []; sp[100000] = 1; var big = [1, 2]; big.length = 7;
	 var vals = [[1, 2, 3], sp, big, new A(4), "héllo", new String("ab"), new Int8Array(3), { length: "x" },
	   { get length() { return 9 } }, function (a, b) {}, ""];
	 function f(v) { for (var i = 0; i < 1; i++) return v.length } var r = vals.map(f);
	 try { f(null) } catch (e) { r.push(e.constructor.name) } checkEval(r.join(","), "3,100001,7,4,5,2,3,x,9,2,0,TypeError");
});

testCase(49, function () {
var log = [], k = { toString() { log.push("k"); return "x" } };
	 function f() { var a = [1, 2, 3], o = { x: 1 }, i = 0, r = [];
	   for (var j = 0; j < 3; j++) { a[j] += j; a[i] *= 2; a[j] -= a[i]; o[k] += 1; o["x"] |= 4; a[i] += (i = 1);
	     r.push((a[0] += 5) * 2, a[1]++, ++a[2], a[j]--, a[i] ** 1, o.x) }
	   return a.join() + " " + o.x + " " + log.join() + " " + r.join() } checkEval(f(), "15,4,5 12 k,k,k 12,2,4,6,3,6,20,1,5,2,1,7,30,3,6,6,4,12");
});

testCase(50, function () {
var log = [], p = new Proxy([1, 2], { get(t, k) { log.push("get " + String(k)); return t[k] },
	   set(t, k, v) { log.push("set " + String(k) + "=" + v); t[k] = v; return true } });
	 var g = { get 0() { log.push("g"); return 1 }, set 0(v) { log.push("s" + v) } };
	 function f(h, s, ta) { for (var i = 0; i < 2; i++) { h[1] += 1; p[i] += 10; ta[i] += 200; g[0] += 1; h[5] -= 1; s[0] += "x"; h[i + 0.5] += 1 }
	   return h.join() + "|" + h[5] + "|" + h[0.5] + "|" + ta.join() + "|" + s + "|" + log.join() } checkEval(f([0, , 2], "ab", new Int8Array(2)), "0,NaN,2,,,NaN|NaN|NaN|-56,-56|ab|get 0,set 0=11,g,s2,get 1,set 1=12,g,s2");
});

testCase(56, function () {
function f(objs) { var r = []; for (var i = 0; i < objs.length; i++) { var o = objs[i];
	   r.push(String(o?.a?.b?.c), String(o?.a?.["b"]?.c ?? "dflt"), String(o?.m?.(i)), String(o?.a?.b?.c ?? 0)) } return r.join() }
	 var g = { get a() { return { b: { c: "gc" } } } };
	 f([undefined, null, {}, { a: null }, { a: { b: { c: 0 } } }, { a: { b: { c: "" } } }, { m(x) { return this === objs3 ? "self" + x : "other" } }, g])
	 var objs3; objs3 = { m(x) { return this === objs3 ? "self" + x : "other" } }; checkEval(f([objs3, { a: { b: { c: false } } }]), "undefined,dflt,self0,0,false,false,undefined,false");
});

testCase(57, function () {
function f(n) { var r = [], x = null, y; for (var i = 0; i < n; i++) { x ??= i; y = (y ?? 10) - 1; r.push(x, y, i ?? -1, null ?? i, undefined ?? null ?? i) } return r.join() } checkEval(f(4), "0,9,0,0,0,0,8,1,1,1,0,7,2,2,2,0,6,3,3,3");
});

testCase(58, function () {
function f(list) { var n = 0, p = list; while ((p = p?.next) ?? false) n++; return n }
	 checkEval(f({ next: { next: { next: null } } }) + "," + f(null) + "," + f({ next: undefined }), "2,0,0");
});

testCase(59, function () {
function f(o) { var s = 0; for (var i = 0; i < 2; i++) s += o?.a.b ?? 1; return s }
	 checkEval([f(undefined), f({ a: { b: 5 } })].join() + "|" + (function () { try { return f({}) } catch (e) { return e.constructor.name } })(), "2,10|TypeError");
});

testCase(62, function () {
function f(a, b, s, o, big) { var x, y, z, r = [];
	   for (var i = 0; i < 3; i++) {
	     x = a + b; r.push(x); x = a - i; r.push(x); x = i * b; r.push(x); x = a / 2; r.push(x);
	     x = 3 - a; r.push(x); x = (a + 1) * (b - 1); r.push(x); x = (a + i) / b; r.push(x); x = 2 * (b + i); r.push(x);
	     x = s + a; r.push(x); x = a + s; r.push(x); x = o * 2; r.push(x); x = o - a; r.push(x);
	     x = x + x; r.push(x); x = a % 3; r.push(x); y = z = a + i; r.push(y, z);
	     x = a & 6; r.push(x); x = a | 8; r.push(x); x = a ^ 5; r.push(x); x = a << 2; r.push(x);
	     x = -a >> 1; r.push(x); x = -a >>> 28; r.push(x); x = (a + b) & 0xff; r.push(x); x = o | 0; r.push(x);
	     x = big + 1n; r.push(String(x));
	     try { x = big + a } catch (e) { r.push(e.constructor.name) }
	     a = a + 1.5 }
	   return r.join() }
	 checkEval(f(7, 3, "s", { valueOf() { return 10 } }, 5n), "10,7,0,3.5,-4,16,2.3333333333333335,6,s7,7s,20,3,6,1,7,7,6,15,2,28,-4,15,10,10,6,TypeError,11.5,7.5,3,4.25,-5.5,19,3.1666666666666665,8,s8.5,8.5s,20,1.5,3,2.5,9.5,9.5,0,8,13,32,-4,15,11,10,6,TypeError,13,8,6,5,-7,22,4,10,s10,10s,20,0,0,1,12,12,2,10,15,40,-5,15,13,10,6,TypeError");
});

testCase(63, function () {
function f(n) { var up = 4; function g(k) { var x = up * k + up; up = up - 1; return x } var s = 0;
	   for (var i = 0; i < n; i++) s = s + g(i); return s + "," + up } checkEval(f(5), "20,-1");
});

testCase(65, function () {
function a(n) { var r = []; for (var i = 0; i < n; i++) {} r.push(i);
	   var j = 0; while (j < n) { r.push(j); j += 2 } var k = 0; do { k++ } while (k < n); r.push(k);
	   do { k-- } while (false); r.push(k); var m = 0; while (true) { if (++m > n) break } r.push(m);
	   for (;;) { m--; if (m < 0) break; if (m & 1) continue; r.push("m" + m) } return r.join() }
	 function b(n) { var r = [], i, j; outer: for (i = 0; i < n; i++) { inner: for (j = 0; j < n; j++) {
	     if (j == i) continue outer; if (i + j == 7) break outer; if (j > 3) break inner; r.push(i + "" + j) } r.push("e" + i) }
	   r.push(i, j); return r.join() }
	 function c(n) { var s = 0; for (var i = 0; i < n; i++) { if (i % 3 == 0) s += 1; else if (i % 3 == 1) s += 10; else { s += 100; if (s > 250) return "early " + s } } return s }
	 function d(a, b) { var r = []; for (var i = 0; i < 6; i++) { if (i > a && i < b || i == 0) r.push("x" + i); else if (!(i & 1) || i == b) r.push("y" + i); if (a && b) continue } return r.join() }
	 function e(n) { var r = []; for (var i = 0; i < n; i++) { switch (i % 4) { case 0: r.push("zero"); case 1: r.push("one"); break; case 2: continue; default: r.push("d") } r.push("|") } return r.join() }
	 function g(n) { var i = 0, s = 0; lbl: { while (i < n) { i++; if (i == 3) break lbl; s += i } s = -1 } return s + "," + i }
	 function h(o) { var n = 0; for (var p = o; p; p = p.next) n++; var q = o; while (q?.next) q = q.next; return n + "," + (q && q.v) }
	 checkEval([a(5), a(0), b(6), c(5), c(20), d(1, 4), d(0, 3), e(6), g(10), g(2), h({ v: 1, next: { v: 2, next: { v: 3 } } }), h(null)].join(" "), "5,0,2,4,5,4,6,m4,m2,m0 0,1,0,1,m0 10,20,21,30,31,32,40,41,42,4,3 122 early 333 x0,x2,x3,y4 x0,x1,x2,y3,y4 zero,one,|,one,|,d,|,zero,one,|,one,| 3,3 -1,2 3,3 0,null");
});

testCase(67, function () {
"use strict"; function count(n, acc) { while (true) { if (n === 0) return acc; if (n % 1000 === 0) return count(n - 1, acc + 1); n--; acc++ } }
	 function pick(n) { for (var i = 0; i < 3; i++) { if (i === n) return pick2(n + 1) } return "none" }
	 function pick2(n) { do { if (n > 2) return "big" + n; n++ } while (n < 2); return pick(n) }
	 checkEval([count(100000, 0), pick(0), pick(1), pick(5)].join(), "100000,big3,none,none");
});

testCase(68, function () {
function f(n) { var r = [], o = { valueOf() { r.push("v"); return 2 } }; for (var i = 0; i < n; i++) { while (i < o) { r.push("w" + i); i++ } r.push("i" + i) }
	   var x = 0; do x += o; while (x < 7); r.push(x); return r.join() } checkEval(f(5), "v,w0,v,w1,v,i2,v,i3,v,i4,v,v,v,v,8");
});

testCase(69, function () {
function f(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); for (var j = 5; j >= 3; j--) r.push(j); for (var k = 0; k <= 2; k++) r.push("k" + k); return r.join() }
	 function g(n) { var c = 0; for (var i = 0; i < n; i++) { c++; if (c > 5) break } return c }
	 function h(n) { var c = 0, i = 0; while (i < n) { i++; c++; if (i == 2) n = "4" } return c + typeof n }
	 checkEval([f(3), f("3"), f(undefined), f(NaN), f({ valueOf() { return 2 } }), f(2n), g(Infinity), g(-0), h(10)].join(" "), "0,1,2,5,4,3,k0,k1,k2 0,1,2,5,4,3,k0,k1,k2 5,4,3,k0,k1,k2 5,4,3,k0,k1,k2 0,1,5,4,3,k0,k1,k2 0,1,5,4,3,k0,k1,k2 6 0 4string");
});

testCase(70, function () {
function f(s) { var r = []; for (var i = s; i < 3; i++) r.push(typeof i + i); return r.join() }
	 function g(s) { var r = [], i = s; while (r.length < 3) { r.push(typeof i + i); i-- } return r.join() }
	 function h() { var r = []; for (var i = 0; i < 6; i++) { if (i == 2) i = "3"; r.push(typeof i + i) } return r.join() }
	 function k(n) { var c = 0; for (var i = 0; i < n; i++) c++; for (var j = n; j > 0; j--) c--; return c + "," + i + "," + j }
	 checkEval([f(0), f("1"), f(1n), f({ valueOf() { return 1 } }), f(undefined), f(-0.5), g(2), g("x"), g(2n), h(), k(1e5)].join(" "), "number0,number1,number2 string1,number2 bigint1,bigint2 object1,number2  number-0.5,number0.5,number1.5,number2.5 number2,number1,number0 stringx,numberNaN,numberNaN bigint2,bigint1,bigint0 number0,number1,string3,number4,number5 0,100000,0");
});

testCase(71, function () {
class B { constructor() { this.n = 1 } }
	 class D extends B { constructor(early) { let a = () => eval("(() => { let r = 0; for (let i = 0; i < 2; i++) r += this.n; return r })()");
	   if (early) a(); super(); this.n = 4; this.out = a() + eval("(() => { let r = 0; for (let i = 0; i < 2; i++) r += this.n; return r })()") } }
	 function f() { let r = ""; for (let i = 0; i < 2; i++) r += eval("(() => typeof this + this)()"); return r }
	 function g() { const h = () => eval("this.n"); let r = 0; for (let i = 0; i < 2; i++) r += h(); return r }
	 var out = [new D(false).out, f.call(7), g.call({ n: 3 })];
	 try { new D(true) } catch (e) { out.push(e.constructor.name) }
	 checkEval(out.join(" "), "16 object7object7 6 ReferenceError");
});

;__ce.end(undefined);
