/*---
description: jint DeclarationScopeTests::ALetNameBlocksAnnexBHoistingOfASameNamedBlockFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { let f = 'lex'; { function f() {} } return String(f); })(), "lex");

;__ce.end(undefined);
