/*---
description: jint ArrayIteratorReceiverTests::ALengthThatShrinksBetweenStepsCompletesTheIteration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var receiver = { length: 3, 0: 'a', 1: 'b', 2: 'c' };
var iterator = Array.prototype.values.call(receiver);

var first = iterator.next();
receiver.length = 1;
var second = iterator.next();

checkEval(first.value + ',' + second.value + ',' + second.done, "a,undefined,true");

;__ce.end(undefined);
