/*---
description: njs unit::global_this_14
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Number('-0o123'), "NaN");
});

testCase(1, function () {
checkEval(Number('0o123.'), "NaN");
});

testCase(2, function () {
checkEval(Number('0o123.4'), "NaN");
});

testCase(3, function () {
checkEval(Number('0x123'), "291");
});

testCase(4, function () {
checkEval(Number('0X123'), "291");
});

testCase(5, function () {
checkEval(Number('0X123   '), "291");
});

testCase(6, function () {
checkEval(Number('0x1_23'), "NaN");
});

testCase(7, function () {
checkEval(Number('-0x123'), "NaN");
});

testCase(8, function () {
checkEval(Number('0x123.'), "NaN");
});

testCase(9, function () {
checkEval(Number('0x123.4'), "NaN");
});

testCase(10, function () {
checkEval(['1', ' 1 ', '1\t', '1\n', '1\r\n'].reduce((a, x) => a + Number(x), 0), "5");
});

testCase(11, function () {
checkEval(Number('0.'+'1'.repeat(128)), "0.1111111111111111");
});

testCase(12, function () {
checkEval(Number('1'.repeat(128)), "1.1111111111111112e+127");
});

testCase(13, function () {
checkEval(Number('1'.repeat(129)), "1.1111111111111112e+128");
});

testCase(14, function () {
checkEval(Number('1'.repeat(129)+'e-100'), "1.1111111111111112e+28");
});

;__ce.end(undefined);
