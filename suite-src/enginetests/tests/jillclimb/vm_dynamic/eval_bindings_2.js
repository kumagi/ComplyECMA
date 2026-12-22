/*---
description: jillclimb vm_dynamic::eval_bindings_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("let x=3");
checkEval(typeof x === "undefined", "true");


;__ce.end(undefined);
