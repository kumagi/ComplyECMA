/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.prototype.indexOf.call({199:true, 200:'200.59', length:201}, '200.59'), "200");
});

testCase(1, function () {
checkEval(Array.prototype.indexOf.call({1:true, 2:'200.59', length:2}, '200.59'), "-1");
});

testCase(2, function () {
checkEval(Array.prototype.indexOf.call({1:true, 2:'200.59', length:3}, '200.59'), "2");
});

testCase(3, function () {
var stopped = 0;var o = {length:3}; Object.defineProperty(o, '1',{get:()=>{throw 'Oops'}});Object.defineProperty(o, '2', {get:()=>stopped++});try { Array.prototype.indexOf.call(o, 7)} catch (e) {};checkEval(stopped, "0");
});

testCase(4, function () {
checkEval([].lastIndexOf(1, -1), "-1");
});

testCase(5, function () {
checkEval([undefined].lastIndexOf(), "0");
});

testCase(6, function () {
checkEval([undefined].lastIndexOf(undefined), "0");
});

testCase(7, function () {
var a = [1,2,3,4]; checkEval(a.lastIndexOf(), "-1");
});

testCase(8, function () {
var a = [1,2,3,4]; checkEval(a.lastIndexOf(5), "-1");
});

testCase(9, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(1, 0), "0");
});

testCase(10, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(3, '2'), "2");
});

testCase(11, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(1, 6), "0");
});

testCase(12, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(2, 6), "1");
});

testCase(13, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(4, -1), "5");
});

testCase(14, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(4, -6), "-1");
});

;__ce.end(undefined);
