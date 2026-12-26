/*---
description: SandboxJS data_types_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0b0, "0");
});

testCase(1, function () {
checkEval(0o17, "15");
});

testCase(2, function () {
checkEval(0O77, "63");
});

testCase(3, function () {
checkEval(0o17n.toString(), "15");
});

testCase(4, function () {
checkEval(0o7_777, "4095");
});

testCase(5, function () {
checkEval(0o0, "0");
});

testCase(6, function () {
checkEval(0b1010 + 0o17, "25");
});

testCase(7, function () {
checkEval((0b1010n + 0o17n).toString(), "25");
});

testCase(8, function () {
checkEval(String(BigInt('12345')), "12345");
});

testCase(9, function () {
checkEval((123_456_789n).toString(), "123456789");
});

testCase(10, function () {
checkEval(/test/gi.test('test'), "true");
});

testCase(11, function () {
checkEval(/[a-z]+/i.test('Hello'), "true");
});

testCase(12, function () {
checkEval(NaN, "NaN");
});

testCase(13, function () {
checkEval(typeof Infinity === 'number', "true");
});

testCase(14, function () {
checkEval(typeof undefined === 'undefined', "true");
});

;__ce.end(undefined);
