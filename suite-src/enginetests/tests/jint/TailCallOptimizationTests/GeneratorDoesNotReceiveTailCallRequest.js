/*---
description: jint TailCallOptimizationTests::GeneratorDoesNotReceiveTailCallRequest
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function target() {
    return 42;
}
function* invoke() {
    "use strict";
    return target();
}
checkEval(invoke().next().value, "42");

;__ce.end(undefined);
