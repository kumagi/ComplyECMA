/*---
description: jint LeafCallTests::TypeofUnresolvableInsideLeafBodyStaysUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function Box() {
        this.probe = function () { return typeof neverDeclaredAnywhere; };
    }
    var b = new Box();
    b.probe();
    return b.probe();
})(), "undefined");

;__ce.end(undefined);
