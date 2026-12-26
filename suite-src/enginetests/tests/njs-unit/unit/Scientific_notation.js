/*---
description: njs unit::Scientific_notation
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0e0, "0");
});

testCase(1, function () {
checkEval(0.0e0, "0");
});

testCase(2, function () {
checkEval(1e0, "1");
});

testCase(3, function () {
checkEval(1e1, "10");
});

testCase(4, function () {
checkEval(1.e01, "10");
});

testCase(5, function () {
checkEval(5.7e1, "57");
});

testCase(6, function () {
checkEval(5.7e-1, "0.57");
});

testCase(7, function () {
checkEval(-5.7e-1, "-0.57");
});

testCase(8, function () {
checkEval(1.1e-01, "0.11");
});

testCase(9, function () {
checkEval(5.7e-2, "0.057");
});

testCase(10, function () {
checkEval(1.1e+01, "11");
});

testCase(11, function () {
checkEval(-.01e-01, "-0.001");
});

testCase(12, function () {
checkEval(1e9, "1000000000");
});

testCase(13, function () {
checkEval(1.0e308, "1e+308");
});

testCase(14, function () {
checkEval(0e309, "0");
});

;__ce.end(undefined);
