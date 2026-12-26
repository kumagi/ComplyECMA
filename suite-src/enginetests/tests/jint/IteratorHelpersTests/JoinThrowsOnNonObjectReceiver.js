/*---
description: jint IteratorHelpersTests::JoinThrowsOnNonObjectReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([undefined, null, false, 0, 0n, '', Symbol()].every(receiver => {
    try {
        Iterator.prototype.join.call(receiver);
        return false;
    } catch (e) {
        return e instanceof TypeError;
    }
}), "true");

;__ce.end(undefined);
