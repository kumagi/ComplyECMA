/*---
description: jint IteratorReceiverTests::ASloppyIteratorMethodStillSeesTheBoxedReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen;
Object.defineProperty(Number.prototype, Symbol.iterator, {
    configurable: true,
    value: function () { seen = typeof this; return [].values(); }
});
[...7];
checkEval(seen, "object");

;__ce.end(undefined);
