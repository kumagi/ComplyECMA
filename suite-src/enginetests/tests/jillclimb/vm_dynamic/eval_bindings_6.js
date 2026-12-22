/*---
description: jillclimb vm_dynamic::eval_bindings_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  eval("eval('var x=1')");
  return x === 1;
}
checkEval(f(), "true");


;__ce.end(undefined);
