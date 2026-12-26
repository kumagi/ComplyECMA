/*---
description: njs unit::very_long_test_under_MSAN_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('aabbccaab'.replaceAll(/z*/g, ''), "aabbccaab");
});

testCase(1, function () {
checkEval(''.replace(/a*/g, ''), "");
});

testCase(2, function () {
checkEval(''.replaceAll(/a*/g, ''), "");
});

testCase(3, function () {
checkEval('abcde'.replace(/d/, (m, o, s) => `|${s}|${o}|${m}|`), "abc|abcde|3|d|e");
});

testCase(4, function () {
checkEval('abcdde'.replaceAll(/d/g, (m, o, s) => `|${s}|${o}|${m}|`), "abc|abcdde|3|d||abcdde|4|d|e");
});

testCase(5, function () {
checkEval('abcde'.replace(/(d)/, (m, p, o, s) => `|${s}|${o}|${m}|${p}|`), "abc|abcde|3|d|d|e");
});

testCase(6, function () {
checkEval('abcded'.replaceAll(/(d)/g, (m, p, o, s) => `|${s}|${o}|${m}|${p}|`), "abc|abcded|3|d|d|e|abcded|5|d|d|");
});

testCase(7, function () {
checkEval('abc'.replace(/b/, () => 1), "a1c");
});

testCase(8, function () {
checkEval('abcb'.replaceAll(/b/g, () => 1), "a1c1");
});

testCase(9, function () {
var n = 0; checkEval('abbbc'.replace(/b/g, () => ++n), "a123c");
});

testCase(10, function () {
var n = 0; checkEval('abbbc'.replaceAll(/b/g, () => ++n), "a123c");
});

testCase(11, function () {
checkEval('abc'.replace(/x/, (m, o, s) => `|${s}|${o}|${m}|`), "abc");
});

testCase(12, function () {
checkEval('abc'.replaceAll(/x/g, (m, o, s) => `|${s}|${o}|${m}|`), "abc");
});

testCase(13, function () {
checkEval('abc12345#$*%'.replace(/([^\d]*)(\d*)([^\w]*)/,                       (_, p1, p2, p3) => [p1, p2, p3].join('-')), "abc-12345-#$*%");
});

testCase(14, function () {
checkEval('abc12345#$*%'.replaceAll(/([^\d]*)(\d*)([^\w]*)/g,                       (_, p1, p2, p3) => [p1, p2, p3].join('-')), "abc-12345-#$*%--");
});

;__ce.end(undefined);
