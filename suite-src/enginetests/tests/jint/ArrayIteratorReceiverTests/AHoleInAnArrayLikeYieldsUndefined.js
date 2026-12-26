/*---
description: jint ArrayIteratorReceiverTests::AHoleInAnArrayLikeYieldsUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([...Array.prototype.values.call({length: 3, 0: 'a', 2: 'c'})].join('|'), "a||c");

;__ce.end(undefined);
