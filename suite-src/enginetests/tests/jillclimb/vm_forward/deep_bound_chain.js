/*---
description: jillclimb vm_forward::deep_bound_chain
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  "use strict";
  return this + n;
}
let b = f.bind(3, 4);
for (let i = 0; i < 256; i++) b = b.bind(42);
checkEval(b(), "7");


;__ce.end(undefined);
