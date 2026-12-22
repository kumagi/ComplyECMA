/*---
description: jillclimb vm_dynamic::function_constructor_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let C = Function("return new.target");
checkEval(new C() === C, "true");


;__ce.end(undefined);
