/*---
description: njs unit::test_41
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/[\s[]/.test('['), "true");
});

testCase(1, function () {
checkEval(/[#[^]/.test('['), "true");
});

testCase(2, function () {
checkEval(/[#\[]/.test('['), "true");
});

testCase(3, function () {
checkEval(/[\[^]/.test('['), "true");
});

testCase(4, function () {
checkEval(/[^]abc]/.test('#abc]'), "true");
});

testCase(5, function () {
checkEval(/[[^]abc]/.test('[abc]'), "true");
});

testCase(6, function () {
checkEval(/[[^]abc]/.test('^abc]'), "true");
});

testCase(7, function () {
checkEval(/\C/.test('C'), "true");
});

testCase(8, function () {
checkEval(/\C/.source, "\\C");
});

testCase(9, function () {
checkEval(/a\Cb/.test('aCb'), "true");
});

testCase(10, function () {
checkEval(/\\C/.test('\\C'), "true");
});

testCase(11, function () {
checkEval(/[\C]/.test('C'), "true");
});

testCase(12, function () {
checkEval(/[\]\C]/.test('C'), "true");
});

testCase(13, function () {
checkEval('\u00e9'.match(/\C/), "null");
});

testCase(14, function () {
checkEval('\u00e9C\u00e9'.match(/\C/g), "C");
});

;__ce.end(undefined);
