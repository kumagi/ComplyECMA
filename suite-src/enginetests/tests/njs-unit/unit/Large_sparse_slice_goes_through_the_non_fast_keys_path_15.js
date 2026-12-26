/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_15
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1,2,3].fill(5, -4), "5,5,5");
});

testCase(1, function () {
checkEval([1,2,3].fill(5, 1, 0), "1,2,3");
});

testCase(2, function () {
checkEval([1,2,3].fill(5, 1, 1), "1,2,3");
});

testCase(3, function () {
checkEval([1,2,3].fill(5, 1, 2), "1,5,3");
});

testCase(4, function () {
checkEval([1,2,3].fill(5, 1, 3), "1,5,5");
});

testCase(5, function () {
checkEval([1,2,3].fill(5, 1, 4), "1,5,5");
});

testCase(6, function () {
checkEval([1,2,3].fill(5, 1, -1), "1,5,3");
});

testCase(7, function () {
checkEval([1,2,3].fill(5, 1, -3), "1,2,3");
});

testCase(8, function () {
checkEval([1,2,3].fill(5, 1, -4), "1,2,3");
});

testCase(9, function () {
checkEval([1,2,3].fill("a", 1, 2), "1,a,3");
});

testCase(10, function () {
checkEval([1,2,3].fill({a:"b"}, 1, 2), "1,[object Object],3");
});

testCase(11, function () {
checkEval(Array(3).fill().reduce(function(a, x){ return a + (x === undefined); }, 0), "3");
});

testCase(12, function () {
var a = Array.prototype.fill.apply(Object({length: 40}), ["a", 1, 20]); checkEval(Object.values(a), "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,40");
});

testCase(13, function () {
var a = Array.prototype.fill.apply({length: { valueOf: function() { return 40 }}}, ["a", 1, 20]);checkEval(Object.values(a), "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,[object Object]");
});

testCase(14, function () {
checkEval([NaN, false, ''].map((x) => Array.prototype.fill.call(x)).every((x) => typeof x == 'object'), "true");
});

;__ce.end(undefined);
