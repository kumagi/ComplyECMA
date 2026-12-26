/*---
description: jint RegExpEngineRegressionTests::CaseInsensitiveClassesKeepCanonicalize
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/[a-z]/i.test('K'), "true");
});

testCase(1, function () {
checkEval(/[a-z]/i.test('\u212A'), "false");
});

testCase(2, function () {
checkEval(/[\u212A]/i.test('k'), "false");
});

testCase(3, function () {
checkEval(/[\u017F]/i.test('S'), "false");
});

testCase(4, function () {
checkEval(/[s]/i.test('\u017F'), "false");
});

testCase(5, function () {
checkEval(/[\u03c3]/i.test('\u03c2'), "true");
});

testCase(6, function () {
checkEval(/[\u0131]/i.test('I'), "false");
});

testCase(7, function () {
checkEval(/[i]/i.test('\u0130'), "false");
});

testCase(8, function () {
checkEval(/[\u00df]/i.test('\u1e9e'), "false");
});

testCase(9, function () {
checkEval(/[a-z]/iu.test('\u212A'), "true");
});

testCase(10, function () {
checkEval(/[a-z]+@/i.exec('xx-AbC@d')[0] === 'AbC@', "true");
});

testCase(11, function () {
checkEval(/[^a-z]+/i.exec('abc-12Z')[0] === '-12', "true");
});

testCase(12, function () {
checkEval(/[\u0400-\u04ff]+@/i.exec('\u0416\u0436@')[0].length === 3, "true");
});

testCase(13, function () {
checkEval(/[a-z]+@[a-z0-9.]+\.[a-z]{2,}/i.test('sample-123-text'), "false");
});

testCase(14, function () {
checkEval(/[a-z]+@[a-z0-9.]+\.[a-z]{2,}/i.exec('mail Bob@Example.COM now')[0] === 'Bob@Example.COM', "true");
});

;__ce.end(undefined);
