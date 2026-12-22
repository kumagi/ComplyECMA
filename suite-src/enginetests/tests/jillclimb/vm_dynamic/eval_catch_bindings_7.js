/*---
description: jillclimb vm_dynamic::eval_catch_bindings_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try {
  throw 0;
} catch {
  eval("var x=3");
}
checkEval(x === 3 && delete x, "true");


;__ce.end(undefined);
