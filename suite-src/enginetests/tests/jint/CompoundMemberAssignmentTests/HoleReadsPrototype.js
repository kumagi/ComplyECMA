/*---
description: jint CompoundMemberAssignmentTests::HoleReadsPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    Array.prototype[0] = 7;
    try {
        var a = [, 1];
        a[0] += 1;
        return a[0];
    } finally {
        delete Array.prototype[0];
    }
})(), "8");

;__ce.end(undefined);
