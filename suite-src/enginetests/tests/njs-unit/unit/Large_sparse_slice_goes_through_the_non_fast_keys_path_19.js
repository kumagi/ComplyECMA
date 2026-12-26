/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_19
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array(10); var b = a.slice(0,9); checkEval(b.length, "9");
});

testCase(1, function () {
var a = new Uint8Array(10); var b = a.slice(9,10); checkEval(b.length, "1");
});

testCase(2, function () {
var a = new Uint8Array(10); var b = a.slice(); checkEval(b.length, "10");
});

testCase(3, function () {
checkThrows("TypeError", function () {
Uint8Array.prototype.every.call(1)
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
Uint8Array.prototype.includes.call(1)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Uint8Array.prototype.reduce.call(1)
});
});

testCase(7, function () {
var a = [3,2,1]; checkEval(a.reduce((p, v, _, o) => { if (a != o) {throw 'Oops'};return p + v}), "6");
});

testCase(8, function () {
var a = [3,2,1]; checkEval(a.reduceRight((p, v, _, o) => { if (a != o) {throw 'Oops'};return p + v}), "6");
});

;__ce.end(undefined);
