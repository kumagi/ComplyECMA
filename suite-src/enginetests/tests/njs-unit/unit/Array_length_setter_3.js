/*---
description: njs unit::Array_length_setter_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.prototype.join.call(new Uint8Array([0,1,2])), "0,1,2");
});

testCase(1, function () {
var a = []; a[5] = 5; checkEval(a, ",,,,,5");
});

testCase(2, function () {
var a = []; checkEval(a.concat([],[1],[]), "1");
});

testCase(3, function () {
var a = []; a[Symbol.isConcatSpreadable] = undefined; checkEval([].concat(a).length, "0");
});

testCase(5, function () {
Array.prototype[1] = 1; var x = [0]; x.length = 2; checkEval(x.concat().hasOwnProperty('1') === true, "true");
});

testCase(7, function () {
var a = []; a[100000] = 1;var b = [].concat(a, [,, 5]);checkEval([b.length, Object.keys(b), b[100001], b.sort().length], "100004,100000,100003,,100004");
});

testCase(8, function () {
var re = /abc/; re[Symbol.isConcatSpreadable] = true;re[0] = 1, re[1] = 2, re[2] = 3, re.length = 3;checkEval([].concat(re), "1,2,3");
});

testCase(10, function () {
var s = { toString: function() { return 'S' } };var v = { toString: 8, valueOf: function() { return 'V' } };var o = [9]; o.join = function() { return 'O' };var a = [1,2,3,[4,5,6],s,v,o]; checkEval(a.join(''), "1234,5,6SVO");
});

testCase(11, function () {
var s = { toString: function() { return 'S' } };var v = { toString: 8, valueOf: function() { return 'V' } };var o = [9]; o.join = function() { return 'O' };var a = [1,2,3,[4,5,6],s,v,o]; checkEval(a, "1,2,3,4,5,6,S,V,O");
});

;__ce.end(undefined);
