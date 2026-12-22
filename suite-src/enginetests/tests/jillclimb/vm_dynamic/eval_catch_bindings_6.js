/*---
description: jillclimb vm_dynamic::eval_catch_bindings_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let tdz;
try {
  try {
    throw {};
  } catch ({ x = eval("var x=2") }) {}
} catch (e) {
  tdz = e instanceof ReferenceError;
}
checkEval(tdz && x === undefined && delete x, "true");


;__ce.end(undefined);
