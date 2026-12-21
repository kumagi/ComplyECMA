/*---
description: go-quickjs TestLeafForward
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };
   var V = Class.create(); V.prototype = { initialize: function (x, y) { this.x = x; this.y = y; return {other: 1} } };
   for (var i = 0; i < 5; i++) var v = new V(i, i + 1); checkEval(JSON.stringify(v) + " " + (v instanceof V), "{\"x\":4,\"y\":5} true");
});

testCase(3, function () {
var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };
   var calls = 0, G = Class.create();
   Object.defineProperty(G.prototype, "initialize", { get: function () { calls++; return function (x) { this.x = x } } });
   for (var i = 0; i < 4; i++) var g = new G(i); checkEval(calls + " " + g.x, "4 3");
});

testCase(4, function () {
checkEval((0, eval)("var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };\n   var M = Class.create(); M.prototype = { initialize: function () {} }; for (var i = 0; i < 4; i++) new M;\n   M.prototype = {}; try { new M } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };
   var A = Class.create(); A.prototype = { initialize: function (x) { this.x = x } }; for (var i = 0; i < 4; i++) new A(1);
   var real = Function.prototype.apply; Function.prototype.apply = function (t) { return real.call(this, t, [99]) };
   var x = new A(1).x; Function.prototype.apply = real; checkEval(x, "99");
});

testCase(6, function () {
var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };
   var N = Class.create(); N.prototype = { initialize: { apply: function (t, a) { t.via = a.length } } };
   for (var i = 0; i < 3; i++) var n = new N(1, 2); checkEval(n.via, "2");
});

testCase(7, function () {
checkEval((0, eval)("var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };\n   var R = Class.create(), depth = 0; R.prototype = { initialize: function () { depth++; new R } };\n   try { new R } catch (e) { e.constructor.name + \" \" + (depth > 100) }"), "RangeError true");
});

testCase(8, function () {
var Class = { create: function () { return function () { this.initialize.apply(this, arguments) } } };
   var NT = Class.create(); NT.prototype = { initialize: function () { this.nt = typeof new.target; this.self = this instanceof NT } };
   for (var i = 0; i < 3; i++) var nt = new NT; checkEval(nt.nt + " " + nt.self, "undefined true");
});

testCase(9, function () {
function W(a) { this.init.apply(this, arguments) } W.prototype.init = function (a, b) { this.s = a + b };
   for (var i = 0; i < 4; i++) var w = new W(1, 2); checkEval(w.s, "3");
});

;__ce.end(undefined);
