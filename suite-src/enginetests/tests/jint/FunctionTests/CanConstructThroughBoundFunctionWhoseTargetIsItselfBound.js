/*---
description: jint FunctionTests::CanConstructThroughBoundFunctionWhoseTargetIsItselfBound
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function C(a, b) { this.value = a + b; }
    const Bound = C.bind(null, 1).bind(null, 2);
    return new Bound().value;
})(), "3");

;__ce.end(undefined);
