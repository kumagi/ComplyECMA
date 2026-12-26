/*---
description: njs unit::Indices
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[-1] = 2; checkEval(a[-1] == a['-1'], "true");
});

testCase(1, function () {
var a = []; a[Infinity] = 2; checkEval(a[Infinity] == a['Infinity'], "true");
});

testCase(2, function () {
var a = []; a[NaN] = 2; checkEval(a[NaN] == a['NaN'], "true");
});

testCase(3, function () {
checkEval(0..toString(2), "0");
});

testCase(4, function () {
checkEval((1234.567).toString(3), "1200201.120022100021001021021002202");
});

testCase(5, function () {
checkEval((1234.567).toString(5), "14414.240414141414141414");
});

testCase(6, function () {
checkEval((1234.567).toString(17), "44a.9aeb6faa0da");
});

testCase(7, function () {
checkEval((1234.567).toString(36), "ya.kety9sifl");
});

testCase(8, function () {
checkEval(Number(-1.1).toString(36), "-1.3llllllllm");
});

testCase(9, function () {
checkEval(Math.pow(-2, 1023).toString(2).length, "1025");
});

testCase(10, function () {
checkEval(8.0625.toString(2), "1000.0001");
});

testCase(11, function () {
checkEval((1/3).toString(2), "0.010101010101010101010101010101010101010101010101010101");
});

testCase(12, function () {
checkEval(9999..toString(3), "111201100");
});

testCase(13, function () {
checkEval(-9999..toString(3), "-111201100");
});

testCase(14, function () {
checkEval(81985529216486895..toString(16), "123456789abcdf0");
});

;__ce.end(undefined);
