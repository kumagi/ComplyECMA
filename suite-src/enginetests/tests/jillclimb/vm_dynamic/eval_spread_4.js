/*---
description: jillclimb vm_dynamic::eval_spread_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(eval) {
  return eval(...[40, 2]);
}
checkEval(f((a, b) => a + b) === 42, "true");


;__ce.end(undefined);
