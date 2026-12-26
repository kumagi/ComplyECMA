/*---
description: njs unit::global_this_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1; this.a = 42; checkEval(a, "42");
});

testCase(1, function () {
var a = 1; global.a = 42; checkEval(a, "42");
});

testCase(2, function () {
var a = 1; globalThis.a = 42; checkEval(a, "42");
});

testCase(3, function () {
global.a = 1; checkEval(globalThis.a, "1");
});

testCase(4, function () {
var a = {}; checkEval(globalThis.a === a, "true");
});

testCase(5, function () {
globalThis.a = 1; var a; checkEval(a, "1");
});

testCase(6, function () {
var count = 0; function f() {return ++count}; checkEval([f(), global.f()], "1,2");
});

testCase(7, function () {
Object.defineProperty(global, 'a', {value:1}); checkEval(a, "1");
});

testCase(8, function () {
Object.defineProperty(global, 'a', {get:()=>123}); checkEval(a, "123");
});

testCase(9, function () {
Object.defineProperties(global, {a:{value:1}, b:{value:2}}); checkEval([a,b], "1,2");
});

testCase(10, function () {
var global = this;function isImmutableConstant(v) {    var d = Object.getOwnPropertyDescriptor(global, v);    return !d.writable && !d.enumerable && !d.configurable;};checkEval(['undefined', 'NaN', 'Infinity'].every((v)=>isImmutableConstant(v)), "true");
});

testCase(14, function () {
checkEval(typeof this.undefined, "undefined");
});

;__ce.end(undefined);
