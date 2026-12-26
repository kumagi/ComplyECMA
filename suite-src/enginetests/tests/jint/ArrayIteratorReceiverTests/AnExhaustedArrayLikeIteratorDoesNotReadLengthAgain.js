/*---
description: jint ArrayIteratorReceiverTests::AnExhaustedArrayLikeIteratorDoesNotReadLengthAgain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var backing = 1;
var receiver = { 0: 'a', 1: 'b', get length() { reads++; return backing; } };
var iterator = Array.prototype.values.call(receiver);

iterator.next();
iterator.next();          // observes length 1, completes
var readsAtCompletion = reads;

backing = 2;
var after = iterator.next();
checkEval(after.done + ' ' + (reads === readsAtCompletion), "true true");

;__ce.end(undefined);
