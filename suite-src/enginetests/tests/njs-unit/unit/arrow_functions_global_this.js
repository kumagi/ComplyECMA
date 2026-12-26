/*---
description: njs unit::arrow_functions_global_this
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((() => this)(), "[object global]");
});

testCase(1, function () {
checkEval((() => this).call('abc'), "[object global]");
});

testCase(2, function () {
checkEval((() => this).apply('abc'), "[object global]");
});

testCase(3, function () {
checkEval((() => this).bind('abc')(), "[object global]");
});

testCase(5, function () {
checkEval((function() { return (() => this); }).call('abc')(), "abc");
});

testCase(6, function () {
checkEval((function() { return (() => this); }).bind('abc')()(), "abc");
});

testCase(7, function () {
checkEval((function() { return (() => this); }).call('abc').call('bca'), "abc");
});

testCase(8, function () {
checkEval((function() { return (() => this); }).call('abc').bind('bca')(), "abc");
});

testCase(9, function () {
checkEval((function() { return function() { return () => this; }; }).call('bca').call('abc')(), "abc");
});

testCase(10, function () {
var f = () => 1; checkEval(f.prototype, "undefined");
});

testCase(11, function () {
var f = (a,b) => 0; checkEval(f.length, "2");
});

;__ce.end(undefined);
