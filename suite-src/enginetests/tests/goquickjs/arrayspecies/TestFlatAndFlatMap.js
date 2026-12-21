/*---
description: go-quickjs TestFlatAndFlatMap
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1, [2, [3, [4]]]].flat(Infinity).join(","), "1,2,3,4");
});

testCase(1, function () {
checkEval([1, [2, [3]]].flat().join(","), "1,2,3");
});

testCase(2, function () {
checkEval([1, [2]].flat(0).join(","), "1,2");
});

testCase(3, function () {
checkEval([[1, 2], [3]].flatMap(x => x).join(","), "1,2,3");
});

testCase(4, function () {
checkEval([1, 2].flatMap(x => [x, x * 2]).join(","), "1,2,2,4");
});

testCase(5, function () {
checkEval(String([, 1].flat().length), "1");
});

testCase(6, function () {
var o = {0: 1, 1: [2], length: 2};
		  checkEval(Array.prototype.flat.call(o).join(","), "1,2");
});

testCase(7, function () {
var o = {0: 9, 1: 8, length: 2};
		  checkEval(Array.prototype.flatMap.call(o, x => x).join(","), "9,8");
});

testCase(8, function () {
class A extends Array {} checkEval(String(new A(1, 2).flat() instanceof A), "true");
});

testCase(9, function () {
class A extends Array {} checkEval(String(new A(1, 2).flatMap(x => x) instanceof A), "true");
});

testCase(10, function () {
checkEval([new Proxy([1, 2], {})].flat().join(","), "1,2");
});

testCase(11, function () {
checkThrows("TypeError", function () {
[1].flatMap(1)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
[1].flatMap()
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
Array.prototype.flat.call(null)
});
});

;__ce.end(undefined);
