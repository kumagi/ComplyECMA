/*---
description: jint LeafCallTests::ConstructorUsingResourcesSurviveLeafCallsInside
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var log = [];
    function Host() {
        using r = { [Symbol.dispose]() { log.push('dispose'); } };
        this.leaf = function () { log.push('leaf'); };
        this.leaf();
        this.leaf();
        log.push('ctor-end');
    }
    new Host();
    return log.join(',');
})(), "leaf,leaf,ctor-end,dispose");

;__ce.end(undefined);
