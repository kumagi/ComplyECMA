/*---
description: jillclimb vm_dynamic::eval_bindings_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let add = eval("let count=3; () => ++count");
checkEval(add(), "4");


;__ce.end(undefined);
