/*---
description: jint LeafCallTests::DirectlyRecursiveLeafFunctionTerminates
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var depth = 0;
    function drill() {
        depth++;
        if (depth < 50) drill();
    }
    drill();
    var first = depth;
    depth = 0;
    drill();
    return first + ':' + depth;
})(), "50:50");

;__ce.end(undefined);
