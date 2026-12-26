/*---
description: jint VarDeclarationSlotLaneTests::Generator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function*g(){var x=yield 1;return x} var i=g();i.next();checkEval(i.next(7).value, "7");

;__ce.end(undefined);
