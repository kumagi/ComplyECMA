/*---
description: jint ArrayIteratorReceiverTests::AThrowingLengthGetterThrowsFromTheFirstNextNotFromValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sentinel = new Error('boom');
var receiver = { get length() { throw sentinel; } };
var constructed = false, thrownFromNext = null;
var iterator = Array.prototype.values.call(receiver);
constructed = true;
try { iterator.next(); } catch (e) { thrownFromNext = e; }
checkEval(constructed + ' ' + (thrownFromNext === sentinel), "true true");

;__ce.end(undefined);
