/*---
description: jillclimb vm_dynamic::eval_parameter_environments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x = 1, get = () => x) {
  eval("var x=7");
  return x + get();
}
checkEval(f() === 8, "true");


;__ce.end(undefined);
