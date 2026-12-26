/*---
description: njs unit::Empty_array_elements_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = { toString: function() { return '1.5' } };var a = [1,2]; a[1.5] = 5; checkEval('' + (n in a) + (delete a[n]), "truetrue");
});

testCase(1, function () {
var o = {},  v = o;v[{toString: () => { v = 'V'; return 'a';}}] = 1;checkEval([v, o.a], "V,1");
});

testCase(2, function () {
checkThrows("TypeError", function () {
var o = null; o[{toString:()=>{throw 'OOps'}}]
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
var o = null; o[{toString:()=>{throw 'OOps'}}]()
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
var o = null; o[{toString:()=>{throw 'OOps'}}] = 1
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
var o = null; o[{toString:()=>{throw 'OOps'}}] += 1
});
});

;__ce.end(undefined);
