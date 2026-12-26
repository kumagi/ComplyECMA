/*---
description: njs unit::From_U_D800_to_U_DFFF_is_surrogate_pair_Not_valid_in_UTF_8_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc abc абвгд abc'.lastIndexOf('абвгд', NaN), "8");
});

testCase(1, function () {
checkEval('abc abc абвгд abc'.lastIndexOf('абвгд', {}), "8");
});

testCase(2, function () {
checkEval(String.prototype.lastIndexOf.call({toString:()=>'abc abc абвгд abc'}, 'абвгд'), "8");
});

testCase(3, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд'), "8");
});

testCase(4, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд', 11), "8");
});

testCase(5, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд', 12), "8");
});

testCase(6, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд', 13), "8");
});

testCase(7, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд', 14), "8");
});

testCase(8, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('абвгд', 15), "8");
});

testCase(9, function () {
checkEval('abc abc абвгдежз'.lastIndexOf(''), "16");
});

testCase(10, function () {
checkEval('abc abc абвгдежз'.lastIndexOf('', 12), "12");
});

testCase(11, function () {
checkEval(''.lastIndexOf(''), "0");
});

testCase(12, function () {
checkEval(''.lastIndexOf(), "-1");
});

testCase(13, function () {
checkEval(''.lastIndexOf(undefined), "-1");
});

testCase(14, function () {
checkEval('β'.repeat(32).lastIndexOf('β'), "31");
});

;__ce.end(undefined);
