/*---
description: go-quickjs TestArraySpecies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A extends Array {} checkEval(String(new A(1, 2).slice(0) instanceof A), "true");
});

testCase(1, function () {
class A extends Array {} checkEval(String(new A(1, 2).map(x => x) instanceof A), "true");
});

testCase(2, function () {
class A extends Array {} checkEval(String(new A(1, 2).filter(() => true) instanceof A), "true");
});

testCase(3, function () {
class A extends Array {} checkEval(String(new A(1, 2).concat([3]) instanceof A), "true");
});

testCase(4, function () {
class A extends Array {} checkEval(String(new A(1, 2).splice(0, 1) instanceof A), "true");
});

testCase(5, function () {
class A extends Array {} checkEval(new A(1, 2, 3).slice(1).join(","), "2,3");
});

testCase(6, function () {
class A extends Array { static get [Symbol.species]() { return null; } }
		  var r = new A(1, 2).map(x => x);
		  checkEval([r instanceof A, Array.isArray(r)].join(","), "false,true");
});

testCase(7, function () {
function C(n) { this.n = n; }
		  var a = [1, 2]; a.constructor = {[Symbol.species]: C};
		  var r = a.map(x => x * 2);
		  checkEval([r instanceof C, r.n, r[0], r[1]].join(","), "true,2,2,4");
});

testCase(8, function () {
var seen = [];
		  function C() {}
		  Object.defineProperty(C.prototype, "0", {set(v) { seen.push(v); }});
		  var a = [7]; a.constructor = {[Symbol.species]: C};
		  a.map(x => x); checkEval(seen.length + "", "0");
});

testCase(9, function () {
checkEval((0, eval)("var o = {length: 4294967296, slice: Array.prototype.slice};\n\t\t  try { o.slice(0, 4294967296) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(10, function () {
checkEval((0, eval)("var o = {length: 4294967296, map: Array.prototype.map};\n\t\t  try { o.map(x => x) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(11, function () {
checkEval((0, eval)("try { new Array(4294967296) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(12, function () {
var a = [1]; a[Symbol.isConcatSpreadable] = false; checkEval(String([].concat(a).length), "1");
});

testCase(13, function () {
var o = {length: 2, 0: "a", 1: "b", [Symbol.isConcatSpreadable]: true};
		  checkEval([].concat(o).join(","), "a,b");
});

testCase(14, function () {
checkEval([1, 2, 3].slice(1).join(","), "2,3");
});

testCase(15, function () {
checkEval([1, 2, 3].map(x => x * 2).join(","), "2,4,6");
});

testCase(16, function () {
checkEval([1, 2, 3].filter(x => x > 1).join(","), "2,3");
});

testCase(17, function () {
checkEval([1, 2].concat([3, 4], 5).join(","), "1,2,3,4,5");
});

testCase(18, function () {
checkEval(String([1, 2].concat([, 3]).length), "4");
});

testCase(19, function () {
checkEval(String([, 1].map(x => x).hasOwnProperty(0)), "false");
});

testCase(20, function () {
checkEval(String([, 1].slice(0).hasOwnProperty(0)), "false");
});

testCase(21, function () {
checkThrows("TypeError", function () {
var a = [1]; a.constructor = {[Symbol.species]: 1}; a.map(x => x)
});
});

testCase(22, function () {
checkThrows("TypeError", function () {
var a = [1]; a.constructor = {[Symbol.species]: {}}; a.slice(0)
});
});

testCase(23, function () {
checkThrows("TypeError", function () {
var a = [1]; a.constructor = 1; a.map(x => x)
});
});

;__ce.end(undefined);
