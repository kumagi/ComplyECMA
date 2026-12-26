/*---
description: jint AccessorReadLaneTests::ABuiltInAccessorStillReadsThroughTheSameLane
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Map([[1, 2], [3, 4]]).size
;
checkEval(Object.getOwnPropertyDescriptor(Map.prototype, 'size').get.name, "get size");
checkEval(Object.getOwnPropertyDescriptor(Map.prototype, 'size').get.call(new Map()), "0");

;__ce.end(undefined);
