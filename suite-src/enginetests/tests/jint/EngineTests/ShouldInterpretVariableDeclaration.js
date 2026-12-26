/*---
description: jint EngineTests::ShouldInterpretVariableDeclaration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var foo = 'bar'; checkEval(foo, "bar");

;__ce.end(undefined);
