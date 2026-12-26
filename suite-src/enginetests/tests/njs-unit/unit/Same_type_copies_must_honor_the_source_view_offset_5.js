/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [,,,];checkEval(a.map(function(v, i, a) { return v + 1 }), ",,");
});

testCase(1, function () {
var a = [,,,1];checkEval(a.map(function(v, i, a) { return v + 1 }), ",,,2");
});

testCase(2, function () {
var a = [1,2,3];checkEval(a.map(function(v, i, a) { return v + 1 }), "2,3,4");
});

testCase(3, function () {
var a = [1,2,3,4,5,6];checkEval(a.map(function(v, i, a) { a.pop(); return v + 1 }), "2,3,4,,,");
});

testCase(4, function () {
var a = [1,2,3,4,5,6];checkEval(a.map(function(v, i, a) { a.shift(); return v + 1 }), "2,4,6,,,");
});

testCase(5, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': { valueOf() { return 3 }}};var r = Array.prototype.map.call(o, num => num + '1'); checkEval(r, "a1,b1,c1");
});

testCase(6, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});var r = Array.prototype.map.call(o, function(el, i, arr) { return el + '1' }); checkEval(r, "a1,b1,c1,d1");
});

testCase(7, function () {
checkEval(Array.prototype.map.call(new String('abc'),                          (val, idx, obj) => {return obj instanceof String}).every(x => x === true), "true");
});

testCase(8, function () {
checkEval(Array.prototype.map.call('abcdef', (val, idx, obj) => {return val === 100}), "false,false,false,false,false,false");
});

testCase(9, function () {
function callbackfn(val, idx, obj) {return idx === 1 && typeof val === 'undefined';}var obj = {2: 2, length: 10};var res = Array.prototype.map.call(obj, callbackfn); checkEval(typeof res[7], "undefined");
});

testCase(10, function () {
function callbackfn(val, idx, obj) {return idx === 1 && typeof val === 'undefined';}var obj = {2: 2, length: 9000};var res = Array.prototype.map.call(obj, callbackfn); checkEval(typeof res[8000], "undefined");
});

testCase(11, function () {
var a = [1,2,3]; Object.defineProperty(a, '1', {enumerable:false});checkEval(a.map(v=>v), "1,2,3");
});

testCase(12, function () {
checkEval(Array.prototype.map.call({0:9, length:2**16}, val=>val<10).length, "65536");
});

testCase(13, function () {
checkThrows("TypeError", function () {
[].reduce((p, v) => p + v)
});
});

testCase(14, function () {
checkEval([].reduce((p, v) => p + v, 10), "10");
});

;__ce.end(undefined);
