/*---
description: jint GlobalPrototypeBindingTests::OwnAndDeclaredBindingsShadowInheritedOnes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { x: 1, v: 1, lx: 1 });
;
globalThis.x = 2; checkEval(x, "2");
(0, eval)('var v; typeof v')
;
let lx = 2; checkEval(lx, "2");

;__ce.end(undefined);
