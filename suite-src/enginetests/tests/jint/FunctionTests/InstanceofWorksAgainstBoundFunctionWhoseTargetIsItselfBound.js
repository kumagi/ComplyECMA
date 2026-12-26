/*---
description: jint FunctionTests::InstanceofWorksAgainstBoundFunctionWhoseTargetIsItselfBound
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function C() {}
    const Bound = C.bind(null).bind(null);
    return (new C()) instanceof Bound;
})(), "true");

;__ce.end(undefined);
