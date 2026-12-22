/*---
description: jillclimb vm_dynamic::eval_parameter_environments_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() {
  return eval("()=>new.target");
}
let f = new C();
checkEval(f() === C, "true");


;__ce.end(undefined);
