/*---
description: njs unit::Arrays_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = {}, k = Symbol('x'), p = k;a[(0, k)] = (k = Symbol('y'), 5); checkEval([a[p], String(a[k])], "5,undefined");
});

testCase(1, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    o[(o = {z: 1}, 'x')] += 5; return [p.x, o.z];})(), "6,1");
});

testCase(2, function () {
checkEval((function() {    let o = {x: 0}; const p = o;    o[(o = {z: 1}, 'x')] ||= 5; return [p.x, o.z];})(), "5,1");
});

testCase(3, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    o[(o = {z: 1}, 'x')]++; return [p.x, o.z];})(), "2,1");
});

testCase(4, function () {
checkEval((function() {    let o; const p = {        get x() { o = {z: 1}; return 1; },        set x(v) { this.y = v; }    };    o = p; o.x += 2; return [p.y, o.z];})(), "3,1");
});

testCase(5, function () {
checkEval((function() {    let o; const p = {        get x() { o = {z: 1}; return 0; },        set x(v) { this.y = v; }    };    o = p; o.x ||= 5; return [p.y, o.z];})(), "5,1");
});

testCase(6, function () {
checkEval((function() {    let o; const p = {        get x() { o = {z: 1}; return 1; },        set x(v) { this.y = v; }    };    o = p; let v = o.x++; return [v, p.y, o.z];})(), "1,2,1");
});

testCase(7, function () {
checkEval((function() {    let o; const p = {        x: {valueOf() { o = {z: 1}; return 1; }}    };    o = p; o.x++; return [p.x, String(o.x)];})(), "2,undefined");
});

testCase(8, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    const k = {toString() { o = {z: 1}; return 'x'; }};    o[k] += 2; return [p.x, o.z];})(), "3,1");
});

testCase(9, function () {
var a = {}, log = [];var k = {toString() { log.push('key'); return 'x'; }};a[k] = (log.push('rhs'), 5); checkEval([log.join(), a.x], "rhs,key,5");
});

testCase(10, function () {
const a = {}, k = 'x'; a[k] = 5; checkEval(a.x, "5");
});

testCase(11, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    function f() { o = {z: 1}; return 'w'; }    o[f()] = 5; return [p.w, String(o.w)];})(), "5,undefined");
});

testCase(12, function () {
checkEval((function() {    let o = {}; const p = o;    o.x = (() => { o = {}; return 5; })();    return [p.x, String(o.x)];})(), "5,undefined");
});

testCase(13, function () {
checkEval((function() {    let o = {x: 1}; const p = o;    const s = {set v(x) { o = {z: 1}; }};    o[(s.v = 1, 'w')] = 5; return [p.w, String(o.w)];})(), "5,undefined");
});

testCase(14, function () {
checkEval((function() {    let o = {x: 1}; const p = o; let n = 0;    o[(n += {valueOf() { o = {z: 1}; return 1; }}, 'w')] = 5;    return [p.w, String(o.w)];})(), "5,undefined");
});

;__ce.end(undefined);
