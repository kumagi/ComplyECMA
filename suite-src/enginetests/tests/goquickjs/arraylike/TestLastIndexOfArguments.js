/*---
description: go-quickjs TestLastIndexOfArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var fi = {valueOf: function () { throw new Error("read") }}
		  checkEval(String([].lastIndexOf(2, fi)), "-1");
});

testCase(1, function () {
checkEval(String([1,2,1].lastIndexOf(1, Infinity)), "2");
});

testCase(2, function () {
checkEval(String([1,2,1].lastIndexOf(1, "Infinity")), "2");
});

testCase(3, function () {
checkEval(String([1,2,1].lastIndexOf(1, -Infinity)), "-1");
});

testCase(4, function () {
checkEval(String([1,2,1].lastIndexOf(1, -1)), "2");
});

testCase(5, function () {
checkEval(String([1,2,1].lastIndexOf(1, -4)), "-1");
});

testCase(6, function () {
checkEval(String([1,2,1].lastIndexOf(1, 1)), "0");
});

;__ce.end(undefined);
