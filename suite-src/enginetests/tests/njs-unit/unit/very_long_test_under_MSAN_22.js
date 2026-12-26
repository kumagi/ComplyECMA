/*---
description: njs unit::very_long_test_under_MSAN_22
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(`aaaaaaaaaaaaaaaaa`.split(/(.*)/), ",aaaaaaaaaaaaaaaaa,");
});

testCase(1, function () {
checkEval('Harry Trump ;Fred Barney; Helen Rigby ; Bill Abel ;Chris Hand '.split( /\s*(?:;|$)\s*/), "Harry Trump,Fred Barney,Helen Rigby,Bill Abel,Chris Hand,");
});

testCase(2, function () {
checkEval('Гарри Трамп ;Фрэд Барни; Хелен Ригби ; Билл Абель'.split(/\s*;\s*/), "Гарри Трамп,Фрэд Барни,Хелен Ригби,Билл Абель");
});

testCase(3, function () {
checkEval('Hello 1 world. Sentence number 2.'.split(/(\d)/), "Hello ,1, world. Sentence number ,2,.");
});

testCase(4, function () {
checkEval('Привет 1 мир. Предложение номер 2.'.split(/(\d)/), "Привет ,1, мир. Предложение номер ,2,.");
});

testCase(5, function () {
checkEval('0123456789'.split('').reverse().join(''), "9876543210");
});

testCase(6, function () {
checkEval(/-/[Symbol.split]('a-b-c'), "a,b,c");
});

testCase(7, function () {
var O = RegExp.prototype[Symbol.split];RegExp.prototype[Symbol.split] = function (s, limit) {     return O.call(this, s, limit).map(v => `@${v}#`); };checkEval('2016-01-02'.split(/-/), "@2016#,@01#,@02#");
});

testCase(8, function () {
checkEval('abc'.repeat(3), "abcabcabc");
});

testCase(9, function () {
checkEval('абв'.repeat(3), "абвабвабв");
});

testCase(10, function () {
checkEval(''.repeat(3), "");
});

testCase(11, function () {
checkEval('abc'.repeat(0), "");
});

testCase(12, function () {
checkEval('abc'.repeat(NaN), "");
});

testCase(13, function () {
checkThrows("RangeError", function () {
'abc'.repeat(Infinity)
});
});

testCase(14, function () {
checkThrows("RangeError", function () {
'abc'.repeat(-1)
});
});

;__ce.end(undefined);
