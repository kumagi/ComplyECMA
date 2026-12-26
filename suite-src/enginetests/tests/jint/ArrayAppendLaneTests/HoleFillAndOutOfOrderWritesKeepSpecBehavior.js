/*---
description: jint ArrayAppendLaneTests::HoleFillAndOutOfOrderWritesKeepSpecBehavior
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [];
    a[2] = 'c';        // out-of-order: not an append (length 0 -> 3 with holes)
    a[0] = 'a';        // hole fill below length
    var holes = (1 in a) ? 'no-hole' : 'hole';
    return a.length + '|' + a[0] + '|' + a[2] + '|' + holes;
})(), "3|a|c|hole");

;__ce.end(undefined);
