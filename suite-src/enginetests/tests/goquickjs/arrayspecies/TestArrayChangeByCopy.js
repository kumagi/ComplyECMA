/*---
description: go-quickjs TestArrayChangeByCopy
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1, 2, 3].toReversed().join(","), "3,2,1");
});

testCase(1, function () {
checkEval([3, 1, 2].toSorted().join(","), "1,2,3");
});

testCase(2, function () {
checkEval([3, 1, 2].toSorted((a, b) => b - a).join(","), "3,2,1");
});

testCase(3, function () {
checkEval([1, 2, 3].with(1, "x").join(","), "1,x,3");
});

testCase(4, function () {
checkEval([1, 2, 3].toSpliced(1, 1, "x").join(","), "1,x,3");
});

testCase(5, function () {
checkEval([1, 2, 3].toSpliced(1).join(","), "1");
});

testCase(6, function () {
checkEval([1, 2, 3].toSpliced().join(","), "1,2,3");
});

testCase(7, function () {
checkEval([1, 2, 3].toSpliced(1, 0, "x", "y").join(","), "1,x,y,2,3");
});

testCase(8, function () {
checkEval([1, 2, 3].toSpliced(-1, 1).join(","), "1,2");
});

testCase(9, function () {
var a = [1, 2]; a.toReversed(); checkEval(a.join(","), "1,2");
});

testCase(10, function () {
var a = [1, 2]; a.toSpliced(0, 1); checkEval(a.join(","), "1,2");
});

testCase(11, function () {
checkEval(String([, 1].toReversed()[1]), "undefined");
});

testCase(12, function () {
checkEval(String([, 1].toReversed().hasOwnProperty(1)), "true");
});

testCase(13, function () {
var o = {0: "a", 1: "b", length: 2};
		  checkEval(Array.prototype.toSpliced.call(o, 0, 1).join(","), "b");
});

testCase(14, function () {
var o = {0: "a", length: 1};
		  checkEval(Array.prototype.toReversed.call(o).join(","), "a");
});

testCase(15, function () {
class A extends Array {} checkEval(String(new A(1, 2).toReversed() instanceof A), "false");
});

testCase(16, function () {
checkEval(String([1, 2].toSpliced(0, 1) instanceof Array), "true");
});

testCase(17, function () {
checkThrows("TypeError", function () {
[1].toSorted(1)
});
});

testCase(18, function () {
checkThrows("RangeError", function () {
[1].with(5, 1)
});
});

testCase(19, function () {
checkThrows("RangeError", function () {
[1].with(-5, 1)
});
});

testCase(20, function () {
checkThrows("TypeError", function () {
Array.prototype.toReversed.call(null)
});
});

;__ce.end(undefined);
