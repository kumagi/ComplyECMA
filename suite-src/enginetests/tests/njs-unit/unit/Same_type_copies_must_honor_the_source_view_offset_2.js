/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
var u8 = new Uint8Array([1,2,3]); var dv = new DataView(u8.buffer); dv.getUint16(2)
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
var o = Object({length: 3});Object.defineProperty(o, '0', {set: function(v){this[0] = 2 * v}});Array.prototype.fill.call(o, 2)
});
});

testCase(2, function () {
var i = 0; var o = {get length() {i++}};Array.prototype.fill.call(o); checkEval(i, "1");
});

testCase(3, function () {
var a = [];checkEval(a.filter(function(v, i, a) { return v > 1 }), "");
});

testCase(4, function () {
var a = [1,2,3,-1,5];checkEval(a.filter(function(v, i, a) { return v > 1 }), "2,3,5");
});

testCase(5, function () {
var a = [1,2,3,4,5,6,7,8];checkEval(a.filter(function(v, i, a) { a.pop(); return v > 1 }), "2,3,4");
});

testCase(6, function () {
var a = [1,2,3,4,5,6,7,8];checkEval(a.filter(function(v, i, a) { a.shift(); return v > 1 }), "3,5,7");
});

testCase(7, function () {
var a = [1,2,3,4,5,6,7];checkEval(a.filter(function(v, i, a) { a.pop(); return v > 1 }), "2,3,4");
});

testCase(8, function () {
var a = [1,2,3,4,5,6,7];checkEval(a.filter(function(v, i, a) { a.shift(); return v > 1 }), "3,5,7");
});

testCase(9, function () {
var a = [1,2,3,4,5,6,7];checkEval(a.filter(function(v, i, a) { a[i] = v + 1; return true }), "1,2,3,4,5,6,7");
});

testCase(10, function () {
var a = [1,2,3,4,5,6,7];checkEval(a.filter(function(v, i, a) { a[i+1] = v+10; return true }), "1,11,21,31,41,51,61");
});

testCase(11, function () {
var o = {0: 'c', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.filter.call(o, function(el, i, arr) {return el == 'c'}); checkEval(r, "c,c");
});

testCase(12, function () {
var o = {0: 'c', 1: 'a', 2: 'b'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'c'});var r = Array.prototype.filter.call(o, function(el, i, arr) { return el == 'c' }); checkEval(r, "c,c");
});

testCase(13, function () {
var a = [];checkEval(a.find(function(v, i, a) { return v > 1 }), "undefined");
});

testCase(14, function () {
var a = [,NaN,0,-1];checkEval(a.find(function(v, i, a) { return v > 1 }), "undefined");
});

;__ce.end(undefined);
