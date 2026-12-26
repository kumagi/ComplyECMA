/*---
description: jint ArrayIteratorReceiverTests::ALengthThatShrinksBelowTheCurrentIndexCompletesTheIteration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var receiver = { 0: 'a', 1: 'b', 2: 'c', length: 4 };
Object.defineProperty(receiver, '3', { get: function () { reads++; return 'd'; } });
var iterator = Array.prototype.values.call(receiver);

var first = iterator.next();
var second = iterator.next();
var third = iterator.next();   // position is now 3
receiver.length = 1;           // …and the length drops below it
var fourth = iterator.next();

checkEval([first.value, second.value, third.value, String(fourth.value), fourth.done, reads].join(','), "a,b,c,undefined,true,0");

;__ce.end(undefined);
