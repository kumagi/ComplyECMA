/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([,,].reduceRight((p, v) => p + v, 10), "10");
});

testCase(1, function () {
checkEval([1].reduceRight((p, v) => p + v), "1");
});

testCase(2, function () {
checkEval([1].reduceRight((p, v) => p + v, 10), "11");
});

testCase(3, function () {
checkEval([1,2,3].reduceRight((p, v) => p + v), "6");
});

testCase(4, function () {
checkEval([1,2,3].reduceRight((p, v) => p + v, 10), "16");
});

testCase(5, function () {
checkEval([3,2,1].reduceRight((p, v, i) => { if (v + i != 3) {throw 'Oops'};return p + v}), "6");
});

testCase(6, function () {
var a = [1,2,3];checkEval(a.reduceRight(function(p, v, _, a) { a.shift(); return p + v }), "7");
});

testCase(7, function () {
var a = [1,2,3];checkEval(a.reduceRight(function(p, v, _, a) { a.shift(); return p + v }, 10), "19");
});

testCase(8, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});checkEval(Array.prototype.reduceRight.call(o, (p, v) => p + v), "dcba");
});

testCase(10, function () {
var m = [];[''].reduceRight.call('00000000000000000000000000000а00', (p, v, i, a) => {m.push(v)});checkEval(m.join(''), "0а00000000000000000000000000000");
});

testCase(11, function () {
function reducer(a, b, i, arr) {   if (i == 2) Object.defineProperty(arr, i, {enumerable:false});    return a + b;};checkEval(Array.prototype.reduceRight.call([1,2,3,4], reducer), "10");
});

testCase(12, function () {
Array.prototype[0] = 1; Array.prototype[1] = 2; Array.prototype[2] = 3;checkEval([,,].reduceRight((a,b)=>a+b), "3");
});

testCase(13, function () {
var a = ['1','2','3','4','5','6']; checkEval(a.sort(), "1,2,3,4,5,6");
});

testCase(14, function () {
var a = ['a', 'ab', '', 'aa']; checkEval(a.sort(), ",a,aa,ab");
});

;__ce.end(undefined);
