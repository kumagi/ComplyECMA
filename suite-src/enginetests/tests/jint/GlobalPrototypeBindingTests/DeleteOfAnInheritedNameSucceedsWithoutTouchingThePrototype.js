/*---
description: jint GlobalPrototypeBindingTests::DeleteOfAnInheritedNameSucceedsWithoutTouchingThePrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { d: 1 });
;
checkEval(delete d, "true");
checkEval(d, "1");

;__ce.end(undefined);
