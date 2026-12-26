/*---
description: jint CapturedArgumentsTests::AGeneratorsArrowKeepsItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { const h = () => arguments[0]; yield h; } var it = g({ v: "first" }); var h = it.next().value; g({ v: "second" }).next(); checkEval(h().v, "first");
});

testCase(1, function () {
function* g() { const h = () => arguments[0]; yield h; } var it = g({ v: "first" }); var h = it.next().value; it.next(); var it2 = g({ v: "second" }); it2.next(); it2.next(); checkEval(h().v, "first");
});

testCase(2, function () {
function* g(a) { yield () => arguments[0]; yield v => { a = v; }; } var it = g(1); var get = it.next().value; var set = it.next().value; it.next(); set(5); checkEval(get(), "5");
});

;__ce.end(undefined);
