/*---
description: jint StringTests::LastIndexOfMatchesSpecPositionSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abcabc'.lastIndexOf(''), "6");
});

testCase(1, function () {
checkEval('abcabc'.lastIndexOf('', 3), "3");
});

testCase(2, function () {
checkEval('abcabc'.lastIndexOf('', 100), "6");
});

testCase(3, function () {
checkEval('abcabc'.lastIndexOf('', -5), "0");
});

testCase(4, function () {
checkEval(''.lastIndexOf(''), "0");
});

testCase(5, function () {
checkEval(''.lastIndexOf('a'), "-1");
});

;__ce.end(undefined);
