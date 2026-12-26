/*---
description: jint GlobalPrototypeBindingTests::MembersOnTheGlobalPrototypeResolveAsBareIdentifiers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { answer: 42, fn: function () { return this === globalThis; } });
;
checkEval(answer, "42");
checkEval(typeof answer, "number");
typeof fn
;
checkEval(fn(), "true");

;__ce.end(undefined);
