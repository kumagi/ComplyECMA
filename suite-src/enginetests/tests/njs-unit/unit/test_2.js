/*---
description: njs unit::test_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(5 - '-0x2', "NaN");
});

testCase(1, function () {
checkEval(5 - '	 0x2 	', "3");
});

testCase(2, function () {
checkEval(5 - '	\u000c0x2 	', "3");
});

testCase(3, function () {
checkEval(5 - '0x2 z', "NaN");
});

testCase(4, function () {
checkEval(12 - '5.7e1', "-45");
});

testCase(5, function () {
checkEval(12 - '5.e1', "-38");
});

testCase(6, function () {
checkEval(12 - '5.7e+01', "-45");
});

testCase(7, function () {
checkEval(12 - '5.7e-01', "11.43");
});

testCase(8, function () {
checkEval(12 - ' 5.7e1 ', "-45");
});

testCase(9, function () {
checkEval(12 - '5.7e', "NaN");
});

testCase(10, function () {
checkEval(12 - '5.7e+', "NaN");
});

testCase(11, function () {
checkEval(12 - '5.7e-', "NaN");
});

testCase(12, function () {
checkEval(12 - ' 5.7e1 z', "NaN");
});

testCase(13, function () {
checkEval(5 - '0x', "NaN");
});

testCase(14, function () {
checkEval(1 + +'3', "4");
});

;__ce.end(undefined);
