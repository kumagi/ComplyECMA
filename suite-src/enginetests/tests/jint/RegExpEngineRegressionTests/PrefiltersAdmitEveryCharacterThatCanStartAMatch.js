/*---
description: jint RegExpEngineRegressionTests::PrefiltersAdmitEveryCharacterThatCanStartAMatch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/ZZQ/i.test('xxzZqxx'), "true");
});

testCase(1, function () {
checkEval(/[k]/i.test('\u212A'), "false");
});

testCase(2, function () {
checkEval(/[k]/iu.test('\u212A'), "true");
});

testCase(3, function () {
checkEval(/\u212A/iu.test('k'), "true");
});

testCase(4, function () {
checkEval(/s/i.test('\u017F'), "false");
});

testCase(5, function () {
checkEval(/s/iu.test('\u017F'), "true");
});

testCase(6, function () {
checkEval(/\s*,\s*x/.test('a ,  x'), "true");
});

testCase(7, function () {
checkEval(/(?=\d)\w+/.exec('ab12')[0] === '12', "true");
});

;__ce.end(undefined);
