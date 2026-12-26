/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var obj = {'10000000': 'x', '10000001': 'y', '10000002': 'z'}; var a = [];obj.length = 90000000;Array.prototype.unshift.call(obj, 'a', 'b', 'c');Array.prototype.forEach.call(obj, (v) => a.push(v)); checkEval(a, "a,b,c,x,y,z");
});

testCase(2, function () {
var a=[0], n = 64; while(--n) {a.push(n); a.shift()}; checkEval(a, "1");
});

testCase(3, function () {
checkEval(Array.prototype.shift.call({ length: 3 }), "undefined");
});

testCase(4, function () {
var o = { length: 3 }; Array.prototype.shift.call(o); checkEval(o.length, "2");
});

testCase(5, function () {
var a = [1,2,3];Object.defineProperty(a, '1', {enumerable:false});a.shift(); checkEval(a, "2,3");
});

testCase(6, function () {
var arr = [1,2];arr.shift();arr[2**20] = 3;checkEval(arr[2**20], "3");
});

testCase(7, function () {
var a = []; checkEval(a.splice(), "");
});

testCase(8, function () {
checkEval([].splice(0,5,0), "");
});

testCase(9, function () {
checkEval([1,2,3,4,5].splice(-2,3,0), "4,5");
});

testCase(10, function () {
checkEval([].__proto__.splice(0,1,0), "");
});

testCase(11, function () {
var a = [];checkEval(a.splice(9,0,1,2).join(':') + '|' + a, "|1,2");
});

testCase(12, function () {
var a = [0,1,2,3,4,5,6,7];checkEval(a.splice(3).join(':') + '|' + a, "3:4:5:6:7|0,1,2");
});

testCase(13, function () {
var a = [0,1,2,3,4,5,6,7];checkEval(a.splice(3, 2).join(':') + '|' + a, "3:4|0,1,2,5,6,7");
});

testCase(14, function () {
var a = [0,1,2,3,4,5,6,7];checkEval(a.splice(3, 2, 8, 9, 10, 11 ).join(':') + '|' + a, "3:4|0,1,2,8,9,10,11,5,6,7");
});

;__ce.end(undefined);
