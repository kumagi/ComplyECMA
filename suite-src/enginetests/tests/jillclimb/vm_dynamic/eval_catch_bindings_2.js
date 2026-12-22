/*---
description: jillclimb vm_dynamic::eval_catch_bindings_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  try {
    throw [1];
  } catch ([x]) {
    eval("var x=2");
    if (x !== 2) return false;
  }
  let ok = x === undefined && delete x;
  try {
    x;
  } catch (e) {
    return ok && e instanceof ReferenceError;
  }
}
checkEval(f(), "true");


;__ce.end(undefined);
