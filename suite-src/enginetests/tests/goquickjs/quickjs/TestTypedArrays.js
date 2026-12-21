/*---
description: go-quickjs TestTypedArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Int8Array(3).length, "3");
});

testCase(1, function () {
const a = new Int32Array(3); a[0] = 42; checkEval(a[0], "42");
});

testCase(2, function () {
checkEval(new Uint8Array([1,2,3]).join(","), "1,2,3");
});

testCase(3, function () {
checkEval(new Int32Array(4).byteLength, "16");
});

testCase(4, function () {
checkEval(Int32Array.BYTES_PER_ELEMENT, "4");
});

testCase(5, function () {
const a = new Uint8Array(1); a[0] = 300; checkEval(a[0], "44");
});

testCase(6, function () {
const a = new Uint8ClampedArray(1); a[0] = 300; checkEval(a[0], "255");
});

testCase(7, function () {
const a = new Int8Array(1); a[0] = 200; checkEval(a[0], "-56");
});

testCase(8, function () {
const a = new Float64Array(1); a[0] = 1.5; checkEval(a[0], "1.5");
});

testCase(9, function () {
const a = new Int32Array(1); a[5] = 1; checkEval(a.length, "1");
});

testCase(10, function () {
checkEval(new Int32Array([1,2,3,4]).subarray(1,3).join(","), "2,3");
});

testCase(11, function () {
checkEval(new Int32Array([1,2,3,4]).slice(1,3).join(","), "2,3");
});

testCase(12, function () {
checkEval(new Int32Array([1,2,3]).map(x => x*2).join(","), "2,4,6");
});

testCase(13, function () {
checkEval([...new Int32Array([1,2])].join(","), "1,2");
});

testCase(14, function () {
const a = new Int32Array(2); a.set([7,8]); checkEval(a.join(","), "7,8");
});

testCase(15, function () {
checkEval(new BigInt64Array([1n, 2n]).join(","), "1,2");
});

;__ce.end(undefined);
