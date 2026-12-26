/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [,NaN,0,-1,2];checkEval(a.find(function(v, i, a) { return v > 1 }), "2");
});

testCase(1, function () {
var a = [1,2,3,-1,5];checkEval(a.find(function(v, i, a) { return v > 1 }), "2");
});

testCase(2, function () {
var a = [,1,,-1,5];checkEval(a.find(function(v, i, a) { return v > 1 }), "5");
});

testCase(3, function () {
var a = [,1,,-1,5,6];checkEval(a.find(function(v, i, a) { return v > 1 }), "5");
});

testCase(4, function () {
checkEval([].find(function(v) { return (v === undefined) }), "undefined");
});

testCase(5, function () {
var a = [,3];checkEval(a.find(function(v) { return (v === 3 || v === undefined) }), "undefined");
});

testCase(6, function () {
var a = [1,,3];checkEval(a.find(function(v) { return (v === 3 || v === undefined) }), "undefined");
});

testCase(7, function () {
var a = [1,2,3,4,5,6];checkEval(a.find(function(v, i, a) { a.shift(); return v == 3 }), "3");
});

testCase(8, function () {
var a = [1,2,3,4,5,6];checkEval(a.find(function(v, i, a) { a.shift(); return v == 4 }), "undefined");
});

testCase(9, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.find.call(o, function(el, i, arr) {return el == 'b'}); checkEval(r, "b");
});

testCase(10, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.find.call(o, function(el, i, arr) {delete o['1']; return el == 'c'}); checkEval(r, "c");
});

testCase(11, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = Array.prototype.find.call(o, function(el, i, arr) { return el == 'd' }); checkEval(r, "d");
});

testCase(13, function () {
var callz = 0, res = [], arr = 'abc'.split('');void arr.find((k) => { if (0 == callz++) { arr.splice(1,1); } res.push(k) });checkEval(res.join(','), "a,c,");
});

testCase(14, function () {
var a = [];checkEval(a.findIndex(function(v, i, a) { return v > 1 }), "-1");
});

;__ce.end(undefined);
