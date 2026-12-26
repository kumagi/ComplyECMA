/*---
description: njs unit::global_this_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Number(false), "0");
});

testCase(1, function () {
checkEval(Number('0b111'), "7");
});

testCase(2, function () {
checkEval(Number('0B111'), "7");
});

testCase(3, function () {
checkEval(Number('0B111 '), "7");
});

testCase(4, function () {
checkEval(Number('0B111  1'), "NaN");
});

testCase(5, function () {
checkEval(Number('0b1_11'), "NaN");
});

testCase(6, function () {
checkEval(Number('-0b111'), "NaN");
});

testCase(7, function () {
checkEval(Number('0b111.'), "NaN");
});

testCase(8, function () {
checkEval(Number('0b111.1'), "NaN");
});

testCase(9, function () {
checkEval(Number(123), "123");
});

testCase(10, function () {
checkEval(Number('123'), "123");
});

testCase(11, function () {
checkEval(Number('0o123'), "83");
});

testCase(12, function () {
checkEval(Number('0O123'), "83");
});

testCase(13, function () {
checkEval(Number('0O123   '), "83");
});

testCase(14, function () {
checkEval(Number('0o1_23'), "NaN");
});

;__ce.end(undefined);
