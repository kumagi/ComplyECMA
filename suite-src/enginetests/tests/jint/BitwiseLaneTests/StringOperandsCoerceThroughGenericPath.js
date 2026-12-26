/*---
description: jint BitwiseLaneTests::StringOperandsCoerceThroughGenericPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var s = '12';
    var x = 10;
    return (x ^ s) + ':' + (s << 1);
})(), "6:24");

;__ce.end(undefined);
