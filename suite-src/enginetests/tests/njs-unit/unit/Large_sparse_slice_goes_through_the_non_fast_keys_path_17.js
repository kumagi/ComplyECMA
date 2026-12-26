/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_17
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(ArrayBuffer.name, "ArrayBuffer");
});

testCase(2, function () {
checkEval(ArrayBuffer.prototype[Symbol.toStringTag], "ArrayBuffer");
});

testCase(4, function () {
var ctor = ArrayBuffer[Symbol.species]; var a = new ctor(100);checkEval(a.byteLength, "100");
});

testCase(5, function () {
var a = new ArrayBuffer(); checkEval(a.byteLength, "0");
});

testCase(6, function () {
var a = new ArrayBuffer.prototype.constructor(10); checkEval(a.byteLength, "10");
});

testCase(7, function () {
checkThrows("TypeError", function () {
var get = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, 'byteLength').get;get.call([])
});
});

testCase(8, function () {
checkEval([undefined, 1, 10, 1000, null, NaN, false, {}, [1,2,3], Object(1),'10', -1, -Infinity, Infinity, 2**50].map(v=>{ var a; try { a = new ArrayBuffer(v) } catch (e) {return e.name} return a.byteLength}), "0,1,10,1000,0,0,0,0,0,1,10,RangeError,RangeError,RangeError,RangeError");
});

testCase(9, function () {
var buffer = new ArrayBuffer(16);checkEval([[4,12], [-1,-1], [-1,10], [0, -1], [0, -16], [0,-17]].map(pr=>buffer.slice(pr[0], pr[1]).byteLength), "8,0,0,15,0,0");
});

testCase(10, function () {
checkEval([false,NaN,1].map(v=>(new Uint8Array(v)).length), "0,0,1");
});

testCase(11, function () {
var TypedArray = Object.getPrototypeOf(Uint8Array);checkEval([TypedArray.name, TypedArray.length], "TypedArray,0");
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.getPrototypeOf(Uint8Array)()
});
});

testCase(13, function () {
var b = new ArrayBuffer(64); var n = 0;var a = new Int8Array(b, 0, {valueOf() { return ++n == 1 ? 8 : 16 }}); checkEval([a.length, n], "8,1");
});

testCase(14, function () {
checkThrows("TypeError", function () {
var b = new ArrayBuffer(64);new Int8Array(b, 0, {valueOf() { $262.detachArrayBuffer(b); return 8 }})
});
});

;__ce.end(undefined);
