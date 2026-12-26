/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Array.prototype[0] = 0; var x = [,1]; x.reverse(); checkEval(x, "1,0");
});

testCase(1, function () {
checkThrows("TypeError", function () {
let r, arr = new Array(4);Object.defineProperty(arr, 0, { get: () => { throw 'Oops'; } });try { r = arr.toReversed(0, 0); } catch (e) { }r.toString()
});
});

testCase(2, function () {
var a = [1,2,3,4]; checkEval(a.indexOf(), "-1");
});

testCase(3, function () {
var a = [1,2,3,4]; checkEval(a.indexOf(5), "-1");
});

testCase(4, function () {
var a = [1,2,3,4]; checkEval(a.indexOf(4, 3), "3");
});

testCase(5, function () {
var a = [1,2,3,4]; checkEval(a.indexOf(4, 4), "-1");
});

testCase(6, function () {
var a = [1,2,3,4,3,4]; checkEval(a.indexOf(3, '2'), "2");
});

testCase(7, function () {
var a = [1,2,3,4,3,4]; checkEval(a.indexOf(4, -1), "5");
});

testCase(8, function () {
var a = [1,2,3,4,3,4]; checkEval(a.indexOf(3, -10), "2");
});

testCase(9, function () {
checkEval([].indexOf.bind(0)(0, 0), "-1");
});

testCase(10, function () {
var o = 'abcd';checkEval(Array.prototype.indexOf.call(o, 'c'), "2");
});

testCase(11, function () {
var o = {0: 'a', 1: 'b', 2: 'c'};Object.defineProperty(o, 'length', {get: () => 4});Object.defineProperty(o, '3', {get: () => 'd'});checkEval(Array.prototype.indexOf.call(o, 'd'), "3");
});

testCase(12, function () {
var i = 0; var o = {get length() {i++}};Array.prototype.indexOf.call(o); checkEval(i, "1");
});

testCase(13, function () {
var a = new Array(); a[100] =1; a[99999] = ''; a[10] = new Object(); a[5555] = 5.5; a[123456] = 'str'; a[5] = 1E+309; checkEval([1, '', 'str', 1E+309, 5.5, true, 5, 'str1', null, new Object()].map(v=>a.indexOf(v)), "100,99999,123456,5,5555,-1,-1,-1,-1,-1");
});

testCase(14, function () {
checkEval(Array.prototype.indexOf.call({199:true, 200:'200.59', length:200}, '200.59'), "-1");
});

;__ce.end(undefined);
