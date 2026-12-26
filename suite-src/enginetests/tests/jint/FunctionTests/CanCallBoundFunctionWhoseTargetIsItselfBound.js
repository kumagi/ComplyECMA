/*---
description: jint FunctionTests::CanCallBoundFunctionWhoseTargetIsItselfBound
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function f(a) { return this.x + ':' + a; }
    const once = f.bind({ x: 1 });
    const twice = once.bind({ x: 2 }, 'arg');
    return twice();
})(), "1:arg");

;__ce.end(undefined);
