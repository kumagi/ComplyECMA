/*---
description: njs unit::test_43
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/[]abc]/.test('abc]'), "false");
});

testCase(1, function () {
checkEval(/abc]/.test('abc]'), "true");
});

testCase(2, function () {
checkEval(/\\\[]/.test('\\[]'), "true");
});

testCase(3, function () {
checkEval(/[]*a/.test('a'), "true");
});

testCase(4, function () {
checkThrows("SyntaxError", "/Ca++BB/");
});

testCase(5, function () {
checkThrows("SyntaxError", "/a*+/");
});

testCase(6, function () {
checkThrows("SyntaxError", "/a?+/");
});

testCase(7, function () {
checkThrows("SyntaxError", " /\\[[]++\\]/");
});

testCase(8, function () {
checkEval(/\?+/, "/\\?+/");
});

testCase(9, function () {
checkThrows("SyntaxError", "/\\\\?+/");
});

testCase(10, function () {
checkThrows("SyntaxError", "/a{1,2}+/");
});

testCase(11, function () {
checkEval(/a{x}+/.test('a{x}}'), "true");
});

testCase(12, function () {
checkThrows("SyntaxError", "RegExp('(*FAIL)')");
});

testCase(13, function () {
checkThrows("SyntaxError", "RegExp('(?#comment)a')");
});

testCase(14, function () {
checkThrows("SyntaxError", "RegExp('(?x)a b')");
});

;__ce.end(undefined);
