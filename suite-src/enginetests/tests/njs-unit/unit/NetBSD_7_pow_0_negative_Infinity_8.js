/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(Math.sign(NaN), "NaN");
});

testCase(2, function () {
checkEval(Math.sign(), "NaN");
});

testCase(3, function () {
checkEval(Math.sin(), "NaN");
});

testCase(4, function () {
checkEval(Math.sin('abc'), "NaN");
});

testCase(5, function () {
checkEval(Math.sin('0'), "0");
});

testCase(7, function () {
checkEval(Math.sin(Infinity), "NaN");
});

testCase(8, function () {
checkEval(Math.sin(-Infinity), "NaN");
});

testCase(9, function () {
checkEval(Math.sin(-Math.PI/2), "-1");
});

testCase(10, function () {
checkEval(Math.sinh(), "NaN");
});

testCase(11, function () {
checkEval(Math.sinh('abc'), "NaN");
});

testCase(12, function () {
checkEval(Math.sinh('0'), "0");
});

testCase(14, function () {
checkEval(Math.sinh(Infinity), "Infinity");
});

;__ce.end(undefined);
