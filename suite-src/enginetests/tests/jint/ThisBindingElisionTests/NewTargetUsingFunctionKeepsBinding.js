/*---
description: jint ThisBindingElisionTests::NewTargetUsingFunctionKeepsBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function probe() { return new.target === undefined; }
    var viaCall = probe();
    var viaNew = new probe();
    return viaCall + ':' + (typeof viaNew);
})(), "true:object");

;__ce.end(undefined);
