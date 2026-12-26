/*---
description: jint EngineTests::ShouldPadStart
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.padStart(10), "       abc");
});

testCase(1, function () {
checkEval('abc'.padStart(10, "foo"), "foofoofabc");
});

testCase(2, function () {
checkEval('abc'.padStart(1), "abc");
});

;__ce.end(undefined);
