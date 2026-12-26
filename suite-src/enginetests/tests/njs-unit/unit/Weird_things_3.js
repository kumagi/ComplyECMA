/*---
description: njs unit::Weird_things_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0 == '', "true");
});

testCase(1, function () {
checkEval(0 == ' ', "true");
});

testCase(2, function () {
checkEval(0 == '  ', "true");
});

testCase(3, function () {
checkEval(0 == '0', "true");
});

testCase(4, function () {
checkEval(0 == ' 0 ', "true");
});

testCase(5, function () {
checkEval(0 == '000', "true");
});

testCase(6, function () {
checkEval('0' == '', "false");
});

testCase(7, function () {
checkEval(1 < 2, "true");
});

testCase(8, function () {
checkEval(NaN < NaN, "false");
});

testCase(9, function () {
checkEval(NaN > NaN, "false");
});

testCase(10, function () {
checkEval(undefined < 1, "false");
});

testCase(11, function () {
checkEval([] == false, "true");
});

testCase(12, function () {
checkEval([0] == false, "true");
});

testCase(13, function () {
checkEval([0,0] == false, "false");
});

testCase(14, function () {
checkEval(({}) == false, "false");
});

;__ce.end(undefined);
