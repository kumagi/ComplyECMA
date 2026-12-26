/*---
description: njs unit::test_38
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
String.fromCodePoint(3.14)
});
});

testCase(1, function () {
checkEval(String.fromCharCode(65.14 + 65536), "A");
});

testCase(2, function () {
checkEval(String.fromCharCode(0xD83D, 0xDCA9), "\ud83d\udca9");
});

testCase(5, function () {
checkEval(String.fromCharCode(0xD83D).length, "1");
});

testCase(9, function () {
checkEval(String.fromCharCode(0xD83D, 0x41, 0x42).length, "3");
});

testCase(13, function () {
checkEval(String.fromCodePoint(65 + 65536), "\ud800\udc41");
});

testCase(14, function () {
checkEval(String.fromCodePoint(0xD83D, 0xDCA9), "\ud83d\udca9");
});

;__ce.end(undefined);
