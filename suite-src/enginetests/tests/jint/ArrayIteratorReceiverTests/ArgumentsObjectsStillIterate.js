/*---
description: jint ArrayIteratorReceiverTests::ArgumentsObjectsStillIterate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { return [...Array.prototype.values.call(arguments)].join(','); })('p', 'q'), "p,q");

;__ce.end(undefined);
