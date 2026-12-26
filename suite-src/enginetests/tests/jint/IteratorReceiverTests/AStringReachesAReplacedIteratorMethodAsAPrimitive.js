/*---
description: jint IteratorReceiverTests::AStringReachesAReplacedIteratorMethodAsAPrimitive
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen;
Object.defineProperty(String.prototype, Symbol.iterator, {
    configurable: true,
    value() { 'use strict'; seen = typeof this + ':' + this; return [].values(); }
});
[...'ab'];
checkEval(seen, "string:ab");

;__ce.end(undefined);
