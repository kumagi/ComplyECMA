/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[10] = 'a'; a[40000] = 'b'; a.length = 50000;var s = a.slice(5, 45000);checkEval([s.length, s[5], s[39995], (10 in s), (40000 in s)].join(','), "44995,a,b,false,false");
});

testCase(1, function () {
checkEval(Array.prototype.slice.call({length:-1}), "");
});

testCase(2, function () {
Array.prototype[1] = 1; var x = [0]; x.length = 2;var a = x.slice(); checkEval(a.hasOwnProperty('1'), "true");
});

testCase(3, function () {
checkEval(Array.prototype.slice.call('αβZγ'), "α,β,Z,γ");
});

testCase(4, function () {
checkEval(Array.prototype.slice.call('αβZγ', 1), "β,Z,γ");
});

testCase(5, function () {
checkEval(Array.prototype.slice.call('αβZγ', 2), "Z,γ");
});

testCase(6, function () {
checkEval(Array.prototype.slice.call('αβZγ', 3), "γ");
});

testCase(7, function () {
checkEval(Array.prototype.slice.call('αβZγ', 4), "");
});

testCase(8, function () {
checkEval(Array.prototype.slice.call('αβZγ', 0, 1), "α");
});

testCase(9, function () {
checkEval(Array.prototype.slice.call('αβZγ', 1, 2), "β");
});

testCase(10, function () {
checkEval(Array.prototype.slice.call('αβZγ').length, "4");
});

testCase(11, function () {
checkEval(Array.prototype.slice.call('αβZγ')[1].length, "1");
});

testCase(12, function () {
checkEval(Array.prototype.slice.call(new String('αβZγ')), "α,β,Z,γ");
});

testCase(13, function () {
1..__proto__.length = '2';checkEval(Array.prototype.slice.call(1, 0, 2), ",");
});

testCase(14, function () {
var a = [1, /**/, 3, 4];Object.defineProperty(a.__proto__, 1, {    get: () => {        a.length = 10**6;        return 2;    }});checkEval(a.slice(1), "2,3,4");
});

;__ce.end(undefined);
