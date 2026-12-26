/*---
description: jint ThisBindingElisionTests::ThisUsingFunctionsKeepSloppyToObjectSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function typeOfThis() { return typeof this; }
    function valueOfThis() { return this.valueOf(); }
    return typeOfThis.call(5) + ':' + valueOfThis.call(5)
        + ':' + typeOfThis.call(null);
})(), "object:5:object");

;__ce.end(undefined);
