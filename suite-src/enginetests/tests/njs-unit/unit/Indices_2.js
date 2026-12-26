/*---
description: njs unit::Indices_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0xffff.toString(16), "ffff");
});

testCase(1, function () {
checkEval(30520..toString(36), "njs");
});

testCase(2, function () {
checkEval(Infinity.toString(), "Infinity");
});

testCase(3, function () {
checkEval(Infinity.toString(2), "Infinity");
});

testCase(4, function () {
checkEval(Infinity.toString(10), "Infinity");
});

testCase(5, function () {
checkThrows("RangeError", function () {
Infinity.toString(NaN)
});
});

testCase(6, function () {
checkThrows("RangeError", function () {
Infinity.toString({})
});
});

testCase(7, function () {
checkThrows("RangeError", function () {
Infinity.toString(Infinity)
});
});

testCase(8, function () {
checkEval(NaN.toString(), "NaN");
});

testCase(9, function () {
checkEval(NaN.toString(2), "NaN");
});

testCase(10, function () {
checkEval(NaN.toString(10), "NaN");
});

testCase(11, function () {
checkThrows("RangeError", function () {
NaN.toString(Infinity)
});
});

testCase(12, function () {
checkThrows("RangeError", function () {
NaN.toString({})
});
});

testCase(13, function () {
checkThrows("RangeError", function () {
NaN.toString(NaN)
});
});

testCase(14, function () {
checkEval(1.2312313132.toString(14), "1.3346da6d5d455c");
});

;__ce.end(undefined);
