/*---
description: jint LeafCallTests::ConstructingLeafEligibleFunctionTakesOrdinaryPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function Leaf() { }
    var byCall = Leaf();
    var byNew = new Leaf();
    return (byCall === undefined) + ':' + (typeof byNew) + ':' + (Object.getPrototypeOf(byNew) === Leaf.prototype);
})(), "true:object:true");

;__ce.end(undefined);
