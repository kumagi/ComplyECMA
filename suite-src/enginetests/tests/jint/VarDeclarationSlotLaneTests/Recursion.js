/*---
description: jint VarDeclarationSlotLaneTests::Recursion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n){var r=n;if(n>0){var i=f(n-1);r=r+i}return r} checkEval(f(4), "10");

;__ce.end(undefined);
