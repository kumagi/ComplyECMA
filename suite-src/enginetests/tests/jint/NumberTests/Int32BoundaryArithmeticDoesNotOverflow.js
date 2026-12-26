/*---
description: jint NumberTests::Int32BoundaryArithmeticDoesNotOverflow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = (1<<31)|0; -x
;
var x = (1<<31)|0; x / -1
;
var x = (1<<31)|0; x % -1
;
var x = (1<<31)|0; checkEval(Object.is(x % -1, -0), "true");

;__ce.end(undefined);
