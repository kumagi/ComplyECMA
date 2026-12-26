/*---
description: jint GlobalPrototypeBindingTests::DirectEvalResolvesInheritedNames
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { ev: 9 });
;
checkEval(eval('ev'), "9");

;__ce.end(undefined);
