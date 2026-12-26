/*---
description: jint DeclarationScopeTests::AClassNameBlocksAnnexBHoistingOfASameNamedBlockFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { class f { static tag = 'class'; } { function f() {} } return String(f.tag); })(), "class");

;__ce.end(undefined);
