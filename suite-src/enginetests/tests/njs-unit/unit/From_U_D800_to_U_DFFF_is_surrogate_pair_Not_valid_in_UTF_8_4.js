/*---
description: njs unit::From_U_D800_to_U_DFFF_is_surrogate_pair_Not_valid_in_UTF_8_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('β'.repeat(32).lastIndexOf('β'.repeat(32)), "0");
});

testCase(1, function () {
checkEval('β'.repeat(32).lastIndexOf``, "32");
});

testCase(2, function () {
checkEval(JSON.stringify(Array(24).fill(true).map((v,i) => 'abc abc ab abc абвгдежзab'.lastIndexOf('abc', i)))== JSON.stringify([].concat(Array(4).fill(0), Array(7).fill(4), Array(13).fill(11))), "true");
});

testCase(3, function () {
checkEval(''.includes(''), "true");
});

testCase(4, function () {
checkEval('12345'.includes(), "false");
});

testCase(5, function () {
checkEval('абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.includes('лмно', 10), "true");
});

testCase(6, function () {
checkEval('абв абв абвгдежз'.includes('абвгд', 7), "true");
});

testCase(7, function () {
checkEval('абв абв абвгдежз'.includes('абвгд', 8), "true");
});

testCase(8, function () {
checkEval('абв абв абвгдежз'.includes('абвгд', 9), "false");
});

testCase(9, function () {
var i = 0; var o = {get length() {i++}};Array.prototype.includes.call(o); checkEval(i, "1");
});

testCase(10, function () {
checkEval([,,,].includes(undefined), "true");
});

testCase(11, function () {
checkEval(''.startsWith(''), "true");
});

testCase(12, function () {
checkEval('12345'.startsWith(), "false");
});

testCase(13, function () {
checkEval('abc'.startsWith('abc'), "true");
});

testCase(14, function () {
checkEval('abc'.startsWith('abc', 1), "false");
});

;__ce.end(undefined);
