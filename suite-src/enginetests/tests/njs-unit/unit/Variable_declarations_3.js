/*---
description: njs unit::Variable_declarations_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function fn() {    var x = function() { this.foo = 42; };    var result = new x(x = 1);    return [x, result.foo];}checkEval(fn(), "1,42");
});

testCase(2, function () {
var o = {    get f() { this.hit = (this.hit || 0) + 1; return 1; }};var ran = false, r;try { o.f((ran = true, 1)) } catch (e) {    r = ran + ':' + o.hit}checkEval(r, "true:1");
});

testCase(3, function () {
var o = {    get f() { return function(v) { return this.x + v } },    x: 7};checkEval(o.f(5), "12");
});

testCase(4, function () {
var x = 0;function f1() {    function f2() {        return x;    };    return f2();    var x = 1;}checkEval(f1() === undefined, "true");
});

testCase(5, function () {
var fn = function fn() {return fn.test}; fn.test = 'test'; checkEval(fn(), "test");
});

testCase(6, function () {
var body;var n = 'outside';var before = function() {return n};var func = function n() {    var n;    body = function() {return n};};func();checkEval([before(), body()], "outside,");
});

testCase(7, function () {
var func = function x(x) {return x}; checkEval(func(), "undefined");
});

testCase(9, function () {
var func = function f() {let f = null; return f;}; checkEval(func(), "null");
});

testCase(10, function () {
var a; checkEval(Object.getOwnPropertyDescriptor(this, 'a').value, "undefined");
});

testCase(11, function () {
checkThrows("ReferenceError", function () {
f() = 1
});
});

testCase(12, function () {
checkThrows("ReferenceError", function () {
f.a() = 1
});
});

testCase(13, function () {
checkThrows("ReferenceError", function () {
++f()
});
});

testCase(14, function () {
checkThrows("ReferenceError", function () {
f()++
});
});

;__ce.end(undefined);
