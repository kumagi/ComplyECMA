/*---
description: njs unit::very_long_test_under_MSAN_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.replaceAll(), "abc");
});

testCase(1, function () {
checkEval('ABC'.replace('B'), "AundefinedC");
});

testCase(2, function () {
checkEval('ABCB'.replaceAll('B'), "AundefinedCundefined");
});

testCase(3, function () {
checkEval('ABC'.replace('B', undefined), "AundefinedC");
});

testCase(4, function () {
checkEval('ABBC'.replaceAll('B', undefined), "AundefinedundefinedC");
});

testCase(5, function () {
checkEval('a'.repeat(16).replace('a'.repeat(17)) === 'a'.repeat(16), "true");
});

testCase(6, function () {
checkEval('a'.repeat(16).replaceAll('a'.repeat(17)) === 'a'.repeat(16), "true");
});

testCase(7, function () {
checkEval('α'.repeat(16).replace('α'.repeat(17)) === 'α'.repeat(16), "true");
});

testCase(8, function () {
checkEval('α'.repeat(16).replaceAll('α'.repeat(17)) === 'α'.repeat(16), "true");
});

testCase(9, function () {
checkEval('ABC'.replace('B', null), "AnullC");
});

testCase(10, function () {
checkEval('BABCB'.replaceAll('B', null), "nullAnullCnull");
});

testCase(11, function () {
checkEval('abc'.replace('c', 1), "ab1");
});

testCase(12, function () {
checkEval('cacbc'.replaceAll('c', 1), "1a1b1");
});

testCase(13, function () {
checkEval('abc'.replace('a', 'X'), "Xbc");
});

testCase(14, function () {
checkEval('cabac'.replaceAll('a', 'X'), "cXbXc");
});

;__ce.end(undefined);
