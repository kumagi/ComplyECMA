/*---
description: go-quickjs TestForInArrayElements
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [];
	  function keys(a, body) { var ks = ""; for (var k in a) { ks += k + ":" + typeof k + ","; if (body) body(a, k) } return ks }
	  r.push(keys([1, 2, 3]), keys([]), keys([1, , 3]));
	  var a = [1, 2, 3]; a.foo = 1; r.push(keys(a));
	  var b = [1, 2, 3]; Object.defineProperty(b, "hid", { value: 1, enumerable: false }); r.push(keys(b));
	  r.push(keys([1, 2, 3, 4], function (a, k) { if (k == "0") delete a[2] }));
	  r.push(keys([1, 2, 3, 4], function (a, k) { if (k == "0") a.length = 1 }));
	  r.push(keys([1, 2], function (a, k) { a.push(9) }));
	  r.push(keys([1, 2, 3], function (a, k) { if (k == "0") { delete a[1]; Object.defineProperty(Array.prototype, 1, { value: "p", configurable: true }) } }));
	  delete Array.prototype[1];
	  r.push(keys([1, 2, 3], function (a, k) { if (k == "0") { delete a[1]; a[1] = 5 } }));
	  Array.prototype.extra = 1; r.push(keys([1, 2])); delete Array.prototype.extra;
	  Object.prototype.oextra = 1; r.push(keys([1, 2])); delete Object.prototype.oextra;
	  r.push(keys([1, 2, 3], function (a, k) { if (k == "0") Object.freeze(a) }));
	  var s = [1, 2]; s[100000] = 3; r.push(keys(s));
	  var big = []; for (var i = 0; i < 1500; i++) big.push(i);
	  var sum = 0, n = 0, last; for (var k in big) { sum += big[k]; n++; last = k } r.push(sum, n, last, typeof last);
	  var t = [10, 20, 30], acc = []; for (var k in t) acc.push(t[k], k in t, t.hasOwnProperty(k)); r.push(acc.join());
	  var u = [1, 2, 3], v = [4, 5], w = []; for (var k in u) w.push(v[k]); r.push(w.join("/"));
	  (function (x, y) { var z = []; for (var k in arguments) z.push(k + "=" + arguments[k]); r.push(z.join()) })(7, 8);
	  var g = [1, 2]; Object.defineProperty(g, 0, { get() { return 42 }, enumerable: true, configurable: true }); r.push(keys(g), g[0]);
	  var ne = [1, 2]; Object.defineProperty(ne, 0, { value: 1, enumerable: false }); r.push(keys(ne));
	  r.push(keys(new Proxy([1, 2], {})));
	  class A extends Array {} r.push(keys(A.from([1, 2])));
	  var p = [1, 2]; Object.setPrototypeOf(p, { q: 1 }); r.push(keys(p));
	  checkEval(r.join(" | "), "0:string,1:string,2:string, |  | 0:string,2:string, | 0:string,1:string,2:string,foo:string, | 0:string,1:string,2:string, | 0:string,1:string,3:string, | 0:string, | 0:string,1:string, | 0:string,1:string,2:string, | 0:string,1:string,2:string, | 0:string,1:string,extra:string, | 0:string,1:string,oextra:string, | 0:string,1:string,2:string, | 0:string,1:string,100000:string, | 1124250 | 1500 | 1499 | string | 10,true,true,20,true,true,30,true,true | 4/5/ | 0=7,1=8 | 0:string,1:string, | 42 | 1:string, | 0:string,1:string, | 0:string,1:string, | 0:string,1:string,q:string,");

;__ce.end(undefined);
