/*---
description: njs unit::test_42
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('\ufffd'.match(/(\C?\1?){4}\ufffd./), "null");
});

testCase(1, function () {
checkEval(/\A\Q\E\K\Z\z/.test('AQEKZz'), "true");
});

testCase(2, function () {
checkEval(/\R\X\H\h\V\N/.test('RXHhVN'), "true");
});

testCase(3, function () {
checkEval(/\a\e\g\o\p\P/.test('aegopP'), "true");
});

testCase(4, function () {
checkEval(/[\B\a\e\h\p]/.test('B') && /[\B\a\e\h\p]/.test('p'), "true");
});

testCase(5, function () {
checkEval(!/\v/.test('\n') && /\v/.test('\x0b'), "true");
});

testCase(6, function () {
checkEval(/[\c0][\c_]/.test('\x10\x1f') && /\c0/.test('\\c0'), "true");
});

testCase(7, function () {
checkEval(/\c/.test('\\c') && /[\c]]/.test('\\]') && /[\c]]/.test('c]'), "true");
});

testCase(8, function () {
checkEval(/\k/.test('k') && /[\k]/.test('k') && /(?<a>x)\k<a>/.test('xx'), "true");
});

testCase(9, function () {
checkEval(/[[:alpha:]]/.test('a]') && !/[[:alpha:]]/.test('b'), "true");
});

testCase(10, function () {
checkEval(/[:alpha:]/.test(':') && /[.a.]/.test('.') && /[=a=]/.test('='), "true");
});

testCase(11, function () {
checkEval(/^a{,2}$/.test('a{,2}') && !/^a{,2}$/.test('aa'), "true");
});

testCase(12, function () {
checkEval(/[]/.test('[]'), "false");
});

testCase(13, function () {
checkEval(/[[]/.test('['), "true");
});

testCase(14, function () {
checkEval(/\[]/.test('[]'), "true");
});

;__ce.end(undefined);
