/*---
description: jillclimb vm_dynamic::eval_catch_bindings_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let got;
try {
  throw 4;
} catch (x) {
  eval("{function x(){return 8}}");
  got = x;
}
checkEval(got === 4 && x() === 8 && delete x, "true");


;__ce.end(undefined);
