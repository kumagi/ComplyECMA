/*---
description: njs unit::let_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var arr = [];for (let k in {a: 1, b: 2, c: 3}) {    arr.push(() => k); continue;} checkEval(arr.map(f => f()), "a,b,c");
});

testCase(1, function () {
var arr = [];for (const k in {a: 1, b: 2, c: 3}) {    arr.push(() => k); if (k == 'b') continue;} checkEval(arr.map(f => f()), "a,b,c");
});

testCase(2, function () {
checkThrows("ReferenceError", function () {
for (let i = 0; i < 1; i++) {    let i = i + 2;}
});
});

testCase(3, function () {
let arr = [], res = [];for (let i = 0, f = function() { return i }; i < 5; i++) {    arr.push(f);}for (let i = 0; i < 5; i++) {    res.push(arr[i]());} checkEval(res, "0,0,0,0,0");
});

;__ce.end(undefined);
