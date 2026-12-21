/*---
description: go-quickjs TestMath
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.abs(-5), "5");
});

testCase(1, function () {
checkEval(Math.floor(1.7), "1");
});

testCase(2, function () {
checkEval(Math.ceil(1.2), "2");
});

testCase(3, function () {
checkEval(Math.round(2.5), "3");
});

testCase(4, function () {
checkEval(Math.round(-2.5), "-2");
});

testCase(5, function () {
checkEval(Math.max(1, 5, 3), "5");
});

testCase(6, function () {
checkEval(Math.min(1, 5, 3), "1");
});

testCase(7, function () {
checkEval(Math.sqrt(16), "4");
});

testCase(8, function () {
checkEval(Math.pow(2, 8), "256");
});

testCase(9, function () {
checkEval(Math.sign(-3), "-1");
});

testCase(10, function () {
checkEval(Math.trunc(-1.7), "-1");
});

testCase(11, function () {
checkEval(Math.max(), "-Infinity");
});

testCase(12, function () {
checkEval(Math.min(), "Infinity");
});

;__ce.end(undefined);
