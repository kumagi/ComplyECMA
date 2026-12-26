/*---
description: njs unit::Logical_assignment_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: 1}; o.a ||= 5; checkEval(o.a, "1");
});

testCase(1, function () {
var o = {a: 1}; o.a &&= 5; checkEval(o.a, "5");
});

testCase(2, function () {
var o = {a: 0}; o.a &&= 5; checkEval(o.a, "0");
});

;__ce.end(undefined);
