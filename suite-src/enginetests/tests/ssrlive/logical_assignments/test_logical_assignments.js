/*---
description: ssrlive/javascript logical_assignments::test_logical_assignments
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let a = 5; a &&= 10; checkEval(a, "10");
});

testCase(1, function () {
let b = 0; b &&= 10; checkEval(b, "0");
});

testCase(2, function () {
let c = 5; c ||= 10; checkEval(c, "5");
});

testCase(3, function () {
let d = 0; d ||= 10; checkEval(d, "10");
});

testCase(4, function () {
let e = 5; e ??= 10; checkEval(e, "5");
});

testCase(5, function () {
let f; f ??= 10; checkEval(f, "10");
});

;__ce.end(undefined);
