/*---
description: jillclimb vm_dynamic::eval_parameter_environments_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x = 1) {
  eval("var x=3");
  return arguments[0];
}
checkEval(f(2) === 2, "true");


;__ce.end(undefined);
