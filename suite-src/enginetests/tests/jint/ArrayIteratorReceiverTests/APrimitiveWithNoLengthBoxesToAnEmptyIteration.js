/*---
description: jint ArrayIteratorReceiverTests::APrimitiveWithNoLengthBoxesToAnEmptyIteration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([...Array.prototype.values.call(5)].length, "0");

;__ce.end(undefined);
