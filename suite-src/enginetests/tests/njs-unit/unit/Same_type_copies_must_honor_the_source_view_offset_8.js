/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [23,1,8,5]; Object.defineProperty(a, '0', {enumerable:false});checkEval(a.sort((x,y)=>x-y), "1,5,8,23");
});

testCase(1, function () {
var a = {0:23,1:1,2:8,3:5,length:4};Array.prototype.sort.call(a, (x,y)=>x-y);checkEval(Array.prototype.join.call(a), "1,5,8,23");
});

testCase(2, function () {
var a = [23,1,,undefined,8,,5]; Object.defineProperty(a, '0', {enumerable:false});checkEval(a.sort((x,y)=>x-y), "1,5,8,23,,,");
});

testCase(3, function () {
var o = { toString: function() { return 5 } };var a = [6,o,4,3,2,1]; checkEval(a.sort(undefined), "1,2,3,4,5,6");
});

testCase(4, function () {
var a = [undefined,1]; checkEval(a.sort(), "1,");
});

testCase(5, function () {
var a = [,1]; checkEval(a.sort(), "1,");
});

testCase(6, function () {
var a = [,1,undefined]; checkEval(a.sort(), "1,,");
});

testCase(7, function () {
var a = [1,2,3,4,5,6]; checkEval(a.sort(), "1,2,3,4,5,6");
});

testCase(8, function () {
var a = {0:3,1:2,2:1}; checkEval(Array.prototype.sort.call(a) === a, "true");
});

testCase(9, function () {
var a = {0:3,1:2,2:1,length:0}; checkEval(Array.prototype.sort.call(a) === a, "true");
});

testCase(10, function () {
var a = [1,2,3,4,5,6];checkEval(a.sort(function(x, y) { return x - y }), "1,2,3,4,5,6");
});

testCase(11, function () {
var a = Array(128).fill().map((v,i,a)=>a.length-i);a.sort((a,b)=>a-b);checkEval(a.every((v,i,a)=> (i < 1 || v >= a[i-1])), "true");
});

testCase(12, function () {
var a = [2,2,2,1,1,1];checkEval(a.sort(function(x, y) { return x - y }), "1,1,1,2,2,2");
});

testCase(13, function () {
var a = [,,,2,2,2,1,1,1];checkEval(a.sort(function(x, y) { return x - y }), "1,1,1,2,2,2,,,");
});

testCase(14, function () {
var a = [,,,,];checkEval(a.sort(function(x, y) { return x - y }), ",,,");
});

;__ce.end(undefined);
