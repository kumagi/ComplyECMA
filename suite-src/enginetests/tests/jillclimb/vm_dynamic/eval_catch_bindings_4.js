/*---
description: jillclimb vm_dynamic::eval_catch_bindings_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  try {
    throw 3;
  } catch (x) {
    eval("function x(){return x}");
    if (x !== 3) return false;
  }
  return x === arguments[0] && x() === 3 && !delete x;
}
checkEval(f(1), "true");


;__ce.end(undefined);
