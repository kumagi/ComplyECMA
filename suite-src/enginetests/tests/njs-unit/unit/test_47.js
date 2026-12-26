/*---
description: njs unit::test_47
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.atan('abc'), "NaN");
});

testCase(1, function () {
checkEval(Math.atan('Infinity') - Math.PI/2, "0");
});

testCase(2, function () {
checkEval(Math.atan(-Infinity) + Math.PI/2, "0");
});

testCase(3, function () {
checkEval(Math.atan(0), "0");
});

testCase(5, function () {
checkEval(Math.atan(1) - Math.PI/4, "0");
});

testCase(6, function () {
checkEval(Math.atan2(), "NaN");
});

testCase(7, function () {
checkEval(Math.atan2(1), "NaN");
});

testCase(8, function () {
checkEval(Math.atan2('abc', 1), "NaN");
});

testCase(9, function () {
checkEval(Math.atan2(1, 0) - Math.PI/2, "0");
});

testCase(10, function () {
checkEval(Math.atan2('1', -0) - Math.PI/2, "0");
});

testCase(11, function () {
checkEval(Math.atan2(0, '1'), "0");
});

testCase(12, function () {
checkEval(Math.atan2(0, 0), "0");
});

testCase(13, function () {
checkEval(Math.atan2(0, -0) - Math.PI, "0");
});

testCase(14, function () {
checkEval(Math.atan2('0', -1) - Math.PI, "0");
});

;__ce.end(undefined);
