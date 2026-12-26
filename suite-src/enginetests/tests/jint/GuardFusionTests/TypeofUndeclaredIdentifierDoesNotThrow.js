/*---
description: jint GuardFusionTests::TypeofUndeclaredIdentifierDoesNotThrow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof notDeclaredAnywhere === 'undefined'
;
checkEval(typeof notDeclaredAnywhere !== 'undefined', "false");

;__ce.end(undefined);
