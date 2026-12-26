/*---
description: njs unit::Weird_things_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(NaN !== NaN, "true");
});

testCase(1, function () {
checkEval(NaN == NaN, "false");
});

testCase(2, function () {
checkEval(NaN != NaN, "true");
});

testCase(3, function () {
checkEval(NaN == false, "false");
});

testCase(4, function () {
checkEval(Infinity == Infinity, "true");
});

testCase(5, function () {
checkEval(-Infinity == -Infinity, "true");
});

testCase(6, function () {
checkEval(-Infinity < Infinity, "true");
});

testCase(7, function () {
checkEval(Infinity - Infinity, "NaN");
});

testCase(8, function () {
checkEval(Infinity - -Infinity, "Infinity");
});

testCase(9, function () {
checkEval(undefined == 0, "false");
});

testCase(10, function () {
checkEval(undefined == null, "true");
});

testCase(11, function () {
checkEval('1' == 1, "true");
});

testCase(12, function () {
checkEval('1a' == '1', "false");
});

testCase(13, function () {
checkEval('abc' == 'abc', "true");
});

testCase(14, function () {
checkEval('abc' < 'abcde', "true");
});

;__ce.end(undefined);
