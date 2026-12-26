/*---
description: jint IteratorReceiverTests::AnIteratorAccessorAlsoReceivesThePrimitive
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen;
Object.defineProperty(Boolean.prototype, Symbol.iterator, {
    configurable: true,
    get() { 'use strict'; seen = typeof this + ':' + this; return () => [].values(); }
});
[...true];
checkEval(seen, "boolean:true");

;__ce.end(undefined);
