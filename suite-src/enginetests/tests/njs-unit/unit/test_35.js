/*---
description: njs unit::test_35
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.codePointAt({valueOf() { return 3; }}), "undefined");
});

testCase(1, function () {
checkEval(['abc'.codePointAt(), 'abc'.codePointAt(NaN), 'abc'.codePointAt(1.9), 'аб'.codePointAt(1)], "97,97,98,1073");
});

testCase(2, function () {
checkEval([''.charCodeAt(1), 'a'.charCodeAt(-1), 'a'.charCodeAt(Infinity), 'аб'.charCodeAt(2)], "NaN,NaN,NaN,NaN");
});

testCase(3, function () {
checkThrows("SyntaxError", "var a = 'abcdef'; a.3");
});

testCase(4, function () {
checkEval('abcdef'[3], "d");
});

testCase(5, function () {
checkEval('abcdef'[0], "a");
});

testCase(6, function () {
checkEval('abcdef'[-1], "undefined");
});

testCase(7, function () {
checkEval('abcdef'[NaN], "undefined");
});

testCase(8, function () {
checkEval('abcdef'[3.5], "undefined");
});

testCase(9, function () {
checkEval('abcdef'[8], "undefined");
});

testCase(10, function () {
checkEval('abcdef'['1'], "b");
});

testCase(11, function () {
checkEval('abcdef'[' 1'], "undefined");
});

testCase(12, function () {
checkEval('abcdef'['1 '], "undefined");
});

testCase(13, function () {
checkEval('abcdef'[''], "undefined");
});

testCase(14, function () {
checkEval('abcdef'['-'], "undefined");
});

;__ce.end(undefined);
