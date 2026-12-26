/*---
description: jint GeneratorTests::ShouldNotDivertSuspendedAdditionChainResumeWhenSiblingInvocationLatchesNumericKind
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var n = 0;
    function inc() { n++; return n; }
    function* gen(flag) { return inc() + (flag ? (yield 0) : 0) + 100; }

    var a = gen(true);
    a.next();              // inc() -> n = 1, suspends at the yield
    var b = gen(false);
    b.next();              // completes numerically, latching the chain's kind

    return JSON.stringify([a.next(5).value, n]);
})(), "[106,2]");

;__ce.end(undefined);
