/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [,NaN,0,-1];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "-1");
});

testCase(1, function () {
var a = [,NaN,0,-1,2];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "4");
});

testCase(2, function () {
var a = [1,2,3,-1,5];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "1");
});

testCase(3, function () {
var a = [,1,,-1,5];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "4");
});

testCase(4, function () {
var a = [,1,,-1,5,6];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "4");
});

testCase(5, function () {
checkEval([].findIndex(function(v) { return (v === undefined) }), "-1");
});

testCase(6, function () {
checkEval([,].findIndex(function(v) { return (v === undefined) }), "0");
});

testCase(7, function () {
checkEval([1,2,,3].findIndex(function(el){return el === undefined}), "2");
});

testCase(8, function () {
checkEval([,2,,3].findIndex(function(el){return el === undefined}), "0");
});

testCase(9, function () {
var a = [1,2,3,4,5,6];checkEval(a.findIndex(function(v, i, a) { a.shift(); return v == 3 }), "1");
});

testCase(10, function () {
var a = [1,2,3,4,5,6];checkEval(a.findIndex(function(v, i, a) { a.shift(); return v == 4 }), "-1");
});

testCase(11, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.findIndex.call(o, function(el, i, arr) {return el == 'b'}); checkEval(r, "1");
});

testCase(12, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = Array.prototype.findIndex.call(o, function(el, i, arr) { return el == 'd' }); checkEval(r, "3");
});

testCase(13, function () {
var callz = 0, res = [], arr = 'abc'.split('');void arr.findIndex((k) => { if (0 == callz++) { arr.splice(1,1); } res.push(k) });checkEval(res.join(','), "a,c,");
});

testCase(14, function () {
var a = [];checkEval(a.map(function(v, i, a) { return v + 1 }), "");
});

;__ce.end(undefined);
