/*---
description: go-quickjs TestTypedArrayNumberKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int32Array([1, 2]); for (var i = 0; i < 4; i++) a[i] = i * 10; checkEval([a[0], a[1], a[2], a[3]].join(","), "0,10,,");
});

testCase(1, function () {
var a = new Int32Array([1, 2]); function f(o) { var s = 0; for (var i = 0; i < 3; i++) s += o[i] | 0; return s; }
		  checkEval(f(a) + f(a), "6");
});

testCase(2, function () {
var a = new Int32Array([1, 2]); Object.defineProperty(Int32Array.prototype, 2, {get() { return "g"; },
		  set(v) { throw new Error("set"); }}); a[2] = 5; checkEval(String(a[2]), "undefined");
});

testCase(3, function () {
var a = new Int32Array([1, 2]); a[-0] = 7; a[0.5] = 8; a[-1] = 9; a[2 ** 32] = 9;
		  checkEval([a[0], a[0.5], a[-1], a[2 ** 32], Object.keys(a)].join("|"), "7||||0,1");
});

testCase(4, function () {
var a = new Int32Array([1, 2]); var seen = 0; a[0] = "12"; a[1] = 2 ** 32 + 3; a[9] = {valueOf() { seen++; return 1; }};
		  checkEval([a[0], a[1], seen].join(","), "12,3,1");
});

testCase(5, function () {
var a = new Uint8ClampedArray(1); a[0] = 300; checkEval(String(a[0]), "255");
});

testCase(6, function () {
var a = new Float64Array(1); a[0] = 0.1; checkEval(String(a[0]), "0.1");
});

testCase(7, function () {
var a = new BigInt64Array(1); a[0] = 2n ** 63n; checkEval(String(a[0]), "-9223372036854775808");
});

testCase(8, function () {
var a = new Int32Array([1, 2]); a.buffer.transfer(); a[0] = 5; checkEval(String(a[0]), "undefined");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var a = new BigInt64Array(1); a[0] = 1
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
var a = new Int32Array(1); a[0] = Symbol()
});
});

;__ce.end(undefined);
