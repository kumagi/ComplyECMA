/*---
description: go-quickjs TestCursorReuseMatchesNode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var R = {};
R.breaks = (function () {
  var o = {a: 1, b: 2, c: 3}, out = [];
  for (var i = 0; i < 3; i++) {
    for (var k in o) { out.push(k); if (k === 'b') break; }
    for (var m in o) { out.push(m); for (var n in o) { out.push(n); break; } }
  }
  return out.join('');
})();
R.finallyContinue = (function () {
  var o = {a: 1, b: 2, c: 3}, out = [];
  for (var k in o) { try { out.push(k); if (k === 'a') break; } finally { if (k === 'a') continue; } }
  for (var k2 in o) out.push(k2);
  return out.join('');
})();
R.returns = (function () {
  var o = {a: 1, b: 2, c: 3}, out = [];
  function f(x) { for (var k in x) { if (k === 'b') return k; } return '-'; }
  for (var k in o) { out.push(k, f(o)); }
  return out.join('');
})();
R.labeled = (function () {
  var o = {a: 1, b: 2}, out = [];
  outer: for (var i = 0; i < 3; i++) {
    for (var k in o) { out.push(i + k); if (k === 'a') continue outer; }
  }
  for (var k3 in o) out.push(k3);
  return out.join(',');
})();
R.chain = (function () {
  var o = {a: 1}, out = [];
  function keys(x) { var r = []; for (var k in x) r.push(k); return r.join(''); }
  out.push(keys(o));
  Object.prototype.z = 1; out.push(keys(o));
  delete Object.prototype.z; out.push(keys(o));
  Object.prototype[0] = 1; out.push(keys(o));
  delete Object.prototype[0]; out.push(keys(o));
  Object.defineProperty(Object.prototype, 'toString', {enumerable: true}); out.push(keys(o));
  Object.defineProperty(Object.prototype, 'toString', {enumerable: false}); out.push(keys(o));
  var p = {q: 1}; Object.setPrototypeOf(o, p); out.push(keys(o));
  Object.setPrototypeOf(o, Object.prototype); out.push(keys(o));
  Array.prototype.w = 1; out.push(keys([5, 6])); delete Array.prototype.w; out.push(keys([5, 6]));
  return out.join(',');
})();
R.throws = (function () {
  var o = {a: 1, b: 2}, out = [];
  for (var i = 0; i < 2; i++) {
    try { for (var k in o) { out.push(k); throw 1; } } catch (e) { out.push('c'); }
  }
  for (var k2 in o) out.push(k2);
  return out.join('');
})();
R.gen = (function () {
  var o = {a: 1, b: 2, c: 3};
  function* g() { for (var k in o) { yield k; } }
  var it = g(), out = [it.next().value];
  for (var k in o) { out.push(k); break; }
  for (var k2 in o) { out.push(k2); if (k2 == 'b') break; }
  out.push(it.next().value, it.next().value, String(it.next().done));
  return out.join('');
})();
R.deleted = (function () {
  var o = {a: 1, b: 2, c: 3}, out = [];
  for (var i = 0; i < 2; i++) { for (var k in o) { out.push(k); if (k === 'a') { delete o.b; break; } } o.b = 2; }
  for (var k2 in o) { out.push(k2); if (k2 === 'a') delete o.c; }
  return out.join('');
})();
R.dict = (function () {
  var d = {z: 0, a: 1, b: 2, c: 3}, out = [];
  delete d.z;
  function keys(x) { var r = ''; for (var k in x) r += k; return r; }
  for (var i = 0; i < 2; i++) out.push(keys(d));
  d.e = 5; out.push(keys(d));
  delete d.a; out.push(keys(d));
  Object.defineProperty(d, 'b', {enumerable: false}); out.push(keys(d));
  Object.defineProperty(d, 'b', {enumerable: true}); out.push(keys(d));
  d.a = 1; out.push(keys(d));
  var seen = '';
  for (var k in d) { seen += k; if (k === 'c') { delete d.e; d.f = 6; } }
  out.push(seen, keys(d));
  d[7] = 1; out.push(keys(d));
  delete d[7]; out.push(keys(d));
  var e = {y: 1, x: 2}; delete e.y; out.push(keys(e), keys(d), keys(e));
  return out.join(',');
})();
checkEval(JSON.stringify(R), "{\"breaks\":\"abaabacaabaabacaabaabaca\",\"finallyContinue\":\"abcabc\",\"returns\":\"abbbcb\",\"labeled\":\"0a,1a,2a,a,b\",\"chain\":\"a,az,a,a0,a,atoString,a,aq,a,01w,01\",\"throws\":\"acacab\",\"gen\":\"aaabbctrue\",\"deleted\":\"aaab\",\"dict\":\"abc,abc,abce,bce,ce,bce,bcea,bca,bcaf,7bcaf,bcaf,x,bcaf,x\"}");

});

testCase(1, function () {
var R = {};
R.nested = (function () {
  var out = [];
  for (var i = 0; i < 3; i++) {
    var [[a, b], [c, d]] = [[1, 2], [3, 4]];
    var [e = ([x, y] = [7, 8], x), f] = [];
    var x, y;
    out.push(a, b, c, d, e, f, x, y);
  }
  return out.join(',');
})();
R.doneThenGrow = (function () {
  var arr = [1];
  var [a, b = (arr.push(7, 8), 0), c] = arr;
  var [d, ...r] = arr;
  return [a, b, c, d, r.join('')].join(',');
})();
R.throwPath = (function () {
  var out = [];
  for (var i = 0; i < 2; i++) {
    try { var [a, {b}] = [1, null]; } catch (e) { out.push(e.constructor.name); }
    var [c, d] = [i, i + 1]; out.push(c, d);
  }
  return out.join(',');
})();
R.forOfBreak = (function () {
  var out = [], arr = [1, 2, 3];
  for (var i = 0; i < 2; i++) {
    for (var v of arr) { out.push(v); if (v === 2) break; }
    for (var w of arr) { for (var z of arr) { out.push('' + w + z); break; } }
    var [p, q] = arr; out.push(p + q);
  }
  return out.join(',');
})();
R.gen = (function () {
  var arr = [1, 2, 3];
  function* g() { var [a = yield 'y', b] = [undefined, 5]; return a + ':' + b; }
  var it = g(), out = [it.next().value];
  var [m, n] = arr; out.push(m, n);
  for (var v of arr) { if (v == 2) break; }
  var [s, t, u] = [9, 8, 7]; out.push(s, t, u);
  out.push(it.next(4).value);
  return out.join(',');
})();
R.holes = (function () {
  Array.prototype[1] = 'P';
  var [a, b, c] = [1, , 3];
  delete Array.prototype[1];
  var [d, e] = [1, , 3];
  return [a, b, c, d, String(e)].join(',');
})();
R.returnMethod = (function () {
  var AIP = Object.getPrototypeOf([][Symbol.iterator]()), log = [];
  AIP.return = function () { log.push('ret' + (this instanceof Object)); return {}; };
  var [a] = [1, 2];
  var [b, c, d] = [1, 2];
  for (var v of [1, 2]) break;
  delete AIP.return;
  var [e] = [1, 2];
  return log.join(',') + '|' + [a, b, c, String(d), e].join(',');
})();
R.setterTarget = (function () {
  var arr = [1, 2, 3], log = [], o = {};
  Object.defineProperty(o, 'x', {set(v) { log.push('x' + v); var [p, q] = [v * 10, v * 20]; log.push(p + q); }});
  [o.x, o.x, o.x] = arr;
  return log.join(',');
})();
R.shrink = (function () {
  var arr = [1, 2, 3, 4];
  var [a, b = 0, c] = (arr.length = 1, arr);
  var arr2 = [1, 2, 3];
  var [d, e = (arr2.length = 1, 9), f, ...g] = [1, undefined, 3, 4];
  return [a, String(b), String(c), d, e, f, g.join('')].join(',');
})();
checkEval(JSON.stringify(R), "{\"nested\":\"1,2,3,4,7,,7,8,1,2,3,4,7,,7,8,1,2,3,4,7,,7,8\",\"doneThenGrow\":\"1,0,,1,78\",\"throwPath\":\"TypeError,0,1,TypeError,1,2\",\"forOfBreak\":\"1,2,11,21,31,3,1,2,11,21,31,3\",\"gen\":\"y,1,2,9,8,7,4:5\",\"holes\":\"1,P,3,1,undefined\",\"returnMethod\":\"rettrue,rettrue|1,1,2,undefined,1\",\"setterTarget\":\"x1,30,x2,60,x3,90\",\"shrink\":\"1,0,undefined,1,9,3,4\"}");

});

;__ce.end(undefined);
