/*---
description: jillclimb vm_dynamic::eval_errors_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  try {
    eval("throw 21");
  } catch (e) {
    return e * 2;
  }
}
checkEval(f(), "42");


;__ce.end(undefined);
