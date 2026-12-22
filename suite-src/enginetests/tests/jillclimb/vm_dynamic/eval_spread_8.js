/*---
description: jillclimb vm_dynamic::eval_spread_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  eval(...["var q=7"]);
  return q === 7 && delete q;
}
checkEval(f(), "true");


;__ce.end(undefined);
