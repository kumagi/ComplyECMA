/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1,2,3,4,3,4]; checkEval(a.lastIndexOf(3, -10), "-1");
});

testCase(1, function () {
checkEval([1,2,3].lastIndexOf(1, -5.3), "-1");
});

testCase(2, function () {
checkEval([1,2,1].lastIndexOf(2,undefined), "-1");
});

testCase(3, function () {
checkEval([1,2,1].lastIndexOf(1,undefined), "0");
});

testCase(4, function () {
checkEval([1,2,1].lastIndexOf(1), "2");
});

testCase(5, function () {
var stopped = 0;var o = {length:3}; Object.defineProperty(o, '1', {get:()=>stopped++});Object.defineProperty(o, '2',{get:()=>{throw 'Oops'}});try { Array.prototype.lastIndexOf.call(o)} catch (e) {};checkEval(stopped, "0");
});

testCase(6, function () {
var o = 'addc';checkEval(Array.prototype.lastIndexOf.call(o, 'd'), "2");
});

testCase(7, function () {
var o = 'dddd';checkEval(Array.prototype.lastIndexOf.call(o, 'd'), "3");
});

testCase(8, function () {
var o = 'dabc';checkEval(Array.prototype.lastIndexOf.call(o, 'd'), "0");
});

testCase(9, function () {
var o = 'АБВГ';checkEval(Array.prototype.lastIndexOf.call(o, 'Г'), "3");
});

testCase(10, function () {
var o = 'ГВБА';checkEval(Array.prototype.lastIndexOf.call(o, 'Г'), "0");
});

testCase(11, function () {
var o = 'ВГБА';checkEval(Array.prototype.lastIndexOf.call(o, 'Г'), "1");
});

testCase(12, function () {
var o = {0: 'a', 1: 'd', 2: 'd'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});checkEval(Array.prototype.lastIndexOf.call(o, 'd'), "3");
});

testCase(13, function () {
var a = new Array(); a[100] =1; a[99999] = ''; a[10] = new Object(); a[5555] = 5.5; a[123456] = 'str'; a[5] = 1E+309; checkEval([1,'', 'str', 1E+309, 5.5, true, 5, 'str1', null, new Object()].map(v=>a.lastIndexOf(v)), "100,99999,123456,5,5555,-1,-1,-1,-1,-1");
});

testCase(14, function () {
var obj = {'10000000': 'x', '10000001': 'y', '10000002': 'z'}; var a = [];obj.length = 90000000;checkEval(Array.prototype.lastIndexOf.call(obj, 'y'), "10000001");
});

;__ce.end(undefined);
