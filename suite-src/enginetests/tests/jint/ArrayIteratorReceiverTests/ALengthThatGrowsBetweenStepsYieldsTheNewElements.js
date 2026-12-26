/*---
description: jint ArrayIteratorReceiverTests::ALengthThatGrowsBetweenStepsYieldsTheNewElements
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var receiver = { length: 0 };
var iterator = Array.prototype.values.call(receiver);

receiver.length = 1; receiver[0] = 'a';
var first = iterator.next();

receiver.length = 2; receiver[1] = 'b';
var second = iterator.next();

var third = iterator.next();
checkEval(first.value + ',' + second.value + ',' + third.value + ',' + third.done, "a,b,undefined,true");

;__ce.end(undefined);
