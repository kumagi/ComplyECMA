/*---
description: jint ThisBindingElisionTests::ThisUsingFunctionsKeepStrictPassThroughSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    'use strict';
    function typeOfThis() { return typeof this; }
    return typeOfThis.call(5) + ':' + typeOfThis.call(undefined);
})(), "number:undefined");

;__ce.end(undefined);
