/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.round('Infinity'), "Infinity");
});

testCase(1, function () {
checkEval(Math.round(-Infinity), "-Infinity");
});

testCase(2, function () {
checkEval(Math.round(0.4), "0");
});

testCase(3, function () {
checkEval(Math.round('0.5'), "1");
});

testCase(7, function () {
checkEval(Math.round(-0.5000000000000001), "-1");
});

testCase(8, function () {
checkEval([0.500001, 0.5000001,0.50000001].map((v)=>Math.round((2**32) + v) - 2**32), "1,1,1");
});

testCase(9, function () {
checkEval([0.500001, 0.5000001,0.50000001].map((v)=>Math.round(-(2**32) + v) + 2**32), "1,1,1");
});

testCase(10, function () {
checkEval([0.500001, 0.5000001,0.50000001].map((v)=>Math.round((2**32) - v) - 2**32), "-1,0,0");
});

testCase(11, function () {
checkEval([0.500001, 0.5000001,0.50000001].map((v)=>Math.round(-(2**32) - v) + 2**32), "-1,0,0");
});

testCase(12, function () {
checkEval(Math.sign(5), "1");
});

testCase(13, function () {
checkEval(Math.sign(-5), "-1");
});

testCase(14, function () {
checkEval(Math.sign(0), "0");
});

;__ce.end(undefined);
