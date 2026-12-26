/*---
description: njs unit::Math
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.PI, "3.141592653589793");
});

testCase(1, function () {
checkEval(Math.abs(), "NaN");
});

testCase(2, function () {
checkEval(Math.abs(5), "5");
});

testCase(3, function () {
checkEval(Math.abs(-5), "5");
});

testCase(4, function () {
checkEval(Math.abs('5.0'), "5");
});

testCase(5, function () {
checkEval(Math.abs('abc'), "NaN");
});

testCase(6, function () {
checkEval(Math.acos(), "NaN");
});

testCase(7, function () {
checkEval(Math.acos(NaN), "NaN");
});

testCase(8, function () {
checkEval(Math.acos('abc'), "NaN");
});

testCase(9, function () {
checkEval(Math.acos(1.1), "NaN");
});

testCase(10, function () {
checkEval(Math.acos(-1.1), "NaN");
});

testCase(11, function () {
checkEval(Math.acos('1'), "0");
});

testCase(12, function () {
checkEval(Math.acos(0) - Math.PI/2, "0");
});

testCase(13, function () {
checkEval(Math.acosh(), "NaN");
});

testCase(14, function () {
checkEval(Math.acosh('abc'), "NaN");
});

;__ce.end(undefined);
