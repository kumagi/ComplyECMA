/*---
description: jint ArrayIteratorReceiverTests::AHoleInARealArrayResolvesThroughThePrototypeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    Array.prototype[1] = 'from proto';
    try {
        return [...['a', , 'c']].join('|') + ' '
            + [...['a', , 'c'].entries()].map(e => e.join(':')).join(',');
    } finally {
        delete Array.prototype[1];
    }
})(), "a|from proto|c 0:a,1:from proto,2:c");

;__ce.end(undefined);
