/*---
description: njs unit::global_this_17
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Number.isSafeInteger(), "false");
});

testCase(1, function () {
checkEval(Number.isSafeInteger('123'), "false");
});

testCase(2, function () {
checkEval(Number.isSafeInteger(9007199254740991), "true");
});

testCase(3, function () {
checkEval(Number.isSafeInteger(-9007199254740991.0), "true");
});

testCase(4, function () {
checkEval(Number.isSafeInteger(9007199254740992), "false");
});

testCase(5, function () {
checkEval(Number.isSafeInteger(-9007199254740992.0), "false");
});

testCase(6, function () {
checkEval(Number.isSafeInteger(123.4), "false");
});

testCase(7, function () {
checkEval(Number.isSafeInteger(Infinity), "false");
});

testCase(8, function () {
checkEval(Number.isSafeInteger(-Infinity), "false");
});

testCase(9, function () {
checkEval(Number.isSafeInteger(NaN), "false");
});

testCase(10, function () {
checkEval(Number.isNaN(), "false");
});

testCase(11, function () {
checkEval(Number.isNaN('NaN'), "false");
});

testCase(12, function () {
checkEval(Number.isNaN(NaN), "true");
});

testCase(13, function () {
checkEval(Number.isNaN(123), "false");
});

testCase(14, function () {
checkEval(Number.isNaN(Infinity), "false");
});

;__ce.end(undefined);
