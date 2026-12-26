/*---
description: jint LeafCallTests::NestedBlockUsingInsideLeafBodyDisposesAtBlockExit
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var log = [];
    function Box() {
        this.work = function () {
            {
                using r = { [Symbol.dispose]() { log.push('d'); } };
                log.push('u');
            }
            log.push('after');
        };
    }
    var b = new Box();
    b.work();
    b.work();
    return log.join(',');
})(), "u,d,after,u,d,after");

;__ce.end(undefined);
