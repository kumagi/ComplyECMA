/*---
description: go-quickjs TestTypedArrayConstructorSources
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Uint8Array([1, 2]).join(","), "1,2");
});

testCase(1, function () {
checkEval(new Uint8Array(new Set([1, 2])).join(","), "1,2");
});

testCase(2, function () {
var it = {[Symbol.iterator]() { return [1, 2, 3][Symbol.iterator](); }};
		  checkEval(new Uint8Array(it).join(","), "1,2,3");
});

testCase(3, function () {
checkEval(new Uint8Array({length: 2, 0: 7, 1: 8}).join(","), "7,8");
});

testCase(4, function () {
checkEval(String(new Uint8Array(3).length), "3");
});

testCase(5, function () {
checkEval(new Uint8Array(new Int32Array([300, 2])).join(","), "44,2");
});

testCase(6, function () {
checkEval(new Int32Array(new Uint8Array([1, 2])).join(","), "1,2");
});

testCase(7, function () {
var it = {[Symbol.iterator]() { return ["0", "1"][Symbol.iterator](); }};
		  checkEval(new BigInt64Array(it).join(","), "0,1");
});

;__ce.end(undefined);
