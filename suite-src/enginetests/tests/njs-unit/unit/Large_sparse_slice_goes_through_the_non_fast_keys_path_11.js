/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var i = 0; var o = {get length() {i++}};Array.prototype.lastIndexOf.call(o); checkEval(i, "1");
});

testCase(1, function () {
checkEval(Array.prototype.lastIndexOf.call({199:true, 200:'200.59', length:200}, '200.59'), "-1");
});

testCase(2, function () {
checkEval(Array.prototype.lastIndexOf.call({0:'undefined', length:0}, 'undefined'), "-1");
});

testCase(3, function () {
checkEval([1,0,-1,-2].map(v => Array.prototype.lastIndexOf.call('Ф', 'Ф', v)), "0,0,0,-1");
});

testCase(4, function () {
checkEval([''].lastIndexOf.call('00000000000000000000000000000а00'), "-1");
});

testCase(5, function () {
var o = 'ГВБА';checkEval(Array.prototype.lastIndexOf.call(o, 'Г', 0), "0");
});

testCase(6, function () {
var o = 'ГВБА';checkEval(Array.prototype.lastIndexOf.call(o, 'Г', 4), "0");
});

testCase(7, function () {
checkEval([1,2,3,4].includes(), "false");
});

testCase(8, function () {
checkEval([1,2,3,4].includes(5), "false");
});

testCase(9, function () {
checkEval([1,2,3,4].includes(4, 3), "true");
});

testCase(10, function () {
checkEval([1,2,3,4].includes(4, 4), "false");
});

testCase(11, function () {
checkEval([1,2,3,4,3,4].includes(3, '2'), "true");
});

testCase(12, function () {
checkEval([1,2,3,4,3,4].includes(4, -1), "true");
});

testCase(13, function () {
checkEval([1,2,3,4,3,4].includes(3, -10), "true");
});

testCase(14, function () {
checkEval([1,2,3,NaN,3,4].includes(NaN), "true");
});

;__ce.end(undefined);
