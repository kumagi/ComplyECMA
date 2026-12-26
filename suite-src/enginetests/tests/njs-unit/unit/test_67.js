/*---
description: njs unit::test_67
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(parseFloat('1e' + '5'.repeat(16)), "Infinity");
});

testCase(1, function () {
checkEval(parseFloat('1e-' + '5'.repeat(16)), "0");
});

testCase(2, function () {
checkEval(parseFloat('0x'), "0");
});

testCase(3, function () {
checkEval(parseFloat('0xff'), "0");
});

testCase(4, function () {
checkEval(parseFloat('Infinity'), "Infinity");
});

testCase(5, function () {
checkEval(parseFloat(' Infinityzz'), "Infinity");
});

testCase(6, function () {
checkEval(parseFloat('Infinit'), "NaN");
});

testCase(7, function () {
checkEval(parseFloat('5.7e1'), "57");
});

testCase(8, function () {
checkEval(parseFloat('-5.7e-1'), "-0.57");
});

testCase(9, function () {
checkEval(parseFloat('-5.e-1'), "-0.5");
});

testCase(10, function () {
checkEval(parseFloat('5.7e+01'), "57");
});

testCase(11, function () {
checkEval(parseFloat(' 5.7e+01abc'), "57");
});

testCase(12, function () {
checkEval(parseFloat('-5.7e-1abc'), "-0.57");
});

testCase(13, function () {
checkEval(parseFloat('-5.7e'), "-5.7");
});

testCase(14, function () {
checkEval(parseFloat('-5.7e+'), "-5.7");
});

;__ce.end(undefined);
