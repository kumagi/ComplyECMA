/*---
description: njs unit::test_65
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(parseInt('111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000', 2), "1.2379400392853803e+27");
});

testCase(1, function () {
checkEval(parseInt('7777777777777777777777777777777777700000000000000000000000000000000', 8), "3.2138760885179806e+60");
});

testCase(2, function () {
checkEval(parseInt('0x21bc2b266d3a3600000000000000000000000000000000000000000000000000000'), "6.25e+79");
});

testCase(3, function () {
checkEval(parseInt('aBc', 16), "2748");
});

testCase(4, function () {
checkEval(parseInt('0XaBc'), "2748");
});

testCase(5, function () {
checkEval(parseInt('-0xabc'), "-2748");
});

testCase(6, function () {
checkEval(parseInt('njscript', 36), "1845449130881");
});

testCase(7, function () {
checkEval(parseInt('0x'), "NaN");
});

testCase(8, function () {
checkEval(parseInt('z'), "NaN");
});

testCase(9, function () {
checkEval(parseInt('0xz'), "NaN");
});

testCase(10, function () {
checkEval(parseInt('0x', 16), "NaN");
});

testCase(11, function () {
checkEval(parseInt('0x', 33), "0");
});

testCase(12, function () {
checkEval(parseInt('0x', 34), "33");
});

testCase(13, function () {
checkEval(parseInt('0', 1), "NaN");
});

testCase(14, function () {
checkEval(parseInt('0', 37), "NaN");
});

;__ce.end(undefined);
