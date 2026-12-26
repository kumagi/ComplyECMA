/*---
description: njs unit::From_U_D800_to_U_DFFF_is_surrogate_pair_Not_valid_in_UTF_8_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('aaa'.lastIndexOf(), "-1");
});

testCase(1, function () {
checkEval('aaa'.lastIndexOf(''), "3");
});

testCase(2, function () {
checkEval('aaa'.lastIndexOf('a'), "2");
});

testCase(3, function () {
checkEval('aaa'.lastIndexOf('aa'), "1");
});

testCase(4, function () {
checkEval('aaa'.lastIndexOf('aaa'), "0");
});

testCase(5, function () {
checkEval('aaa'.lastIndexOf('aaaa'), "-1");
});

testCase(6, function () {
checkEval('a'.repeat(16).lastIndexOf(String.fromCodePoint(65533).repeat(15)), "-1");
});

testCase(7, function () {
checkEval(('α'+'a'.repeat(15)).lastIndexOf(String.fromCodePoint(65533).repeat(15)), "-1");
});

testCase(8, function () {
checkEval('abc abc abc abc'.lastIndexOf('abc'), "12");
});

testCase(9, function () {
checkEval('abc abc abc abc'.lastIndexOf('abc', 11), "8");
});

testCase(10, function () {
checkEval('abc abc abc abc'.lastIndexOf('abc', 0), "0");
});

testCase(11, function () {
checkEval('abc abc abc abc'.lastIndexOf('', 0), "0");
});

testCase(12, function () {
checkEval('abc abc abc abc'.lastIndexOf('', 5), "5");
});

testCase(13, function () {
checkEval('abc abc абвгд abc'.lastIndexOf('абвгд'), "8");
});

testCase(14, function () {
checkEval('abc abc абвгд abc'.lastIndexOf('абвгд', undefined), "8");
});

;__ce.end(undefined);
