/*---
description: jint GlobalPrototypeBindingTests::ObjectPrototypeMembersAreVisibleAtGlobalScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof toString
;
checkEval(toString(), "[object Undefined]");

;__ce.end(undefined);
