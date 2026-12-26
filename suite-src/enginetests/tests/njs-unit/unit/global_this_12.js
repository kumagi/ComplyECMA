/*---
description: njs unit::global_this_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var original = {toString() { return '7'; }}, o = original;Object.defineProperty(original, 'valueOf', {get() {  o = 0; return () => ({}); }}); checkEval(+o, "7");
});

testCase(1, function () {
var b = Boolean(1); checkEval(b.__proto__ === Boolean.prototype, "true");
});

testCase(2, function () {
var b = new Boolean(1); checkEval(b.__proto__ === Boolean.prototype, "true");
});

testCase(3, function () {
checkEval(Boolean(1).toString() === 'true', "true");
});

testCase(4, function () {
checkEval(Boolean(0).toString() === 'false', "true");
});

testCase(5, function () {
checkEval(Number(), "0");
});

testCase(6, function () {
checkEval(new Number(), "0");
});

testCase(7, function () {
checkEval(new Number, "0");
});

testCase(8, function () {
checkEval(new Number(undefined), "NaN");
});

testCase(9, function () {
checkEval(new Number(null), "0");
});

testCase(10, function () {
checkEval(new Number(true), "1");
});

testCase(11, function () {
checkEval(new Number(false), "0");
});

testCase(12, function () {
checkEval(Number(undefined), "NaN");
});

testCase(13, function () {
checkEval(Number(null), "0");
});

testCase(14, function () {
checkEval(Number(true), "1");
});

;__ce.end(undefined);
