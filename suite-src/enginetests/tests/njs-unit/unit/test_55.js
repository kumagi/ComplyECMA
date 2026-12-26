/*---
description: njs unit::test_55
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.imul('a', 1), "0");
});

testCase(1, function () {
checkEval(Math.imul(1, NaN), "0");
});

testCase(2, function () {
checkEval(Math.imul(2, '3'), "6");
});

testCase(3, function () {
checkEval(Math.imul('3.9', -2.1), "-6");
});

testCase(4, function () {
checkEval(Math.imul(2, 2147483647), "-2");
});

testCase(5, function () {
checkEval(Math.imul(Number.MAX_SAFE_INTEGER, 2), "-2");
});

testCase(6, function () {
checkEval(Math.imul(1, Number.MAX_SAFE_INTEGER + 1), "0");
});

testCase(7, function () {
checkEval(Math.imul(2, Number.MIN_SAFE_INTEGER), "2");
});

testCase(8, function () {
checkEval(Math.imul(Number.MIN_SAFE_INTEGER - 1, 1), "0");
});

testCase(9, function () {
checkEval(Math.imul(2, 4294967297), "2");
});

testCase(10, function () {
checkEval(Math.imul(-4294967297, 4294967297), "-1");
});

testCase(11, function () {
checkEval(Math.imul(4294967297, -4294967298), "-2");
});

testCase(12, function () {
checkEval(Math.imul(-4294967290, 4294967290), "-36");
});

testCase(13, function () {
checkEval(Math.imul(-Infinity, 1), "0");
});

testCase(14, function () {
checkEval(Math.imul(1, Infinity), "0");
});

;__ce.end(undefined);
