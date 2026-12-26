/*---
description: jint RegExpBufferBoundaryTests::LeaveTheOtherReadingsOfTheirLettersAlone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/^\\A$/u.test('\\A'), "true");
});

testCase(1, function () {
checkEval(/^\\\\z$/u.test('\\\\z'), "true");
});

testCase(3, function () {
checkEval(/^\cA$/u.test('\x01'), "true");
});

testCase(4, function () {
checkEval(/^\A\z\Z$/.test('AzZ'), "true");
});

testCase(5, function () {
checkEval(/^[\A\z\Z]+$/.test('ZAz'), "true");
});

;__ce.end(undefined);
