/*---
description: jillclimb vm_dynamic::eval_bindings_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  eval("var x=7");
  return x === 7 && delete x;
}
checkEval(f(), "true");


;__ce.end(undefined);
