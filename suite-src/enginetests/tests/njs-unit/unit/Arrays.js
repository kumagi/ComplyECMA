/*---
description: njs unit::Arrays
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(3 + [], "3");
});

testCase(1, function () {
checkEval(3 * [], "0");
});

testCase(2, function () {
checkEval(3 + [5], "35");
});

testCase(3, function () {
checkEval(3 * [5], "15");
});

testCase(4, function () {
checkEval(3 + [5,7], "35,7");
});

testCase(5, function () {
checkEval(3 * [5,7], "NaN");
});

testCase(6, function () {
var a = [ 1, 2, 3 ]; checkEval(a[0] + a[1] + a[2], "6");
});

testCase(7, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    o[(o = {z: 1}, 'w')] = 5;    return [JSON.stringify(p), JSON.stringify(o)].join('/');})(), "{\"x\":1,\"w\":5}/{\"z\":1}");
});

testCase(8, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    (0, o)[(o = {z: 1}, 'w')] = 5;    return [JSON.stringify(p), JSON.stringify(o)].join('/');})(), "{\"x\":1,\"w\":5}/{\"z\":1}");
});

testCase(9, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    const k = {get x() { o = {z: 1}; return 'w'; }};    o[k.x] = 5; return [p.w, o.z];})(), "5,1");
});

testCase(10, function () {
var a = [0, 1, 2, 3], i = 1;a[(i = 2, i)] = (i = 0, i); checkEval(a, "0,1,0,3");
});

testCase(11, function () {
var a = [0, 1, 2], i = 1;a[(i = 2)] = (i = 0, 5); checkEval(a, "0,1,5");
});

testCase(12, function () {
var a = [10, 20], i = 0;var o = {get p() { i = 1; return 5; }};a[i] = o.p; checkEval(a, "5,20");
});

testCase(13, function () {
checkEval((function() {    let o = {}; const p = o;    const r = {get x() { o = {}; return 5; }};    o.x = r.x; return [p.x, String(o.x)];})(), "5,undefined");
});

testCase(14, function () {
var a = {}, k = 'x';a[(0, k)] = (k = 'y', 5); checkEval([a.x, String(a.y)], "5,undefined");
});

;__ce.end(undefined);
