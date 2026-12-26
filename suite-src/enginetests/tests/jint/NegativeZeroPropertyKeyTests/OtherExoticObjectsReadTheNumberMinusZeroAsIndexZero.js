/*---
description: jint NegativeZeroPropertyKeyTests::OtherExoticObjectsReadTheNumberMinusZeroAsIndexZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const s = new String('ab'); checkEval((-0 in s) + ',' + s[-0] + ',' + Object.hasOwn(s, -0) + ',' + (delete s[-0]), "true,a,true,false");
});

testCase(1, function () {
checkEval((function () { return (-0 in arguments) + ',' + arguments[-0] + ',' + Object.hasOwn(arguments, -0); })(3), "true,3,true");
});

testCase(2, function () {
const arr = [3]; checkEval((-0 in arr) + ',' + arr[-0] + ',' + Object.hasOwn(arr, -0), "true,3,true");
});

testCase(3, function () {
const arr = [3]; arr[-0] = 4; checkEval(arr.length + ',' + arr[0] + ',' + Object.keys(arr).join(), "1,4,0");
});

testCase(4, function () {
const o = { 0: 1 }; checkEval((-0 in o) + ',' + o[-0], "true,1");
});

testCase(5, function () {
const a = new Uint8Array([7]); checkEval(({ toString() { return '0'; } }) in a, "true");
});

testCase(6, function () {
let seen; const p = new Proxy({}, { has(t, k) { seen = typeof k + ':' + k; return true; } }); -0 in p; checkEval(seen, "string:0");
});

;__ce.end(undefined);
