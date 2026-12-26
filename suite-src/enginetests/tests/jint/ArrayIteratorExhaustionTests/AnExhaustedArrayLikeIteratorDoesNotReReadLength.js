/*---
description: jint ArrayIteratorExhaustionTests::AnExhaustedArrayLikeIteratorDoesNotReReadLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var arrayLike = { 0: 'a', get length() { reads++; return 1; } };
var iterator = Array.prototype[Symbol.iterator].call(arrayLike);

var values = [iterator.next().value, iterator.next().value];
var readsWhenDone = reads;
iterator.next();
iterator.next();

checkEval(values.join(',') + ' ' + (reads === readsWhenDone), "a, true");

;__ce.end(undefined);
