/*---
description: jint GeneratorTests::ShouldResumeAdditionChainWithTwoSuspensionsAfterSiblingInvocationLatchesNumericKind
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var n = 0;
    function inc() { n++; return n; }
    function* gen(flag) { return inc() + (flag ? (yield 0) : 0) + (flag ? (yield 1) : 0); }

    var a = gen(true);
    a.next();              // inc() -> n = 1, suspends at the first yield
    var b = gen(false);
    b.next();              // completes numerically, latching the chain's kind

    a.next(5);             // resumes the first yield, suspends at the second
    return JSON.stringify([a.next(6).value, n]);
})(), "[12,2]");

;__ce.end(undefined);
