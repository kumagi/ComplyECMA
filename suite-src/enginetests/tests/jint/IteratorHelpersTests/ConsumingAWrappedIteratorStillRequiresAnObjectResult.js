/*---
description: jint IteratorHelpersTests::ConsumingAWrappedIteratorStillRequiresAnObjectResult
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
    try { Iterator.from({ next: () => undefined }).toArray(); return false; }
    catch (e) { return e instanceof TypeError; }
})(), "true");

;__ce.end(undefined);
