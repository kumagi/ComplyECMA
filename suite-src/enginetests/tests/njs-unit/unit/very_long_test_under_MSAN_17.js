/*---
description: njs unit::very_long_test_under_MSAN_17
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x; checkEval(RegExp(x, 'g'), "/(?:)/g");
});

testCase(1, function () {
checkEval(']'.match(/]/), "]");
});

testCase(2, function () {
checkEval('ab]cd'.match(/]/), "]");
});

testCase(3, function () {
checkEval('ab]'.match(/]/), "]");
});

testCase(4, function () {
checkEval(']cd'.match(/]/), "]");
});

testCase(5, function () {
checkEval('ab]cd'.match(/\]/), "]");
});

testCase(6, function () {
checkEval('abc'.match(/x/g) === null, "true");
});

testCase(7, function () {
checkEval('abc'.match(/(x)/gi) === null, "true");
});

testCase(8, function () {
checkEval(''.match(/x/g) === null, "true");
});

testCase(9, function () {
checkEval('αβγ'.match(/x/g) === null, "true");
});

testCase(10, function () {
checkEval('abc'.match(/x/) === null, "true");
});

testCase(11, function () {
var re = /x/g; re.lastIndex = 2;checkEval(['abc'.match(re) === null, re.lastIndex], "true,0");
});

testCase(12, function () {
checkEval(JSON.stringify(''.match(/(?:)/g)), "[\"\"]");
});

testCase(13, function () {
checkEval(JSON.stringify('abc'.match(/b/g)), "[\"b\"]");
});

testCase(14, function () {
checkEval(JSON.stringify('αβα'.match(/α/g)), "[\"α\",\"α\"]");
});

;__ce.end(undefined);
