/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array();a.__proto__ = [1,2,3];checkEval(a.splice(0), ",,");
});

testCase(1, function () {
checkEval('/A/B/C/D/'.split('/').toSpliced(1,1).join('/'), "/B/C/D/");
});

testCase(2, function () {
checkThrows("TypeError", function () {
let r, arr = new Array(4);Object.defineProperty(arr, 0, { get: () => { throw 'Oops'; } });try { r = arr.toSpliced(0, 0); } catch (e) { }r.toString()
});
});

testCase(3, function () {
var a = []; checkEval(a.reverse(), "");
});

testCase(4, function () {
var a = [1]; checkEval(a.reverse(), "1");
});

testCase(5, function () {
var a = [1,2]; checkEval(a.reverse(), "2,1");
});

testCase(6, function () {
var a = [1,2,3]; checkEval(a.reverse(), "3,2,1");
});

testCase(7, function () {
var a = [1,2,3,4]; checkEval(a.reverse(), "4,3,2,1");
});

testCase(8, function () {
checkEval([1,2,3,,,].reverse(), ",,3,2,1");
});

testCase(9, function () {
checkEval([,2,3,,,].reverse(), ",,3,2,");
});

testCase(10, function () {
checkEval([,,,3,2,1].reverse(), "1,2,3,,,");
});

testCase(11, function () {
var a = [,,2,1];Object.defineProperty(a.__proto__, 0, {    get: () => {        a.length = 10**6;        return 4;    },    set: (setval) => { Object.defineProperty(a, 0, { value: setval }); },});a.reverse();checkEval(a.slice(0, 4), "1,2,,4");
});

testCase(12, function () {
var o = {1:true, 2:'', length:-2}; checkEval(Array.prototype.reverse.call(o) === o, "true");
});

testCase(13, function () {
checkEval([ ['a','b','c'], ['a','b','c','d'], [,'b','c','d'], ['a','b','c',], [,'b','c',],].map(v=>Object.defineProperty(v, 1, {value:v[1], enumerable:false})).map(v=>v.reverse().join('')), "cba,dcba,dcb,cba,cb");
});

testCase(14, function () {
Array.prototype[1] = 1; var x = [0]; x.length = 2; x.reverse(); checkEval(x, "1,0");
});

;__ce.end(undefined);
