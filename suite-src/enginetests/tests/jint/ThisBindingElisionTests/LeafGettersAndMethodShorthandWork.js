/*---
description: jint ThisBindingElisionTests::LeafGettersAndMethodShorthandWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var hits = 0;
    var o = {
        get probe() { hits++; return 7; },
        bump() { hits++; }
    };
    var v = o.probe;
    o.bump();
    return v + ':' + hits;
})(), "7:2");

;__ce.end(undefined);
