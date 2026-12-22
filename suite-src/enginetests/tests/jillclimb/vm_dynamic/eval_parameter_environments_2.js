/*---
description: jillclimb vm_dynamic::eval_parameter_environments_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x = eval("var q=3;q"), get = () => q) {
  var q = 5;
  return x + get() + q;
}
checkEval(f() === 11, "true");


;__ce.end(undefined);
