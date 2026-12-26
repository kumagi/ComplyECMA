/*---
description: jint CompoundMemberAssignmentTests::ProxyTraps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var log = [];
    var p = new Proxy({ x: 1 }, {
        get(t, k, r) { log.push('get'); return Reflect.get(t, k, r) },
        set(t, k, v, r) { log.push('set'); return Reflect.set(t, k, v, r) }
    });
    p.x += 2;
    return log.join();
})(), "get,set");

;__ce.end(undefined);
