/*---
description: go-quickjs TestSpliceAndCopyWithin
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1, 2, 3, 4]; var r = a.splice(1, 2, "x");
		  checkEval(a.join(",") + "|" + r.join(","), "1,x,4|2,3");
});

testCase(1, function () {
var a = [1, 2, 3]; a.splice(1, 0, "x", "y"); checkEval(a.join(","), "1,x,y,2,3");
});

testCase(2, function () {
var a = [1, 2, 3]; a.splice(1); checkEval(a.join(","), "1");
});

testCase(3, function () {
var a = [1, 2, 3]; a.splice(); checkEval(a.join(","), "1,2,3");
});

testCase(4, function () {
var a = [1, 2, 3]; checkEval(a.splice(-1).join(","), "3");
});

testCase(5, function () {
var a = [1, 2, 3]; checkEval(a.splice(0, 99).join(",") + "|" + a.length, "1,2,3|0");
});

testCase(6, function () {
var o = {0: "a", 1: "b", length: 2};
		  checkEval(Array.prototype.splice.call(o, 0, 1).join(",") + "|" + o.length, "a|1");
});

testCase(7, function () {
checkEval((0, eval)("var a = [1, 2, 3]; Object.freeze(a);\n\t\t  try { a.splice(0, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(0, 3).join(","), "4,5,3,4,5");
});

testCase(9, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(1, 3, 4).join(","), "1,4,3,4,5");
});

testCase(10, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(0, -2, -1).join(","), "4,2,3,4,5");
});

testCase(11, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(2, 0).join(","), "1,2,1,2,3");
});

testCase(12, function () {
var o = {0: "a", 1: "b", 2: "c", length: 3};
		  Array.prototype.copyWithin.call(o, 0, 1);
		  checkEval([o[0], o[1], o[2]].join(","), "b,c,c");
});

testCase(13, function () {
checkEval((0, eval)("var a = [1, 2, 3]; Object.freeze(a);\n\t\t  try { a.copyWithin(0, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
