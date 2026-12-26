/*---
description: njs unit::test_51
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.clz32(Infinity), "32");
});

testCase(1, function () {
checkEval(Math.clz32('1'), "31");
});

testCase(2, function () {
checkEval(Math.clz32(0), "32");
});

testCase(3, function () {
checkEval(Math.clz32('65535'), "16");
});

testCase(4, function () {
checkEval(Math.clz32(-1), "0");
});

testCase(5, function () {
checkEval(Math.clz32(4294967298), "30");
});

testCase(6, function () {
checkEval(Math.cos(), "NaN");
});

testCase(7, function () {
checkEval(Math.cos('abc'), "NaN");
});

testCase(8, function () {
checkEval(Math.cos('0'), "1");
});

testCase(9, function () {
checkEval(Math.cos(-0), "1");
});

testCase(10, function () {
checkEval(Math.cos(Infinity), "NaN");
});

testCase(11, function () {
checkEval(Math.cos(-Infinity), "NaN");
});

testCase(12, function () {
checkEval(Math.cos(Math.PI*2), "1");
});

testCase(13, function () {
checkEval(Math.cosh(), "NaN");
});

testCase(14, function () {
checkEval(Math.cosh('abc'), "NaN");
});

;__ce.end(undefined);
