/*---
description: njs unit::test_64
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(isFinite(), "false");
});

testCase(1, function () {
checkEval(isFinite(123), "true");
});

testCase(2, function () {
checkEval(isFinite('123'), "true");
});

testCase(3, function () {
checkEval(isFinite('Infinity'), "false");
});

testCase(4, function () {
checkEval(isFinite('abc'), "false");
});

testCase(5, function () {
checkEval(parseInt.name, "parseInt");
});

testCase(6, function () {
checkEval(parseInt.length, "2");
});

testCase(7, function () {
checkEval(parseInt(), "NaN");
});

testCase(8, function () {
checkEval(parseInt('12345abc'), "12345");
});

testCase(9, function () {
checkEval(parseInt('123', 0), "123");
});

testCase(10, function () {
checkEval(parseInt('0XaBc', 0), "2748");
});

testCase(11, function () {
checkEval(parseInt(' 123'), "123");
});

testCase(12, function () {
checkEval(parseInt('\u0009123'), "123");
});

testCase(13, function () {
checkEval(parseInt('\u200A123'), "123");
});

testCase(14, function () {
checkEval(parseInt('1010', 2), "10");
});

;__ce.end(undefined);
