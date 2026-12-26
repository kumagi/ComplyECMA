/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [,,,,]; var c = 0;a.forEach(function(v, i, a) { c++ }); checkEval(c, "0");
});

testCase(1, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = ''; Array.prototype.forEach.call(o, function(v, i, a) { r += v }); checkEval(r, "abcd");
});

testCase(2, function () {
var s = 't'; var t = '';Array.prototype.forEach.call(s, function (a, b, c) {t = typeof c;}); checkEval([t, typeof s], "object,string");
});

testCase(3, function () {
checkEval([].some(function(v) { return v > 1 }), "false");
});

testCase(4, function () {
checkEval([11].some(function(v) { return 5 }), "true");
});

testCase(5, function () {
checkEval([1,2,3].some(function(v) { return v > 1 }), "true");
});

testCase(6, function () {
checkEval([1,2,3].some(function(v) { return v > 2 }), "true");
});

testCase(7, function () {
checkEval([1,2,3].some(function(v) { return v > 3 }), "false");
});

testCase(8, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf: function() { return 3 }}};var r = Array.prototype.some.call(o, function(el, i, arr) {return el == 'c'}); checkEval(r, "true");
});

testCase(9, function () {
var o = {0: 'a', 1: 'b', 2: 'd', 'length': { valueOf: function() { return 3 }}};var r = Array.prototype.some.call(o, function(el, i, arr) {return el == 'c'}); checkEval(r, "false");
});

testCase(10, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = Array.prototype.some.call(o, function(v, i, a) { return v === 'd' }); checkEval(r, "true");
});

testCase(11, function () {
checkEval([].every(function(v) { return v > 1 }), "true");
});

testCase(12, function () {
var accessed = false;checkEval([1].every((v) => {accessed = true; return 0; }) === false && accessed === true, "true");
});

testCase(13, function () {
checkEval([3,2,1].every(function(v) { return v > 3 }), "false");
});

testCase(14, function () {
checkEval([3,2,1].every(function(v) { return v > 2 }), "false");
});

;__ce.end(undefined);
