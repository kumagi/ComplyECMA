/*---
description: jillclimb vm_dynamic::eval_spread
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let q = 42;
  return eval(...["q"]);
}
checkEval(f() === 42, "true");


;__ce.end(undefined);
