/*---
description: njs unit::Object_create_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a:1, c:3};Object.defineProperty(o, 'b', {enumerable:true, value:2});checkEval(Object.values(o), "1,3,2");
});

testCase(1, function () {
var o = { a: 'A', get b() { this.c = 'C'; return 'B'; } };checkEval(Object.values(o).length, "2");
});

testCase(2, function () {
var o = {a:1, c:2}; Object.defineProperty(o, 'b', {});checkEval(Object.entries(o), "a,1,c,2");
});

testCase(3, function () {
var o = {a:1, c:2};Object.defineProperty(o, 'b', {enumerable:false, value:3});checkEval(Object.entries(o), "a,1,c,2");
});

testCase(4, function () {
var o = {a:1, c:3};Object.defineProperty(o, 'b', {enumerable:true, value:2});checkEval(Object.entries(o), "a,1,c,3,b,2");
});

testCase(5, function () {
var o = { a: 'A', get b() { this.c = 'C'; return 'B'; } };checkEval(Object.entries(o).length, "2");
});

testCase(8, function () {
var o = {}; Object.defineProperty(o, 'a', {writable:true});o.a = 1; checkEval(o.a, "1");
});

testCase(9, function () {
Object.defineProperty(Object.prototype, 'a', {writable:false});var o = {a: 1}; checkEval([o.a++, o.a], "1,2");
});

testCase(11, function () {
var o = {};Object.defineProperty(Object.prototype, 'a', {writable:true});o.a = 1; checkEval(o.a, "1");
});

testCase(12, function () {
var o = {a:1}; (o.a) = 2; checkEval(o.a, "2");
});

testCase(13, function () {
var o = {a:1}; (o.a)++; checkEval(o.a, "2");
});

testCase(14, function () {
var p = Object.create(Function);Object.defineProperty(p, 'length', {writable: true});p.length = 32; checkEval(p.length, "32");
});

;__ce.end(undefined);
