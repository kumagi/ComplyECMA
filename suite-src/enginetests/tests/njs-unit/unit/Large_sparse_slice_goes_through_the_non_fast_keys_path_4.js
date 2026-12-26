/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([ [2**53-2, [1]], [2**53-2, [1,2]], [2**53-1, [1]], [2**53, []], [Number.POSITIVE_INFINITY, []],].map(args=>{ try {return Array.prototype.push.apply({length:args[0]}, args[1])}             catch (e) {return e.name} }), "9007199254740991,TypeError,TypeError,9007199254740991,9007199254740991");
});

testCase(1, function () {
checkEval(Array.prototype.shift(), "undefined");
});

testCase(2, function () {
var a = [1,2,3]; checkEval(a.shift() +' '+ a[0] +' '+ a.length, "1 2 2");
});

testCase(3, function () {
Array.prototype[0] = 1; var x = [,2]; x.length = 2; checkEval(x.shift(), "1");
});

testCase(4, function () {
var x = {'0': 'x', '1': 'y', '2': 'z', 'length': 3};checkEval(Array.prototype.shift.call(x) +' '+ x[0] +' '+ x.length, "x y 2");
});

testCase(6, function () {
var a = [1,2], len = a.unshift(3);checkEval(len +' '+ a +' '+ a.shift(), "3 3,1,2 3");
});

testCase(7, function () {
var a = [1,2], len = a.unshift(3,4,5);checkEval(len +' '+ a +' '+ a.shift(), "5 3,4,5,1,2 3");
});

testCase(8, function () {
var x = {'0': 'x', '1': 'y', '2': 'z', 'length': 3}; var a = [];Array.prototype.unshift.call(x, 'a', 'b', 'c');Array.prototype.forEach.call(x, (v) => a.push(v)); checkEval(a + ', ' + x.length, "a,b,c,x,y,z, 6");
});

testCase(9, function () {
var x = {}; x.length = 1; var a = [];Array.prototype.unshift.call(x, 'a', 'b', 1025, 'c', 'oh my');Array.prototype.forEach.call(x, (v) => a.push(v)); checkEval(a + ', ' + x.length, "a,b,1025,c,oh my, 6");
});

testCase(10, function () {
var x = {5: 1, 6: 2, length: 7}; var a = [];Array.prototype.unshift.call(x, '0');Array.prototype.forEach.call(x, (v) => a.push(v)); checkEval(a + ', ' + x.length, "0,1,2, 8");
});

testCase(11, function () {
var x = {5: 2, 10: 3, 11: 4, 12: 5, 20: 6, length: 21}; var a = [];Array.prototype.unshift.call(x, '0', '1');Array.prototype.forEach.call(x, (v, k) => a.push(k + ':' + v)); checkEval(a + ', ' + x.length, "0:0,1:1,7:2,12:3,13:4,14:5,22:6, 23");
});

testCase(14, function () {
var x = {0: 0}; Array.prototype.unshift.call(x); checkEval(x.length, "0");
});

;__ce.end(undefined);
