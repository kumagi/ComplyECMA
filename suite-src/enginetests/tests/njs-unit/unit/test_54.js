/*---
description: njs unit::test_54
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(Math.fround('Infinity'), "Infinity");
});

testCase(2, function () {
checkEval(Math.fround(-Infinity), "-Infinity");
});

testCase(3, function () {
checkEval(Math.fround('-1.5'), "-1.5");
});

testCase(4, function () {
checkEval(Math.fround(16777216), "16777216");
});

testCase(5, function () {
checkEval(Math.fround(-16777217), "-16777216");
});

testCase(6, function () {
checkEval(Math.hypot(), "0");
});

testCase(7, function () {
checkEval(Math.hypot(1, 2, 'abc'), "NaN");
});

testCase(8, function () {
checkEval(Math.hypot(1, NaN, 3), "NaN");
});

testCase(9, function () {
checkEval(Math.hypot(1, NaN, -Infinity), "Infinity");
});

testCase(10, function () {
checkEval(Math.hypot(-42), "42");
});

testCase(11, function () {
checkEval(Math.hypot(8, -15), "17");
});

testCase(12, function () {
checkEval(Math.hypot(3, -4, 12.0, '84', 132), "157");
});

testCase(13, function () {
checkEval(Math.imul(), "0");
});

testCase(14, function () {
checkEval(Math.imul(1), "0");
});

;__ce.end(undefined);
