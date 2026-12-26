/*---
description: jint ArrayIteratorReceiverTests::AHoleInAnArrayLikeResolvesThroughThePrototypeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var receiver = Object.create({ 1: 'from proto' });
receiver.length = 3;
receiver[0] = 'a';
receiver[2] = 'c';
checkEval([...Array.prototype.values.call(receiver)].join('|'), "a|from proto|c");

;__ce.end(undefined);
