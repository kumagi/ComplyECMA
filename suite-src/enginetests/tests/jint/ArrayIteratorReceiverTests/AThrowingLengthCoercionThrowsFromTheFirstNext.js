/*---
description: jint ArrayIteratorReceiverTests::AThrowingLengthCoercionThrowsFromTheFirstNext
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sentinel = new Error('boom');
var receiver = { length: { valueOf: null, toString: function () { throw sentinel; } } };
var iterator = Array.prototype.values.call(receiver);
var caught = null;
try { iterator.next(); } catch (e) { caught = e; }
checkEval(caught === sentinel, "true");

;__ce.end(undefined);
