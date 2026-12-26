/*---
description: njs unit::global_this_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof this.Infinity, "number");
});

testCase(1, function () {
checkEval(this.Infinity + 1, "Infinity");
});

testCase(2, function () {
checkEval(typeof this.NaN, "number");
});

testCase(3, function () {
checkEval(this.NaN + 1, "NaN");
});

testCase(5, function () {
checkThrows("TypeError", function () {
if (1) {new this}
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
if (1) {this()}
});
});

testCase(9, function () {
checkThrows("ReferenceError", function () {
delete global.global; global
});
});

testCase(10, function () {
var o = Object(); checkEval(o, "[object Object]");
});

testCase(11, function () {
var o = new Object(); checkEval(o, "[object Object]");
});

testCase(12, function () {
var o = new Object(1); checkEval(o, "1");
});

testCase(13, function () {
var o = {}; checkEval(o === Object(o), "true");
});

testCase(14, function () {
var o = {}; checkEval(o === new Object(o), "true");
});

;__ce.end(undefined);
