/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_14
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([3,2,1].every(function(v) { return v > 0 }), "true");
});

testCase(1, function () {
var o = {0: 'c', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.every.call(o, function(el, i, arr) {return el == 'c'}); checkEval(r, "false");
});

testCase(2, function () {
var o = {0: 'c', 1: 'c', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.every.call(o, function(el, i, arr) {return el == 'c'}); checkEval(r, "true");
});

testCase(3, function () {
var obj = new Date(); obj.length = 1; obj[0] = 1;checkEval(Array.prototype.every.call(obj, (val,idx,obj)=>!(obj instanceof Date)), "false");
});

testCase(4, function () {
checkEval(Array.prototype.every.call({0:11,1:9,length:2**32+1}, val=>val>10), "false");
});

testCase(5, function () {
var vis = false; var a = []; Object.defineProperty(a, '0', {get:()=>{vis = true; return 11;}, configurable:true});Object.defineProperty(a, '1', {get:()=>{if (vis) {return 9;} else {return 11}}, configurable:true});checkEval(a.every(val=>val > 10), "false");
});

testCase(6, function () {
var o = {0: 'x', 1: 'y', 2: 'z'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'a'});var r = Array.prototype.some.call(o, function(v, i, a) { return v === 'a' }); checkEval(r, "true");
});

testCase(7, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'b'});var r = Array.prototype.some.call(o, function(v, i, a) { return v === 'y' }); checkEval(r, "false");
});

testCase(8, function () {
checkEval([].fill(1), "");
});

testCase(9, function () {
checkEval([1,2,3].fill(5), "5,5,5");
});

testCase(10, function () {
checkEval([1,2,3].fill(5, 0), "5,5,5");
});

testCase(11, function () {
checkEval([1,2,3].fill(5, 1), "1,5,5");
});

testCase(12, function () {
checkEval([1,2,3].fill(5, 4), "1,2,3");
});

testCase(13, function () {
checkEval([1,2,3].fill(5, -2), "1,5,5");
});

testCase(14, function () {
checkEval([1,2,3].fill(5, -3), "5,5,5");
});

;__ce.end(undefined);
