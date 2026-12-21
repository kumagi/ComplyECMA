/*---
description: go-quickjs TestIntegrityLevels
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.seal({a: 1});
		  checkEval([Object.isSealed(o), Object.isFrozen(o), Object.isExtensible(o)].join(","), "true,false,false");
});

testCase(1, function () {
var o = Object.freeze({a: 1});
		  checkEval([Object.isSealed(o), Object.isFrozen(o)].join(","), "true,true");
});

testCase(2, function () {
var a = Object.freeze([1, 2]);
		  checkEval([Object.isFrozen(a),
		   Object.getOwnPropertyDescriptor(a, "length").writable].join(","), "true,false");
});

testCase(3, function () {
var a = Object.seal([1]); checkEval(Object.isSealed(a) + "," + Object.isFrozen(a), "true,false");
});

testCase(4, function () {
var t = {a: 1}; var p = new Proxy(t, {});
		  Object.freeze(p); checkEval([Object.isFrozen(t), Object.isFrozen(p)].join(","), "true,true");
});

testCase(5, function () {
checkEval((0, eval)("var p = new Proxy({a: 1}, {defineProperty: function () { return false }});\n\t\t  try { Object.freeze(p) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var o = {}; Object.preventExtensions(o);\n\t\t  try { o.__defineGetter__(\"x\", function () {}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var seen; var p = new Proxy({}, {defineProperty: function (t, k) {
		    seen = k; return true }});
		  p.__defineSetter__("y", function () {}); checkEval(seen, "y");
});

testCase(8, function () {
var base = {}; Object.defineProperty(base, "x", {get: function () { return 1 }});
		  var o = Object.create(base);
		  checkEval(String(typeof o.__lookupGetter__("x")), "function");
});

;__ce.end(undefined);
