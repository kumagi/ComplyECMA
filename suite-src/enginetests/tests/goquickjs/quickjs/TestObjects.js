/*---
description: go-quickjs TestObjects
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const o = {a: 1}; checkEval(o.a, "1");
});

testCase(1, function () {
const o = {a: 1}; o.b = 2; checkEval(o.b, "2");
});

testCase(2, function () {
const o = {}; o['x'] = 5; checkEval(o.x, "5");
});

testCase(3, function () {
const o = {a: 1, b: 2}; checkEval(Object.keys(o).join(','), "a,b");
});

testCase(4, function () {
const o = {a: 1}; checkEval('a' in o, "true");
});

testCase(5, function () {
const o = {a: 1}; checkEval('b' in o, "false");
});

testCase(6, function () {
const o = {a: 1}; delete o.a; checkEval(String(o.a), "undefined");
});

testCase(7, function () {
const k = 'dyn'; const o = {[k]: 7}; checkEval(o.dyn, "7");
});

testCase(8, function () {
const o = {m() { return 3; }}; checkEval(o.m(), "3");
});

testCase(9, function () {
const o = {a: 1}; checkEval(o.hasOwnProperty('a'), "true");
});

testCase(10, function () {
const o = {n: 5, get2() { return this.n * 2; }}; checkEval(o.get2(), "10");
});

;__ce.end(undefined);
