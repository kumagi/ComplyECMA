/*---
description: go-quickjs TestHypotPrefersInfinityOverNaN
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Math.hypot(NaN, Infinity)), "Infinity");
});

testCase(1, function () {
checkEval(String(Math.hypot(Infinity, NaN)), "Infinity");
});

testCase(2, function () {
checkEval(String(Math.hypot(-Infinity, NaN)), "Infinity");
});

testCase(3, function () {
checkEval(String(Math.hypot(NaN, 1)), "NaN");
});

testCase(4, function () {
checkEval(String(Math.hypot()), "0");
});

testCase(5, function () {
checkEval(String(Math.hypot(3, 4)), "5");
});

testCase(6, function () {
checkEval(String(1 / Math.hypot(-0, -0)), "Infinity");
});

testCase(7, function () {
checkEval(String(Math.hypot(1e300, 1e300) === Math.SQRT2 * 1e300), "true");
});

testCase(8, function () {
checkEval(String(Math.hypot(1e-300, 1e-300) === Math.SQRT2 * 1e-300), "true");
});

;__ce.end(undefined);
