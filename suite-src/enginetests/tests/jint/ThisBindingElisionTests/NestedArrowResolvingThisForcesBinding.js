/*---
description: jint ThisBindingElisionTests::NestedArrowResolvingThisForcesBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function viaArrow() { return (() => typeof this)(); }
    return viaArrow.call(42);
})(), "object");

;__ce.end(undefined);
