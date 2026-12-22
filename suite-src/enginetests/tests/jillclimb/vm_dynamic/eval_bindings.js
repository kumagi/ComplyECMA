/*---
description: jillclimb vm_dynamic::eval_bindings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("var x=3");
checkEval(x === 3 && delete x, "true");


;__ce.end(undefined);
