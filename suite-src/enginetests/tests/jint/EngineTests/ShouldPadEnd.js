/*---
description: jint EngineTests::ShouldPadEnd
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.padEnd(10), "abc       ");
});

testCase(1, function () {
checkEval('abc'.padEnd(10, "foo"), "abcfoofoof");
});

testCase(2, function () {
checkEval('abc'.padEnd(6, "123456"), "abc123");
});

testCase(3, function () {
checkEval('abc'.padEnd(1), "abc");
});

;__ce.end(undefined);
