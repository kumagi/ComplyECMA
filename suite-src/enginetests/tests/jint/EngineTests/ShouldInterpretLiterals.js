/*---
description: jint EngineTests::ShouldInterpretLiterals
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("'Hello'"), "Hello");

;__ce.end(undefined);
