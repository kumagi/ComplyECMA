/*---
description: jint LeafCallTests::LeafCallsWorkThroughEveryInvocationRoute
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var n = 0;
    function bump() { n++; }
    bump();
    bump.call(null);
    bump.apply(undefined, []);
    bump.bind(123)();
    [1, 2].forEach(bump);
    Reflect.apply(bump, null, []);
    return n;
})(), "7");

;__ce.end(undefined);
