/*---
description: njs unit::test_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(-Infinity === Infinity, "false");
});

testCase(1, function () {
checkEval(-Infinity !== Infinity, "true");
});

testCase(2, function () {
checkEval(-Infinity == Infinity, "false");
});

testCase(3, function () {
checkEval(-Infinity != Infinity, "true");
});

testCase(4, function () {
checkEval(-Infinity > Infinity, "false");
});

testCase(5, function () {
checkEval(-Infinity <= Infinity, "true");
});

testCase(6, function () {
checkEval(-Infinity >= Infinity, "false");
});

testCase(7, function () {
checkEval(Boolean(Infinity), "true");
});

testCase(8, function () {
checkEval(!Infinity === false, "true");
});

testCase(9, function () {
checkEval(evalText("var Infinity"), "undefined");
});

testCase(11, function () {
checkEval(NaN >= NaN, "false");
});

testCase(12, function () {
checkEval(NaN <= NaN, "false");
});

testCase(13, function () {
checkEval(evalText("var NaN"), "undefined");
});

;__ce.end(undefined);
