/*---
description: jillclimb vm_dynamic::eval_catch_conflicts_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok;
try {
  throw 1;
} catch (x) {
  ok = eval("'use strict';var x=2;x") === 2 && x === 1;
}
checkEval(ok && !("x" in globalThis), "true");


;__ce.end(undefined);
