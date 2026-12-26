/*---
description: jint NumberTests::NumberMethodResolvesThroughObjectPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.prototype.op = function () { return 'fromObjectProto'; };
;
checkEval((5).op(), "fromObjectProto");
checkEval((5).hasOwnProperty('x'), "false");

;__ce.end(undefined);
