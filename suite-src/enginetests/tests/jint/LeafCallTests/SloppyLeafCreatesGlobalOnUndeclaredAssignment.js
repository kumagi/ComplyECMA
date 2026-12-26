/*---
description: jint LeafCallTests::SloppyLeafCreatesGlobalOnUndeclaredAssignment
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function Box() {
        this.set = function () { sloppyLeafGlobal = 42; };
    }
    var b = new Box();
    b.set();
    b.set();
    return globalThis.sloppyLeafGlobal;
})(), "42");

;__ce.end(undefined);
