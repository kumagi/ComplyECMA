/*---
description: jint VarDeclarationSlotLaneTests::WithObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var o={x:1};with(o){var x=2}return o.x+','+x})(), "2,undefined");

;__ce.end(undefined);
