/*---
description: jillclimb vm_dynamic::eval_bindings_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function F() {
  const arrow = () => eval("new.target");
  return arrow();
}
checkEval(new F() === F, "true");


;__ce.end(undefined);
