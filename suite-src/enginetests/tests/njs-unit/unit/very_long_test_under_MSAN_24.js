/*---
description: njs unit::very_long_test_under_MSAN_24
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('абв'.padStart(0), "абв");
});

testCase(1, function () {
checkEval('abc'.padStart(NaN), "abc");
});

testCase(2, function () {
checkThrows("RangeError", function () {
'abc'.padStart(2147483647)
});
});

testCase(3, function () {
checkEval('abc'.padStart(2147483646, ''), "abc");
});

testCase(4, function () {
checkEval(''.padStart(0, ''), "");
});

testCase(5, function () {
checkEval('1'.padStart(5, 0), "00001");
});

testCase(6, function () {
checkEval(''.padStart(1, 'я'), "я");
});

testCase(7, function () {
checkEval('abc'.padStart(6, NaN), "NaNabc");
});

testCase(8, function () {
checkEval('abc'.padStart(11, 123), "12312312abc");
});

testCase(9, function () {
checkEval('abc'.padStart(6, 12345), "123abc");
});

testCase(10, function () {
checkEval('абв'.padStart(6, 'эюя'), "эюяабв");
});

testCase(11, function () {
checkEval('абв'.padStart(4, 'эюя'), "эабв");
});

testCase(12, function () {
checkEval('абв'.padStart(7, 'эюя'), "эюяэабв");
});

testCase(13, function () {
checkEval('абв'.padStart(10, 'эю'), "эюэюэюэабв");
});

testCase(14, function () {
checkThrows("TypeError", function () {
'abc'.padStart(10, Symbol())
});
});

;__ce.end(undefined);
