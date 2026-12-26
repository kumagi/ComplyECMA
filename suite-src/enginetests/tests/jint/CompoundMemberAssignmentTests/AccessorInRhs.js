/*---
description: jint CompoundMemberAssignmentTests::AccessorInRhs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var s, o = {};
    Object.defineProperty(o, 'x', { value: 1, writable: true, configurable: true });
    o.x += (Object.defineProperty(o, 'x', { set(v) { s = v } }), 5);
    return s;
})(), "6");

;__ce.end(undefined);
