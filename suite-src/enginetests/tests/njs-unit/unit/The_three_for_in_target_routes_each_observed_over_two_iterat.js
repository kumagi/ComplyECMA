/*---
description: njs unit::The_three_for_in_target_routes_each_observed_over_two_iterat
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = []; for (let k in {a:1, b:2}) {r.push(() => k)};checkEval(r[0]() + ',' + r[1](), "a,b");
});

testCase(1, function () {
var r = []; for (var k in {a:1, b:2}) {r.push(() => k)};checkEval(r[0]() + ',' + r[1](), "b,b");
});

testCase(2, function () {
var k, s = ''; for (k in {a:1, b:2}) {s += k}; checkEval(s + k, "abb");
});

testCase(3, function () {
var o = {}, s = ''; for (o.p in {a:1, b:2}) {s += o.p};checkEval(s + o.p, "abb");
});

testCase(4, function () {
var o = [], s = ''; for (o[0] in {a:1, b:2}) {s += o[0]};checkEval(s + o[0], "abb");
});

testCase(5, function () {
var k, s = ''; for ((k) in {a:1, b:2}) {s += k}; checkEval(s + k, "abb");
});

testCase(6, function () {
var s = 'x'; for (let k in {}) {s = 'y'}; checkEval(s, "x");
});

testCase(7, function () {
var s = '';var o = Object.defineProperty({}, 'x', {value:1});Object.defineProperty(o, 'y', {value:2, enumerable:true});for (var p in o) {s += p}; checkEval(s, "y");
});

testCase(8, function () {
var o = {a:1, b:2}; var arr = []; for (var a in o) {arr.push(a)}; checkEval(arr, "a,b");
});

testCase(9, function () {
var o = {a:1, b:2}; var arr = []; delete o.a; for (var a in o) {arr.push(a)}; checkEval(arr, "b");
});

testCase(10, function () {
var a = []; for (var k in new Uint8Array([1,2,3])) { a.push(k); }; checkEval(a, "0,1,2");
});

testCase(11, function () {
var dst = {}; for (dst.a in {x: 1}) {} checkEval(dst.a, "x");
});

testCase(12, function () {
var dst = {}; for ((dst.a) in {x: 1}) {} checkEval(dst.a, "x");
});

testCase(13, function () {
var i=0, a=[], r=[], d=[3,5];function ret_a() {r.push('ret_a'); return a};function ret_d() {r.push('ret_d'); return d};for (ret_a()[i++] in 0 || ret_d()) {d[2]=22; r.push(a)}; checkEval(r, "ret_d,ret_a,0,1,ret_a,0,1");
});

testCase(14, function () {
this.a = 0; for (a in {b:1}) {}; checkEval(a, "b");
});

;__ce.end(undefined);
