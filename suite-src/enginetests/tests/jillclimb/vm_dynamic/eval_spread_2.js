/*---
description: jillclimb vm_dynamic::eval_spread_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let x = 3;
  return eval(...["x"], x = 42);
}
checkEval(f() === 42, "true");


;__ce.end(undefined);
