/*---
description: njs unit::test_50
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.cbrt(Infinity), "Infinity");
});

testCase(1, function () {
checkEval(Math.cbrt(-Infinity), "-Infinity");
});

testCase(2, function () {
checkEval((Math.cbrt('27') - 3) < 1e-15, "true");
});

testCase(3, function () {
checkEval(Math.cbrt(-1), "-1");
});

testCase(4, function () {
checkEval(Math.ceil(), "NaN");
});

testCase(5, function () {
checkEval(Math.ceil('abc'), "NaN");
});

testCase(6, function () {
checkEval(Math.ceil(0), "0");
});

testCase(8, function () {
checkEval(Math.ceil('Infinity'), "Infinity");
});

testCase(9, function () {
checkEval(Math.ceil(-Infinity), "-Infinity");
});

testCase(11, function () {
checkEval(Math.ceil(3.1), "4");
});

testCase(12, function () {
checkEval(Math.clz32(), "32");
});

testCase(13, function () {
checkEval(Math.clz32('abc'), "32");
});

testCase(14, function () {
checkEval(Math.clz32(NaN), "32");
});

;__ce.end(undefined);
