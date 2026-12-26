/*---
description: njs unit::Logical_assignment_short_circuit_with_non_extensible_object
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {};Object.preventExtensions(o);o.prop &&= 1;checkEval(o.prop, "undefined");
});

testCase(3, function () {
var a = null; a ??= 5; checkEval(a, "5");
});

testCase(4, function () {
var a = undefined; a ??= 5; checkEval(a, "5");
});

testCase(5, function () {
var a = 0; a ??= 5; checkEval(a, "0");
});

testCase(6, function () {
var a = ''; a ??= 'x'; checkEval(a, "");
});

testCase(7, function () {
var a = false; a ??= true; checkEval(a, "false");
});

testCase(8, function () {
var a = 1; a ??= 5; checkEval(a, "1");
});

;__ce.end(undefined);
