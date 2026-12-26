/*---
description: jint FastCallLaneTests::AShadowingLocalBindingWins
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) { return Math.abs(x); }
const warm = f(-3);
function shadowed(x) {
    const Math = { abs: function () { return -1; } };
    return Math.abs(x);
}
checkEval(warm + "," + shadowed(-3), "3,-1");

;__ce.end(undefined);
