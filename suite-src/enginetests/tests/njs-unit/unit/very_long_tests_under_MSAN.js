/*---
description: njs unit::very_long_tests_under_MSAN
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval('abc'.trimStart().trim().trimEnd(), "abc");
});

testCase(3, function () {
checkEval(''.trim(), "");
});

testCase(4, function () {
checkEval('    '.trim(), "");
});

testCase(5, function () {
checkEval('abc  '.trimEnd(), "abc");
});

testCase(6, function () {
checkEval('   abc'.trimStart(), "abc");
});

testCase(7, function () {
checkEval('   abc  '.trim(), "abc");
});

testCase(8, function () {
checkEval('абв  '.trimEnd(), "абв");
});

testCase(9, function () {
checkEval('   абв'.trimStart(), "абв");
});

testCase(10, function () {
checkEval('   абв  '.trimStart().trimEnd(), "абв");
});

testCase(11, function () {
checkEval([ String.fromCodePoint(0x2028), String.fromCodePoint(0x20, 0x2028), String.fromCodePoint(0x0009, 0x20, 0x2028), String.fromCodePoint(0xFEFF),].every(v => v.trimEnd() == ''), "true");
});

testCase(12, function () {
checkEval('\u2029abc\uFEFF\u2028'.trim(), "abc");
});

;__ce.end(undefined);
