/*---
description: njs unit::very_long_test_under_MSAN_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.replace(/c/, 'X'), "abX");
});

testCase(1, function () {
checkEval('abc'.replaceAll(/c/g, 'X'), "abX");
});

testCase(2, function () {
checkEval('abccd'.replace(/c+/, 'X'), "abXd");
});

testCase(3, function () {
checkEval('acccbccd'.replaceAll(/c+/g, 'X'), "aXbXd");
});

testCase(4, function () {
checkEval('abc'.replace(/f/, 'X'), "abc");
});

testCase(5, function () {
checkEval('abc'.replaceAll(/f/g, 'X'), "abc");
});

testCase(6, function () {
checkEval('AB=C==='.replace(/=*$/, ''), "AB=C");
});

testCase(7, function () {
checkEval('AB=C==='.replaceAll(/=*$/g, ''), "AB=C");
});

testCase(8, function () {
checkEval(('a'.repeat(33) + 'bb').replace(/bb/, 'CC').slice(31), "aaCC");
});

testCase(9, function () {
checkEval(('a'.repeat(33) + 'bb').replaceAll(/b/g, 'C').slice(31), "aaCC");
});

testCase(10, function () {
checkEval('abccd'.replace(/c/g, 'X'), "abXXd");
});

testCase(11, function () {
checkEval(('a'.repeat(33) + 'bb').replace(/bb/g, 'CC').slice(31), "aaCC");
});

testCase(12, function () {
checkEval(('a'.repeat(33) + 'bb').replaceAll(/bb/g, 'CC').slice(31), "aaCC");
});

testCase(13, function () {
checkEval('abccd'.replace(/[ac]/g, 'X'), "XbXXd");
});

testCase(14, function () {
checkEval('abccd'.replaceAll(/[ac]/g, 'X'), "XbXXd");
});

;__ce.end(undefined);
