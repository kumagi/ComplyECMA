/*---
description: njs unit::global_this_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(({}).__proto__ = 1, "1");
});

testCase(1, function () {
checkEval(({}).__proto__ = null, "null");
});

testCase(2, function () {
checkEval(({__proto__:null}).__proto__, "undefined");
});

testCase(3, function () {
checkEval(({__proto__:null, a:1}).a, "1");
});

testCase(4, function () {
checkEval(Object.getPrototypeOf({__proto__:null}), "null");
});

testCase(5, function () {
checkEval(Object.getPrototypeOf({__proto__:1}) === Object.prototype, "true");
});

testCase(6, function () {
checkEval(Object.getPrototypeOf({__proto__:Array.prototype}) === Array.prototype, "true");
});

testCase(7, function () {
checkEval(({__proto__: []}) instanceof Array, "true");
});

testCase(8, function () {
checkEval(({__proto__: Array.prototype}) instanceof Array, "true");
});

testCase(9, function () {
var o = {};o.__proto__ = Array.prototype;checkEval(Object.getPrototypeOf(o) === Array.prototype, "true");
});

testCase(11, function () {
var o = {__proto__: Array.prototype, length:3}; checkEval(o.fill('a')[2], "a");
});

testCase(12, function () {
checkThrows("SyntaxError", "({__proto__:null, __proto__: null})");
});

testCase(13, function () {
checkThrows("SyntaxError", "({__proto__:null, '__proto__': null})");
});

testCase(14, function () {
checkThrows("SyntaxError", "({__proto__:null, '\\x5f_proto__': null})");
});

;__ce.end(undefined);
