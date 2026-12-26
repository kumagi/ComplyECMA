/*---
description: jint VarDeclarationSlotLaneTests::CatchParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var r;try{throw 'a'}catch(x){var x='b';r=x}return r+','+x})(), "b,undefined");

;__ce.end(undefined);
