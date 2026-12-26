/*---
description: jint RegExpEngineRegressionTests::DotRunsStopAtEveryLineTerminator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/a.*a/.exec('a\tb\ta\u2028a')[0] === 'a\tb\ta', "true");
});

testCase(1, function () {
checkEval(/a.*a/.exec('a\u4e2d\u4e2d\u4e2d\u4e2d\u4e2d\u4e2d\u4e2d\u4e2d\u4e2d\u4e2da\rza')[0].length === 12, "true");
});

testCase(2, function () {
checkEval(/^.*$/m.exec('x\t\t\t\t\t\t\t\t\t\ty\u2029z')[0].length === 12, "true");
});

testCase(3, function () {
checkEval(/.*/u.exec('\u{1F600}\t\u{1F600}\nz')[0].length === 5, "true");
});

testCase(4, function () {
checkEval(/a.*b/s.exec('a\nb')[0] === 'a\nb', "true");
});

;__ce.end(undefined);
