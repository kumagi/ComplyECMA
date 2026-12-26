/*---
description: jint ArrayIteratorExhaustionTests::AnExhaustedTypedArrayIteratorIgnoresALaterDetach
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var buffer = new ArrayBuffer(2);
var array = new Uint8Array(buffer);
array[0] = 1;
array[1] = 2;

var iterator = array[Symbol.iterator]();
var seen = [iterator.next().value, iterator.next().value];
iterator.next().done;

buffer.transfer();
var after = iterator.next();
checkEval(seen.join(',') + ' ' + after.value + ' ' + after.done, "1,2 undefined true");

;__ce.end(undefined);
