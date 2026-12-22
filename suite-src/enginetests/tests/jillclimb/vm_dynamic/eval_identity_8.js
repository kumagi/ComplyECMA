/*---
description: jillclimb vm_dynamic::eval_identity_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(eval) {
  return eval(5);
}
checkEval(f(x => x + 1), "6");


;__ce.end(undefined);
