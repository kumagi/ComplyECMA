/*---
description: jint ThisBindingElisionTests::LeafClosuresBehaveIdenticallyUnderAnyReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var count = 0;
    var f = function () { count++; };
    f();
    f.call(null);
    f.call(5);
    f.call('str');
    var o = { m: f };
    o.m();
    return count;
})(), "5");

;__ce.end(undefined);
