/*---
description: njs unit::Logical_assignment_bracket_property_targets
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: 0}; o['a'] ||= 5; checkEval(o.a, "5");
});

testCase(1, function () {
var o = {a: 1}; o['a'] &&= 5; checkEval(o.a, "5");
});

testCase(2, function () {
var a = 1; checkEval((a ||= 5), "1");
});

testCase(3, function () {
var a = 0; checkEval((a ||= 5), "5");
});

testCase(4, function () {
var a = 1; checkEval((a &&= 5), "5");
});

testCase(5, function () {
var a = 0; checkEval((a &&= 5), "0");
});

testCase(6, function () {
const a = 1; checkEval(a ||= 2, "1");
});

testCase(7, function () {
checkThrows("TypeError", function () {
const a = 0; a ||= 2
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
const a = 1; a &&= 2
});
});

testCase(9, function () {
const a = 0; checkEval(a &&= 2, "0");
});

;__ce.end(undefined);
