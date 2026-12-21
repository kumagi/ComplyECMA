/*---
description: go-quickjs TestArrayFromAndOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.from([1, 2]).join(","), "1,2");
});

testCase(1, function () {
checkEval(Array.from({length: 2, 0: "a", 1: "b"}).join(","), "a,b");
});

testCase(2, function () {
checkEval(Array.from([1, 2], function (x) { return x * 2 }).join(","), "2,4");
});

testCase(3, function () {
checkEval(Array.from(new Set([1, 2])).join(","), "1,2");
});

testCase(4, function () {
var t = {}, got; Array.from([1], function () { got = this }, t); checkEval(String(got === t), "true");
});

testCase(5, function () {
checkEval((0, eval)("try { Array.from([], null) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
function C() { this.x = 1 }
		  var r = Array.from.call(C, [1]);
		  checkEval([r instanceof C, r[0], r.length].join(","), "true,1,1");
});

testCase(7, function () {
function C(n) { this.n = n }
		  var r = Array.of.call(C, "a", "b");
		  checkEval([r instanceof C, r.n, r[0], r.length].join(","), "true,2,a,2");
});

testCase(8, function () {
checkEval(Array.of(1, 2).join(","), "1,2");
});

testCase(9, function () {
checkEval((0, eval)("function C() { Object.preventExtensions(this) }\n\t\t  try { Array.of.call(C, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
checkEval((0, eval)("var A = function () { this.length = 0; Object.preventExtensions(this) };\n\t\t  var arr = []; arr.constructor = {}; arr.constructor[Symbol.species] = A;\n\t\t  try { arr.concat([1]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("var a = [1]; Object.freeze(a);\n\t\t  try { a.fill(2) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval([1, 2, 3].fill(9, 1).join(","), "1,9,9");
});

testCase(13, function () {
var o = {length: 3}; Array.prototype.fill.call(o, 7); checkEval(JSON.stringify(o), "{\"0\":7,\"1\":7,\"2\":7,\"length\":3}");
});

testCase(14, function () {
checkEval(String(Array.prototype.fill.call(true) instanceof Boolean), "true");
});

testCase(15, function () {
checkEval(String(Array.prototype.copyWithin.call(true) instanceof Boolean), "true");
});

;__ce.end(undefined);
