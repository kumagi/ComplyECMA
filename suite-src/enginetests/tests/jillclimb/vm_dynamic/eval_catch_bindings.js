/*---
description: jillclimb vm_dynamic::eval_catch_bindings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let got;
try {
  throw 1;
} catch (x) {
  eval("var x=2");
  got = x;
}
checkEval(got === 2 && x === undefined && delete x && !("x" in globalThis), "true");


;__ce.end(undefined);
