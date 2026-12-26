/*---
description: jint AccessorReadLaneTests::AnOrdinaryGetterRunsWithTheReadReceiverAsThis
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var proto = {};
Object.defineProperty(proto, 'x', { get: function () { return this.tag; }, configurable: true });
var o = Object.create(proto);
o.tag = 'own';
checkEval(o.x, "own");

;__ce.end(undefined);
