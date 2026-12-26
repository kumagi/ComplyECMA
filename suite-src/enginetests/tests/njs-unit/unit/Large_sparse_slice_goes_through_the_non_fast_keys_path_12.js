/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1,2,3,4,5].includes(NaN), "false");
});

testCase(1, function () {
checkEval([].includes.bind(0)(0, 0), "false");
});

testCase(2, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});checkEval(Array.prototype.includes.call(o, 'd'), "true");
});

testCase(3, function () {
var obj = {'0': 'a', '1': 'b', '10000000': 'c', '10000001': 'd', '10000002': 'e'};var fromIndex = 1;obj.length = 90000000;checkEval(Array.prototype.includes.call(obj, 'c', fromIndex), "true");
});

testCase(4, function () {
var obj = {'0': 'a', '1': 'b', '10000000': 'c', '10000001': 'd', '10000002': 'e'};var fromIndex = 1;obj.length = 90000000;checkEval(Array.prototype.includes.call(obj, 'a', fromIndex), "false");
});

testCase(5, function () {
var stopped = 0;var o = {length:3}; Object.defineProperty(o, '1',{get:()=>{throw 'Oops'}});Object.defineProperty(o, '2', {get:()=>stopped++});try { Array.prototype.includes.call(o, 7)} catch (e) {};checkEval(stopped, "0");
});

testCase(6, function () {
var a = []; var s = { sum: 0 };a.forEach(function(v, i, a) { this.sum += v }, s); checkEval(s.sum, "0");
});

testCase(7, function () {
var a = new Array(3); var s = { sum: 0 };a.forEach(function(v, i, a) { this.sum += v }, s); checkEval(s.sum, "0");
});

testCase(8, function () {
var a = [,,,]; var s = { sum: 0 };a.forEach(function(v, i, a) { this.sum += v }, s); checkEval(s.sum, "0");
});

testCase(9, function () {
var a = [1,2,3]; var s = { sum: 0 };a.forEach(function(v, i, a) { this.sum += v }, s); checkEval(s.sum, "6");
});

testCase(10, function () {
var a = [1,2,3];a.forEach(function(v, i, a) { a[i+3] = a.length }); checkEval(a, "1,2,3,3,4,5");
});

testCase(11, function () {
function f() { var c; [1].forEach(function(v) { c })}; checkEval(f(), "undefined");
});

testCase(12, function () {
var a = [1,2,3]; var s = { sum: 0 };[].forEach.call(a, function(v, i, a) { this.sum += v }, s);checkEval(s.sum, "6");
});

testCase(13, function () {
var a = [1,2,3]; var s = { sum: 0 };[].forEach.apply(a,[ function(v, i, a) { this.sum += v }, s ]);checkEval(s.sum, "6");
});

testCase(14, function () {
var a = []; var c = 0;a.forEach(function(v, i, a) { c++ }); checkEval(c, "0");
});

;__ce.end(undefined);
