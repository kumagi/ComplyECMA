/*---
description: njs unit::test_57
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.log10(1), "0");
});

testCase(1, function () {
checkEval(Math.log10(Infinity), "Infinity");
});

testCase(2, function () {
checkEval(Math.log10(1000), "3");
});

testCase(3, function () {
checkEval(Math.log1p(), "NaN");
});

testCase(4, function () {
checkEval(Math.log1p('abc'), "NaN");
});

testCase(5, function () {
checkEval(Math.log1p(-2), "NaN");
});

testCase(6, function () {
checkEval(Math.log1p('-1'), "-Infinity");
});

testCase(7, function () {
checkEval(Math.log1p(0), "0");
});

testCase(9, function () {
checkEval(Math.log1p(Infinity), "Infinity");
});

testCase(10, function () {
checkEval(Math.log1p(Math.E - 1), "1");
});

testCase(11, function () {
checkEval(Math.log2(), "NaN");
});

testCase(12, function () {
checkEval(Math.log2('abc'), "NaN");
});

testCase(13, function () {
checkEval(Math.log2(-1), "NaN");
});

testCase(14, function () {
checkEval(Math.log2(0), "-Infinity");
});

;__ce.end(undefined);
