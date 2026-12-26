/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[,,].reduce((p, v) => p + v)
});
});

testCase(1, function () {
checkEval([,,].reduce((p, v) => p + v, 10), "10");
});

testCase(2, function () {
checkEval([1].reduce((p, v) => p + v), "1");
});

testCase(3, function () {
checkEval([1].reduce((p, v) => p + v, 10), "11");
});

testCase(4, function () {
checkEval([1,2,3].reduce((p, v) => p + v), "6");
});

testCase(5, function () {
checkEval([1,2,3].reduce((p, v) => p + v, 10), "16");
});

testCase(6, function () {
checkEval([3,2,1].reduce((p, v, i) => { if (v + i != 3) {throw 'Oops'};return p + v}), "6");
});

testCase(7, function () {
checkEval([[0, 1], [2, 3], [4, 5]].reduce((a, b) => a.concat(b), []), "0,1,2,3,4,5");
});

testCase(8, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var reducer = (a, b) => a + b;var a = Array.prototype.reduce.call(o, reducer); checkEval(a, "abc");
});

testCase(9, function () {
function reducer(a, b, i, arr) {   if (i == 2) Object.defineProperty(arr, i, {enumerable:false});    return a + b;};checkEval(Array.prototype.reduce.call([1,2,3,4], reducer), "10");
});

testCase(10, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = Array.prototype.reduce.call(o, (a, b) => a + b); checkEval(r, "abcd");
});

testCase(11, function () {
var o = {1: 'b', 2: 'c', 3: 'd'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '0', {get: () => 'a'});var r = Array.prototype.reduce.call(o, (a, b) => a + b); checkEval(r, "abcd");
});

testCase(12, function () {
checkThrows("TypeError", function () {
[].reduceRight((p, v) => p + v)
});
});

testCase(13, function () {
checkEval([].reduceRight((p, v) => p + v, 10), "10");
});

testCase(14, function () {
checkThrows("TypeError", function () {
[,,].reduceRight((p, v) => p + v)
});
});

;__ce.end(undefined);
