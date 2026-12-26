/*---
description: njs unit::Functions_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var fn = Function.prototype.call; checkEval(fn.call(() => 1), "1");
});

testCase(1, function () {
var fn = Function.prototype.call; checkEval(fn.call(fn, () => 1), "1");
});

testCase(2, function () {
var fn = Function.prototype.call; checkEval(fn.call(fn, fn, () => 1), "1");
});

testCase(3, function () {
checkEval(eval.call.call(Number), "0");
});

testCase(4, function () {
checkEval(URIError.apply.apply(RegExp), "/(?:)/");
});

testCase(5, function () {
checkEval([0].some(function(){return Array.call.bind(isNaN)}()), "false");
});

testCase(6, function () {
checkEval((function (undefined, NaN, Infinity){ return undefined + NaN + Infinity})('x', 'y', 'z'), "xyz");
});

testCase(7, function () {
function f(undefined,NaN, Infinity){ return undefined + NaN + Infinity}; checkEval(f('x', 'y', 'z'), "xyz");
});

testCase(8, function () {
checkEval((function (Object, Array, Boolean){ return Object + Array + Boolean})('x', 'y', 'z'), "xyz");
});

testCase(9, function () {
var n = 11, res;function a() {return b}res = a()(2);function b(k) {var x = b; return 1 + k + n} checkEval(res, "14");
});

testCase(10, function () {
var y = 9, res;function a(n) {function b() {return c(n + 2)} return b()}res = a(1);function c(m) {var x = c; return m + 3 + y} checkEval(res, "15");
});

testCase(11, function () {
var res;closure();res = globalThis.funcall(1);function closure() {    var y = 9, res;    globalThis.funcall = a;    function a(n) { function b() {return c(2)} return b() }    function c(m) {var x = c; return m + 3 + y}} checkEval(res, "14");
});

testCase(12, function () {
function a() {    var x = 1;    function b() {var n = x; x = undefined; return n}    return b;}checkEval([a()(), a()()], "1,1");
});

testCase(13, function () {
checkEval(evalText("function a(obj, name) {!Object.prototype.hasOwnProperty.call(obj, name)}a(this, 'b');function b() {}"), "undefined");
});

testCase(14, function () {
function abc() {function x() {var a = x.arr; x.arr = 123; return a}return x;} checkEval([abc()(),abc()()], ",");
});

;__ce.end(undefined);
