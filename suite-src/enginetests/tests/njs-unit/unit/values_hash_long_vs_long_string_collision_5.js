/*---
description: njs unit::values_hash_long_vs_long_string_collision_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {}; checkEval((new Function('return this')).call(o) === o, "true");
});

testCase(1, function () {
checkThrows("ReferenceError", function () {
(new Function('function foo(){return 1}; return foo()'))();foo
});
});

testCase(3, function () {
checkThrows("SyntaxError", "new Function('}); let a; a; function o(){}; //')");
});

testCase(4, function () {
checkThrows("SyntaxError", "new Function('}); let a; a; function o(){}; ({')");
});

testCase(5, function () {
checkEval(RegExp(), "/(?:)/");
});

testCase(6, function () {
checkEval(RegExp(''), "/(?:)/");
});

testCase(7, function () {
checkEval(RegExp(123), "/123/");
});

testCase(8, function () {
checkEval(RegExp.name, "RegExp");
});

testCase(9, function () {
checkEval(RegExp.length, "2");
});

testCase(10, function () {
checkEval(RegExp.__proto__ === Function.prototype, "true");
});

testCase(11, function () {
checkEval(RegExp.prototype.constructor === RegExp, "true");
});

testCase(12, function () {
checkEval(RegExp.prototype.hasOwnProperty('constructor'), "true");
});

testCase(13, function () {
checkEval(RegExp.prototype.__proto__ === Object.prototype, "true");
});

testCase(14, function () {
checkEval(Object.prototype.toString.call(RegExp.prototype), "[object Object]");
});

;__ce.end(undefined);
