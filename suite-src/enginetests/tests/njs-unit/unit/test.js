/*---
description: njs unit::test
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 + undefined, "NaN");
});

testCase(1, function () {
checkEval(1 + '', "1");
});

testCase(2, function () {
checkEval(0xA + '', "10");
});

testCase(3, function () {
checkEval(undefined + undefined, "NaN");
});

testCase(4, function () {
checkEval(evalText("var undefined"), "undefined");
});

testCase(5, function () {
checkEval(1.2 + 5.7, "6.9");
});

testCase(6, function () {
checkEval(0xf + 1, "16");
});

testCase(7, function () {
checkEval(1 + 1 + '2' + 1 + 1, "2211");
});

testCase(8, function () {
checkEval('gg' + -0, "gg0");
});

testCase(9, function () {
checkEval(1.2 - '5.7', "-4.5");
});

testCase(10, function () {
checkEval(1.2 + -'5.7', "-4.5");
});

testCase(11, function () {
checkEval(1.2 - '-5.7', "6.9");
});

testCase(12, function () {
checkEval(5 - ' 	 12  	', "-7");
});

testCase(13, function () {
checkEval(5 - '12zz', "NaN");
});

testCase(14, function () {
checkEval(5 - '0x2', "3");
});

;__ce.end(undefined);
