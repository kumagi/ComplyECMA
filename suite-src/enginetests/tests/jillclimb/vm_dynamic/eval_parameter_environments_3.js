/*---
description: jillclimb vm_dynamic::eval_parameter_environments_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  eval("var x=3");
  return arguments[0];
}
checkEval(f(1) === 3, "true");


;__ce.end(undefined);
